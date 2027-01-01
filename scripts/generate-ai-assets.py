#!/usr/bin/env python3
"""
Build-time Google AI Studio asset generator for AeroEarth Flight Simulator.
Reads GEMINI_API_KEY from environment (NEVER hardcoded or committed).
Generates aggressively compressed assets under public/ai-assets/ (~500-600 KB total)
and src/data/aiBriefings.json (~3 KB), skipping files that already exist.
"""

import base64
import io
import json
import os
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.request
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PUB = ROOT / "public" / "ai-assets"
TEX_DIR = PUB / "tex"
CARDS_DIR = PUB / "cards"
AUDIO_DIR = PUB / "audio"
BRIEFINGS_PATH = ROOT / "src" / "data" / "aiBriefings.json"
BIOMES_PATH = ROOT / "src" / "data" / "aiBiomes.json"

BASE_URL = "https://generativelanguage.googleapis.com/v1beta"
API_KEY = os.environ.get("GEMINI_API_KEY", "").strip()
if not API_KEY:
    print("ERROR: GEMINI_API_KEY environment variable is required.", file=sys.stderr)
    sys.exit(1)

for d in (TEX_DIR, CARDS_DIR, AUDIO_DIR, BRIEFINGS_PATH.parent):
    d.mkdir(parents=True, exist_ok=True)


def post_json(url, payload, headers=None, timeout=180):
    hdrs = {
        "Content-Type": "application/json",
        "x-goog-api-key": API_KEY,
    }
    if headers:
        hdrs.update(headers)
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers=hdrs,
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode("utf-8"))


def find_media_b64(obj, wanted_type):
    """Recursively extracts base64 media data from Interactions or generateContent responses."""
    if isinstance(obj, dict):
        # Interactions steps[].content[]
        if obj.get("type") == wanted_type and isinstance(obj.get("data"), str):
            return obj["data"], obj.get("mime_type") or obj.get("mimeType") or ""
        # Interactions outputs / output_image / output_audio
        if wanted_type == "image" and isinstance(obj.get("output_image"), dict):
            d = obj["output_image"]
            if isinstance(d.get("data"), str):
                return d["data"], d.get("mime_type", "")
        if wanted_type == "audio" and isinstance(obj.get("output_audio"), dict):
            d = obj["output_audio"]
            if isinstance(d.get("data"), str):
                return d["data"], d.get("mime_type", "")
        # generateContent inlineData
        inline = obj.get("inlineData") or obj.get("inline_data")
        if isinstance(inline, dict) and isinstance(inline.get("data"), str):
            mt = str(inline.get("mimeType") or inline.get("mime_type") or "")
            if wanted_type in mt or (wanted_type == "audio" and "pcm" in mt):
                return inline["data"], mt
        for v in obj.values():
            res = find_media_b64(v, wanted_type)
            if res[0]:
                return res
    elif isinstance(obj, list):
        for item in obj:
            res = find_media_b64(item, wanted_type)
            if res[0]:
                return res
    return None, ""


