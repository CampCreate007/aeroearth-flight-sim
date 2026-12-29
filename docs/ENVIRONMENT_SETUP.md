# AeroEarth Flight Simulator — Environment Setup

## Zero-Cost Toolchain
- Node.js 22+ & npm
- Three.js (`^0.188.0`)
- Vite 6 (`^6.4.1`) + `vite-plugin-singlefile` (`^2.3.4`)
- Vitest (`^3.2.4`)
- Google Drive CLI (`gdrive`) for persistent memory & release syncing
- **No paid API keys, billing accounts, or external SDKs required.**

## Local Commands

```bash
cd /home/antigravity/aeroearth-flight-sim

# Install dependencies
npm install --no-audit --no-fund

# Start dev server (reachable on local network)
npm run dev

# Run unit tests
npm test

# Build standard static dist/ bundle
npm run build

# Build standalone portable single-file HTML (dist-single/index.html)
npm run build:single

# Preview production build
npm run preview
```

## Google Drive Workspace Sync
The project persists memory, documentation, standalone HTML builds, and source archives in the `AeroEarth Flight Simulator` Drive folder so work can continue from any computer or phone session.

- Run `/home/antigravity/env-setup.sh` in new remote environments to restore dependencies and the local `aeroearth-dev` skill referencing Drive folder IDs.