def make_seamless(img, blend_px=28):
    """Applies a subtle half-shift edge crossfade so textures tile cleanly in 3D."""
    w, h = img.size
    arr = img.convert("RGB")
    # Shift by half to move original seam to center, then blend cross with original
    shifted = Image.new("RGB", (w, h))
    shifted.paste(arr.crop((w // 2, h // 2, w, h)), (0, 0))
    shifted.paste(arr.crop((0, h // 2, w // 2, h)), (w // 2, 0))
    shifted.paste(arr.crop((w // 2, 0, w, h // 2)), (0, h // 2))
    shifted.paste(arr.crop((0, 0, w // 2, h // 2)), (w // 2, h // 2))

    mask = Image.new("L", (w, h), 0)
    px = mask.load()
    cx, cy = w * 0.5, h * 0.5
    for y in range(h):
        dy = abs(y - cy) / cy  # 0 at center seam, 1 at edges
        for x in range(w):
            dx = abs(x - cx) / cx
            # Keep shifted (seamless borders) near outer edge; blend original over inner seam
            edge_dist = max(0.0, 1.0 - max(dx, dy))
            # Strongest mask near center cross where shifted seam lies
            seam_x = max(0.0, 1.0 - abs(x - cx) / max(1, blend_px))
            seam_y = max(0.0, 1.0 - abs(y - cy) / max(1, blend_px))
            m = max(seam_x, seam_y) * min(1.0, edge_dist * 3.0)
            px[x, y] = int(max(0, min(255, round(m * 255))))
    return Image.composite(arr, shifted, mask)


def generate_image(out_path, prompt, width, height, aspect_ratio="1:1", quality=78, transparent=False, seamless=False, crop_aspect=False):
    if out_path.exists() and out_path.stat().st_size > 1000:
        print(f"SKIP {out_path.relative_to(ROOT)} ({out_path.stat().st_size // 1024} KB cached)")
        return True

    models = ["gemini-nano-banana-3", "gemini-nano-banana-2.1", "gemini-2.5-flash-image"]
    last_err = None
    for model in models:
        try:
            print(f"GEN_IMG {out_path.name} via {model} ...")
            if model == "gemini-nano-banana-3":
                fmt = {"type": "image", "aspect_ratio": aspect_ratio}
                if transparent:
                    fmt["background"] = "transparent"
                    fmt["mime_type"] = "image/png"
                else:
                    fmt["mime_type"] = "image/jpeg"
                payload = {
                    "model": model,
                    "input": [{"type": "text", "text": prompt}],
                    "response_format": fmt,
                }
                res = post_json(
                    f"{BASE_URL}/interactions",
                    payload,
                    headers={"Api-Revision": "2026-05-20"},
                    timeout=150,
                )
            else:
                payload = {
                    "contents": [{"parts": [{"text": prompt}]}],
                    "generationConfig": {
                        "responseModalities": ["IMAGE"],
                        "imageConfig": {"aspectRatio": aspect_ratio},
                    },
                }
                res = post_json(f"{BASE_URL}/models/{model}:generateContent", payload, timeout=150)

            b64, _mime = find_media_b64(res, "image")
            if not b64:
                raise RuntimeError(f"No image data returned from {model} (keys={list(res.keys())})")
            raw = base64.b64decode(b64)
            img = Image.open(io.BytesIO(raw))

            if transparent:
                img = img.convert("RGBA")
                # If fallback model returned opaque white/dark bg, feather edges gracefully
                if model != "gemini-nano-banana-3":
                    px = img.load()
                    iw, ih = img.size
                    for y in range(ih):
                        for x in range(iw):
                            r, g, b, a = px[x, y]
                            lum = (r + g + b) / 3.0
                            if lum > 246:
                                px[x, y] = (r, g, b, 0)
            else:
                img = img.convert("RGB")

            if crop_aspect:
                iw, ih = img.size
                target_ratio = width / float(height)
                cur_ratio = iw / float(ih)
                if cur_ratio > target_ratio:
                    new_w = int(ih * target_ratio)
                    x0 = (iw - new_w) // 2
                    img = img.crop((x0, 0, x0 + new_w, ih))
                elif cur_ratio < target_ratio:
                    new_h = int(iw / target_ratio)
                    y0 = (ih - new_h) // 2
                    img = img.crop((0, y0, iw, y0 + new_h))

            if seamless and not transparent:
                img = make_seamless(img, blend_px=max(20, min(img.size) // 16))

            img = img.resize((width, height), Image.Resampling.LANCZOS)
            img.save(out_path, format="WEBP", quality=quality, method=6)
            print(f"OK   {out_path.relative_to(ROOT)} ({out_path.stat().st_size / 1024:.1f} KB, {width}x{height})")
            return True
        except urllib.error.HTTPError as e:
            body = e.read().decode("utf-8", errors="ignore")[:240]
            last_err = f"HTTP {e.code}: {body}"
            print(f"WARN {model} failed for {out_path.name}: {last_err}")
        except Exception as e:
            last_err = str(e)[:240]
            print(f"WARN {model} failed for {out_path.name}: {last_err}")
        time.sleep(0.5)

    print(f"ERR  Could not generate {out_path.name}: {last_err}", file=sys.stderr)
    return False


def generate_music(out_path, prompt):
    if out_path.exists() and out_path.stat().st_size > 10000:
        print(f"SKIP {out_path.relative_to(ROOT)} ({out_path.stat().st_size // 1024} KB cached)")
        return True

    models = ["lyria-3-clip-preview", "lyria-4"]
    last_err = None
    for model in models:
        try:
            print(f"GEN_MUS {out_path.name} via {model} ...")
            res = post_json(
                f"{BASE_URL}/interactions",
                {"model": model, "input": prompt},
                headers={"Api-Revision": "2026-05-20"},
                timeout=260,
            )
            b64, mime = find_media_b64(res, "audio")
            if not b64:
                raise RuntimeError(f"No audio returned from {model} (keys={list(res.keys())})")
            raw = base64.b64decode(b64)
            ext = ".wav" if "wav" in mime else ".mp3"
            with tempfile.TemporaryDirectory() as td:
                in_file = Path(td) / f"raw{ext}"
                in_file.write_bytes(raw)
                # Build a seamless 22s loop with 2s crossfade (start overlaps tail), loudness-normalize, 64kbps 32kHz MP3
                # Probe duration
                probe = subprocess.run(
                    ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", str(in_file)],
                    capture_output=True, text=True, check=False
                )
                dur = float(probe.stdout.strip() or 28.0)
                if dur > 18:
                    trim_end = min(dur - 0.5, 24.0)
                    fade = 2.0
                    mid = max(6.0, trim_end - fade)
                    af_complex = (
                        f"[0:a]atrim=start=0.5:end={mid:.2f},asetpts=PTS-STARTPTS[a1];"
                        f"[0:a]atrim=start={mid:.2f}:end={trim_end:.2f},asetpts=PTS-STARTPTS[a2];"
                        f"[a2][a1]acrossfade=d={fade:.2f}:c1=tri:c2=tri,loudnorm=I=-16:TP=-1.5:LRA=11[out]"
                    )
                    cmd = [
                        "ffmpeg", "-y", "-v", "error", "-i", str(in_file),
                        "-filter_complex", af_complex, "-map", "[out]",
                        "-ar", "32000", "-ac", "2", "-b:a", "48k", str(out_path)
                    ]
                else:
                    cmd = [
                        "ffmpeg", "-y", "-v", "error", "-i", str(in_file),
                        "-af", "loudnorm=I=-16:TP=-1.5:LRA=11",
                        "-ar", "32000", "-ac", "2", "-b:a", "48k", str(out_path)
                    ]
                subprocess.run(cmd, check=True)
            print(f"OK   {out_path.relative_to(ROOT)} ({out_path.stat().st_size / 1024:.1f} KB)")
            return True
        except urllib.error.HTTPError as e:
            body = e.read().decode("utf-8", errors="ignore")[:240]
            last_err = f"HTTP {e.code}: {body}"
            print(f"WARN {model} failed for {out_path.name}: {last_err}")
        except Exception as e:
            last_err = str(e)[:240]
            print(f"WARN {model} failed for {out_path.name}: {last_err}")
        time.sleep(0.5)

    print(f"ERR  Could not generate {out_path.name}: {last_err}", file=sys.stderr)
    return False


def generate_atc(out_path, text, voice="Charon", style="Calm, crisp, professional air traffic controller voice over aviation VHF radio.", eq_filter="highpass=f=320,lowpass=f=2900,acompressor=threshold=-16dB:ratio=4,volume=1.2,silenceremove=start_periods=1:start_threshold=-40dB"):
    if out_path.exists() and out_path.stat().st_size > 2000:
        print(f"SKIP {out_path.relative_to(ROOT)} ({out_path.stat().st_size // 1024} KB cached)")
        return True

    models = ["gemini-3.8-flash-tts", "gemini-3.8-flash-lite-tts", "gemini-2.5-flash-preview-tts"]
    last_err = None
    for model in models:
        try:
            print(f"GEN_AUDIO {out_path.name} ({voice}) via {model} ...")
            part = {"text": text}
            if "3.8" in model:
                part["speechMetadata"] = {"style": style}
            payload = {
                "contents": [{"parts": [part]}],
                "generationConfig": {
                    "responseModalities": ["AUDIO"],
                    "speechConfig": {
                        "voiceConfig": {
                            "prebuiltVoiceConfig": {"voiceName": voice}
                        }
                    },
                },
            }
            res = post_json(f"{BASE_URL}/models/{model}:generateContent", payload, timeout=90)
            b64, mime = find_media_b64(res, "audio")
            if not b64:
                raise RuntimeError(f"No audio returned from {model} (keys={list(res.keys())})")
            raw = base64.b64decode(b64)
            is_wav = raw[:4] == b"RIFF" or "wav" in mime
            with tempfile.TemporaryDirectory() as td:
                in_file = Path(td) / ("atc.wav" if is_wav else "atc.pcm")
                in_file.write_bytes(raw)
                in_args = ["-i", str(in_file)] if is_wav else ["-f", "s16le", "-ar", "24000", "-ac", "1", "-i", str(in_file)]
                cmd = [
                    "ffmpeg", "-y", "-v", "error", *in_args,
                    "-af", eq_filter,
                    "-ar", "22050", "-ac", "1", "-b:a", "24k", str(out_path)
                ]
                subprocess.run(cmd, check=True)
            print(f"OK   {out_path.relative_to(ROOT)} ({out_path.stat().st_size / 1024:.1f} KB)")
            return True
        except urllib.error.HTTPError as e:
            body = e.read().decode("utf-8", errors="ignore")[:240]
            last_err = f"HTTP {e.code}: {body}"
            print(f"WARN {model} failed for {out_path.name}: {last_err}")
        except Exception as e:
            last_err = str(e)[:240]
            print(f"WARN {model} failed for {out_path.name}: {last_err}")
        time.sleep(0.5)

    print(f"ERR  Could not generate {out_path.name}: {last_err}", file=sys.stderr)
    return False


PRESET_LIST = [
    ("grand-canyon", "Grand Canyon, Arizona"),
    ("iowa-farmlands", "Heartland Farmlands, Iowa"),
    ("swiss-alps", "Matterhorn & Zermatt, Swiss Alps"),
    ("sf-bay", "Golden Gate & SF Bay, California"),
    ("yosemite", "Yosemite Valley, California"),
    ("mount-fuji", "Mount Fuji, Honshu, Japan"),
    ("denver-front-range", "Rocky Mtn Front Range, Colorado"),
    ("ksfo", "San Francisco Intl Runway 28R (KSFO)"),
    ("kase", "Aspen Pitkin County Runway 33 (KASE)"),
    ("kjfk", "JFK Intl Runway 31L (KJFK)"),
    ("manhattan", "Manhattan & NYC Harbor"),
]

TEXT_MODELS = ["gemini-3.8-flash", "gemini-3.7-flash", "gemini-3.5-flash", "gemini-4-carbon"]


def generate_briefings():
    if BRIEFINGS_PATH.exists() and BRIEFINGS_PATH.stat().st_size > 200:
        print(f"SKIP {BRIEFINGS_PATH.relative_to(ROOT)} ({BRIEFINGS_PATH.stat().st_size} B cached)")
        return True

    prompt = (
        "Return ONLY valid JSON mapping each location ID below to an object with keys: "
        '"callsign" (short ATC/ops facility name, max 18 chars), '
        '"freq" (realistic VHF frequency like "120.50"), '
        '"brief" (one crisp pilot briefing sentence, max 14 words), '
        '"tip" (short flight tip, max 9 words). Locations:\n'
        + "\n".join(f"- {k}: {v}" for k, v in PRESET_LIST)
    )
    last_err = None
    for model in TEXT_MODELS:
        try:
            print(f"GEN_JSON aiBriefings.json via {model} ...")
            res = post_json(
                f"{BASE_URL}/models/{model}:generateContent",
                {
                    "contents": [{"parts": [{"text": prompt}]}],
                    "generationConfig": {"responseMimeType": "application/json"},
                },
                timeout=60,
            )
            txt = res["candidates"][0]["content"]["parts"][0]["text"]
            data = json.loads(txt)
            missing = [k for k, _ in PRESET_LIST if k not in data]
            if missing:
                raise RuntimeError(f"Missing keys: {missing}")
            BRIEFINGS_PATH.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
            print(f"OK   {BRIEFINGS_PATH.relative_to(ROOT)} ({BRIEFINGS_PATH.stat().st_size} B)")
            return True
        except Exception as e:
            last_err = str(e)[:240]
            print(f"WARN {model} failed for briefings: {last_err}")
    print(f"ERR  Could not generate briefings: {last_err}", file=sys.stderr)
    return False


def generate_biomes():
    if BIOMES_PATH.exists() and BIOMES_PATH.stat().st_size > 400:
        print(f"SKIP {BIOMES_PATH.relative_to(ROOT)} ({BIOMES_PATH.stat().st_size} B cached)")
        return True

    prompt = (
        "Return ONLY valid JSON mapping each location ID below PLUS \"default\" to a realistic flight-simulator biome rendering profile object with exact keys:\n"
        '- "biomeType": one of "canyon", "farmland", "alpine", "coastal", "granite", "volcanic", "urban", "airport"\n'
        '- "snowLineM": number in meters (e.g. 2250 Swiss Alps, 2850 Mt Fuji, 2750 Aspen, 3200 Denver, 9999 Grand Canyon/SF/NYC/Iowa/KSFO/KJFK/default)\n'
        '- "cliffTint": [r, g, b] floats in 0.55..1.25 (e.g. warm red sandstone for Grand Canyon, cool grey granite for Yosemite/Alps, dark basalt for Mt Fuji)\n'
        '- "groundTint": [r, g, b] floats in 0.78..1.18\n'
        '- "rockColor": hex string "#rrggbb" for 3D boulders\n'
        '- "foliageTint": [r, g, b] floats in 0.75..1.20\n'
        '- "hazeColor": hex string "#rrggbb" for valley aerial perspective\n'
        '- "hazeScale": float in 0.4..1.4\n'
        '- "detailStrength": float in 0.55..1.05\n'
        '- "ambientSoundscape": one of "canyon_wind", "rural_meadow", "alpine_gust", "coastal_breeze", "urban_hum"\n\n'
        "Locations:\n"
        + "\n".join(f"- {k}: {v}" for k, v in PRESET_LIST)
        + "\n- default: Generic Earth Terrain"
    )
    last_err = None
    for model in TEXT_MODELS:
        try:
            print(f"GEN_JSON aiBiomes.json via {model} ...")
            res = post_json(
                f"{BASE_URL}/models/{model}:generateContent",
                {
                    "contents": [{"parts": [{"text": prompt}]}],
                    "generationConfig": {"responseMimeType": "application/json"},
                },
                timeout=90,
            )
            txt = res["candidates"][0]["content"]["parts"][0]["text"]
            data = json.loads(txt)
            required_ids = [k for k, _ in PRESET_LIST] + ["default"]
            missing = [k for k in required_ids if k not in data]
            if missing:
                raise RuntimeError(f"Missing biome keys: {missing}")
            # Clamp values to safe rendering ranges
            for k, b in data.items():
                b["snowLineM"] = max(500, min(9999, float(b.get("snowLineM", 3200))))
                b["cliffTint"] = [max(0.55, min(1.25, float(c))) for c in (b.get("cliffTint") or [1, 1, 1])[:3]]
                b["groundTint"] = [max(0.78, min(1.18, float(c))) for c in (b.get("groundTint") or [1, 1, 1])[:3]]
                b["foliageTint"] = [max(0.75, min(1.20, float(c))) for c in (b.get("foliageTint") or [1, 1, 1])[:3]]
                b["hazeScale"] = max(0.4, min(1.4, float(b.get("hazeScale", 0.75))))
                b["detailStrength"] = max(0.55, min(1.05, float(b.get("detailStrength", 0.85))))
            BIOMES_PATH.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
            print(f"OK   {BIOMES_PATH.relative_to(ROOT)} ({BIOMES_PATH.stat().st_size} B)")
            return True
        except Exception as e:
            last_err = str(e)[:240]
            print(f"WARN {model} failed for biomes: {last_err}")
    print(f"ERR  Could not generate biomes: {last_err}", file=sys.stderr)
    return False


def main():
    ok = True

    # A. Nano Banana 3 Textures & Sprite (regenerable on Paid Tier)
    ok &= generate_image(
        TEX_DIR / "facade-glass.webp",
        "Orthographic straight-on flat architectural texture of a modern Manhattan skyscraper glass curtain wall with dark steel mullions, subtle blue-grey reflections and varied office window interiors, perfectly grid-aligned, flat even diffuse lighting, seamless tileable texture, no perspective distortion, no sky.",
        512, 512, aspect_ratio="1:1", quality=76, seamless=True,
    )
    ok &= generate_image(
        TEX_DIR / "runway-asphalt.webp",
        "Top-down orthographic flat texture of a real airport asphalt runway oriented vertically from bottom to top, weathered dark charcoal tarmac, crisp white side edge stripes, dashed white centerline, white piano-key threshold bars near top and bottom ends, realistic dark rubber tire touchdown skid marks, flat even overcast lighting, no aircraft, no grass.",
        256, 1024, aspect_ratio="1:4", quality=76, crop_aspect=True,
    )
    ok &= generate_image(
        TEX_DIR / "cliff-rock.webp",
        "Seamless tileable top-down natural rock surface texture showing horizontal sedimentary sandstone and rugged granite strata with subtle cracks and mineral grain, neutral mid-tone grey-tan palette suitable for multiplicative color blending, flat diffuse lighting, no strong directional shadows.",
        512, 512, aspect_ratio="1:1", quality=74, seamless=True,
    )
    ok &= generate_image(
        TEX_DIR / "cloud-puff.webp",
        "Single isolated photorealistic sunlit white volumetric cumulus cloud puff seen from slightly above, soft wispy feathered edges fading smoothly to full transparency, warm bright sunlit top, soft cool grey underside, zero background, zero frame, centered with generous margin.",
        256, 256, aspect_ratio="1:1", quality=78, transparent=True,
    )
    # v4.0 Biome Landscape PBR Textures
    ok &= generate_image(
        TEX_DIR / "ground-biome.webp",
        "Seamless tileable top-down orthographic natural landscape micro-detail texture blending fine meadow grass tufts, forest canopy grain, earthy soil pebbles and subtle terrain texture, neutral mid-tone grey-green-ochre value suitable for multiplicative blending over satellite photography, completely flat even diffuse overcast lighting, zero shadows, zero text, zero borders.",
        512, 512, aspect_ratio="1:1", quality=72, seamless=True,
    )
    ok &= generate_image(
        TEX_DIR / "alpine-snow.webp",
        "Seamless tileable top-down orthographic alpine glacier snow and wind-sculpted sastrugi snowdrift surface texture, crisp white and very pale cool ice-blue micro ripples and subtle crystalline grain, flat even diffuse lighting, no dark shadows, no rocks, no borders.",
        512, 512, aspect_ratio="1:1", quality=70, seamless=True,
    )
    ok &= generate_image(
        TEX_DIR / "water-normal.webp",
        "Seamless tileable top-down grayscale heightfield of natural ocean water ripples and small wind waves, smooth continuous wave crests and troughs in balanced mid-grey, no foam, no borders, no perspective.",
        256, 256, aspect_ratio="1:1", quality=82, seamless=True,
    )
    ok &= generate_image(
        TEX_DIR / "foliage-canopy.webp",
        "Seamless tileable close-up natural forest conifer pine needles and dappled green woodland leaf foliage texture, deep natural forest greens with rich organic micro-detail, flat diffuse lighting, no sky, no borders.",
        256, 256, aspect_ratio="1:1", quality=74, seamless=True,
    )

    # 5 Hangar Showcase Cards
    cards = [
        ("drone", "Photorealistic cinematic shot of a sleek 5-inch carbon fiber FPV racing quadcopter drone with orange and teal propellers banking fast between sunlit glass Manhattan skyscrapers, crisp aviation photography, no text."),
        ("cropduster", "Photorealistic aviation photography of a yellow and navy Air Tractor AT-802 turboprop crop duster spraying fine mist low over golden Iowa farmland at golden hour, sharp detail, no text."),
        ("bushplane", "Photorealistic aviation photography of a white and crimson Cessna 182 high-wing bush plane flying over San Francisco Bay and the Golden Gate Bridge at golden hour, crisp detail, no text."),
        ("fighter", "Photorealistic aviation photography of a twin-tail stealth F-22 Raptor fighter jet with glowing blue-orange afterburners banking steeply through the red-rock Grand Canyon gorge, crisp detail, no text."),
        ("airliner", "Photorealistic aviation photography of a sleek white and cobalt-blue Boeing 737 twin-jet airliner climbing gracefully past snow-capped Swiss Alps peaks at golden hour, crisp detail, no text."),
    ]
    for cid, prompt in cards:
        ok &= generate_image(
            CARDS_DIR / f"{cid}.webp",
            prompt, 320, 180, aspect_ratio="16:9", quality=74, crop_aspect=True,
        )

    # B. Lyria 3 Adaptive Music Loops (Paid Tier auto-enables)
    ok &= generate_music(
        AUDIO_DIR / "theme-scenic.mp3",
        "A 30-second lush soaring cinematic flight soundtrack with warm sweeping strings, airy analog synth pads, and gentle rhythmic piano pulse at 92 BPM in D major, uplifting aviation wonder, steady ambient energy for seamless looping, purely instrumental, no vocals.",
    )
    ok &= generate_music(
        AUDIO_DIR / "theme-adrenaline.mp3",
        "A 30-second sleek high-energy hybrid electronic flight soundtrack with pulsing synth bassline, crisp driving percussion, and soaring arpeggios at 124 BPM in A minor, high-speed jet and FPV drone energy, steady groove for seamless looping, purely instrumental, no vocals.",
    )

    # C. Gemini TTS VHF ATC Callouts
    atc_clips = [
        ("atc-takeoff", "AeroEarth flight, wind calm, runway cleared for takeoff, fly runway heading."),
        ("atc-approach", "AeroEarth flight, runway in sight, cleared to land, check gear down and locked."),
        ("atc-touchdown", "Smooth touchdown, welcome down. Exit runway when able, contact ground."),
        ("atc-fpv", "FPV airlink locked, telemetry green, airspace clear for high-speed run."),
        ("atc-airborne", "AeroEarth flight, radar contact, cleared direct, enjoy the skies."),
        ("atc-gear", "Roger, gear down, three green, cleared to land."),
        ("atc-supersonic", "Mach one confirmed, sonic boom clear of airspace."),
    ]
    for key, line in atc_clips:
        ok &= generate_atc(AUDIO_DIR / f"{key}.mp3", line)

    # C2. Gemini TTS GPWS Cockpit Avionics Callouts
    gpws_style = "Firm, crisp, dry synthetic cockpit avionics GPWS voice alert, no emotion, concise."
    gpws_eq = "highpass=f=350,lowpass=f=3400,acompressor=threshold=-14dB:ratio=4,volume=1.25,silenceremove=start_periods=1:start_threshold=-40dB"
    gpws_clips = [
        ("gpws-500", "Five hundred."),
        ("gpws-100", "One hundred."),
        ("gpws-flare", "Fifty. Retard."),
        ("gpws-pullup", "Terrain! Terrain! Pull up!"),
        ("gpws-stall", "Stall! Stall! Push nose down."),
        ("gpws-gear", "Too low. Gear."),
    ]
    for key, line in gpws_clips:
        ok &= generate_atc(AUDIO_DIR / f"{key}.mp3", line, voice="Fenrir", style=gpws_style, eq_filter=gpws_eq)

    # D. Gemini Flash Flight Briefings & Biomes JSON
    ok &= generate_briefings()
    ok &= generate_biomes()

    # Write manifest dynamically so Paid Tier upgrades (e.g. Lyria MP3s) activate automatically
    manifest = {
        "hasMusicMp3": (AUDIO_DIR / "theme-scenic.mp3").exists() and (AUDIO_DIR / "theme-adrenaline.mp3").exists(),
        "hasAtcMp3": all((AUDIO_DIR / f"{k}.mp3").exists() for k, _ in atc_clips),
        "hasGpwsMp3": all((AUDIO_DIR / f"{k}.mp3").exists() for k, _ in gpws_clips),
        "hasTextures": all((TEX_DIR / f).exists() for f in ("facade-glass.webp", "runway-asphalt.webp", "cliff-rock.webp", "cloud-puff.webp")),
        "hasBiomeTextures": all((TEX_DIR / f).exists() for f in ("ground-biome.webp", "alpine-snow.webp", "water-normal.webp", "foliage-canopy.webp")),
        "hasCards": all((CARDS_DIR / f"{cid}.webp").exists() for cid, _ in cards),
    }
    manifest_path = ROOT / "src" / "data" / "aiManifest.json"
    manifest_path.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    print(f"OK   {manifest_path.relative_to(ROOT)} -> {manifest}")

    # Summary footprint
    total = sum(p.stat().st_size for p in PUB.rglob("*") if p.is_file())
    print(f"\nTOTAL public/ai-assets/: {total / 1024:.1f} KB")
    sys.exit(0 if ok else 2)


if __name__ == "__main__":
    main()
