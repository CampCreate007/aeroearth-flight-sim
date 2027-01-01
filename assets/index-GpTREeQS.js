var wu=Object.defineProperty;var Tu=(i,t,e)=>t in i?wu(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var hi=(i,t,e)=>Tu(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const qo="188",Eu=0,Dl=1,Au=2,Dr=1,Ru=2,Ps=3,Ii=0,an=1,je=2,ls=0,Ns=1,Il=2,Nl=3,Fl=4,Cu=5,rs=100,Lu=101,Pu=102,Du=103,Iu=104,Nu=200,Fu=201,Uu=202,Ou=203,uh=204,dh=205,zu=206,Bu=207,ku=208,Gu=209,Hu=210,Vu=211,Wu=212,Xu=213,qu=214,ja=0,to=1,eo=2,Bs=3,no=4,io=5,so=6,ro=7,fh=0,Yu=1,$u=2,ni=0,ph=1,mh=2,gh=3,Yo=4,xh=5,vh=6,yh=7,_h=300,vi=301,Ni=302,Fs=303,Ir=304,ke=1e3,rn=1001,ao=1002,Ne=1003,fa=1004,Ul=1005,Ye=1006,Ku=1007,Fi=1008,un=1009,Mh=1010,Sh=1011,ks=1012,$o=1013,Xn=1014,mn=1015,qn=1016,Ko=1017,Zo=1018,ds=1020,bh=35902,wh=35899,Th=1021,Eh=1022,zn=1023,ai=1026,jn=1027,Jo=1028,Qo=1029,Ui=1030,jo=1031,tl=1033,Nr=33776,Fr=33777,Ur=33778,Or=33779,oo=35840,lo=35841,co=35842,ho=35843,uo=36196,fo=37492,po=37496,mo=37488,go=37489,kr=37490,xo=37491,vo=37808,yo=37809,_o=37810,Mo=37811,So=37812,bo=37813,wo=37814,To=37815,Eo=37816,Ao=37817,Ro=37818,Co=37819,Lo=37820,Po=37821,Do=36492,Io=36494,No=36495,Fo=36283,Uo=36284,Gr=36285,Oo=36286,Zu=3200,zo=0,Ju=1,gn="",ve="srgb",Hr="srgb-linear",Vr="linear",_e="srgb",pa=7680,Qu=519,ju=512,td=513,ed=514,Ah=515,nd=516,id=517,Rh=518,Ch=519,sd=35044,Ol="300 es",Cn=2e3,Gs=2001;function rd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Hs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ad(){const i=Hs("canvas");return i.style.display="block",i}const zl={};function Bl(...i){const t="THREE."+i.shift();console.log(t,...i)}function Lh(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Yt(...i){i=Lh(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function fe(...i){i=Lh(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ln(...i){const t=i.join(" ");t in zl||(zl[t]=!0,Yt(...i))}function od(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const ld={[ja]:ja,[eo]:so,[no]:no,[Bs]:io,[to]:to,[so]:eo,[ro]:ro,[io]:Bs};class zi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ma=Math.PI/180,Bo=180/Math.PI;function xs(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function cd(i,t){return(i%t+t)%t}function ga(i,t,e){return(1-e)*i+e*t}function ko(i){return Math.pow(2,Math.floor(Math.log2(i)))}function el(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=el(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ud(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=el(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const xl=class xl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};xl.prototype.isVector2=!0;let gt=xl;class Gn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],m=r[a+1],f=r[a+2],y=r[a+3];if(d!==y||l!==u||c!==m||h!==f){let p=l*u+c*m+h*f+d*y;p<0&&(u=-u,m=-m,f=-f,y=-y,p=-p);let g=1-o;if(p<.9995){const v=Math.acos(p),_=Math.sin(v);g=Math.sin(g*v)/_,o=Math.sin(o*v)/_,l=l*g+u*o,c=c*g+m*o,h=h*g+f*o,d=d*g+y*o}else{l=l*g+u*o,c=c*g+m*o,h=h*g+f*o,d=d*g+y*o;const v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],m=r[a+2],f=r[a+3];return t[e]=o*f+h*d+l*m-c*u,t[e+1]=l*f+h*u+c*d-o*m,t[e+2]=c*f+h*m+o*u-l*d,t[e+3]=h*f-o*d-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),m=l(s/2),f=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*m*f,this._y=c*m*d-u*h*f,this._z=c*h*f+u*m*d,this._w=c*h*d-u*m*f;break;case"YXZ":this._x=u*h*d+c*m*f,this._y=c*m*d-u*h*f,this._z=c*h*f-u*m*d,this._w=c*h*d+u*m*f;break;case"ZXY":this._x=u*h*d-c*m*f,this._y=c*m*d+u*h*f,this._z=c*h*f+u*m*d,this._w=c*h*d-u*m*f;break;case"ZYX":this._x=u*h*d-c*m*f,this._y=c*m*d+u*h*f,this._z=c*h*f-u*m*d,this._w=c*h*d+u*m*f;break;case"YZX":this._x=u*h*d+c*m*f,this._y=c*m*d+u*h*f,this._z=c*h*f-u*m*d,this._w=c*h*d-u*m*f;break;case"XZY":this._x=u*h*d-c*m*f,this._y=c*m*d-u*h*f,this._z=c*h*f+u*m*d,this._w=c*h*d+u*m*f;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){const m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>d){const m=2*Math.sqrt(1+n-o-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>d){const m=2*Math.sqrt(1+o-n-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const vl=class vl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xa.copy(this).projectOnVector(t),this.sub(xa)}reflect(t){return this.sub(xa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};vl.prototype.isVector3=!0;let C=vl;const xa=new C,kl=new Gn,yl=class yl{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],m=n[5],f=n[8],y=s[0],p=s[3],g=s[6],v=s[1],_=s[4],S=s[7],w=s[2],b=s[5],x=s[8];return r[0]=a*y+o*v+l*w,r[3]=a*p+o*_+l*b,r[6]=a*g+o*S+l*x,r[1]=c*y+h*v+d*w,r[4]=c*p+h*_+d*b,r[7]=c*g+h*S+d*x,r[2]=u*y+m*v+f*w,r[5]=u*p+m*_+f*b,r[8]=u*g+m*S+f*x,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,m=c*r-a*l,f=e*d+n*u+s*m;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/f;return t[0]=d*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=m*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ln("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(va.makeScale(t,e)),this}rotate(t){return Ln("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(va.makeRotation(-t)),this}translate(t,e){return Ln("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(va.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};yl.prototype.isMatrix3=!0;let Qt=yl;const va=new Qt,Gl=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hl=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dd(){const i={enabled:!0,workingColorSpace:Hr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_e&&(s.r=ii(s.r),s.g=ii(s.g),s.b=ii(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_e&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gn?Vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Hr]:{primaries:t,whitePoint:n,transfer:Vr,toXYZ:Gl,fromXYZ:Hl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ve},outputColorSpaceConfig:{drawingBufferColorSpace:ve}},[ve]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:Gl,fromXYZ:Hl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ve}}}),i}const he=dd();function ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Hi;class fd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Hi===void 0&&(Hi=Hs("canvas")),Hi.width=t.width,Hi.height=t.height;const s=Hi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Hi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Hs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ii(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ii(e[n]/255)*255):e[n]=ii(e[n]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let pd=0;class nl{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=xs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ya(s[a].image)):r.push(ya(s[a]))}else r=ya(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function ya(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}let md=0;const _a=new C;class Ge extends zi{constructor(t=Ge.DEFAULT_IMAGE,e=Ge.DEFAULT_MAPPING,n=rn,s=rn,r=Ye,a=Fi,o=zn,l=un,c=Ge.DEFAULT_ANISOTROPY,h=gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=xs(),this.name="",this.source=new nl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_a).x}get height(){return this.source.getSize(_a).y}get depth(){return this.source.getSize(_a).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_h)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ke:t.x=t.x-Math.floor(t.x);break;case rn:t.x=t.x<0?0:1;break;case ao:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ke:t.y=t.y-Math.floor(t.y);break;case rn:t.y=t.y<0?0:1;break;case ao:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=_h;Ge.DEFAULT_ANISOTROPY=1;const _l=class _l{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=ae(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],m=l[5],f=l[9],y=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(f-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(f+p)<.1&&Math.abs(c+m+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,S=(m+1)/2,w=(g+1)/2,b=(h+u)/4,x=(d+y)/4,M=(f+p)/4;return _>S&&_>w?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=b/n,r=x/n):S>w?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=b/s,r=M/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=M/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-f)*(p-f)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-f)/v,this.y=(d-y)/v,this.z=(u-h)/v,this.w=Math.acos((c+m+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};_l.prototype.isVector4=!0;let Ce=_l;class gd extends zi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ge({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new nl(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hn extends gd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ph extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class xd extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Jr=class Jr{constructor(t,e,n,s,r,a,o,l,c,h,d,u,m,f,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,m,f,y,p)}set(t,e,n,s,r,a,o,l,c,h,d,u,m,f,y,p){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=m,g[7]=f,g[11]=y,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jr().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/Vi.setFromMatrixColumn(t,0).length(),r=1/Vi.setFromMatrixColumn(t,1).length(),a=1/Vi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=a*h,m=a*d,f=o*h,y=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=m+f*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=f+m*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,m=l*d,f=c*h,y=c*d;e[0]=u+y*o,e[4]=f*o-m,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=m*o-f,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,m=l*d,f=c*h,y=c*d;e[0]=u-y*o,e[4]=-a*d,e[8]=f+m*o,e[1]=m+f*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,m=a*d,f=o*h,y=o*d;e[0]=l*h,e[4]=f*c-m,e[8]=u*c+y,e[1]=l*d,e[5]=y*c+u,e[9]=m*c-f,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,m=a*c,f=o*l,y=o*c;e[0]=l*h,e[4]=y-u*d,e[8]=f*d+m,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*d+f,e[10]=u-y*d}else if(t.order==="XZY"){const u=a*l,m=a*c,f=o*l,y=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+y,e[5]=a*h,e[9]=m*d-f,e[2]=f*d-m,e[6]=o*h,e[10]=y*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vd,t,yd)}lookAt(t,e,n){const s=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),ui.crossVectors(n,ln),ui.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),ui.crossVectors(n,ln)),ui.normalize(),tr.crossVectors(ln,ui),s[0]=ui.x,s[4]=tr.x,s[8]=ln.x,s[1]=ui.y,s[5]=tr.y,s[9]=ln.y,s[2]=ui.z,s[6]=tr.z,s[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],m=n[13],f=n[2],y=n[6],p=n[10],g=n[14],v=n[3],_=n[7],S=n[11],w=n[15],b=s[0],x=s[4],M=s[8],A=s[12],T=s[1],P=s[5],F=s[9],N=s[13],z=s[2],I=s[6],H=s[10],L=s[14],B=s[3],O=s[7],q=s[11],Q=s[15];return r[0]=a*b+o*T+l*z+c*B,r[4]=a*x+o*P+l*I+c*O,r[8]=a*M+o*F+l*H+c*q,r[12]=a*A+o*N+l*L+c*Q,r[1]=h*b+d*T+u*z+m*B,r[5]=h*x+d*P+u*I+m*O,r[9]=h*M+d*F+u*H+m*q,r[13]=h*A+d*N+u*L+m*Q,r[2]=f*b+y*T+p*z+g*B,r[6]=f*x+y*P+p*I+g*O,r[10]=f*M+y*F+p*H+g*q,r[14]=f*A+y*N+p*L+g*Q,r[3]=v*b+_*T+S*z+w*B,r[7]=v*x+_*P+S*I+w*O,r[11]=v*M+_*F+S*H+w*q,r[15]=v*A+_*N+S*L+w*Q,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],m=t[14],f=t[3],y=t[7],p=t[11],g=t[15],v=l*m-c*u,_=o*m-c*d,S=o*u-l*d,w=a*m-c*h,b=a*u-l*h,x=a*d-o*h;return e*(y*v-p*_+g*S)-n*(f*v-p*w+g*b)+s*(f*_-y*w+g*x)-r*(f*S-y*b+p*x)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],m=t[11],f=t[12],y=t[13],p=t[14],g=t[15],v=e*o-n*a,_=e*l-s*a,S=e*c-r*a,w=n*l-s*o,b=n*c-r*o,x=s*c-r*l,M=h*y-d*f,A=h*p-u*f,T=h*g-m*f,P=d*p-u*y,F=d*g-m*y,N=u*g-m*p,z=v*N-_*F+S*P+w*T-b*A+x*M;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/z;return t[0]=(o*N-l*F+c*P)*I,t[1]=(s*F-n*N-r*P)*I,t[2]=(y*x-p*b+g*w)*I,t[3]=(u*b-d*x-m*w)*I,t[4]=(l*T-a*N-c*A)*I,t[5]=(e*N-s*T+r*A)*I,t[6]=(p*S-f*x-g*_)*I,t[7]=(h*x-u*S+m*_)*I,t[8]=(a*F-o*T+c*M)*I,t[9]=(n*T-e*F-r*M)*I,t[10]=(f*b-y*S+g*v)*I,t[11]=(d*S-h*b-m*v)*I,t[12]=(o*A-a*P-l*M)*I,t[13]=(e*P-n*A+s*M)*I,t[14]=(y*_-f*w-p*v)*I,t[15]=(h*w-d*_+u*v)*I,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,m=r*h,f=r*d,y=a*h,p=a*d,g=o*d,v=l*c,_=l*h,S=l*d,w=n.x,b=n.y,x=n.z;return s[0]=(1-(y+g))*w,s[1]=(m+S)*w,s[2]=(f-_)*w,s[3]=0,s[4]=(m-S)*b,s[5]=(1-(u+g))*b,s[6]=(p+v)*b,s[7]=0,s[8]=(f+_)*x,s[9]=(p-v)*x,s[10]=(1-(u+y))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Vi.set(s[0],s[1],s[2]).length();const o=Vi.set(s[4],s[5],s[6]).length(),l=Vi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),bn.copy(this);const c=1/a,h=1/o,d=1/l;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=d,bn.elements[9]*=d,bn.elements[10]*=d,e.setFromRotationMatrix(bn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Cn,l=!1){const c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),m=(n+s)/(n-s);let f,y;if(l)f=r/(a-r),y=a*r/(a-r);else if(o===Cn)f=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Gs)f=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Cn,l=!1){const c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),m=-(n+s)/(n-s);let f,y;if(l)f=1/(a-r),y=a/(a-r);else if(o===Cn)f=-2/(a-r),y=-(a+r)/(a-r);else if(o===Gs)f=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=f,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Jr.prototype.isMatrix4=!0;let me=Jr;const Vi=new C,bn=new me,vd=new C(0,0,0),yd=new C(1,1,1),ui=new C,tr=new C,ln=new C,Vl=new me,Wl=new Gn;class yi{constructor(t=0,e=0,n=0,s=yi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wl.setFromEuler(this),this.setFromQuaternion(Wl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}yi.DEFAULT_ORDER="XYZ";class Dh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let _d=0;const Xl=new C,Wi=new Gn,$n=new me,er=new C,bs=new C,Md=new C,Sd=new Gn,ql=new C(1,0,0),Yl=new C(0,1,0),$l=new C(0,0,1),Kl={type:"added"},bd={type:"removed"},Xi={type:"childadded",child:null},Ma={type:"childremoved",child:null};let Sa=!0,ba=!0;class He extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=He.DEFAULT_UP.clone();const t=new C,e=new yi,n=new Gn,s=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new Qt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=Sa,this.matrixWorldAutoUpdate=ba,this.matrixWorldNeedsUpdate=!1,this.layers=new Dh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wi.setFromAxisAngle(t,e),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(t,e){return Wi.setFromAxisAngle(t,e),this.quaternion.premultiply(Wi),this}rotateX(t){return this.rotateOnAxis(ql,t)}rotateY(t){return this.rotateOnAxis(Yl,t)}rotateZ(t){return this.rotateOnAxis($l,t)}translateOnAxis(t,e){return Xl.copy(t).applyQuaternion(this.quaternion),this.position.add(Xl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ql,t)}translateY(t){return this.translateOnAxis(Yl,t)}translateZ(t){return this.translateOnAxis($l,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?er.copy(t):er.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(bs,er,this.up):$n.lookAt(er,bs,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),Wi.setFromRotationMatrix($n),this.quaternion.premultiply(Wi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kl),Xi.child=t,this.dispatchEvent(Xi),Xi.child=null):fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bd),Ma.child=t,this.dispatchEvent(Ma),Ma.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$n.multiply(t.parent.matrixWorld)),t.applyMatrix4($n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kl),Xi.child=t,this.dispatchEvent(Xi),Xi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,t,Md),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,Sd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),m=a(t.animations),f=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),f.length>0&&(n.nodes=f)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ln('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sa}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ln('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sa=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ln('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ba}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ln('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ba=t}}He.DEFAULT_UP=new C(0,1,0);class Zt extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}}const wd={type:"move"};class wa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const y of t.hand.values()){const p=e.getJointPose(y,n),g=this._getHandJoint(c,y);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),m=.02,f=.005;c.inputState.pinching&&u>m+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Zt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Ih={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wn={h:0,s:0,l:0},bi={h:0,s:0,l:0};function Ta(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Pt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=he.workingColorSpace){if(t=cd(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ta(a,r,t+1/3),this.g=Ta(a,r,t),this.b=Ta(a,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=ve){function n(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ve){const n=Ih[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ii(t.r),this.g=ii(t.g),this.b=ii(t.b),this}copyLinearToSRGB(t){return this.r=cs(t.r),this.g=cs(t.g),this.b=cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ve){return he.workingToColorSpace(Je.copy(this),t),Math.round(ae(Je.r*255,0,255))*65536+Math.round(ae(Je.g*255,0,255))*256+Math.round(ae(Je.b*255,0,255))}getHexString(t=ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(Je.copy(this),e);const n=Je.r,s=Je.g,r=Je.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=ve){he.workingToColorSpace(Je.copy(this),t);const e=Je.r,n=Je.g,s=Je.b;return t!==ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(wn),this.setHSL(wn.h+t,wn.s+e,wn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(wn),t.getHSL(bi),wn.s===0&&(wn.h=bi.h),bi.s===0&&(bi.h=wn.h);const n=ga(wn.h,bi.h,e),s=ga(wn.s,bi.s,e),r=ga(wn.l,bi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Je=new Pt;Pt.NAMES=Ih;class il{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pt(t),this.density=e}clone(){return new il(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Td extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Tn=new C,Kn=new C,Ea=new C,Zn=new C,qi=new C,Yi=new C,Zl=new C,Aa=new C,Ra=new C,Ca=new C,La=new Ce,Pa=new Ce,Da=new Ce;class gi{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Tn.subVectors(t,e),s.cross(Tn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Tn.subVectors(s,e),Kn.subVectors(n,e),Ea.subVectors(t,e);const a=Tn.dot(Tn),o=Tn.dot(Kn),l=Tn.dot(Ea),c=Kn.dot(Kn),h=Kn.dot(Ea),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,m=(c*l-o*h)*u,f=(a*h-o*l)*u;return r.set(1-m-f,f,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zn.x),l.addScaledVector(a,Zn.y),l.addScaledVector(o,Zn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return La.setScalar(0),Pa.setScalar(0),Da.setScalar(0),La.fromBufferAttribute(t,e),Pa.fromBufferAttribute(t,n),Da.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(La,r.x),a.addScaledVector(Pa,r.y),a.addScaledVector(Da,r.z),a}static isFrontFacing(t,e,n,s){return Tn.subVectors(n,e),Kn.subVectors(t,e),Tn.cross(Kn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),Tn.cross(Kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return gi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return gi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return gi.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return gi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return gi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;qi.subVectors(s,n),Yi.subVectors(r,n),Aa.subVectors(t,n);const l=qi.dot(Aa),c=Yi.dot(Aa);if(l<=0&&c<=0)return e.copy(n);Ra.subVectors(t,s);const h=qi.dot(Ra),d=Yi.dot(Ra);if(h>=0&&d<=h)return e.copy(s);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(qi,a);Ca.subVectors(t,r);const m=qi.dot(Ca),f=Yi.dot(Ca);if(f>=0&&m<=f)return e.copy(r);const y=m*c-l*f;if(y<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(n).addScaledVector(Yi,o);const p=h*f-m*d;if(p<=0&&d-h>=0&&m-f>=0)return Zl.subVectors(r,s),o=(d-h)/(d-h+(m-f)),e.copy(s).addScaledVector(Zl,o);const g=1/(p+y+u);return a=y*g,o=u*g,e.copy(n).addScaledVector(qi,a).addScaledVector(Yi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Bi{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(En.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(En.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=En.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,En):En.fromBufferAttribute(r,a),En.applyMatrix4(t.matrixWorld),this.expandByPoint(En);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),nr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),nr.copy(n.boundingBox)),nr.applyMatrix4(t.matrixWorld),this.union(nr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,En),En.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ws),ir.subVectors(this.max,ws),$i.subVectors(t.a,ws),Ki.subVectors(t.b,ws),Zi.subVectors(t.c,ws),!Ia(Ed,$i,Ki,Zi,ir)))return!1;di.subVectors(Ki,$i),fi.subVectors(Zi,Ki),wi.subVectors($i,Zi);let e=[0,-di.z,di.y,0,-fi.z,fi.y,0,-wi.z,wi.y,di.z,0,-di.x,fi.z,0,-fi.x,wi.z,0,-wi.x,-di.y,di.x,0,-fi.y,fi.x,0,-wi.y,wi.x,0];return Ia(e,$i,Ki,Zi,ir)?(sr.crossVectors(di,fi),e=[sr.x,sr.y,sr.z],Ia(e,$i,Ki,Zi,ir)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,En).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(En).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Jn=[new C,new C,new C,new C,new C,new C,new C,new C],En=new C,nr=new Bi,$i=new C,Ki=new C,Zi=new C,di=new C,fi=new C,wi=new C,ws=new C,ir=new C,sr=new C,Ti=new C,Ed=[1,0,0,0,1,0,0,0,1];function Ia(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ti.fromArray(i,r);const o=s.x*Math.abs(Ti.x)+s.y*Math.abs(Ti.y)+s.z*Math.abs(Ti.z),l=t.dot(Ti),c=e.dot(Ti),h=n.dot(Ti);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Ue=new C,rr=new gt;let Ad=0;class Ae extends zi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ad++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sd,this.updateRanges=[],this.gpuType=mn,this.version=0,this._normalizationScale=t!==void 0?el(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)rr.fromBufferAttribute(this,e),rr.applyMatrix3(t),this.setXY(e,rr.x,rr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):hd(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):ud(t,this.array)}}class Nh extends Ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Fh extends Ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ee extends Ae{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Rd=new Bi,Ts=new C,Na=new C;class ki{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Rd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ts.subVectors(t,this.center);const e=Ts.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ts,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Na.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ts.copy(t.center).add(Na)),this.expandByPoint(Ts.copy(t.center).sub(Na))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Cd=0;const fn=new me,Fa=new He,Ji=new C,cn=new Bi,Es=new Bi,Dn=new C,ar=new C,or=new C;class ye extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rd(t)?Fh:Nh)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return fn.makeRotationFromQuaternion(t),this.applyMatrix4(fn),this}rotateX(t){return fn.makeRotationX(t),this.applyMatrix4(fn),this}rotateY(t){return fn.makeRotationY(t),this.applyMatrix4(fn),this}rotateZ(t){return fn.makeRotationZ(t),this.applyMatrix4(fn),this}translate(t,e,n){return fn.makeTranslation(t,e,n),this.applyMatrix4(fn),this}scale(t,e,n){return fn.makeScale(t,e,n),this.applyMatrix4(fn),this}lookAt(t){return Fa.lookAt(t),Fa.updateMatrix(),this.applyMatrix4(Fa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ji).negate(),this.translate(Ji.x,Ji.y,Ji.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ee(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(ar.addVectors(this.boundingBox.min,cn.min),or.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(ar),this.boundingBox.expandByPoint(or)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){const n=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Es.setFromBufferAttribute(o),this.morphTargetsRelative?(ar.addVectors(cn.min,Es.min),or.addVectors(cn.max,Es.max),cn.expandByPoint(ar),cn.expandByPoint(or)):(cn.expandByPoint(Es.min),cn.expandByPoint(Es.max))}cn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Dn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Dn));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Dn.fromBufferAttribute(o,c),l&&(Ji.fromBufferAttribute(t,c),Dn.add(Ji)),s=Math.max(s,n.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ae(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)o[A]=new C,l[A]=new C;const h=new C,d=new C,u=new C,m=new gt,f=new gt,y=new gt,p=new C,g=new C;function v(A,T,P){c[A]=c[T]=c[P]=1,h.fromBufferAttribute(n,A),d.fromBufferAttribute(n,T),u.fromBufferAttribute(n,P),m.fromBufferAttribute(r,A),f.fromBufferAttribute(r,T),y.fromBufferAttribute(r,P),d.sub(h),u.sub(h),f.sub(m),y.sub(m);const F=1/(f.x*y.y-y.x*f.y);isFinite(F)&&(p.copy(d).multiplyScalar(y.y).addScaledVector(u,-f.y).multiplyScalar(F),g.copy(u).multiplyScalar(f.x).addScaledVector(d,-y.x).multiplyScalar(F),o[A].add(p),o[T].add(p),o[P].add(p),l[A].add(g),l[T].add(g),l[P].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let A=0,T=_.length;A<T;++A){const P=_[A],F=P.start,N=P.count;for(let z=F,I=Math.min(t.count,F+N);z<I;z+=3)v(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const S=new C,w=new C,b=new C,x=new C;function M(A){b.fromBufferAttribute(s,A),x.copy(b);const T=o[A];S.copy(T),S.sub(b.multiplyScalar(b.dot(T))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),w.crossVectors(x,T);const F=w.dot(l[A])<0?-1:1;a.setXYZW(A,S.x,S.y,S.z,F)}for(let A=0,T=n.count;A<T;++A)c[A]&&M(A);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);const s=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,d=new C;if(t)for(let u=0,m=t.count;u<m;u+=3){const f=t.getX(u+0),y=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Dn.fromBufferAttribute(t,e),Dn.normalize(),t.setXYZ(e,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let m=0,f=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?m=l[y]*o.data.stride+o.offset:m=l[y]*h;for(let g=0;g<h;g++)u[f++]=c[m++]}return new Ae(u,h,d)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ye,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],m=t(u,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const m=c[d];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,m=d.length;u<m;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ua=new C,Ld=new C,Pd=new Qt;class mi{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ua.subVectors(n,e).cross(Ld.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(Ua),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Pd.getNormalMatrix(t),s=this.coplanarPoint(Ua).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Dd=0;class Gi extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=xs(),this.name="",this.type="Material",this.blending=Ns,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uh,this.blendDst=dh,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pa,this.stencilZFail=pa,this.stencilZPass=pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Pt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new mi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Qn=new C,Oa=new C,lr=new C,cr=new C;class sl{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qn.copy(this.origin).addScaledVector(this.direction,e),Qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Oa.copy(t).add(e).multiplyScalar(.5),lr.copy(e).sub(t).normalize(),cr.copy(this.origin).sub(Oa);const r=t.distanceTo(e)*.5,a=-this.direction.dot(lr),o=cr.dot(this.direction),l=-cr.dot(lr),c=cr.lengthSq(),h=Math.abs(1-a*a);let d,u,m,f;if(h>0)if(d=a*l-o,u=a*o-l,f=r*h,d>=0)if(u>=-f)if(u<=f){const y=1/h;d*=y,u*=y,m=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;else u<=-f?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+u*(u+2*l)+c):u<=f?(d=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Oa).addScaledVector(lr,u),m}intersectSphere(t,e){if(t.radius<0)return null;Qn.subVectors(t.center,this.origin);const n=Qn.dot(this.direction),s=Qn.dot(Qn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Qn)!==null}intersectTriangle(t,e,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,m=t.z-a.z,f=e.x-a.x,y=e.y-a.y,p=e.z-a.z,g=n.x-a.x,v=n.y-a.y,_=n.z-a.z,S=Math.abs(l),w=Math.abs(c),b=Math.abs(h);let x,M,A,T,P,F,N,z,I,H,L,B;if(S>=w&&S>=b?(A=l,F=d,I=f,B=g,l>=0?(x=c,M=h,T=u,P=m,N=y,z=p,H=v,L=_):(x=h,M=c,T=m,P=u,N=p,z=y,H=_,L=v)):w>=b?(A=c,F=u,I=y,B=v,c>=0?(x=h,M=l,T=m,P=d,N=p,z=f,H=_,L=g):(x=l,M=h,T=d,P=m,N=f,z=p,H=g,L=_)):(A=h,F=m,I=p,B=_,h>=0?(x=l,M=c,T=d,P=u,N=f,z=y,H=g,L=v):(x=c,M=l,T=u,P=d,N=y,z=f,H=v,L=g)),A===0)return null;const O=x/A,q=M/A,Q=1/A,it=T-O*F,yt=P-q*F,V=N-O*I,ht=z-q*I,pt=H-O*B,At=L-q*B,st=pt*ht-At*V,Lt=it*At-yt*pt,oe=V*yt-ht*it;if(s){if(st<0||Lt<0||oe<0)return null}else if((st<0||Lt<0||oe<0)&&(st>0||Lt>0||oe>0))return null;const It=st+Lt+oe;if(It===0)return null;const Bt=Q*(st*F+Lt*I+oe*B);return(It>0?Bt<0:Bt>0)?null:this.at(Bt/It,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ee extends Gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Jl=new me,Ei=new sl,hr=new ki,Ql=new C,ur=new C,dr=new C,fr=new C,jl=new C,tc=new C,ec=new C,pr=new gt,mr=new gt,gr=new gt,za=new Ce,xr=new Ce,nc=new C,vr=new C;class K extends He{constructor(t=new ye,e=new Ee){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(a&&l){xr.setScalar(0);for(let c=0,h=a.length;c<h;c++){const d=l[c];d!==0&&(za.fromBufferAttribute(a[c],e),o?xr.addScaledVector(za,d):xr.addScaledVector(za.sub(n),d))}n.add(xr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere),hr.applyMatrix4(r),Ei.copy(t.ray).recast(t.near),!(hr.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(hr,Ql)===null||Ei.origin.distanceToSquared(Ql)>(t.far-t.near)**2))&&(Jl.copy(r).invert(),Ei.copy(t.ray).applyMatrix4(Jl),!(n.boundingBox!==null&&Ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ei)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,y=u.length;f<y;f++){const p=u[f],g=a[p.materialIndex],v=Math.max(p.start,m.start),_=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let S=v,w=_;S<w;S+=3){const b=o.getX(S),x=o.getX(S+1),M=o.getX(S+2);s=yr(this,g,t,n,c,h,d,b,x,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const f=Math.max(0,m.start),y=Math.min(o.count,m.start+m.count);for(let p=f,g=y;p<g;p+=3){const v=o.getX(p),_=o.getX(p+1),S=o.getX(p+2);s=yr(this,a,t,n,c,h,d,v,_,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,y=u.length;f<y;f++){const p=u[f],g=a[p.materialIndex],v=Math.max(p.start,m.start),_=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let S=v,w=_;S<w;S+=3){const b=S,x=S+1,M=S+2;s=yr(this,g,t,n,c,h,d,b,x,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const f=Math.max(0,m.start),y=Math.min(l.count,m.start+m.count);for(let p=f,g=y;p<g;p+=3){const v=p,_=p+1,S=p+2;s=yr(this,a,t,n,c,h,d,v,_,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function Id(i,t,e,n,s,r,a,o){let l;if(t.side===an?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ii,o),l===null)return null;vr.copy(o),vr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(vr);return c<e.near||c>e.far?null:{distance:c,point:vr.clone(),object:i}}function yr(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ur),i.getVertexAttribute("position",l,dr),i.getVertexAttribute("position",c,fr);const h=Id(i,t,e,n,ur,dr,fr,nc);if(h){const d=new C;gi.getBarycoord(nc,ur,dr,fr,d),s&&(i.getVertexAttribute("uv",o,pr),i.getVertexAttribute("uv",l,mr),i.getVertexAttribute("uv",c,gr),h.uv=new gt().addScaledVector(pr,d.x).addScaledVector(mr,d.y).addScaledVector(gr,d.z)),r&&(i.getVertexAttribute("uv1",o,pr),i.getVertexAttribute("uv1",l,mr),i.getVertexAttribute("uv1",c,gr),h.uv1=new gt().addScaledVector(pr,d.x).addScaledVector(mr,d.y).addScaledVector(gr,d.z)),a&&(i.getVertexAttribute("normal",o,jl),i.getVertexAttribute("normal",l,tc),i.getVertexAttribute("normal",c,ec),h.normal=new C().addScaledVector(jl,d.x).addScaledVector(tc,d.y).addScaledVector(ec,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new C,materialIndex:0};gi.getNormal(ur,dr,fr,u.normal),h.face=u,h.barycoord=d}return h}class Qr extends Ge{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ne,h=Ne,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ic extends Ae{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Qi=new me,sc=new me,_r=[],rc=new Bi,Nd=new me,As=new K,Rs=new ki;class as extends K{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ic(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Nd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qi),rc.copy(t.boundingBox).applyMatrix4(Qi),this.boundingBox.union(rc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qi),Rs.copy(t.boundingSphere).applyMatrix4(Qi),this.boundingSphere.union(Rs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(As.geometry=this.geometry,As.material=this.material,As.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rs.copy(this.boundingSphere),Rs.applyMatrix4(n),t.ray.intersectsSphere(Rs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qi),sc.multiplyMatrices(n,Qi),As.matrixWorld=sc,As.raycast(t,_r);for(let a=0,o=_r.length;a<o;a++){const l=_r[a];l.instanceId=r,l.object=this,e.push(l)}_r.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ic(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qr(new Float32Array(s*this.count),s,this.count,Jo,mn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Ai=new ki,Fd=new gt(.5,.5),Mr=new C;class Vs{constructor(t=new mi,e=new mi,n=new mi,s=new mi,r=new mi,a=new mi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Cn,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],m=r[7],f=r[8],y=r[9],p=r[10],g=r[11],v=r[12],_=r[13],S=r[14],w=r[15];if(s[0].setComponents(c-a,m-h,g-f,w-v).normalize(),s[1].setComponents(c+a,m+h,g+f,w+v).normalize(),s[2].setComponents(c+o,m+d,g+y,w+_).normalize(),s[3].setComponents(c-o,m-d,g-y,w-_).normalize(),n)s[4].setComponents(l,u,p,S).normalize(),s[5].setComponents(c-l,m-u,g-p,w-S).normalize();else if(s[4].setComponents(c-l,m-u,g-p,w-S).normalize(),e===Cn)s[5].setComponents(c+l,m+u,g+p,w+S).normalize();else if(e===Gs)s[5].setComponents(l,u,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(t){Ai.center.set(0,0,0);const e=Fd.distanceTo(t.center);return Ai.radius=.7071067811865476+e,Ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Mr.x=s.normal.x>0?t.max.x:t.min.x,Mr.y=s.normal.y>0?t.max.y:t.min.y,Mr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Mr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const ac=new me;class rl{constructor(){this.coordinateSystem=Cn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];ac.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Vs),n[s].setFromProjectionMatrix(ac,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Vs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new rl().copy(this)}}class Go extends Gi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Wr=new C,Xr=new C,oc=new me,Cs=new sl,Sr=new ki,Ba=new C,lc=new C;class Uh extends He{constructor(t=new ye,e=new Go){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Wr.fromBufferAttribute(e,s-1),Xr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Wr.distanceTo(Xr);t.setAttribute("lineDistance",new ee(n,1))}else Yt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sr.copy(n.boundingSphere),Sr.applyMatrix4(s),Sr.radius+=r,t.ray.intersectsSphere(Sr)===!1)return;oc.copy(s).invert(),Cs.copy(t.ray).applyMatrix4(oc);const o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const m=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let y=m,p=f-1;y<p;y+=c){const g=h.getX(y),v=h.getX(y+1),_=br(this,t,Cs,l,g,v,y);_&&e.push(_)}if(this.isLineLoop){const y=h.getX(f-1),p=h.getX(m),g=br(this,t,Cs,l,y,p,f-1);g&&e.push(g)}}else{const m=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let y=m,p=f-1;y<p;y+=c){const g=br(this,t,Cs,l,y,y+1,y);g&&e.push(g)}if(this.isLineLoop){const y=br(this,t,Cs,l,f-1,m,f-1);y&&e.push(y)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function br(i,t,e,n,s,r,a){const o=i.geometry.attributes.position;if(Wr.fromBufferAttribute(o,s),Xr.fromBufferAttribute(o,r),e.distanceSqToSegment(Wr,Xr,Ba,lc)>n)return;Ba.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Ba);if(!(c<t.near||c>t.far))return{distance:c,point:lc.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const cc=new C,hc=new C;class Ud extends Uh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)cc.fromBufferAttribute(e,s),hc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+cc.distanceTo(hc);t.setAttribute("lineDistance",new ee(n,1))}else Yt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class al extends Gi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const uc=new me,Ho=new sl,wr=new ki,Tr=new C;class Oh extends He{constructor(t=new ye,e=new al){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wr.copy(n.boundingSphere),wr.applyMatrix4(s),wr.radius+=r,t.ray.intersectsSphere(wr)===!1)return;uc.copy(s).invert(),Ho.copy(t.ray).applyMatrix4(uc);const o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let f=u,y=m;f<y;f++){const p=c.getX(f);Tr.fromBufferAttribute(d,p),dc(Tr,p,l,s,t,e,this)}}else{const u=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let f=u,y=m;f<y;f++)Tr.fromBufferAttribute(d,f),dc(Tr,f,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function dc(i,t,e,n,s,r,a){const o=Ho.distanceSqToPoint(i);if(o<e){const l=new C;Ho.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class zh extends Ge{constructor(t=[],e=vi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class _n extends Ge{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class fs extends Ge{constructor(t,e,n=Xn,s,r,a,o=Ne,l=Ne,c,h=ai,d=1){if(h!==ai&&h!==jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new nl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Bh extends fs{constructor(t,e=Xn,n=vi,s,r,a=Ne,o=Ne,l,c=ai){const h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class kh extends Ge{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class re extends ye{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,m=0;f("z","y","x",-1,-1,n,e,t,a,r,0),f("z","y","x",1,-1,n,e,-t,a,r,1),f("x","z","y",1,1,t,n,e,s,a,2),f("x","z","y",1,-1,t,n,-e,s,a,3),f("x","y","z",1,-1,t,e,n,s,r,4),f("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(d,2));function f(y,p,g,v,_,S,w,b,x,M,A){const T=S/x,P=w/M,F=S/2,N=w/2,z=b/2,I=x+1,H=M+1;let L=0,B=0;const O=new C;for(let q=0;q<H;q++){const Q=q*P-N;for(let it=0;it<I;it++){const yt=it*T-F;O[y]=yt*v,O[p]=Q*_,O[g]=z,c.push(O.x,O.y,O.z),O[y]=0,O[p]=0,O[g]=b>0?1:-1,h.push(O.x,O.y,O.z),d.push(it/x),d.push(1-q/M),L+=1}}for(let q=0;q<M;q++)for(let Q=0;Q<x;Q++){const it=u+Q+I*q,yt=u+Q+I*(q+1),V=u+(Q+1)+I*(q+1),ht=u+(Q+1)+I*q;l.push(it,yt,ht),l.push(yt,V,ht),B+=6}o.addGroup(m,B,A),m+=B,u+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new re(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class oi extends ye{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new C,h=new gt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const m=n+d/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(o,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oi(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class pe extends ye{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],m=[];let f=0;const y=[],p=n/2;let g=0;v(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ee(d,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(m,2));function v(){const S=new C,w=new C;let b=0;const x=(e-t)/n;for(let M=0;M<=r;M++){const A=[],T=M/r,P=T*(e-t)+t;for(let F=0;F<=s;F++){const N=F/s,z=N*l+o,I=Math.sin(z),H=Math.cos(z);w.x=P*I,w.y=-T*n+p,w.z=P*H,d.push(w.x,w.y,w.z),S.set(I,x,H).normalize(),u.push(S.x,S.y,S.z),m.push(N,1-T),A.push(f++)}y.push(A)}for(let M=0;M<s;M++)for(let A=0;A<r;A++){const T=y[A][M],P=y[A+1][M],F=y[A+1][M+1],N=y[A][M+1];(t>0||A!==0)&&(h.push(T,P,N),b+=3),(e>0||A!==r-1)&&(h.push(P,F,N),b+=3)}c.addGroup(g,b,0),g+=b}function _(S){const w=f,b=new gt,x=new C;let M=0;const A=S===!0?t:e,T=S===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,p*T,0),u.push(0,T,0),m.push(.5,.5),f++;const P=f;for(let F=0;F<=s;F++){const z=F/s*l+o,I=Math.cos(z),H=Math.sin(z);x.x=A*H,x.y=p*T,x.z=A*I,d.push(x.x,x.y,x.z),u.push(0,T,0),b.x=I*.5+.5,b.y=H*.5*T+.5,m.push(b.x,b.y),f++}for(let F=0;F<s;F++){const N=w+F,z=P+F;S===!0?h.push(z,z+1,N):h.push(z+1,z,N),M+=3}c.addGroup(g,M,S===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class dn extends pe{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new dn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class jr extends ye{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const _=new C,S=new C,w=new C;for(let b=0;b<e.length;b+=3)m(e[b+0],_),m(e[b+1],S),m(e[b+2],w),l(_,S,w,v)}function l(v,_,S,w){const b=w+1,x=[];for(let M=0;M<=b;M++){x[M]=[];const A=v.clone().lerp(S,M/b),T=_.clone().lerp(S,M/b),P=b-M;for(let F=0;F<=P;F++)F===0&&M===b?x[M][F]=A:x[M][F]=A.clone().lerp(T,F/P)}for(let M=0;M<b;M++)for(let A=0;A<2*(b-M)-1;A++){const T=Math.floor(A/2);A%2===0?(u(x[M][T+1]),u(x[M+1][T]),u(x[M][T])):(u(x[M][T+1]),u(x[M+1][T+1]),u(x[M+1][T]))}}function c(v){const _=new C;for(let S=0;S<r.length;S+=3)_.x=r[S+0],_.y=r[S+1],_.z=r[S+2],_.normalize().multiplyScalar(v),r[S+0]=_.x,r[S+1]=_.y,r[S+2]=_.z}function h(){const v=new C;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];const S=p(v)/2/Math.PI+.5,w=g(v)/Math.PI+.5;a.push(S,1-w)}f(),d()}function d(){for(let v=0;v<a.length;v+=6){const _=a[v+0],S=a[v+2],w=a[v+4],b=Math.max(_,S,w),x=Math.min(_,S,w);b>.9&&x<.1&&(_<.2&&(a[v+0]+=1),S<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function m(v,_){const S=v*3;_.x=t[S+0],_.y=t[S+1],_.z=t[S+2]}function f(){const v=new C,_=new C,S=new C,w=new C,b=new gt,x=new gt,M=new gt;for(let A=0,T=0;A<r.length;A+=9,T+=6){v.set(r[A+0],r[A+1],r[A+2]),_.set(r[A+3],r[A+4],r[A+5]),S.set(r[A+6],r[A+7],r[A+8]),b.set(a[T+0],a[T+1]),x.set(a[T+2],a[T+3]),M.set(a[T+4],a[T+5]),w.copy(v).add(_).add(S).divideScalar(3);const P=p(w);y(b,T+0,v,P),y(x,T+2,_,P),y(M,T+4,S,P)}}function y(v,_,S,w){w<0&&v.x===1&&(a[_]=v.x-1),S.x===0&&S.z===0&&(a[_]=w/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jr(t.vertices,t.indices,t.radius,t.detail)}}class ol extends jr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ol(t.radius,t.detail)}}class Yn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],u=n[s+1]-h,m=(a-h)/u;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new gt:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new C,s=[],r=[],a=[],o=new C,l=new me;for(let m=0;m<=t;m++){const f=m/t;s[m]=this.getTangentAt(f,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();const f=Math.acos(ae(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,f))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(ae(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let f=1;f<=t;f++)r[f].applyMatrix4(l.makeRotationAxis(s[f],m*f)),a[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class ll extends Yn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new gt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,m=c-this.aY;l=u*h-m*d+this.aX,c=u*d+m*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Od extends ll{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function cl(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,m*=h,s(a,o,u,m)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const fc=new C,pc=new C,ka=new cl,Ga=new cl,Ha=new cl;class hl extends Yn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new C){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(pc.subVectors(s[0],s[1]).add(s[0]),c=pc);const d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(fc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=fc),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let f=Math.pow(c.distanceToSquared(d),m),y=Math.pow(d.distanceToSquared(u),m),p=Math.pow(u.distanceToSquared(h),m);y<1e-4&&(y=1),f<1e-4&&(f=y),p<1e-4&&(p=y),ka.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,f,y,p),Ga.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,f,y,p),Ha.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,f,y,p)}else this.curveType==="catmullrom"&&(ka.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Ga.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Ha.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(ka.calc(l),Ga.calc(l),Ha.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function mc(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function zd(i,t){const e=1-i;return e*e*t}function Bd(i,t){return 2*(1-i)*i*t}function kd(i,t){return i*i*t}function Us(i,t,e,n){return zd(i,t)+Bd(i,e)+kd(i,n)}function Gd(i,t){const e=1-i;return e*e*e*t}function Hd(i,t){const e=1-i;return 3*e*e*i*t}function Vd(i,t){return 3*(1-i)*i*i*t}function Wd(i,t){return i*i*i*t}function Os(i,t,e,n,s){return Gd(i,t)+Hd(i,e)+Vd(i,n)+Wd(i,s)}class Gh extends Yn{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Os(t,s.x,r.x,a.x,o.x),Os(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Xd extends Yn{constructor(t=new C,e=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new C){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Os(t,s.x,r.x,a.x,o.x),Os(t,s.y,r.y,a.y,o.y),Os(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Hh extends Yn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qd extends Yn{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vh extends Yn{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Us(t,s.x,r.x,a.x),Us(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wh extends Yn{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Us(t,s.x,r.x,a.x),Us(t,s.y,r.y,a.y),Us(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xh extends Yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(mc(o,l.x,c.x,h.x,d.x),mc(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new gt().fromArray(s))}return this}}var qr=Object.freeze({__proto__:null,ArcCurve:Od,CatmullRomCurve3:hl,CubicBezierCurve:Gh,CubicBezierCurve3:Xd,EllipseCurve:ll,LineCurve:Hh,LineCurve3:qd,QuadraticBezierCurve:Vh,QuadraticBezierCurve3:Wh,SplineCurve:Xh});class Yd extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new qr[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class gc extends Yd{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Hh(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Vh(this.currentPoint.clone(),new gt(t,e),new gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new Gh(this.currentPoint.clone(),new gt(t,e),new gt(n,s),new gt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Xh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new ll(t,e,n,s,r,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class qh extends gc{constructor(t){super(t),this.uuid=xs(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new gc().fromJSON(s))}return this}}function $d(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Yh(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=jd(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){const m=i[u],f=i[u+1];m<o&&(o=m),f<l&&(l=f),m>h&&(h=m),f>d&&(d=f)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Ws(r,a,e,o,l,c,0),a}function Yh(i,t,e,n,s){let r;if(s===uf(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=xc(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=xc(a/n|0,i[a],i[a+1],r);return r&&ps(r,r.next)&&(qs(r),r=r.next),r}function Oi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ps(e,e.next)||Pe(e.prev,e,e.next)===0)){if(qs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ws(i,t,e,n,s,r,a){if(!i)return;!a&&r&&rf(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Zd(i,n,s,r):Kd(i)){t.push(l.i,i.i,c.i),qs(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Jd(Oi(i),t),Ws(i,t,e,n,s,r,2)):a===2&&Qd(i,t,e,n,s,r):Ws(Oi(i),t,e,n,s,r,1);break}}}function Kd(i){const t=i.prev,e=i,n=i.next;if(Pe(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),m=Math.max(o,l,c);let f=n.next;for(;f!==t;){if(f.x>=h&&f.x<=u&&f.y>=d&&f.y<=m&&Ds(s,o,r,l,a,c,f.x,f.y)&&Pe(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Zd(i,t,e,n){const s=i.prev,r=i,a=i.next;if(Pe(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,m=Math.min(o,l,c),f=Math.min(h,d,u),y=Math.max(o,l,c),p=Math.max(h,d,u),g=Vo(m,f,t,e,n),v=Vo(y,p,t,e,n);let _=i.prevZ,S=i.nextZ;for(;_&&_.z>=g&&S&&S.z<=v;){if(_.x>=m&&_.x<=y&&_.y>=f&&_.y<=p&&_!==s&&_!==a&&Ds(o,h,l,d,c,u,_.x,_.y)&&Pe(_.prev,_,_.next)>=0||(_=_.prevZ,S.x>=m&&S.x<=y&&S.y>=f&&S.y<=p&&S!==s&&S!==a&&Ds(o,h,l,d,c,u,S.x,S.y)&&Pe(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;_&&_.z>=g;){if(_.x>=m&&_.x<=y&&_.y>=f&&_.y<=p&&_!==s&&_!==a&&Ds(o,h,l,d,c,u,_.x,_.y)&&Pe(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;S&&S.z<=v;){if(S.x>=m&&S.x<=y&&S.y>=f&&S.y<=p&&S!==s&&S!==a&&Ds(o,h,l,d,c,u,S.x,S.y)&&Pe(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Jd(i,t){let e=i;do{const n=e.prev,s=e.next.next;!ps(n,s)&&Kh(n,e,e.next,s)&&Xs(n,s)&&Xs(s,n)&&(t.push(n.i,e.i,s.i),qs(e),qs(e.next),e=i=s),e=e.next}while(e!==i);return Oi(e)}function Qd(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&lf(a,o)){let l=Zh(a,o);a=Oi(a,a.next),l=Oi(l,l.next),Ws(a,t,e,n,s,r,0),Ws(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function jd(i,t,e,n){const s=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Yh(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(of(c))}s.sort(tf);for(let r=0;r<s.length;r++)e=ef(s[r],e);return e}function tf(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function ef(i,t){const e=nf(i,t);if(!e)return t;const n=Zh(e,i);return Oi(n,n.next),Oi(e,e.next)}function nf(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,a;if(ps(i,e))return e;do{if(ps(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&$h(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const d=Math.abs(s-e.y)/(n-e.x);Xs(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&sf(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function sf(i,t){return Pe(i.prev,i,t.prev)<0&&Pe(t.next,i,i.next)<0}function rf(i,t,e,n){let s=i;do s.z===0&&(s.z=Vo(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,af(s)}function af(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Vo(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function of(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function $h(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ds(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&$h(i,t,e,n,s,r,a,o)}function lf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!cf(i,t)&&(Xs(i,t)&&Xs(t,i)&&hf(i,t)&&(Pe(i.prev,i,t.prev)||Pe(i,t.prev,t))||ps(i,t)&&Pe(i.prev,i,i.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ps(i,t){return i.x===t.x&&i.y===t.y}function Kh(i,t,e,n){const s=Ar(Pe(i,t,e)),r=Ar(Pe(i,t,n)),a=Ar(Pe(e,n,i)),o=Ar(Pe(e,n,t));return!!(s!==r&&a!==o||s===0&&Er(i,e,t)||r===0&&Er(i,n,t)||a===0&&Er(e,i,n)||o===0&&Er(e,t,n))}function Er(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ar(i){return i>0?1:i<0?-1:0}function cf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Kh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Xs(i,t){return Pe(i.prev,i,i.next)<0?Pe(i,t,i.next)>=0&&Pe(i,i.prev,t)>=0:Pe(i,t,i.prev)<0||Pe(i,i.next,t)<0}function hf(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Zh(i,t){const e=Wo(i.i,i.x,i.y),n=Wo(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function xc(i,t,e,n){const s=Wo(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function qs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Wo(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function uf(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class df{static triangulate(t,e,n=2){return $d(t,e,n)}}class xi{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return xi.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];vc(t),yc(n,t);let a=t.length;e.forEach(vc);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,yc(n,e[l]);const o=df.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function vc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function yc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class ul extends ye{constructor(t=new qh([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new ee(s,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:m-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:ff;let _,S=!1,w,b,x,M;if(g){_=g.getSpacedPoints(h),S=!0,u=!1;const $=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,$),b=new C,x=new C,M=new C}u||(p=0,m=0,f=0,y=0);const A=o.extractPoints(c);let T=A.shape;const P=A.holes;!xi.isClockWise(T)&&(T=T.reverse());for(let $=0,at=P.length;$<at;$++){const et=P[$];xi.isClockWise(et)&&(P[$]=et.reverse())}function N($){const et=10000000000000001e-36;let ft=$[0];for(let rt=1;rt<=$.length;rt++){const Ct=rt%$.length,ut=$[Ct],zt=ut.x-ft.x,Vt=ut.y-ft.y,Kt=zt*zt+Vt*Vt,k=Math.max(Math.abs(ut.x),Math.abs(ut.y),Math.abs(ft.x),Math.abs(ft.y)),Se=et*k*k;if(Kt<=Se){$.splice(Ct,1),rt--;continue}ft=ut}}N(T),P.forEach(N);const z=P.length,I=T;for(let $=0;$<z;$++){const at=P[$];T=T.concat(at)}function H($,at,et){return at||fe("ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(at,et)}const L=T.length;function B($,at,et){let ft,rt,Ct;const ut=$.x-at.x,zt=$.y-at.y,Vt=et.x-$.x,Kt=et.y-$.y,k=ut*ut+zt*zt,Se=ut*Kt-zt*Vt;if(Math.abs(Se)>Number.EPSILON){const Jt=Math.sqrt(k),jt=Math.sqrt(Vt*Vt+Kt*Kt),dt=at.x-zt/Jt,be=at.y+ut/Jt,Gt=et.x-Kt/jt,Wt=et.y+Vt/jt,D=((Gt-dt)*Kt-(Wt-be)*Vt)/(ut*Kt-zt*Vt);ft=dt+ut*D-$.x,rt=be+zt*D-$.y;const E=ft*ft+rt*rt;if(E<=2)return new gt(ft,rt);Ct=Math.sqrt(E/2)}else{let Jt=!1;ut>Number.EPSILON?Vt>Number.EPSILON&&(Jt=!0):ut<-Number.EPSILON?Vt<-Number.EPSILON&&(Jt=!0):Math.sign(zt)===Math.sign(Kt)&&(Jt=!0),Jt?(ft=-zt,rt=ut,Ct=Math.sqrt(k)):(ft=ut,rt=zt,Ct=Math.sqrt(k/2))}return new gt(ft/Ct,rt/Ct)}const O=[];for(let $=0,at=I.length,et=at-1,ft=$+1;$<at;$++,et++,ft++)et===at&&(et=0),ft===at&&(ft=0),O[$]=B(I[$],I[et],I[ft]);const q=[];let Q,it=O.concat();for(let $=0,at=z;$<at;$++){const et=P[$];Q=[];for(let ft=0,rt=et.length,Ct=rt-1,ut=ft+1;ft<rt;ft++,Ct++,ut++)Ct===rt&&(Ct=0),ut===rt&&(ut=0),Q[ft]=B(et[ft],et[Ct],et[ut]);q.push(Q),it=it.concat(Q)}let yt;if(p===0)yt=xi.triangulateShape(I,P);else{const $=[],at=[];for(let et=0;et<p;et++){const ft=et/p,rt=m*Math.cos(ft*Math.PI/2),Ct=f*Math.sin(ft*Math.PI/2)+y;for(let ut=0,zt=I.length;ut<zt;ut++){const Vt=H(I[ut],O[ut],Ct);Lt(Vt.x,Vt.y,-rt),ft===0&&$.push(Vt)}for(let ut=0,zt=z;ut<zt;ut++){const Vt=P[ut];Q=q[ut];const Kt=[];for(let k=0,Se=Vt.length;k<Se;k++){const Jt=H(Vt[k],Q[k],Ct);Lt(Jt.x,Jt.y,-rt),ft===0&&Kt.push(Jt)}ft===0&&at.push(Kt)}}yt=xi.triangulateShape($,at)}const V=yt.length,ht=f+y;for(let $=0;$<L;$++){const at=u?H(T[$],it[$],ht):T[$];S?(x.copy(w.normals[0]).multiplyScalar(at.x),b.copy(w.binormals[0]).multiplyScalar(at.y),M.copy(_[0]).add(x).add(b),Lt(M.x,M.y,M.z)):Lt(at.x,at.y,0)}for(let $=1;$<=h;$++)for(let at=0;at<L;at++){const et=u?H(T[at],it[at],ht):T[at];S?(x.copy(w.normals[$]).multiplyScalar(et.x),b.copy(w.binormals[$]).multiplyScalar(et.y),M.copy(_[$]).add(x).add(b),Lt(M.x,M.y,M.z)):Lt(et.x,et.y,d/h*$)}for(let $=p-1;$>=0;$--){const at=$/p,et=m*Math.cos(at*Math.PI/2),ft=f*Math.sin(at*Math.PI/2)+y;for(let rt=0,Ct=I.length;rt<Ct;rt++){const ut=H(I[rt],O[rt],ft);Lt(ut.x,ut.y,d+et)}for(let rt=0,Ct=P.length;rt<Ct;rt++){const ut=P[rt];Q=q[rt];for(let zt=0,Vt=ut.length;zt<Vt;zt++){const Kt=H(ut[zt],Q[zt],ft);S?Lt(Kt.x,Kt.y+_[h-1].y,_[h-1].x+et):Lt(Kt.x,Kt.y,d+et)}}}pt(),At();function pt(){const $=s.length/3;if(u){let at=0,et=L*at;for(let ft=0;ft<V;ft++){const rt=yt[ft];oe(rt[2]+et,rt[1]+et,rt[0]+et)}at=h+p*2,et=L*at;for(let ft=0;ft<V;ft++){const rt=yt[ft];oe(rt[0]+et,rt[1]+et,rt[2]+et)}}else{for(let at=0;at<V;at++){const et=yt[at];oe(et[2],et[1],et[0])}for(let at=0;at<V;at++){const et=yt[at];oe(et[0]+L*h,et[1]+L*h,et[2]+L*h)}}n.addGroup($,s.length/3-$,0)}function At(){const $=s.length/3;let at=0;st(I,at),at+=I.length;for(let et=0,ft=P.length;et<ft;et++){const rt=P[et];st(rt,at),at+=rt.length}n.addGroup($,s.length/3-$,1)}function st($,at){let et=$.length;for(;--et>=0;){const ft=et;let rt=et-1;rt<0&&(rt=$.length-1);for(let Ct=0,ut=h+p*2;Ct<ut;Ct++){const zt=L*Ct,Vt=L*(Ct+1),Kt=at+ft+zt,k=at+rt+zt,Se=at+rt+Vt,Jt=at+ft+Vt;It(Kt,k,Se,Jt)}}}function Lt($,at,et){l.push($),l.push(at),l.push(et)}function oe($,at,et){Bt($),Bt(at),Bt(et);const ft=s.length/3,rt=v.generateTopUV(n,s,ft-3,ft-2,ft-1);Ht(rt[0]),Ht(rt[1]),Ht(rt[2])}function It($,at,et,ft){Bt($),Bt(at),Bt(ft),Bt(at),Bt(et),Bt(ft);const rt=s.length/3,Ct=v.generateSideWallUV(n,s,rt-6,rt-3,rt-2,rt-1);Ht(Ct[0]),Ht(Ct[1]),Ht(Ct[3]),Ht(Ct[1]),Ht(Ct[2]),Ht(Ct[3])}function Bt($){s.push(l[$*3+0]),s.push(l[$*3+1]),s.push(l[$*3+2])}function Ht($){r.push($.x),r.push($.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return pf(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new qr[s.type]().fromJSON(s)),new ul(n,t.options)}}const ff={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new gt(r,a),new gt(o,l),new gt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],m=t[s*3+1],f=t[s*3+2],y=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new gt(a,1-l),new gt(c,1-d),new gt(u,1-f),new gt(y,1-g)]:[new gt(o,1-l),new gt(h,1-d),new gt(m,1-f),new gt(p,1-g)]}};function pf(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class os extends jr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new os(t.radius,t.detail)}}class ze extends ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,m=[],f=[],y=[],p=[];for(let g=0;g<h;g++){const v=g*u-a;for(let _=0;_<c;_++){const S=_*d-r;f.push(S,-v,0),y.push(0,0,1),p.push(_/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){const _=v+c*g,S=v+c*(g+1),w=v+1+c*(g+1),b=v+1+c*g;m.push(_,S,b),m.push(S,w,b)}this.setIndex(m),this.setAttribute("position",new ee(f,3)),this.setAttribute("normal",new ee(y,3)),this.setAttribute("uv",new ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ze(t.width,t.height,t.widthSegments,t.heightSegments)}}class Be extends ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new C,u=new C,m=[],f=[],y=[],p=[];for(let g=0;g<=n;g++){const v=[],_=g/n,S=a+_*o,w=t*Math.cos(S),b=Math.sqrt(t*t-w*w);let x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){const A=M/e,T=s+A*r;d.x=-b*Math.cos(T),d.y=w,d.z=b*Math.sin(T),f.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),p.push(A+x,1-_),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){const _=h[g][v+1],S=h[g][v],w=h[g+1][v],b=h[g+1][v+1];(g!==0||a>0)&&m.push(_,S,b),(g!==n-1||l<Math.PI)&&m.push(S,w,b)}this.setIndex(m),this.setAttribute("position",new ee(f,3)),this.setAttribute("normal",new ee(y,3)),this.setAttribute("uv",new ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Be(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ks extends ye{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],h=[],d=[],u=new C,m=new C,f=new C;for(let y=0;y<=n;y++){const p=a+y/n*o;for(let g=0;g<=s;g++){const v=g/s*r;m.x=(t+e*Math.cos(p))*Math.cos(v),m.y=(t+e*Math.cos(p))*Math.sin(v),m.z=e*Math.sin(p),c.push(m.x,m.y,m.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),f.subVectors(m,u).normalize(),h.push(f.x,f.y,f.z),d.push(g/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let p=1;p<=s;p++){const g=(s+1)*y+p-1,v=(s+1)*(y-1)+p-1,_=(s+1)*(y-1)+p,S=(s+1)*y+p;l.push(g,v,S),l.push(v,_,S)}this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ks(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class ta extends ye{constructor(t=new Wh(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new C,l=new C,c=new gt;let h=new C;const d=[],u=[],m=[],f=[];y(),this.setIndex(f),this.setAttribute("position",new ee(d,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(m,2));function y(){for(let _=0;_<e;_++)p(_);p(r===!1?e:0),v(),g()}function p(_){h=t.getPointAt(_/e,h);const S=a.normals[_],w=a.binormals[_];for(let b=0;b<=s;b++){const x=b/s*Math.PI*2,M=Math.sin(x),A=-Math.cos(x);l.x=A*S.x+M*w.x,l.y=A*S.y+M*w.y,l.z=A*S.z+M*w.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function g(){for(let _=1;_<=e;_++)for(let S=1;S<=s;S++){const w=(s+1)*(_-1)+(S-1),b=(s+1)*_+(S-1),x=(s+1)*_+S,M=(s+1)*(_-1)+S;f.push(w,b,M),f.push(b,x,M)}}function v(){for(let _=0;_<=e;_++)for(let S=0;S<=s;S++)c.x=_/e,c.y=S/s,m.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ta(new qr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function ms(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(_c(s))s.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(_c(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function nn(i){const t={};for(let e=0;e<i.length;e++){const n=ms(i[e]);for(const s in n)t[s]=n[s]}return t}function _c(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function mf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Jh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}const gf={clone:ms,merge:nn};var xf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class li extends Gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xf,this.fragmentShader=vf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ms(t.uniforms),this.uniformsGroups=mf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Pt().setHex(s.value);break;case"v2":this.uniforms[n].value=new gt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new C().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ce().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new me().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class yf extends li{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class on extends Gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zo,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ea extends on{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new gt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Pt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ae(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ln('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ln('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class _f extends Gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Mf extends Gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Va={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Mc(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Mc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Mc(i){try{const t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class Sf{constructor(t,e,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){const m=c[d],f=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const bf=new Sf;class dl{constructor(t){this.manager=t!==void 0?t:bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}dl.DEFAULT_MATERIAL_NAME="__DEFAULT";const ji=new WeakMap;class wf extends dl{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Va.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=ji.get(a);d===void 0&&(d=[],ji.set(a,d)),d.push({onLoad:e,onError:s})}return a}const o=Hs("img");function l(){h(),e&&e(this);const d=ji.get(this)||[];for(let u=0;u<d.length;u++){const m=d[u];m.onLoad&&m.onLoad(this)}ji.delete(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),Va.remove(`image:${t}`);const u=ji.get(this)||[];for(let m=0;m<u.length;m++){const f=u[m];f.onError&&f.onError(d)}ji.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Va.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}}class Yr extends dl{constructor(t){super(t)}load(t,e,n,s){const r=new Ge,a=new wf(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Qh extends He{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Tf extends Qh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Wa=new me,Sc=new C,bc=new C;class Ef{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=un,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vs,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Sc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sc),bc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Wa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Wa,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Gs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Wa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Rr=new C,Cr=new Gn,In=new C;class jh extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Rr,Cr,In),In.x===1&&In.y===1&&In.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rr,Cr,In.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Rr,Cr,In),In.x===1&&In.y===1&&In.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rr,Cr,In.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const pi=new C,wc=new gt,Tc=new gt;class An extends jh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Bo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ma*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bo*2*Math.atan(Math.tan(ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(pi.x,pi.y).multiplyScalar(-t/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-t/pi.z)}getViewSize(t,e){return this.getViewBounds(t,wc,Tc),e.subVectors(Tc,wc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ma*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class tu extends jh{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Af extends Ef{constructor(){super(new tu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class eu extends Qh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.shadow=new Af}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const ts=-90,es=1;class fl extends He{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new An(ts,es,t,e);s.layers=this.layers,this.add(s);const r=new An(ts,es,t,e);r.layers=this.layers,this.add(r);const a=new An(ts,es,t,e);a.layers=this.layers,this.add(a);const o=new An(ts,es,t,e);o.layers=this.layers,this.add(o);const l=new An(ts,es,t,e);l.layers=this.layers,this.add(l);const c=new An(ts,es,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;const y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,m),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}}class Rf extends An{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function Ec(i,t,e,n){const s=Cf(n);switch(e){case Th:return i*t;case Jo:return i*t/s.components*s.byteLength;case Qo:return i*t/s.components*s.byteLength;case Ui:return i*t*2/s.components*s.byteLength;case jo:return i*t*2/s.components*s.byteLength;case Eh:return i*t*3/s.components*s.byteLength;case zn:return i*t*4/s.components*s.byteLength;case tl:return i*t*4/s.components*s.byteLength;case Nr:case Fr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ur:case Or:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lo:case ho:return Math.max(i,16)*Math.max(t,8)/4;case oo:case co:return Math.max(i,8)*Math.max(t,8)/2;case uo:case fo:case mo:case go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case po:case kr:case xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case _o:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case So:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case bo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case wo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case To:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ro:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Co:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Lo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Po:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Do:case Io:case No:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Fo:case Uo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Gr:case Oo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cf(i){switch(i){case un:case Mh:return{byteLength:1,components:1};case ks:case Sh:case qn:return{byteLength:2,components:1};case Ko:case Zo:return{byteLength:2,components:4};case Xn:case $o:case mn:return{byteLength:4,components:1};case bh:case wh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qo}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qo);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function nu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Lf(i){const t=new WeakMap;function e(l,c){const h=l.array,d=l.usage,u=h.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,h,d),l.onUploadCallback();let f;if(h instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=i.HALF_FLOAT;else if(h instanceof Uint16Array)f=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=i.SHORT;else if(h instanceof Uint32Array)f=i.UNSIGNED_INT;else if(h instanceof Int32Array)f=i.INT;else if(h instanceof Int8Array)f=i.BYTE;else if(h instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){const d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let m=0;for(let f=1;f<u.length;f++){const y=u[m],p=u[f];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++m,u[m]=p)}u.length=m+1;for(let f=0,y=u.length;f<y;f++){const p=u[f];i.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Pf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Df=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,If=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ff=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Uf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Of=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,zf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,kf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Wf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Xf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,tp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,ep=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,np=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ip=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ap="gl_FragColor = linearToOutputTexel( gl_FragColor );",op=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,cp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,hp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,up=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,vp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_p=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Sp=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,bp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ep=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ap=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Rp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Cp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Pp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Ip=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Np=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Up=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Op=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,kp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wp=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Yp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$p=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Kp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,t0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,n0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,i0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,s0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,a0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,l0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,h0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,u0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,f0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,p0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,m0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,g0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,v0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,y0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,_0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,M0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,w0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,T0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,C0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const L0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,O0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,z0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,B0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,V0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,W0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,X0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,q0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Y0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,K0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Z0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,J0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Q0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,j0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,em=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,im=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,rm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,am=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,om=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,lm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,cm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,se={alphahash_fragment:Pf,alphahash_pars_fragment:Df,alphamap_fragment:If,alphamap_pars_fragment:Nf,alphatest_fragment:Ff,alphatest_pars_fragment:Uf,aomap_fragment:Of,aomap_pars_fragment:zf,batching_pars_vertex:Bf,batching_vertex:kf,begin_vertex:Gf,beginnormal_vertex:Hf,bsdfs:Vf,iridescence_fragment:Wf,bumpmap_pars_fragment:Xf,clipping_planes_fragment:qf,clipping_planes_pars_fragment:Yf,clipping_planes_pars_vertex:$f,clipping_planes_vertex:Kf,color_fragment:Zf,color_pars_fragment:Jf,color_pars_vertex:Qf,color_vertex:jf,common:tp,defaultnormal_vertex:ep,displacementmap_pars_vertex:np,displacementmap_vertex:ip,emissivemap_fragment:sp,emissivemap_pars_fragment:rp,colorspace_fragment:ap,colorspace_pars_fragment:op,envmap_fragment:lp,envmap_common_pars_fragment:cp,envmap_pars_fragment:hp,envmap_pars_vertex:up,envmap_physical_pars_fragment:Sp,envmap_vertex:dp,fog_vertex:fp,fog_pars_vertex:pp,fog_fragment:mp,fog_pars_fragment:gp,gradientmap_pars_fragment:xp,lightmap_pars_fragment:vp,lights_lambert_fragment:yp,lights_lambert_pars_fragment:_p,lights_pars_begin:Mp,lights_toon_fragment:bp,lights_toon_pars_fragment:wp,lights_phong_fragment:Tp,lights_phong_pars_fragment:Ep,lights_physical_fragment:Ap,lights_physical_pars_fragment:Rp,lights_fragment_begin:Cp,lights_fragment_maps:Lp,lights_fragment_end:Pp,lightprobes_pars_fragment:Dp,logdepthbuf_fragment:Ip,logdepthbuf_pars_fragment:Np,logdepthbuf_pars_vertex:Fp,logdepthbuf_vertex:Up,map_fragment:Op,map_pars_fragment:zp,map_particle_fragment:Bp,map_particle_pars_fragment:kp,metalnessmap_fragment:Gp,metalnessmap_pars_fragment:Hp,morphinstance_vertex:Vp,morphcolor_vertex:Wp,morphnormal_vertex:Xp,morphtarget_pars_vertex:qp,morphtarget_vertex:Yp,normal_fragment_begin:$p,normal_fragment_maps:Kp,normal_pars_fragment:Zp,normal_pars_vertex:Jp,normal_vertex:Qp,normalmap_pars_fragment:jp,clearcoat_normal_fragment_begin:t0,clearcoat_normal_fragment_maps:e0,clearcoat_pars_fragment:n0,iridescence_pars_fragment:i0,opaque_fragment:s0,packing:r0,premultiplied_alpha_fragment:a0,project_vertex:o0,dithering_fragment:l0,dithering_pars_fragment:c0,roughnessmap_fragment:h0,roughnessmap_pars_fragment:u0,shadowmap_pars_fragment:d0,shadowmap_pars_vertex:f0,shadowmap_vertex:p0,shadowmask_pars_fragment:m0,skinbase_vertex:g0,skinning_pars_vertex:x0,skinning_vertex:v0,skinnormal_vertex:y0,specularmap_fragment:_0,specularmap_pars_fragment:M0,tonemapping_fragment:S0,tonemapping_pars_fragment:b0,transmission_fragment:w0,transmission_pars_fragment:T0,uv_pars_fragment:E0,uv_pars_vertex:A0,uv_vertex:R0,worldpos_vertex:C0,background_vert:L0,background_frag:P0,backgroundCube_vert:D0,backgroundCube_frag:I0,cube_vert:N0,cube_frag:F0,depth_vert:U0,depth_frag:O0,distance_vert:z0,distance_frag:B0,equirect_vert:k0,equirect_frag:G0,linedashed_vert:H0,linedashed_frag:V0,meshbasic_vert:W0,meshbasic_frag:X0,meshlambert_vert:q0,meshlambert_frag:Y0,meshmatcap_vert:$0,meshmatcap_frag:K0,meshnormal_vert:Z0,meshnormal_frag:J0,meshphong_vert:Q0,meshphong_frag:j0,meshphysical_vert:tm,meshphysical_frag:em,meshtoon_vert:nm,meshtoon_frag:im,points_vert:sm,points_frag:rm,shadow_vert:am,shadow_frag:om,sprite_vert:lm,sprite_frag:cm};class pl extends Hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new zh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new re(5,5,5),r=new li({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:ls});r.uniforms.tEquirect.value=e;const a=new K(s,r),o=e.minFilter;return e.minFilter===Fi&&(e.minFilter=Ye),new fl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class iu{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new fl(1,10,null),this._boxMesh=new K(new re(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===vi||t.mapping===Ni?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ac(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ac(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function $r(i,t,e){return new pl(i,{minFilter:Fi,generateMipmaps:t,type:qn,colorSpace:Hr,depthBuffer:e})}function vs(i,t,e){return new li({name:i,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:an,blending:ls,depthTest:!1,depthWrite:!1})}function Ac(i){return vs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Rc(i){return vs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const hm=256,Cc=256,um=512;class dm{constructor(t){this._cubeMapGenerator=new iu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ko(6/r),16),hm),o=Math.min(2*a,Cc),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=$r(a,!1,!1),n.texture.minFilter=Ye);const d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=fm());const u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,s=t.mapping===vi||t.mapping===Ni?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ko(s),Cc),um);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=$r(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function fm(){return vs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const Et={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},Fn={basic:{uniforms:nn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:nn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Pt(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:nn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:nn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:nn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Pt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:nn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:nn([Et.points,Et.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:nn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:nn([Et.common,Et.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:nn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:nn([Et.sprite,Et.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:nn([Et.common,Et.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:nn([Et.lights,Et.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Fn.physical={uniforms:nn([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};const Lr={r:0,b:0,g:0},pm=new me,su=new Qt;su.set(-1,0,0,0,1,0,0,0,1);function mm(i,t,e,n,s,r){const a=new Pt(0);let o=s===!0?0:1,l,c,h=null,d=0,u=null,m=new WeakMap,f=null;function y(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){const x=b.mapping;(x===vi||x===Ni||x===Fs||x===Ir)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(w):b=t.get(b)}return b}function p(w){const b=w.background;let x=m.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},m.set(w,x));const M=w.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==M){const A=b.image;if(!(A&&(b.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;f===null&&(f=new dm(i)),x.renderTarget=f.fromTexture(b,M,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function g(w){let b=!1;const x=y(w);x===null?_(a,o):x&&x.isColor&&(_(x,1),b=!0);const M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(w,b){const x=y(b);x&&x.isCubeTexture?(c===void 0&&(c=new K(new re(1,1,1),new li({name:"BackgroundCubeMaterial",uniforms:ms(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(pm.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(su),c.material.toneMapped=he.getTransfer(x.colorSpace)!==_e,(h!==x||d!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new K(new ze(2,2),new li({name:"BackgroundMaterial",uniforms:ms(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=he.getTransfer(x.colorSpace)!==_e,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function _(w,b){w.getRGB(Lr,Jh(i)),e.buffers.color.setClear(Lr.r,Lr.g,Lr.b,b,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),o=b,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,_(a,o)},render:g,addToRenderList:v,dispose:S}}function gm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(P,F,N,z,I){let H=!1;const L=d(P,z,N,F);r!==L&&(r=L,c(r.object)),H=m(P,z,N,I),H&&f(P,z,N,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,S(P,F,N,z),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function d(P,F,N,z){const I=z.wireframe===!0;let H=n[F.id];H===void 0&&(H={},n[F.id]=H);const L=P.isInstancedMesh===!0?P.id:0;let B=H[L];B===void 0&&(B={},H[L]=B);let O=B[N.id];O===void 0&&(O={},B[N.id]=O);let q=O[I];return q===void 0&&(q=u(l()),O[I]=q),q}function u(P){const F=[],N=[],z=[];for(let I=0;I<e;I++)F[I]=0,N[I]=0,z[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:N,attributeDivisors:z,object:P,attributes:{},index:null}}function m(P,F,N,z){const I=r.attributes,H=F.attributes;let L=0;const B=N.getAttributes();for(const O in B)if(B[O].location>=0){const Q=I[O];let it=H[O];if(it===void 0&&(O==="instanceMatrix"&&P.instanceMatrix&&(it=P.instanceMatrix),O==="instanceColor"&&P.instanceColor&&(it=P.instanceColor)),Q===void 0||Q.attribute!==it||it&&Q.data!==it.data)return!0;L++}return r.attributesNum!==L||r.index!==z}function f(P,F,N,z){const I={},H=F.attributes;let L=0;const B=N.getAttributes();for(const O in B)if(B[O].location>=0){let Q=H[O];Q===void 0&&(O==="instanceMatrix"&&P.instanceMatrix&&(Q=P.instanceMatrix),O==="instanceColor"&&P.instanceColor&&(Q=P.instanceColor));const it={};it.attribute=Q,Q&&Q.data&&(it.data=Q.data),I[O]=it,L++}r.attributes=I,r.attributesNum=L,r.index=z}function y(){const P=r.newAttributes;for(let F=0,N=P.length;F<N;F++)P[F]=0}function p(P){g(P,0)}function g(P,F){const N=r.newAttributes,z=r.enabledAttributes,I=r.attributeDivisors;N[P]=1,z[P]===0&&(i.enableVertexAttribArray(P),z[P]=1),I[P]!==F&&(i.vertexAttribDivisor(P,F),I[P]=F)}function v(){const P=r.newAttributes,F=r.enabledAttributes;for(let N=0,z=F.length;N<z;N++)F[N]!==P[N]&&(i.disableVertexAttribArray(N),F[N]=0)}function _(P,F,N,z,I,H,L){L===!0?i.vertexAttribIPointer(P,F,N,I,H):i.vertexAttribPointer(P,F,N,z,I,H)}function S(P,F,N,z){y();const I=z.attributes,H=N.getAttributes(),L=F.defaultAttributeValues;for(const B in H){const O=H[B];if(O.location>=0){let q=I[B];if(q===void 0&&(B==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),B==="instanceColor"&&P.instanceColor&&(q=P.instanceColor)),q!==void 0){const Q=q.normalized,it=q.itemSize,yt=t.get(q);if(yt===void 0)continue;const V=yt.buffer,ht=yt.type,pt=yt.bytesPerElement,At=ht===i.INT||ht===i.UNSIGNED_INT||q.gpuType===$o;if(q.isInterleavedBufferAttribute){const st=q.data,Lt=st.isInterleavedBuffer===!0?st.stride:st.itemSize,oe=q.offset;if(st.isInstancedInterleavedBuffer||st.isInstancedBufferAttribute){for(let It=0;It<O.locationSize;It++)g(O.location+It,st.meshPerAttribute);P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let It=0;It<O.locationSize;It++)p(O.location+It);i.bindBuffer(i.ARRAY_BUFFER,V);for(let It=0;It<O.locationSize;It++)_(O.location+It,it/O.locationSize,ht,Q,Lt*pt,(oe+it/O.locationSize*It)*pt,At)}else{if(q.isInstancedBufferAttribute){for(let st=0;st<O.locationSize;st++)g(O.location+st,q.meshPerAttribute);P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let st=0;st<O.locationSize;st++)p(O.location+st);i.bindBuffer(i.ARRAY_BUFFER,V);for(let st=0;st<O.locationSize;st++)_(O.location+st,it/O.locationSize,ht,Q,it*pt,it/O.locationSize*st*pt,At)}}else if(L!==void 0){const Q=L[B];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(O.location,Q);break;case 3:i.vertexAttrib3fv(O.location,Q);break;case 4:i.vertexAttrib4fv(O.location,Q);break;default:i.vertexAttrib1fv(O.location,Q)}}}}v()}function w(){A();for(const P in n){const F=n[P];for(const N in F){const z=F[N];for(const I in z){const H=z[I];for(const L in H)h(H[L].object),delete H[L];delete z[I]}}delete n[P]}}function b(P){if(n[P.id]===void 0)return;const F=n[P.id];for(const N in F){const z=F[N];for(const I in z){const H=z[I];for(const L in H)h(H[L].object),delete H[L];delete z[I]}}delete n[P.id]}function x(P){for(const F in n){const N=n[F];for(const z in N){const I=N[z];if(I[P.id]===void 0)continue;const H=I[P.id];for(const L in H)h(H[L].object),delete H[L];delete I[P.id]}}}function M(P){for(const F in n){const N=n[F],z=P.isInstancedMesh===!0?P.id:0,I=N[z];if(I!==void 0){for(const H in I){const L=I[H];for(const B in L)h(L[B].object),delete L[B];delete I[H]}delete N[z],Object.keys(N).length===0&&delete n[F]}}}function A(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:p,disableUnusedAttributes:v}}function xm(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function vm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==zn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const M=x===qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==un&&x!==mn&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Yt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:f,maxTextureSize:y,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:S,maxSamples:w,samples:b}}function ym(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new mi,o=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const m=d.length!==0||u||n!==0||s;return s=u,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,m){const f=d.clippingPlanes,y=d.clipIntersection,p=d.clipShadows,g=i.get(d);if(!s||f===null||f.length===0||r&&!p)r?h(null):c();else{const v=r?0:n,_=v*4;let S=g.clippingState||null;l.value=S,S=h(f,u,_,m);for(let w=0;w!==_;++w)S[w]=e[w];g.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,m,f){const y=d!==null?d.length:0;let p=null;if(y!==0){if(p=l.value,f!==!0||p===null){const g=m+y*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let _=0,S=m;_!==y;++_,S+=4)a.copy(d[_]).applyMatrix4(v,o),a.normal.toArray(p,S),p[S+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}const Lc=256,_m=3,Mm=20,ru=256,au=16,Sm=3,bm=new C,wm=new Pt;class Ys{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new iu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=bm}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,f=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(wm));const p=new fl(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=f,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Lc,ko(t))}_fromTexture(t,e){t.mapping===vi||t.mapping===Ni?this._setSize(t.image.length===0?Lc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=$r(t,!1,!1),n=Math.log2(t)-_m;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=$r(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Tm(),this._integrationMaterial=Em());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/au);for(let a=0;a<=n;a++){const o=Ys.lodToRoughness(a,n);if(a>n-Sm)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(ru*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Am());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}}function Tm(){return vs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ru}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Em(){return vs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:au}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Am(){return vs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Mm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Rm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){const m=u.mapping;if(m===Fs||m===Ir)if(t.has(u)){const f=t.get(u).texture;return o(f,u.mapping)}else{const f=u.image;if(f&&f.height>0){const y=new pl(f.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const m=u.mapping,f=m===Fs||m===Ir,y=m===vi||m===Ni;if(f||y){let p=e.get(u);const g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Ys(i)),p=f?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{const v=u.image;return f&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new Ys(i)),p=f?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,m){return m===Fs?u.mapping=vi:m===Ir&&(u.mapping=Ni),u}function l(u){let m=0;const f=6;for(let y=0;y<f;y++)u[y]!==void 0&&m++;return m===f}function c(u){const m=u.target;m.removeEventListener("dispose",c);const f=t.get(m);f!==void 0&&(t.delete(m),f.dispose())}function h(u){const m=u.target;m.removeEventListener("dispose",h);const f=e.get(m);f!==void 0&&(e.delete(m),f.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Cm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ln("WebGLRenderer: "+n+" extension not supported."),s}}}function Lm(i,t,e,n){const s={},r=new WeakMap,a=new FinalizationRegistry(f=>delete s[f]);function o(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(const p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id],a.unregister(f);const y=r.get(f);y&&(t.remove(y),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(f){const y=f.attributes;for(const p in y)t.update(y[p],i.ARRAY_BUFFER)}function d(f){const y=f.index,p=f.attributes.position;let g=0;if(p===void 0)return;const v=y!==null?y.count:p.count-1,_=p.count>=65535?Fh:Nh,S=new _(Math.ceil(v/3)*6,1),w=S.array;if(y!==null){const x=y.array;g=y.version;for(let M=0,A=0;M<v;M+=3){const T=x[M+0],P=x[M+1],F=x[M+2];w[A++]=T,w[A++]=P,w[A++]=P,w[A++]=F,w[A++]=F,w[A++]=T}}else{g=p.version;for(let x=0,M=0;x<v;x+=3){const A=x+0,T=x+1,P=x+2;w[M++]=A,w[M++]=T,w[M++]=T,w[M++]=P,w[M++]=P,w[M++]=A}}S.version=g;const b=r.get(f);b&&t.remove(b),r.set(f,S)}function u(f){const y=r.get(f);if(y){const p=f.index;p!==null&&y.version<p.version&&d(f)}else d(f);return r.get(f)}function m(){for(const f in s){const y=s[f].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function Pm(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,d*a,m),e.update(u,n,m))}function h(d,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,m);let y=0;for(let p=0;p<m;p++)y+=u[p];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Dm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:fe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Im(i,t,e){const n=new WeakMap,s=new Ce;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let T=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",T)};var m=T;u!==void 0&&u.texture.dispose();const f=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let S=0;f===!0&&(S=1),y===!0&&(S=2),p===!0&&(S=3);let w=o.attributes.position.count*S,b=1;w>t.maxTextureSize&&(b=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const x=new Float32Array(w*b*4*d),M=new Ph(x,w,b,d);M.type=mn,M.needsUpdate=!0;const A=S*4;for(let P=0;P<d;P++){const F=g[P],N=v[P],z=_[P],I=w*b*4*P;for(let H=0;H<F.count;H++){const L=H*A;f===!0&&(s.fromBufferAttribute(F,H),x[I+L+0]=s.x,x[I+L+1]=s.y,x[I+L+2]=s.z,x[I+L+3]=0),y===!0&&(s.fromBufferAttribute(N,H),x[I+L+4]=s.x,x[I+L+5]=s.y,x[I+L+6]=s.z,x[I+L+7]=0),p===!0&&(s.fromBufferAttribute(z,H),x[I+L+8]=s.x,x[I+L+9]=s.y,x[I+L+10]=s.z,x[I+L+11]=z.itemSize===4?s.w:1)}}u={count:d,texture:M,size:new gt(w,b)},n.set(o,u),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let p=0;p<c.length;p++)f+=c[p];const y=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Nm(i,t,e,n,s){let r=new WeakMap;function a(c){const h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const Fm={[ph]:"LINEAR_TONE_MAPPING",[mh]:"REINHARD_TONE_MAPPING",[gh]:"CINEON_TONE_MAPPING",[Yo]:"ACES_FILMIC_TONE_MAPPING",[vh]:"AGX_TONE_MAPPING",[yh]:"NEUTRAL_TONE_MAPPING",[xh]:"CUSTOM_TONE_MAPPING"};function Um(i,t,e,n,s,r){const a=new Hn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new ye;h.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ee([0,2,0,0,2,0],2));const d=new yf({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new K(h,d),m=new tu(-1,1,1,-1,0,1);let f=null,y=null,p=!1,g,v=null,_=[],S=!1,w=performance.now();this.setSize=function(b,x){a.setSize(b,x),o!==null&&o.setSize(b,x),l!==null&&l.setSize(b,x);for(let M=0;M<_.length;M++){const A=_[M];A.setSize&&A.setSize(b,x)}},this.setEffects=function(b){_=b,S=_.length>0&&_[0].isRenderPass===!0;const x=a.width,M=a.height;_.length>0&&o===null&&(o=new Hn(x,M,{type:qn,depthBuffer:!1,stencilBuffer:!1}),l=new Hn(x,M,{type:qn,depthBuffer:!1,stencilBuffer:!1}));const A=s===!0&&_.some(T=>T.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&c===null&&(c=new fs(x,M),r===!0&&(c.format=jn,c.type=ds)),a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let T=0;T<_.length;T++){const P=_[T];P.setSize&&P.setSize(x,M),A&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(b,x){if(p||b.toneMapping===ni&&_.length===0)return!1;if(v=x,x!==null){const M=x.width,A=x.height;(a.width!==M||a.height!==A)&&this.setSize(M,A)}return S===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=ni,!0},this.hasRenderPass=function(){return S},this.end=function(b){b.toneMapping=g,p=!0;const x=performance.now(),M=(x-w)/1e3;w=x;let A=a,T=o;for(let P=0;P<_.length;P++){const F=_[P];F.enabled!==!1&&(F.render(b,T,A,M),F.needsSwap!==!1&&(A=T,T=T===o?l:o))}if(f!==b.outputColorSpace||y!==b.toneMapping){f=b.outputColorSpace,y=b.toneMapping,d.defines={},he.getTransfer(f)===_e&&(d.defines.SRGB_TRANSFER="");const P=Fm[y];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=A.texture,b.setRenderTarget(v),b.render(u,m),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}const ou=new Ge,lu=new fs(1,1),cu=new Bh(1),hu=new Ph,uu=new xd,du=new zh,Pc=[],Dc=[],Ic=new Float32Array(16),Nc=new Float32Array(9),Fc=new Float32Array(4);function ys(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Pc[s];if(r===void 0&&(r=new Float32Array(s),Pc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function na(i,t){let e=Dc[t];e===void 0&&(e=new Int32Array(t),Dc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Om(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function zm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function Bm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function km(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function Gm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;Fc.set(n),i.uniformMatrix2fv(this.addr,!1,Fc),We(e,n)}}function Hm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;Nc.set(n),i.uniformMatrix3fv(this.addr,!1,Nc),We(e,n)}}function Vm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;Ic.set(n),i.uniformMatrix4fv(this.addr,!1,Ic),We(e,n)}}function Wm(i,t){const e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Xm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function qm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function Ym(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function $m(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Km(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function Zm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function Jm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function ia(i){return i.version===0&&(i.compareFunction=Ch,i.needsUpdate=!0),i}function Qm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ia(lu):r=ou,e.setTexture2D(t||r,s)}function jm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||uu,s)}function tg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ia(cu):r=du,e.setTextureCube(t||r,s)}function eg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||hu,s)}function ng(i){switch(i){case 5126:return Om;case 35664:return zm;case 35665:return Bm;case 35666:return km;case 35674:return Gm;case 35675:return Hm;case 35676:return Vm;case 5124:case 35670:return Wm;case 35667:case 35671:return Xm;case 35668:case 35672:return qm;case 35669:case 35673:return Ym;case 5125:return $m;case 36294:return Km;case 36295:return Zm;case 36296:return Jm;case 35678:case 36198:case 36298:case 36306:case 35682:return Qm;case 35679:case 36299:case 36307:return jm;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return eg}}function ig(i,t){i.uniform1fv(this.addr,t)}function sg(i,t){const e=ys(t,this.size,2);i.uniform2fv(this.addr,e)}function rg(i,t){const e=ys(t,this.size,3);i.uniform3fv(this.addr,e)}function ag(i,t){const e=ys(t,this.size,4);i.uniform4fv(this.addr,e)}function og(i,t){const e=ys(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function lg(i,t){const e=ys(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function cg(i,t){const e=ys(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function hg(i,t){i.uniform1iv(this.addr,t)}function ug(i,t){i.uniform2iv(this.addr,t)}function dg(i,t){i.uniform3iv(this.addr,t)}function fg(i,t){i.uniform4iv(this.addr,t)}function pg(i,t){i.uniform1uiv(this.addr,t)}function mg(i,t){i.uniform2uiv(this.addr,t)}function gg(i,t){i.uniform3uiv(this.addr,t)}function xg(i,t){i.uniform4uiv(this.addr,t)}function vg(i,t,e){const n=this.cache,s=t.length,r=na(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ia(lu):a=ou;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function yg(i,t,e){const n=this.cache,s=t.length,r=na(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||uu,r[a])}function _g(i,t,e){const n=this.cache,s=t.length,r=na(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ia(cu):a=du;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Mg(i,t,e){const n=this.cache,s=t.length,r=na(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||hu,r[a])}function Sg(i){switch(i){case 5126:return ig;case 35664:return sg;case 35665:return rg;case 35666:return ag;case 35674:return og;case 35675:return lg;case 35676:return cg;case 5124:case 35670:return hg;case 35667:case 35671:return ug;case 35668:case 35672:return dg;case 35669:case 35673:return fg;case 5125:return pg;case 36294:return mg;case 36295:return gg;case 36296:return xg;case 35678:case 36198:case 36298:case 36306:case 35682:return vg;case 35679:case 36299:case 36307:return yg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return Mg}}class bg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ng(e.type)}}class wg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sg(e.type)}}class Tg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Xa=/(\w+)(\])?(\[|\.)?/g;function Uc(i,t){i.seq.push(t),i.map[t.id]=t}function Eg(i,t,e){const n=i.name,s=n.length;for(Xa.lastIndex=0;;){const r=Xa.exec(n),a=Xa.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Uc(e,c===void 0?new bg(o,i,t):new wg(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Tg(o),Uc(e,d)),e=d}}}class zr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Eg(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Oc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Ag=37297;let Rg=0;function Cg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const zc=new Qt;function Lg(i){he._getMatrix(zc,he.workingColorSpace,i);const t=`mat3( ${zc.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case Vr:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Bc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Cg(i.getShaderSource(t),o)}else return r}function Pg(i,t){const e=Lg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Dg={[ph]:"Linear",[mh]:"Reinhard",[gh]:"Cineon",[Yo]:"ACESFilmic",[vh]:"AgX",[yh]:"Neutral",[xh]:"Custom"};function Ig(i,t){const e=Dg[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Pr=new C;function Ng(){he.getLuminanceCoefficients(Pr);const i=Pr.x.toFixed(4),t=Pr.y.toFixed(4),e=Pr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Is).join(`
`)}function Ug(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Og(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Is(i){return i!==""}function kc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Gc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const zg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xo(i){return i.replace(zg,Bg)}function Bg(i,t){const e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Xo(e)}const kg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hc(i){return i.replace(kg,Gg)}function Gg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vc(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const Hg={[Dr]:"SHADOWMAP_TYPE_PCF",[Ps]:"SHADOWMAP_TYPE_VSM"};function Vg(i){return Hg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Wg={[Ni]:"ENVMAP_MODE_REFRACTION"};function Xg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Wg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const qg={[fh]:"ENVMAP_BLENDING_MULTIPLY",[Yu]:"ENVMAP_BLENDING_MIX",[$u]:"ENVMAP_BLENDING_ADD"};function Yg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":qg[i.combine]||"ENVMAP_BLENDING_NONE"}function $g(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Vg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Xg(e),d=Yg(e),u=Fg(e),m=Ug(r),f=s.createProgram();let y,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Is).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Is).join(`
`),p.length>0&&(p+=`
`)):(y=[Vc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Is).join(`
`),p=[Vc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ni?"#define TONE_MAPPING":"",e.toneMapping!==ni?se.tonemapping_pars_fragment:"",e.toneMapping!==ni?Ig("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,Pg("linearToOutputTexel",e.outputColorSpace),Ng(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Is).join(`
`)),a=Xo(a),a=kc(a,e),a=Gc(a,e),o=Xo(o),o=kc(o,e),o=Gc(o,e),a=Hc(a),o=Hc(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",e.glslVersion===Ol?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ol?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=g+y+a,_=g+p+o,S=Oc(s,s.VERTEX_SHADER,v),w=Oc(s,s.FRAGMENT_SHADER,_);s.attachShader(f,S),s.attachShader(f,w),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function b(T){if(i.debug.checkShaderErrors){const P=s.getProgramInfoLog(f)||"",F=s.getShaderInfoLog(S)||"",N=s.getShaderInfoLog(w)||"",z=P.trim(),I=F.trim(),H=N.trim();let L=!0,B=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,S,w);else{const O=Bc(s,S,"vertex"),q=Bc(s,w,"fragment");fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+z+`
`+O+`
`+q)}else z!==""?Yt("WebGLProgram: Program Info Log:",z):(I===""||H==="")&&(B=!1);B&&(T.diagnostics={runnable:L,programLog:z,vertexShader:{log:I,prefix:y},fragmentShader:{log:H,prefix:p}})}s.deleteShader(S),s.deleteShader(w),x=new zr(s,f),M=Og(s,f)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(f,Ag)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Rg++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=S,this.fragmentShader=w,this}let Kg=0;class Zg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Jg(t),e.set(t,n)),n}}class Jg{constructor(t){this.id=Kg++,this.code=t,this.usedTimes=0}}function Qg(i){return i===Ui||i===kr||i===Gr}function jg(i,t,e,n,s,r){const a=new Dh,o=new Zg,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return l.add(x),x===0?"uv":`uv${x}`}function f(x,M,A,T,P,F){const N=T.fog,z=P.geometry,I=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,L=t.get(x.envMap||I,H),B=u[x.type];let O=n.precision;x.precision!==null&&(O=n.getMaxPrecision(x.precision),O!==x.precision&&Yt("WebGLProgram.getParameters:",x.precision,"not supported, using",O,"instead."));const q=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Q=q!==void 0?q.length:0;let it=0;z.morphAttributes.position!==void 0&&(it=1),z.morphAttributes.normal!==void 0&&(it=2),z.morphAttributes.color!==void 0&&(it=3);let yt,V,ht,pt;if(B){const Tt=Fn[B];yt=Tt.vertexShader,V=Tt.fragmentShader}else{yt=x.vertexShader,V=x.fragmentShader;const Tt=o.getVertexShaderStage(x),ie=o.getFragmentShaderStage(x);o.update(x,Tt,ie),ht=Tt.id,pt=ie.id}const At=i.getRenderTarget(),st=i.state.buffers.depth.getReversed(),Lt=P.isInstancedMesh===!0,oe=P.isBatchedMesh===!0,It=!!x.map,Bt=!!x.matcap,Ht=!!L,$=Ht&&L.isPMREMTexture===!0,at=!!x.aoMap,et=!!x.lightMap,ft=!!x.bumpMap&&x.wireframe===!1,rt=!!x.normalMap,Ct=!!x.displacementMap,ut=!!x.emissiveMap,zt=!!x.metalnessMap,Vt=!!x.roughnessMap,Kt=x.anisotropy>0,k=x.clearcoat>0,Se=x.diffuseRoughness>0,Jt=x.dispersion>0,jt=x.retroreflectivity>0,dt=x.iridescence>0,be=x.sheen>0,Gt=x.transmission>0,Wt=Kt&&!!x.anisotropyMap,D=k&&!!x.clearcoatMap,E=k&&!!x.clearcoatNormalMap,W=k&&!!x.clearcoatRoughnessMap,ot=Se&&!!x.diffuseRoughnessMap,nt=dt&&!!x.iridescenceMap,xt=dt&&!!x.iridescenceThicknessMap,_t=be&&!!x.sheenColorMap,j=be&&!!x.sheenRoughnessMap,tt=!!x.specularMap,vt=!!x.specularColorMap,Dt=!!x.specularIntensityMap,U=Gt&&!!x.transmissionMap,J=Gt&&!!x.thicknessMap,lt=!!x.gradientMap,mt=!!x.alphaMap,bt=x.alphaTest>0,wt=!!x.alphaHash,Xt=!!x.extensions;let ct=ni;x.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(ct=i.toneMapping);const ne=$?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,Ot={shaderID:B,shaderType:x.type,shaderName:x.name,vertexShader:yt,fragmentShader:V,defines:x.defines,customVertexShaderID:ht,customFragmentShaderID:pt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:O,batching:oe,batchingColor:oe&&P._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&P.instanceColor!==null,instancingMorph:Lt&&P.morphTexture!==null,outputColorSpace:At===null?i.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:It,matcap:Bt,envMap:Ht,envMapMode:Ht&&L.mapping,envMapPMREM:$,envMapMaxLod:$?ne.length-1:null,envMapSize:$?ne[0].width:null,aoMap:at,lightMap:et,bumpMap:ft,normalMap:rt,displacementMap:Ct,emissiveMap:ut,normalMapObjectSpace:rt&&x.normalMapType===Ju,normalMapTangentSpace:rt&&x.normalMapType===zo,packedNormalMap:rt&&x.normalMapType===zo&&Qg(x.normalMap.format),metalnessMap:zt,roughnessMap:Vt,anisotropy:Kt,anisotropyMap:Wt,clearcoat:k,clearcoatMap:D,clearcoatNormalMap:E,clearcoatRoughnessMap:W,diffuseRoughness:Se,diffuseRoughnessMap:ot,dispersion:Jt,retroreflection:jt,iridescence:dt,iridescenceMap:nt,iridescenceThicknessMap:xt,sheen:be,sheenColorMap:_t,sheenRoughnessMap:j,specularMap:tt,specularColorMap:vt,specularIntensityMap:Dt,transmission:Gt,transmissionMap:U,thicknessMap:J,gradientMap:lt,opaque:x.transparent===!1&&x.blending===Ns&&x.alphaToCoverage===!1,alphaMap:mt,alphaTest:bt,alphaHash:wt,combine:x.combine,mapUv:It&&m(x.map.channel),aoMapUv:at&&m(x.aoMap.channel),lightMapUv:et&&m(x.lightMap.channel),bumpMapUv:ft&&m(x.bumpMap.channel),normalMapUv:rt&&m(x.normalMap.channel),displacementMapUv:Ct&&m(x.displacementMap.channel),emissiveMapUv:ut&&m(x.emissiveMap.channel),metalnessMapUv:zt&&m(x.metalnessMap.channel),roughnessMapUv:Vt&&m(x.roughnessMap.channel),anisotropyMapUv:Wt&&m(x.anisotropyMap.channel),clearcoatMapUv:D&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&m(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&m(x.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&m(x.sheenRoughnessMap.channel),specularMapUv:tt&&m(x.specularMap.channel),specularColorMapUv:vt&&m(x.specularColorMap.channel),specularIntensityMapUv:Dt&&m(x.specularIntensityMap.channel),transmissionMapUv:U&&m(x.transmissionMap.channel),thicknessMapUv:J&&m(x.thicknessMap.channel),alphaMapUv:mt&&m(x.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(rt||Kt),vertexNormals:!!z.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!z.attributes.uv&&(It||mt),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||z.attributes.normal===void 0&&rt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:st,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:it,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:It&&x.map.isVideoTexture===!0&&he.getTransfer(x.map.colorSpace)===_e,decodeVideoTextureEmissive:ut&&x.emissiveMap.isVideoTexture===!0&&he.getTransfer(x.emissiveMap.colorSpace)===_e,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===je,flipSided:x.side===an,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Xt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&x.extensions.multiDraw===!0||oe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function y(x){const M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(const A in x.defines)M.push(A),M.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(p(M,x),g(M,x)),M.push(x.customProgramCacheKey),M.join()}function p(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function g(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){const M=u[x.type];let A;if(M){const T=Fn[M];A=gf.clone(T.uniforms)}else A=x.uniforms;return A}function _(x,M){let A=h.get(M);return A!==void 0?++A.usedTimes:(A=new $g(i,M,x,s),c.push(A),h.set(M,A)),A}function S(x){if(--x.usedTimes===0){const M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function b(){o.dispose()}return{getParameters:f,getProgramCacheKey:y,getUniforms:v,acquireProgram:_,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:b}}function tx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ex(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Wc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Xc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,f,y,p,g){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:m,material:f,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:p,group:g},i[t]=v):(v.id=u.id,v.object=u,v.geometry=m,v.material=f,v.materialVariant=a(u),v.groupOrder=y,v.renderOrder=u.renderOrder,v.z=p,v.group=g),t++,v}function l(u,m,f,y,p,g,v){v.reversedDepth===!0&&(p=-p);const _=o(u,m,f,y,p,g);f.transmission>0?n.push(_):f.transparent===!0?s.push(_):e.push(_)}function c(u,m,f,y,p,g){const v=o(u,m,f,y,p,g);f.transmission>0?n.unshift(v):f.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,m){e.length>1&&e.sort(u||ex),n.length>1&&n.sort(m||Wc),s.length>1&&s.sort(m||Wc)}function d(){for(let u=t,m=i.length;u<m;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function nx(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Xc,i.set(n,[a])):s>=r.length?(a=new Xc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function ix(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new C,color:new Pt};break;case"SpotLight":e={position:new C,direction:new C,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function sx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let rx=0;function ax(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ox(i){const t=new ix,e=sx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new C,r=new me,a=new me;function o(c){let h=0,d=0,u=0,m=0,f=0,y=0,p=0,g=0,v=0,_=0,S=0,w=0,b=0,x=0,M=0,A=0;c.sort(ax);for(let P=0,F=c.length;P<F;P++){const N=c[P],z=N.color,I=N.intensity,H=N.distance;let L=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Ui?L=N.shadow.map.texture:L=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=z.r*I,d+=z.g*I,u+=z.b*I;else if(N.isSunLight){const B=t.get(N);if(B.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const O=N.shadow,q=e.get(N);q.shadowIntensity=O.intensity,q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[f]=q,n.sunShadowMap[f]=L;const Q=O.getViewportCount();for(let it=0;it<Q;it++)n.sunShadowMatrix[y+it]=O.getMatrix(it),n.sunShadowCascade[y+it]=O._cascadeData[it];y+=Q,f++}n.sun[m]=B,m++}else if(N.isDirectionalLight){const B=t.get(N);if(B.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const O=N.shadow,q=e.get(N);q.shadowIntensity=O.intensity,q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize=O.mapSize,n.directionalShadow[p]=q,n.directionalShadowMap[p]=L,n.directionalShadowMatrix[p]=N.shadow.matrix,w++}n.directional[p]=B,p++}else if(N.isSpotLight){const B=t.get(N);B.position.setFromMatrixPosition(N.matrixWorld),B.color.copy(z).multiplyScalar(I),B.distance=H,B.coneCos=Math.cos(N.angle),B.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),B.decay=N.decay,n.spot[v]=B;const O=N.shadow;if(N.map&&(n.spotLightMap[M]=N.map,M++,O.updateMatrices(N),N.castShadow&&A++),n.spotLightMatrix[v]=O.matrix,N.castShadow){const q=e.get(N);q.shadowIntensity=O.intensity,q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize=O.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=L,x++}v++}else if(N.isRectAreaLight){const B=t.get(N);B.color.copy(z).multiplyScalar(I),B.halfWidth.set(N.width*.5,0,0),B.halfHeight.set(0,N.height*.5,0),n.rectArea[_]=B,_++}else if(N.isPointLight){const B=t.get(N);if(B.color.copy(N.color).multiplyScalar(N.intensity),B.distance=N.distance,B.decay=N.decay,N.castShadow){const O=N.shadow,q=e.get(N);q.shadowIntensity=O.intensity,q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize=O.mapSize,q.shadowCameraNear=O.camera.near,q.shadowCameraFar=O.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=N.shadow.matrix,b++}n.point[g]=B,g++}else if(N.isHemisphereLight){const B=t.get(N);B.skyColor.copy(N.color).multiplyScalar(I),B.groundColor.copy(N.groundColor).multiplyScalar(I),n.hemi[S]=B,S++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const T=n.hash;(T.sunLength!==m||T.directionalLength!==p||T.pointLength!==g||T.spotLength!==v||T.rectAreaLength!==_||T.hemiLength!==S||T.numSunShadows!==f||T.numDirectionalShadows!==w||T.numPointShadows!==b||T.numSpotShadows!==x||T.numSpotMaps!==M)&&(n.sun.length=m,n.directional.length=p,n.spot.length=v,n.rectArea.length=_,n.point.length=g,n.hemi.length=S,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-A,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=A,T.sunLength=m,T.directionalLength=p,T.pointLength=g,T.spotLength=v,T.rectAreaLength=_,T.hemiLength=S,T.numSunShadows=f,T.numDirectionalShadows=w,T.numPointShadows=b,T.numSpotShadows=x,T.numSpotMaps=M,n.version=rx++)}function l(c,h){let d=0,u=0,m=0,f=0,y=0,p=0;const g=h.matrixWorldInverse;for(let v=0,_=c.length;v<_;v++){const S=c[v];if(S.isSunLight){const w=n.sun[d];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(g),d++}else if(S.isDirectionalLight){const w=n.directional[u];w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),u++}else if(S.isSpotLight){const w=n.spot[f];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),f++}else if(S.isRectAreaLight){const w=n.rectArea[y];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){const w=n.point[m];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(g),m++}else if(S.isHemisphereLight){const w=n.hemi[p];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function qc(i){const t=new ox(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function lx(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new qc(i),t.set(s,[o])):r>=a.length?(o=new qc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const cx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ux=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],dx=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Yc=new me,Ls=new C,qa=new C;function fx(i,t,e){let n=new Vs;const s=new gt,r=new gt,a=new Ce,o=new _f,l=new Mf,c={},h=e.maxTextureSize,d={[Ii]:an,[an]:Ii,[je]:je},u=new li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:cx,fragmentShader:hx}),m=u.clone();m.defines.HORIZONTAL_PASS=1;const f=new ye;f.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new K(f,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dr;let g=this.type;this.render=function(b,x,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Ru&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Dr);const A=i.getRenderTarget(),T=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(ls),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const N=g!==this.type;N&&x.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(I=>I.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,I=b.length;z<I;z++){const H=b[z],L=H.shadow;if(L===void 0){Yt("WebGLShadowMap:",H,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);const B=L.getFrameExtents();s.multiply(B),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/B.x),s.x=r.x*B.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/B.y),s.y=r.y*B.y,L.mapSize.y=r.y));const O=i.state.buffers.depth.getReversed();if(L.camera._reversedDepth=O,L.map===null||N===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===Ps){if(H.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new Hn(s.x,s.y,{format:Ui,type:qn,minFilter:Ye,magFilter:Ye,generateMipmaps:!1}),L.map.texture.name=H.name+".shadowMap",L.map.depthTexture=new fs(s.x,s.y,mn),L.map.depthTexture.name=H.name+".shadowMapDepth",L.map.depthTexture.format=ai,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Ne,L.map.depthTexture.magFilter=Ne}else H.isPointLight?(L.map=new pl(s.x),L.map.depthTexture=new Bh(s.x,Xn)):(L.map=new Hn(s.x,s.y),L.map.depthTexture=new fs(s.x,s.y,Xn)),L.map.depthTexture.name=H.name+".shadowMap",L.map.depthTexture.format=ai,this.type===Dr?(L.map.depthTexture.compareFunction=O?Rh:Ah,L.map.depthTexture.minFilter=Ye,L.map.depthTexture.magFilter=Ye):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Ne,L.map.depthTexture.magFilter=Ne);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);const q=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();H.isPointLight!==!0&&L.updateMatrices(H,M);const Q=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:M.layers;for(let it=0;it<q;it++){const yt=L.getCamera(it);if(H.isPointLight){const V=L.camera,ht=L.matrix,pt=H.distance||V.far;pt!==V.far&&(V.far=pt,V.updateProjectionMatrix()),Ls.setFromMatrixPosition(H.matrixWorld),V.position.copy(Ls),qa.copy(V.position),qa.add(ux[it]),V.up.copy(dx[it]),V.lookAt(qa),V.updateMatrixWorld(),ht.makeTranslation(-Ls.x,-Ls.y,-Ls.z),Yc.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),L._frustum.setFromProjectionMatrix(Yc,V.coordinateSystem,V.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)i.setRenderTarget(L.map,it),i.clear();else{it===0&&(i.setRenderTarget(L.map),i.clear());const V=L.getViewport(it);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),F.viewport(a)}n=L.getFrustum(it),S(x,M,yt,H,Q,this.type)}L.isPointLightShadow!==!0&&this.type===Ps&&v(L,M),L.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(A,T,P)};function v(b,x){const M=t.update(y);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null?b.mapPass=new Hn(s.x,s.y,{format:Ui,type:qn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,M,u,y,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value.set(b.map.width,b.map.height),m.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,M,m,y,null)}function _(b,x,M,A){let T=null;const P=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)T=P;else if(T=M.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const F=T.uuid,N=x.uuid;let z=c[F];z===void 0&&(z={},c[F]=z);let I=z[N];I===void 0&&(I=T.clone(),z[N]=I,x.addEventListener("dispose",w)),T=I}if(T.visible=x.visible,T.wireframe=x.wireframe,A===Ps?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:d[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,M.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const F=i.properties.get(T);F.light=M}return T}function S(b,x,M,A,T,P){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&P===Ps)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);const z=t.update(b),I=b.material;if(Array.isArray(I)){const H=z.groups;for(let L=0,B=H.length;L<B;L++){const O=H[L],q=I[O.materialIndex];if(q&&q.visible){const Q=_(b,q,A,P);b.onBeforeShadow(i,b,x,M,z,Q,O),i.renderBufferDirect(M,null,z,Q,b,O),b.onAfterShadow(i,b,x,M,z,Q,O)}}}else if(I.visible){const H=_(b,I,A,P);b.onBeforeShadow(i,b,x,M,z,H,null),i.renderBufferDirect(M,null,z,H,b,null),b.onAfterShadow(i,b,x,M,z,H,null)}}const N=b.children;for(let z=0,I=N.length;z<I;z++)S(N[z],x,M,A,T,P)}function w(b){b.target.removeEventListener("dispose",w);for(const M in c){const A=c[M],T=b.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}function px(i,t){function e(){let U=!1;const J=new Ce;let lt=null;const mt=new Ce(0,0,0,0);return{setMask:function(bt){lt!==bt&&!U&&(i.colorMask(bt,bt,bt,bt),lt=bt)},setLocked:function(bt){U=bt},setClear:function(bt,wt,Xt,ct,ne){ne===!0&&(bt*=ct,wt*=ct,Xt*=ct),J.set(bt,wt,Xt,ct),mt.equals(J)===!1&&(i.clearColor(bt,wt,Xt,ct),mt.copy(J))},reset:function(){U=!1,lt=null,mt.set(-1,0,0,0)}}}function n(){let U=!1,J=!1,lt=null,mt=null,bt=null;return{setReversed:function(wt){if(J!==wt){const Xt=t.get("EXT_clip_control");wt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),J=wt;const ct=bt;bt=null,this.setClear(ct)}},getReversed:function(){return J},setTest:function(wt){wt?st(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(wt){lt!==wt&&!U&&(i.depthMask(wt),lt=wt)},setFunc:function(wt){if(J&&(wt=ld[wt]),mt!==wt){switch(wt){case ja:i.depthFunc(i.NEVER);break;case to:i.depthFunc(i.ALWAYS);break;case eo:i.depthFunc(i.LESS);break;case Bs:i.depthFunc(i.LEQUAL);break;case no:i.depthFunc(i.EQUAL);break;case io:i.depthFunc(i.GEQUAL);break;case so:i.depthFunc(i.GREATER);break;case ro:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=wt}},setLocked:function(wt){U=wt},setClear:function(wt){bt!==wt&&(bt=wt,J&&(wt=1-wt),i.clearDepth(wt))},reset:function(){U=!1,lt=null,mt=null,bt=null,J=!1}}}function s(){let U=!1,J=null,lt=null,mt=null,bt=null,wt=null,Xt=null,ct=null,ne=null;return{setTest:function(Ot){U||(Ot?st(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(Ot){J!==Ot&&!U&&(i.stencilMask(Ot),J=Ot)},setFunc:function(Ot,Tt,ie){(lt!==Ot||mt!==Tt||bt!==ie)&&(i.stencilFunc(Ot,Tt,ie),lt=Ot,mt=Tt,bt=ie)},setOp:function(Ot,Tt,ie){(wt!==Ot||Xt!==Tt||ct!==ie)&&(i.stencilOp(Ot,Tt,ie),wt=Ot,Xt=Tt,ct=ie)},setLocked:function(Ot){U=Ot},setClear:function(Ot){ne!==Ot&&(i.clearStencil(Ot),ne=Ot)},reset:function(){U=!1,J=null,lt=null,mt=null,bt=null,wt=null,Xt=null,ct=null,ne=null}}}const r=new e,a=new n,o=new s;let l={};const c=new WeakMap;let h={},d={},u={},m=new WeakMap,f=[],y=null,p=!1,g=null,v=null,_=null,S=null,w=null,b=null,x=null,M=new Pt(0,0,0),A=0,T=!1,P=null,F=null,N=null,z=null,I=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let L=!1,B=0;const O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(O)[1]),L=B>=1):O.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),L=B>=2);let q=null,Q={};const it=i.getParameter(i.SCISSOR_BOX),yt=i.getParameter(i.VIEWPORT),V=new Ce().fromArray(it),ht=new Ce().fromArray(yt);function pt(U,J,lt,mt){const bt=new Uint8Array(4),wt=i.createTexture();i.bindTexture(U,wt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<lt;Xt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(J+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return wt}const At={};At[i.TEXTURE_2D]=pt(i.TEXTURE_2D,i.TEXTURE_2D,1),At[i.TEXTURE_CUBE_MAP]=pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[i.TEXTURE_2D_ARRAY]=pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),At[i.TEXTURE_3D]=pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(i.DEPTH_TEST),a.setFunc(Bs),rt(!1),Ct(Dl),st(i.CULL_FACE),et(ls);function st(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Lt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function oe(U,J){return U===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===J&&u[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),u[i.DRAW_FRAMEBUFFER]=J,u[i.READ_FRAMEBUFFER]=J,!0):u[U]===J?!1:(i.bindFramebuffer(U,J),u[U]=J,!0)}function It(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),u[U]||null}function Bt(U,J){let lt=f,mt=!1;if(U){lt=m.get(J),lt===void 0&&(lt=[],m.set(J,lt));const bt=U.textures;if(lt.length!==bt.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,Xt=bt.length;wt<Xt;wt++)lt[wt]=i.COLOR_ATTACHMENT0+wt;lt.length=bt.length,mt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,mt=!0);mt&&i.drawBuffers(lt)}function Ht(U){return y!==U?(i.useProgram(U),y=U,!0):!1}const $={[rs]:i.FUNC_ADD,[Lu]:i.FUNC_SUBTRACT,[Pu]:i.FUNC_REVERSE_SUBTRACT};$[Du]=i.MIN,$[Iu]=i.MAX;const at={[Nu]:i.ZERO,[Fu]:i.ONE,[Uu]:i.SRC_COLOR,[uh]:i.SRC_ALPHA,[Hu]:i.SRC_ALPHA_SATURATE,[ku]:i.DST_COLOR,[zu]:i.DST_ALPHA,[Ou]:i.ONE_MINUS_SRC_COLOR,[dh]:i.ONE_MINUS_SRC_ALPHA,[Gu]:i.ONE_MINUS_DST_COLOR,[Bu]:i.ONE_MINUS_DST_ALPHA,[Vu]:i.CONSTANT_COLOR,[Wu]:i.ONE_MINUS_CONSTANT_COLOR,[Xu]:i.CONSTANT_ALPHA,[qu]:i.ONE_MINUS_CONSTANT_ALPHA};function et(U,J,lt,mt,bt,wt,Xt,ct,ne,Ot){if(U===ls){p===!0&&(Lt(i.BLEND),p=!1);return}if(p===!1&&(st(i.BLEND),p=!0),U!==Cu){if(U!==g||Ot!==T){if((v!==rs||w!==rs)&&(i.blendEquation(i.FUNC_ADD),v=rs,w=rs),Ot)switch(U){case Ns:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Il:i.blendFunc(i.ONE,i.ONE);break;case Nl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:fe("WebGLState: Invalid blending: ",U);break}else switch(U){case Ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Il:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Nl:fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fl:fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:fe("WebGLState: Invalid blending: ",U);break}_=null,S=null,b=null,x=null,M.set(0,0,0),A=0,g=U,T=Ot}return}bt=bt||J,wt=wt||lt,Xt=Xt||mt,(J!==v||bt!==w)&&(i.blendEquationSeparate($[J],$[bt]),v=J,w=bt),(lt!==_||mt!==S||wt!==b||Xt!==x)&&(i.blendFuncSeparate(at[lt],at[mt],at[wt],at[Xt]),_=lt,S=mt,b=wt,x=Xt),(ct.equals(M)===!1||ne!==A)&&(i.blendColor(ct.r,ct.g,ct.b,ne),M.copy(ct),A=ne),g=U,T=!1}function ft(U,J){U.side===je?Lt(i.CULL_FACE):st(i.CULL_FACE);let lt=U.side===an;J&&(lt=!lt),rt(lt),U.blending===Ns&&U.transparent===!1?et(ls):et(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const mt=U.stencilWrite;o.setTest(mt),mt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),zt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(U){P!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),P=U)}function Ct(U){U!==Eu?(st(i.CULL_FACE),U!==F&&(U===Dl?i.cullFace(i.BACK):U===Au?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),F=U}function ut(U){U!==N&&(L&&i.lineWidth(U),N=U)}function zt(U,J,lt){U?(st(i.POLYGON_OFFSET_FILL),(z!==J||I!==lt)&&(z=J,I=lt,a.getReversed()&&(J=-J,lt=-lt),i.polygonOffset(J,lt))):Lt(i.POLYGON_OFFSET_FILL)}function Vt(U){U?st(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function Kt(U){U===void 0&&(U=i.TEXTURE0+H-1),q!==U&&(i.activeTexture(U),q=U)}function k(U,J,lt){lt===void 0&&(q===null?lt=i.TEXTURE0+H-1:lt=q);let mt=Q[lt];mt===void 0&&(mt={type:void 0,texture:void 0},Q[lt]=mt),(mt.type!==U||mt.texture!==J)&&(q!==lt&&(i.activeTexture(lt),q=lt),i.bindTexture(U,J||At[U]),mt.type=U,mt.texture=J)}function Se(){const U=Q[q];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Jt(){try{i.compressedTexImage2D(...arguments)}catch(U){fe("WebGLState:",U)}}function jt(){try{i.compressedTexImage3D(...arguments)}catch(U){fe("WebGLState:",U)}}function dt(){try{i.texSubImage2D(...arguments)}catch(U){fe("WebGLState:",U)}}function be(){try{i.texSubImage3D(...arguments)}catch(U){fe("WebGLState:",U)}}function Gt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){fe("WebGLState:",U)}}function Wt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){fe("WebGLState:",U)}}function D(){try{i.texStorage2D(...arguments)}catch(U){fe("WebGLState:",U)}}function E(){try{i.texStorage3D(...arguments)}catch(U){fe("WebGLState:",U)}}function W(){try{i.texImage2D(...arguments)}catch(U){fe("WebGLState:",U)}}function ot(){try{i.texImage3D(...arguments)}catch(U){fe("WebGLState:",U)}}function nt(U){return d[U]!==void 0?d[U]:i.getParameter(U)}function xt(U,J){d[U]!==J&&(i.pixelStorei(U,J),d[U]=J)}function _t(U){V.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),V.copy(U))}function j(U){ht.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ht.copy(U))}function tt(U,J){let lt=c.get(J);lt===void 0&&(lt=new WeakMap,c.set(J,lt));let mt=lt.get(U);mt===void 0&&(mt=i.getUniformBlockIndex(J,U.name),i.uniformBlockBinding(J,mt,mt),lt.set(U,mt))}function vt(U,J,lt){const bt=c.get(J).get(U);l[bt]!==lt&&(i.bindBufferBase(i.UNIFORM_BUFFER,bt,lt),l[bt]=lt)}function Dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},q=null,Q={},u={},l={},m=new WeakMap,f=[],y=null,p=!1,g=null,v=null,_=null,S=null,w=null,b=null,x=null,M=new Pt(0,0,0),A=0,T=!1,P=null,F=null,N=null,z=null,I=null,V.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:Lt,bindFramebuffer:oe,getBoundFramebuffer:It,drawBuffers:Bt,useProgram:Ht,setBlending:et,setMaterial:ft,setFlipSided:rt,setCullFace:Ct,setLineWidth:ut,setPolygonOffset:zt,setScissorTest:Vt,activeTexture:Kt,bindTexture:k,unbindTexture:Se,compressedTexImage2D:Jt,compressedTexImage3D:jt,texImage2D:W,texImage3D:ot,pixelStorei:xt,getParameter:nt,updateUBOMapping:tt,uniformBlockBinding:vt,texStorage2D:D,texStorage3D:E,texSubImage2D:dt,texSubImage3D:be,compressedTexSubImage2D:Gt,compressedTexSubImage3D:Wt,scissor:_t,viewport:j,reset:Dt}}function mx(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,h=new WeakMap,d=new Set;let u;const m=new WeakMap,f=new Set,y=new FinalizationRegistry(D=>f.delete(D));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,E){return p?new OffscreenCanvas(D,E):Hs("canvas")}function v(D,E,W){let ot=1;const nt=Wt(D);if((nt.width>W||nt.height>W)&&(ot=W/Math.max(nt.width,nt.height)),ot<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const xt=Math.floor(ot*nt.width),_t=Math.floor(ot*nt.height);u===void 0&&(u=g(xt,_t));const j=E?g(xt,_t):u;return j.width=xt,j.height=_t,j.getContext("2d").drawImage(D,0,0,xt,_t),Yt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+xt+"x"+_t+")."),j}else return"data"in D&&Yt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),D;return D}function _(D){return D.type===mn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function S(D){i.generateMipmap(D)}function w(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(D,E,W,ot,nt,xt=!1){if(D!==null){if(i[D]!==void 0)return i[D];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let _t;ot&&(_t=t.get("EXT_texture_norm16"),_t||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=E;if(E===i.RED&&(W===i.FLOAT&&(j=i.R32F),W===i.HALF_FLOAT&&(j=i.R16F),W===i.UNSIGNED_BYTE&&(j=i.R8),W===i.UNSIGNED_SHORT&&_t&&(j=_t.R16_EXT),W===i.SHORT&&_t&&(j=_t.R16_SNORM_EXT)),E===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.R8UI),W===i.UNSIGNED_SHORT&&(j=i.R16UI),W===i.UNSIGNED_INT&&(j=i.R32UI),W===i.BYTE&&(j=i.R8I),W===i.SHORT&&(j=i.R16I),W===i.INT&&(j=i.R32I)),E===i.RG&&(W===i.FLOAT&&(j=i.RG32F),W===i.HALF_FLOAT&&(j=i.RG16F),W===i.UNSIGNED_BYTE&&(j=i.RG8),W===i.UNSIGNED_SHORT&&_t&&(j=_t.RG16_EXT),W===i.SHORT&&_t&&(j=_t.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RG8UI),W===i.UNSIGNED_SHORT&&(j=i.RG16UI),W===i.UNSIGNED_INT&&(j=i.RG32UI),W===i.BYTE&&(j=i.RG8I),W===i.SHORT&&(j=i.RG16I),W===i.INT&&(j=i.RG32I)),E===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGB8UI),W===i.UNSIGNED_SHORT&&(j=i.RGB16UI),W===i.UNSIGNED_INT&&(j=i.RGB32UI),W===i.BYTE&&(j=i.RGB8I),W===i.SHORT&&(j=i.RGB16I),W===i.INT&&(j=i.RGB32I)),E===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),W===i.UNSIGNED_INT&&(j=i.RGBA32UI),W===i.BYTE&&(j=i.RGBA8I),W===i.SHORT&&(j=i.RGBA16I),W===i.INT&&(j=i.RGBA32I)),E===i.RGB&&(W===i.UNSIGNED_SHORT&&_t&&(j=_t.RGB16_EXT),W===i.SHORT&&_t&&(j=_t.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),E===i.RGBA){const tt=xt?Vr:he.getTransfer(nt);W===i.FLOAT&&(j=i.RGBA32F),W===i.HALF_FLOAT&&(j=i.RGBA16F),W===i.UNSIGNED_BYTE&&(j=tt===_e?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&_t&&(j=_t.RGBA16_EXT),W===i.SHORT&&_t&&(j=_t.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(D,E){let W;return D?E===null||E===Xn||E===ds?W=i.DEPTH24_STENCIL8:E===mn?W=i.DEPTH32F_STENCIL8:E===ks&&(W=i.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Xn||E===ds?W=i.DEPTH_COMPONENT24:E===mn?W=i.DEPTH_COMPONENT32F:E===ks&&(W=i.DEPTH_COMPONENT16),W}function M(D,E){return _(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ne&&D.minFilter!==Ye?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function A(D){const E=new WeakRef(D);n.get(D).__ref=E,f.add(E),y.register(D,E,E)}function T(D){const E=n.get(D).__ref;E!==void 0&&(f.delete(E),y.unregister(E))}function P(D){N(D.target)}function F(D){z(D.target)}function N(D){D.removeEventListener("dispose",P),T(D),H(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&d.delete(D)}function z(D){D.removeEventListener("dispose",F),T(D),B(D)}function I(){for(const D of f){const E=D.deref();E!==void 0&&(E.isRenderTarget===!0?z(E):N(E))}f.clear(),d.clear()}function H(D){const E=n.get(D);if(E.__webglInit===void 0)return;const W=D.source,ot=m.get(W);if(ot){const nt=ot[E.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&L(D),Object.keys(ot).length===0&&m.delete(W)}n.remove(D)}function L(D){const E=n.get(D);i.deleteTexture(E.__webglTexture);const W=D.source,ot=m.get(W);delete ot[E.__cacheKey],a.memory.textures--}function B(D){const E=n.get(D);E.__depthDisposeCallback&&E.__depthDisposeCallback();const W=D.depthTexture;if(W&&W.renderTarget===D&&N(W),D.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(E.__webglFramebuffer[nt]))for(let xt=0;xt<E.__webglFramebuffer[nt].length;xt++)i.deleteFramebuffer(E.__webglFramebuffer[nt][xt]);else i.deleteFramebuffer(E.__webglFramebuffer[nt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[nt])}else{if(Array.isArray(E.__webglFramebuffer))for(let nt=0;nt<E.__webglFramebuffer.length;nt++)i.deleteFramebuffer(E.__webglFramebuffer[nt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let nt=0;nt<E.__webglColorRenderbuffer.length;nt++)E.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[nt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const ot=D.textures;for(let nt=0,xt=ot.length;nt<xt;nt++){const _t=n.get(ot[nt]);_t.__webglTexture&&(i.deleteTexture(_t.__webglTexture),a.memory.textures--),n.remove(ot[nt])}n.remove(D)}let O=0;function q(){O=0}function Q(){return O}function it(D){O=D}function yt(){const D=O;return D>=s.maxTextures&&Yt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,D}function V(D){const E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.mipmapsAutoUpdate),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function ht(D,E){const W=n.get(D);if(D.isVideoTexture&&be(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&W.__version!==D.version){const ot=D.image;if(ot===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{et(W,D,E);return}}else D.isExternalTexture&&(W.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+E)}function pt(D,E){const W=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){et(W,D,E);return}else D.isExternalTexture&&(W.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+E)}function At(D,E){const W=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){et(W,D,E);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+E)}function st(D,E){const W=n.get(D);if(D.version>0&&W.__version!==D.version){ft(W,D,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+E)}const Lt={[ke]:i.REPEAT,[rn]:i.CLAMP_TO_EDGE,[ao]:i.MIRRORED_REPEAT},oe={[Ne]:i.NEAREST,[fa]:i.NEAREST_MIPMAP_NEAREST,[Ul]:i.NEAREST_MIPMAP_LINEAR,[Ye]:i.LINEAR,[Ku]:i.LINEAR_MIPMAP_NEAREST,[Fi]:i.LINEAR_MIPMAP_LINEAR},It={[ju]:i.NEVER,[Ch]:i.ALWAYS,[td]:i.LESS,[Ah]:i.LEQUAL,[ed]:i.EQUAL,[Rh]:i.GEQUAL,[nd]:i.GREATER,[id]:i.NOTEQUAL};function Bt(D,E){let W=E.magFilter,ot=E.minFilter;if(E.type===mn&&E.format!==ai&&E.format!==jn&&t.has("OES_texture_float_linear")===!1&&((W!==Ne||ot!==Ne&&ot!==fa)&&Ln("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Ne,ot=ot!==Ne&&ot!==Ye&&E.mipmaps.length>0?fa:Ne),i.texParameteri(D,i.TEXTURE_WRAP_S,Lt[E.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Lt[E.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Lt[E.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,oe[W]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,oe[ot]),E.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,It[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ne||E.minFilter!==Ul&&E.minFilter!==Fi||E.type===mn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Ht(D,E){let W=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",P),A(E));const ot=E.source;let nt=m.get(ot);nt===void 0&&(nt={},m.set(ot,nt));const xt=V(E);if(xt!==D.__cacheKey){nt[xt]===void 0&&(nt[xt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),nt[xt].usedTimes++;const _t=nt[D.__cacheKey];_t!==void 0&&(nt[D.__cacheKey].usedTimes--,_t.usedTimes===0&&L(E)),D.__cacheKey=xt,D.__webglTexture=nt[xt].texture}return W}function $(D,E,W){return Math.floor(Math.floor(D/W)/E)}function at(D,E,W,ot){const xt=D.updateRanges;if(xt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,W,ot,E.data);else{xt.sort((Dt,U)=>Dt.start-U.start);let _t=0;for(let Dt=1;Dt<xt.length;Dt++){const U=xt[_t],J=xt[Dt],lt=U.start+U.count,mt=$(J.start,E.width,4),bt=$(U.start,E.width,4);J.start<=lt+1&&mt===bt&&$(J.start+J.count-1,E.width,4)===mt?U.count=Math.max(U.count,J.start+J.count-U.start):(++_t,xt[_t]=J)}xt.length=_t+1;const j=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Dt=0,U=xt.length;Dt<U;Dt++){const J=xt[Dt],lt=Math.floor(J.start/4),mt=Math.ceil(J.count/4),bt=lt%E.width,wt=Math.floor(lt/E.width),Xt=mt,ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(i.UNPACK_SKIP_ROWS,wt),e.texSubImage2D(i.TEXTURE_2D,0,bt,wt,Xt,ct,W,ot,E.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function et(D,E,W){let ot=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ot=i.TEXTURE_3D);const nt=Ht(D,E),xt=E.source;e.bindTexture(ot,D.__webglTexture,i.TEXTURE0+W);const _t=n.get(xt);if(xt.version!==_t.__version||nt===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const ct=he.getPrimaries(he.workingColorSpace),ne=E.colorSpace===gn?null:he.getPrimaries(E.colorSpace),Ot=E.colorSpace===gn||ct===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let tt=v(E.image,!1,s.maxTextureSize);tt=Gt(E,tt);const vt=r.convert(E.format,E.colorSpace),Dt=r.convert(E.type);let U=b(E.internalFormat,vt,Dt,E.normalized,E.colorSpace,E.isVideoTexture);Bt(ot,E);let J;const lt=E.mipmaps,mt=E.isVideoTexture!==!0,bt=_t.__version===void 0||nt===!0,wt=xt.dataReady,Xt=M(E,tt);if(E.isDepthTexture)U=x(E.format===jn,E.type),bt&&(mt?e.texStorage2D(i.TEXTURE_2D,1,U,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,U,tt.width,tt.height,0,vt,Dt,null));else if(E.isDataTexture)if(lt.length>0){mt&&bt&&e.texStorage2D(i.TEXTURE_2D,Xt,U,lt[0].width,lt[0].height);for(let ct=0,ne=lt.length;ct<ne;ct++)J=lt[ct],mt?wt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,J.width,J.height,vt,Dt,J.data):e.texImage2D(i.TEXTURE_2D,ct,U,J.width,J.height,0,vt,Dt,J.data);E.generateMipmaps=!1}else mt?(bt&&e.texStorage2D(i.TEXTURE_2D,Xt,U,tt.width,tt.height),wt&&at(E,tt,vt,Dt)):e.texImage2D(i.TEXTURE_2D,0,U,tt.width,tt.height,0,vt,Dt,tt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){mt&&bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,U,lt[0].width,lt[0].height,tt.depth);for(let ct=0,ne=lt.length;ct<ne;ct++)if(J=lt[ct],E.format!==zn)if(vt!==null)if(mt){if(wt)if(E.layerUpdates.size>0){const Ot=Ec(J.width,J.height,E.format,E.type);for(const Tt of E.layerUpdates){const ie=J.data.subarray(Tt*Ot/J.data.BYTES_PER_ELEMENT,(Tt+1)*Ot/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,Tt,J.width,J.height,1,vt,ie)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,J.width,J.height,tt.depth,vt,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,U,J.width,J.height,tt.depth,0,J.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?wt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,J.width,J.height,tt.depth,vt,Dt,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,U,J.width,J.height,tt.depth,0,vt,Dt,J.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{mt&&bt&&e.texStorage2D(i.TEXTURE_2D,Xt,U,lt[0].width,lt[0].height);for(let ct=0,ne=lt.length;ct<ne;ct++)J=lt[ct],E.format!==zn?vt!==null?mt?wt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,J.width,J.height,vt,J.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,U,J.width,J.height,0,J.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?wt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,J.width,J.height,vt,Dt,J.data):e.texImage2D(i.TEXTURE_2D,ct,U,J.width,J.height,0,vt,Dt,J.data)}else if(E.isDataArrayTexture)if(mt){if(bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,U,tt.width,tt.height,tt.depth),wt)if(E.layerUpdates.size>0){const ct=Ec(tt.width,tt.height,E.format,E.type);for(const ne of E.layerUpdates){const Ot=tt.data.subarray(ne*ct/tt.data.BYTES_PER_ELEMENT,(ne+1)*ct/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,tt.width,tt.height,1,vt,Dt,Ot)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,vt,Dt,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,U,tt.width,tt.height,tt.depth,0,vt,Dt,tt.data);else if(E.isData3DTexture)mt?(bt&&e.texStorage3D(i.TEXTURE_3D,Xt,U,tt.width,tt.height,tt.depth),wt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,vt,Dt,tt.data)):e.texImage3D(i.TEXTURE_3D,0,U,tt.width,tt.height,tt.depth,0,vt,Dt,tt.data);else if(E.isFramebufferTexture){if(bt)if(mt)e.texStorage2D(i.TEXTURE_2D,Xt,U,tt.width,tt.height);else{let ct=tt.width,ne=tt.height;for(let Ot=0;Ot<Xt;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,U,ct,ne,0,vt,Dt,null),ct>>=1,ne>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const ct=i.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==ct){ct.appendChild(tt),d.add(E),ct.onpaint=ie=>{const Fe=ie.changedElements;for(const Mn of d)Fe.includes(Mn.image)&&(Mn.needsUpdate=!0)},ct.requestPaint();return}let ne;try{ne=ct.getElementImageDefaultSize(tt)}catch(ie){if(ie.name!=="InvalidStateError")throw ie;ct.requestPaint();return}const Ot=Math.ceil(ne.width),Tt=Math.ceil(ne.height);if(Ot===0||Tt===0)return;(bt||D.__width!==Ot||D.__height!==Tt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ot,Tt,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Ot,D.__height=Tt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,tt,{width:Ot,height:Tt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(lt.length>0){if(mt&&bt){const ct=Wt(lt[0]);e.texStorage2D(i.TEXTURE_2D,Xt,U,ct.width,ct.height)}for(let ct=0,ne=lt.length;ct<ne;ct++)J=lt[ct],mt?wt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,vt,Dt,J):e.texImage2D(i.TEXTURE_2D,ct,U,vt,Dt,J);E.generateMipmaps=!1}else if(mt){if(bt){const ct=Wt(tt);e.texStorage2D(i.TEXTURE_2D,Xt,U,ct.width,ct.height)}wt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Dt,tt)}else e.texImage2D(i.TEXTURE_2D,0,U,vt,Dt,tt);_(E)&&E.mipmapsAutoUpdate===!0&&S(ot),_t.__version=xt.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function ft(D,E,W){if(E.image.length!==6)return;const ot=Ht(D,E),nt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+W);const xt=n.get(nt);if(nt.version!==xt.__version||ot===!0){e.activeTexture(i.TEXTURE0+W);const _t=he.getPrimaries(he.workingColorSpace),j=E.colorSpace===gn?null:he.getPrimaries(E.colorSpace),tt=E.colorSpace===gn||_t===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);const vt=E.isCompressedTexture||E.image[0].isCompressedTexture,Dt=E.image[0]&&E.image[0].isDataTexture,U=[];for(let Tt=0;Tt<6;Tt++)!vt&&!Dt?U[Tt]=v(E.image[Tt],!0,s.maxCubemapSize):U[Tt]=Dt?E.image[Tt].image:E.image[Tt],U[Tt]=Gt(E,U[Tt]);const J=U[0],lt=r.convert(E.format,E.colorSpace),mt=r.convert(E.type);let bt=b(E.internalFormat,lt,mt,E.normalized,E.colorSpace);const wt=E.isVideoTexture!==!0,Xt=xt.__version===void 0||ot===!0,ct=nt.dataReady;let ne=M(E,J);Bt(i.TEXTURE_CUBE_MAP,E);let Ot;if(E.isDepthTexture){if(bt=x(E.format===jn,E.type),Xt)if(wt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,bt,J.width,J.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,bt,J.width,J.height,0,lt,mt,null)}else if(vt){wt&&Xt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,bt,J.width,J.height);for(let Tt=0;Tt<6;Tt++){Ot=U[Tt].mipmaps;for(let ie=0;ie<Ot.length;ie++){const Fe=Ot[ie];E.format!==zn?lt!==null?wt?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ie,0,0,Fe.width,Fe.height,lt,Fe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ie,bt,Fe.width,Fe.height,0,Fe.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ie,0,0,Fe.width,Fe.height,lt,mt,Fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ie,bt,Fe.width,Fe.height,0,lt,mt,Fe.data)}}}else{if(Ot=E.mipmaps,wt&&Xt){Ot.length>0&&ne++;const Tt=Wt(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,bt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(Dt){wt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,U[Tt].width,U[Tt].height,lt,mt,U[Tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,bt,U[Tt].width,U[Tt].height,0,lt,mt,U[Tt].data);for(let ie=0;ie<Ot.length;ie++){const Mn=Ot[ie].image[Tt].image;wt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ie+1,0,0,Mn.width,Mn.height,lt,mt,Mn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ie+1,bt,Mn.width,Mn.height,0,lt,mt,Mn.data)}}else{wt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,lt,mt,U[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,bt,lt,mt,U[Tt]);for(let ie=0;ie<Ot.length;ie++){const Fe=Ot[ie];wt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ie+1,0,0,lt,mt,Fe.image[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ie+1,bt,lt,mt,Fe.image[Tt])}}}_(E)&&E.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),xt.__version=nt.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function rt(D,E,W,ot,nt,xt){const _t=r.convert(W.format,W.colorSpace),j=r.convert(W.type),tt=b(W.internalFormat,_t,j,W.normalized,W.colorSpace),vt=n.get(E),Dt=n.get(W);if(Dt.__renderTarget=E,!vt.__hasExternalTextures){const U=Math.max(1,E.width>>xt),J=Math.max(1,E.height>>xt);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,xt,tt,U,J,E.depth,0,_t,j,null):e.texImage2D(nt,xt,tt,U,J,0,_t,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),dt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,nt,Dt.__webglTexture,0,jt(E)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,nt,Dt.__webglTexture,xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(D,E,W){if(i.bindRenderbuffer(i.RENDERBUFFER,D),E.depthBuffer){const ot=E.depthTexture,nt=ot&&ot.isDepthTexture?ot.type:null,xt=x(E.stencilBuffer,nt),_t=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;dt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt(E),xt,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt(E),xt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,xt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,D)}else{const ot=E.textures;for(let nt=0;nt<ot.length;nt++){const xt=ot[nt],_t=r.convert(xt.format,xt.colorSpace),j=r.convert(xt.type),tt=b(xt.internalFormat,_t,j,xt.normalized,xt.colorSpace);dt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt(E),tt,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt(E),tt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,tt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ut(D,E,W){const ot=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const nt=n.get(E.depthTexture);nt.__renderTarget=E;const xt=ot?E.depthTexture.image[0]:E.depthTexture.image;(!nt.__webglTexture||xt.width!==E.width||xt.height!==E.height)&&(xt.width=E.width,xt.height=E.height,E.depthTexture.needsUpdate=!0),ot?st(E.depthTexture,0):ht(E.depthTexture,0);const _t=nt.__webglTexture,j=jt(E),tt=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,vt=E.depthTexture.format===jn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===ai)dt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,tt,_t,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,vt,tt,_t,0);else if(E.depthTexture.format===jn)dt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,tt,_t,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,vt,tt,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function zt(D){const E=n.get(D),W=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){const ot=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ot){const nt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ot.removeEventListener("dispose",nt)};ot.addEventListener("dispose",nt),E.__depthDisposeCallback=nt}E.__boundDepthTexture=ot}if(D.depthTexture&&!E.__autoAllocateDepthBuffer)if(W)for(let ot=0;ot<6;ot++)ut(E.__webglFramebuffer[ot],D,ot);else D.texture.mipmaps.length>0?ut(E.__webglFramebuffer[0],D,0):ut(E.__webglFramebuffer,D,0);else if(W){E.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ot]),E.__webglDepthbuffer[ot]===void 0)E.__webglDepthbuffer[ot]=i.createRenderbuffer(),Ct(E.__webglDepthbuffer[ot],D,!1);else{const nt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=E.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,xt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Ct(E.__webglDepthbuffer,D,!1);else{const nt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(D,E,W){const ot=n.get(D);E!==void 0&&rt(ot.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&zt(D)}function Kt(D){const E=D.texture,W=n.get(D),ot=n.get(E);D.addEventListener("dispose",F),A(D);const nt=D.textures,xt=D.isWebGLCubeRenderTarget===!0,_t=nt.length>1;if(_t||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=E.version,a.memory.textures++),xt){W.__webglFramebuffer=[];for(let j=0;j<6;j++)if(E.mipmaps.length>0){W.__webglFramebuffer[j]=[];for(let tt=0;tt<E.mipmaps.length;tt++)W.__webglFramebuffer[j][tt]=i.createFramebuffer()}else W.__webglFramebuffer[j]=i.createFramebuffer()}else{if(E.mipmaps.length>0){W.__webglFramebuffer=[];for(let j=0;j<E.mipmaps.length;j++)W.__webglFramebuffer[j]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(_t)for(let j=0,tt=nt.length;j<tt;j++){const vt=n.get(nt[j]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&dt(D)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let j=0;j<nt.length;j++){const tt=nt[j];W.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[j]);const vt=r.convert(tt.format,tt.colorSpace),Dt=r.convert(tt.type),U=b(tt.internalFormat,vt,Dt,tt.normalized,tt.colorSpace,D.isXRRenderTarget===!0),J=jt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,U,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,W.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Ct(W.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xt){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),Bt(i.TEXTURE_CUBE_MAP,E);for(let j=0;j<6;j++)if(E.mipmaps.length>0)for(let tt=0;tt<E.mipmaps.length;tt++)rt(W.__webglFramebuffer[j][tt],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,tt);else rt(W.__webglFramebuffer[j],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);_(E)?S(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let j=0,tt=nt.length;j<tt;j++){const vt=nt[j],Dt=n.get(vt);let U=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(U=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(U,Dt.__webglTexture),Bt(U,vt),rt(W.__webglFramebuffer,D,vt,i.COLOR_ATTACHMENT0+j,U,0),_(vt)&&S(U)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(j=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,ot.__webglTexture),Bt(j,E),E.mipmaps.length>0)for(let tt=0;tt<E.mipmaps.length;tt++)rt(W.__webglFramebuffer[tt],D,E,i.COLOR_ATTACHMENT0,j,tt);else rt(W.__webglFramebuffer,D,E,i.COLOR_ATTACHMENT0,j,0);_(E)?S(j):E.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&zt(D)}function k(D){const E=D.textures;for(let W=0,ot=E.length;W<ot;W++){const nt=E[W];if(_(nt)&&nt.mipmapsAutoUpdate===!0){const xt=w(D),_t=n.get(nt).__webglTexture;e.bindTexture(xt,_t),S(xt),e.unbindTexture()}}}const Se=[];function Jt(D){if(D.samples>0){if(dt(D)===!1){const E=D.textures,W=D.width,ot=D.height;let nt=i.COLOR_BUFFER_BIT;const xt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(D),j=E.length>1;if(j)for(let vt=0;vt<E.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let vt=0;vt<E.length;vt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[vt]);const Dt=n.get(E[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Dt,0)}i.blitFramebuffer(0,0,W,ot,0,0,W,ot,nt,i.NEAREST),l===!0&&(Se.length=0,Se.push(i.COLOR_ATTACHMENT0+vt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Se.push(xt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Se))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let vt=0;vt<E.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,_t.__webglColorRenderbuffer[vt]);const Dt=n.get(E[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,Dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){const E=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function jt(D){return Math.min(s.maxSamples,D.samples)}function dt(D){const E=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function be(D){const E=a.render.frame;h.get(D)!==E&&(h.set(D,E),D.update())}function Gt(D,E){const W=D.colorSpace,ot=D.format,nt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||W!==Hr&&W!==gn&&(he.getTransfer(W)===_e?(ot!==zn||nt!==un)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):fe("WebGLTextures: Unsupported texture color space:",W)),E}function Wt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=yt,this.resetTextureUnits=q,this.getTextureUnits=Q,this.setTextureUnits=it,this.setTexture2D=ht,this.setTexture2DArray=pt,this.setTexture3D=At,this.setTextureCube=st,this.rebindTextures=Vt,this.setupRenderTarget=Kt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=dt,this.dispose=I}function gx(i,t){function e(n,s=gn){let r;const a=he.getTransfer(s);if(n===un)return i.UNSIGNED_BYTE;if(n===Ko)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mh)return i.BYTE;if(n===Sh)return i.SHORT;if(n===ks)return i.UNSIGNED_SHORT;if(n===$o)return i.INT;if(n===Xn)return i.UNSIGNED_INT;if(n===mn)return i.FLOAT;if(n===qn)return i.HALF_FLOAT;if(n===Th)return i.ALPHA;if(n===Eh)return i.RGB;if(n===zn)return i.RGBA;if(n===ai)return i.DEPTH_COMPONENT;if(n===jn)return i.DEPTH_STENCIL;if(n===Jo)return i.RED;if(n===Qo)return i.RED_INTEGER;if(n===Ui)return i.RG;if(n===jo)return i.RG_INTEGER;if(n===tl)return i.RGBA_INTEGER;if(n===Nr||n===Fr||n===Ur||n===Or)if(a===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oo||n===lo||n===co||n===ho)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===oo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===lo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===co)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ho)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===uo||n===fo||n===po||n===mo||n===go||n===kr||n===xo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===uo||n===fo)return a===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===po)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===mo)return r.COMPRESSED_R11_EAC;if(n===go)return r.COMPRESSED_SIGNED_R11_EAC;if(n===kr)return r.COMPRESSED_RG11_EAC;if(n===xo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===vo||n===yo||n===_o||n===Mo||n===So||n===bo||n===wo||n===To||n===Eo||n===Ao||n===Ro||n===Co||n===Lo||n===Po)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_o)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===So)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===To)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Eo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ao)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ro)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Co)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Lo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Po)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Do||n===Io||n===No)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Do)return a===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Io)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===No)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fo||n===Uo||n===Gr||n===Oo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Uo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const xx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class yx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new kh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new li({vertexShader:xx,fragmentShader:vx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new K(new ze(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _x extends zi{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,m=null,f=null;const y=typeof XRWebGLBinding<"u",p=new yx,g={},v=e.getContextAttributes();let _=null,S=null;const w=[],b=[],x=new gt;let M=null,A=null;const T=new An;T.viewport=new Ce;const P=new An;P.viewport=new Ce;const F=[T,P],N=new Rf;let z=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let ht=w[V];return ht===void 0&&(ht=new wa,w[V]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(V){let ht=w[V];return ht===void 0&&(ht=new wa,w[V]=ht),ht.getGripSpace()},this.getHand=function(V){let ht=w[V];return ht===void 0&&(ht=new wa,w[V]=ht),ht.getHandSpace()};function H(V){const ht=b.indexOf(V.inputSource);if(ht===-1)return;const pt=w[ht];pt!==void 0&&(pt.update(V.inputSource,V.frame,c||a),pt.dispatchEvent({type:V.type,data:V.inputSource}))}function L(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",B);for(let V=0;V<w.length;V++){const ht=b[V];ht!==null&&(b[V]=null,w[V].disconnect(ht))}z=null,I=null,p.reset();for(const V in g)delete g[V];if(t.setRenderTarget(_),m=null,u=null,d=null,s=null,S=null,yt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),A!==null){const V=A.camera;V.fov=A.fov,V.zoom=A.zoom,V.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",L),s.addEventListener("inputsourceschange",B),v.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,At=null,st=null;v.depth&&(st=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=v.stencil?jn:ai,At=v.stencil?ds:Xn);const Lt={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Lt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new Hn(u.textureWidth,u.textureHeight,{format:zn,type:un,depthTexture:new fs(u.textureWidth,u.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const pt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new Hn(m.framebufferWidth,m.framebufferHeight,{format:zn,type:un,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),yt.setContext(s),yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function B(V){for(let ht=0;ht<V.removed.length;ht++){const pt=V.removed[ht],At=b.indexOf(pt);At>=0&&(b[At]=null,w[At].disconnect(pt))}for(let ht=0;ht<V.added.length;ht++){const pt=V.added[ht];let At=b.indexOf(pt);if(At===-1){for(let Lt=0;Lt<w.length;Lt++)if(Lt>=b.length){b.push(pt),At=Lt;break}else if(b[Lt]===null){b[Lt]=pt,At=Lt;break}if(At===-1)break}const st=w[At];st&&st.connect(pt)}}function O(V,ht){ht===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(ht.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let ht=V.near,pt=V.far;p.texture!==null&&(p.depthNear>0&&(ht=p.depthNear),p.depthFar>0&&(pt=p.depthFar)),N.near=P.near=T.near=ht,N.far=P.far=T.far=pt,(z!==N.near||I!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),z=N.near,I=N.far),N.layers.mask=V.layers.mask|6,T.layers.mask=N.layers.mask&-5,P.layers.mask=N.layers.mask&-3;const At=V.parent,st=N.cameras;O(N,At);for(let Lt=0;Lt<st.length;Lt++)O(st[Lt],At);N.projectionMatrix.copy(T.projectionMatrix),N.projectionMatrixInverse.copy(T.projectionMatrixInverse),A===null&&V.isPerspectiveCamera&&(A={camera:V,fov:V.fov,zoom:V.zoom}),q(V,N,At)};function q(V,ht,pt){pt===null?V.matrix.copy(ht.matrixWorld):(V.matrix.copy(pt.matrixWorld),V.matrix.invert(),V.matrix.multiply(ht.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(ht.projectionMatrix),V.projectionMatrixInverse.copy(ht.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Bo*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(V){l=V,u!==null&&(u.fixedFoveation=V),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=V)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(V){return g[V]};let Q=null;function it(V,ht){if(h=ht.getViewerPose(c||a),f=ht,h!==null){const pt=h.views;m!==null&&(t.setRenderTargetFramebuffer(S,m.framebuffer),t.setRenderTarget(S));let At=!1;pt.length!==N.cameras.length&&(N.cameras.length=0,At=!0);for(let It=0;It<pt.length;It++){const Bt=pt[It];let Ht=null;if(m!==null)Ht=m.getViewport(Bt);else{const at=d.getViewSubImage(u,Bt);Ht=at.viewport,It===0&&(t.setRenderTargetTextures(S,at.colorTexture,at.depthStencilTexture),t.setRenderTarget(S))}let $=F[It];$===void 0&&($=new An,$.layers.enable(It),$.viewport=new Ce,F[It]=$),$.matrix.fromArray(Bt.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(Bt.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),It===0&&(N.matrix.copy($.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),At===!0&&N.cameras.push($)}const st=s.enabledFeatures;if(st&&st.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();const It=d.getDepthInformation(pt[0]);It&&It.isValid&&It.texture&&p.init(It,s.renderState)}if(st&&st.includes("camera-access")&&y){t.state.unbindTexture(),d=n.getBinding();for(let It=0;It<pt.length;It++){const Bt=pt[It].camera;if(Bt){let Ht=g[Bt];Ht||(Ht=new kh,g[Bt]=Ht);const $=d.getCameraImage(Bt);Ht.sourceTexture=$}}}}for(let pt=0;pt<w.length;pt++){const At=b[pt],st=w[pt];At!==null&&st!==void 0&&st.update(At,ht,c||a)}Q&&Q(V,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),f=null}const yt=new nu;yt.setAnimationLoop(it),this.setAnimationLoop=function(V){Q=V},this.dispose=function(){}}}const Mx=new me,fu=new Qt;fu.set(-1,0,0,0,1,0,0,0,1);function Sx(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Jh(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,v,_,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),d(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&m(p,g,S)):g.isMeshMatcapMaterial?(r(p,g),f(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),y(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,v,_):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===an&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===an&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const v=t.get(g),_=v.envMap,S=v.envMapRotation;_&&(p.envMap.value=_,p.envMapRotation.value.setFromMatrix4(Mx.makeRotationFromEuler(S)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(fu),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,v,_){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=_*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function m(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===an&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function f(p,g){g.matcap&&(p.matcap.value=g.matcap)}function y(p,g){const v=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function bx(i,t,e,n){let s={},r={};function a(v,_){const S=_.program;n.uniformBlockBinding(v,S,s[v.id])}function o(v,_){let S=s[v.id];S===void 0&&(f(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",p));const w=_.program;n.updateUBOMapping(v,w);const b=t.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){const _=i.createBuffer(),S=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(v){const _=s[v.id],S=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let b=0,x=S.length;b<x;b++){const M=S[b];if(Array.isArray(M))for(let A=0,T=M.length;A<T;A++)h(M[A],b,A,w);else h(M,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,_,S,w){if(u(v,_,S,w)===!0){const b=v.__offset,x=v.value;if(Array.isArray(x)){let M=0;for(let A=0;A<x.length;A++){const T=x[A],P=y(T,!0);d(T,v.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function d(v,_,S){typeof v=="number"||typeof v=="boolean"?_[S]=v:v.isMatrix3?(_[S]=v.elements[0],_[S+1]=v.elements[1],_[S+2]=v.elements[2],_[S+3]=0,_[S+4]=v.elements[3],_[S+5]=v.elements[4],_[S+6]=v.elements[5],_[S+7]=0,_[S+8]=v.elements[6],_[S+9]=v.elements[7],_[S+10]=v.elements[8],_[S+11]=0):ArrayBuffer.isView(v)?_.set(v.subarray(0,_.length-S),S):v.toArray(_,S)}function u(v,_,S,w){const b=v.value,x=_+"_"+S;if(Array.isArray(b)){w[x]===void 0&&(w[x]=[]);const M=w[x];let A=!1;for(let T=0;T<b.length;T++)m(b[T],M,T)===!0&&(A=!0);return A}return m(b,w,x)}function m(v,_,S){if(_[S]===void 0)return typeof v=="number"||typeof v=="boolean"?_[S]=v:ArrayBuffer.isView(v)?_[S]=v.slice():_[S]=v.clone(),!0;{const w=_[S];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return _[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function f(v){const _=v.uniforms;let S=0;const w=16;for(let x=0,M=_.length;x<M;x++){const A=Array.isArray(_[x])?_[x]:[_[x]];for(let T=0,P=A.length;T<P;T++){const F=A[T],N=Array.isArray(F.value)?F.value:[F.value],z=Array.isArray(_[x])||Array.isArray(F.value);let I=S;for(let L=0,B=N.length;L<B;L++){const O=N[L],q=y(O,z),Q=S%w,it=Q%q.boundary,yt=Q+it;S+=it,yt!==0&&w-yt<q.storage&&(S+=w-yt),L===0&&(I=S),S+=q.storage}const H=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new H((S-I)/Float32Array.BYTES_PER_ELEMENT),F.__offset=I}}const b=S%w;return b>0&&(S+=w-b),v.__size=S,v.__cache={},this}function y(v,_){const S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",v),_===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(v){const _=v.target;_.removeEventListener("dispose",p),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function g(){for(const v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}const wx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Nn=null;function Tx(){return Nn===null&&(Nn=new Qr(wx,16,16,Ui,qn),Nn.name="DFG_LUT",Nn.minFilter=Ye,Nn.magFilter=Ye,Nn.wrapS=rn,Nn.wrapT=rn,Nn.generateMipmaps=!1,Nn.needsUpdate=!0),Nn}class Ex{constructor(t={}){const{canvas:e=ad(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:m=un}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const y=m,p=new Set([tl,jo,Qo]),g=new Set([un,Xn,ks,ds,Ko,Zo]),v=new Uint32Array(4),_=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]};let w=null,b=null;const x=[],M=[];let A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let P=!1,F=null,N=null,z=null,I=null;this._outputColorSpace=ve;let H=0,L=0,B=null,O=-1,q=null;const Q=new Ce,it=new Ce;let yt=null;const V=new Pt(0);let ht=0,pt=e.width,At=e.height,st=1,Lt=null,oe=null;const It=new Ce(0,0,pt,At),Bt=new Ce(0,0,pt,At);let Ht=!1;const $=new Vs,at=new rl;let et=!1,ft=!1;const rt=new me,Ct=new C,ut=new Ce,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Vt=!1;function Kt(){return B===null?st:1}let k=n;function Se(R,G){return e.getContext(R,G)}let Jt,jt,dt,be,Gt,Wt,D,E,W,ot,nt,xt,_t,j,tt,vt,Dt,U,J,lt,mt,bt,wt;try{const R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${qo}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),k===null){const G="webgl2";if(k=Se(G,R),k===null)throw Se(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xt()}catch(R){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),fe("WebGLRenderer: "+R.message),R}function Xt(){Jt=new Cm(k),Jt.init(),mt=new gx(k,Jt),jt=new vm(k,Jt,t,mt),dt=new px(k,Jt),jt.reversedDepthBuffer&&u&&dt.buffers.depth.setReversed(!0),N=k.createFramebuffer(),z=k.createFramebuffer(),I=k.createFramebuffer(),be=new Dm(k),Gt=new tx,Wt=new mx(k,Jt,dt,Gt,jt,mt,be),D=new Rm(T),E=new Lf(k),bt=new gm(k,E),W=new Lm(k,E,be,bt),ot=new Nm(k,W,E,bt,be),U=new Im(k,jt,Wt),tt=new ym(Gt),nt=new jg(T,D,Jt,jt,bt,tt),xt=new Sx(T,Gt),_t=new nx,j=new lx(Jt),Dt=new mm(T,D,dt,ot,f,l),vt=new fx(T,ot,jt),wt=new bx(k,be,jt,dt),J=new xm(k,Jt,be),lt=new Pm(k,Jt,be),be.programs=nt.programs,T.capabilities=jt,T.extensions=Jt,T.properties=Gt,T.renderLists=_t,T.shadowMap=vt,T.state=dt,T.info=be}y!==un&&(A=new Um(y,e.width,e.height,o,s,r));const ct=new _x(T,k);this.xr=ct,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const R=Jt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Jt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(R){R===void 0||R===st||(st=R,this.setSize(pt,At,!1))},this.getSize=function(R){return R.set(pt,At)},this.setSize=function(R,G,Z=!0){if(ct.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}pt=R,At=G,e.width=Math.floor(R*st),e.height=Math.floor(G*st),Z===!0&&(e.style.width=R+"px",e.style.height=G+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(pt*st,At*st).floor()},this.setDrawingBufferSize=function(R,G,Z){pt=R,At=G,st=Z,e.width=Math.floor(R*Z),e.height=Math.floor(G*Z),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,R,G)},this.setEffects=function(R){if(y===un){fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let G=0;G<R.length;G++)if(R[G].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(Q)},this.getViewport=function(R){return R.copy(It)},this.setViewport=function(R,G,Z,X){R.isVector4?It.set(R.x,R.y,R.z,R.w):It.set(R,G,Z,X),dt.viewport(Q.copy(It).multiplyScalar(Kt()).round())},this.getScissor=function(R){return R.copy(Bt)},this.setScissor=function(R,G,Z,X){R.isVector4?Bt.set(R.x,R.y,R.z,R.w):Bt.set(R,G,Z,X),dt.scissor(it.copy(Bt).multiplyScalar(Kt()).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(R){dt.setScissorTest(Ht=R)},this.setOpaqueSort=function(R){Lt=R},this.setTransparentSort=function(R){oe=R},this.getClearColor=function(R){return R.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(R=!0,G=!0,Z=!0){let X=0;if(R){let Y=!1;if(B!==null){const Mt=B.texture.format;Y=p.has(Mt)}if(Y){const Mt=B.texture.type,Nt=g.has(Mt),St=Dt.getClearColor(),Rt=Dt.getClearAlpha(),kt=St.r,qt=St.g,ce=St.b;Nt?(v[0]=kt,v[1]=qt,v[2]=ce,v[3]=Rt,k.clearBufferuiv(k.COLOR,0,v)):(_[0]=kt,_[1]=qt,_[2]=ce,_[3]=Rt,k.clearBufferiv(k.COLOR,0,_))}else X|=k.COLOR_BUFFER_BIT}G&&(X|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(X|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&k.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),F=R},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),A!==null&&A.dispose(),Dt.dispose(),_t.dispose(),j.dispose(),Wt.dispose(),Gt.dispose(),D.dispose(),ot.dispose(),W.dispose(),bt.dispose(),wt.dispose(),nt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Sl),ct.removeEventListener("sessionend",bl),_i.stop()};function ne(R){R.preventDefault(),Bl("WebGLRenderer: Context Lost."),P=!0}function Ot(){Bl("WebGLRenderer: Context Restored."),P=!1;const R=be.autoReset,G=vt.enabled,Z=vt.autoUpdate,X=vt.needsUpdate,Y=vt.type;Xt(),be.autoReset=R,vt.enabled=G,vt.autoUpdate=Z,vt.needsUpdate=X,vt.type=Y}function Tt(R){fe("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ie(R){const G=R.target;G.removeEventListener("dispose",ie),Fe(G)}function Fe(R){Mn(R),Gt.remove(R)}function Mn(R){const G=Gt.get(R).programs;G!==void 0&&(G.forEach(function(Z){nt.releaseProgram(Z)}),(R.isShaderMaterial||R.isNodeMaterial)&&nt.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,Z,X,Y,Mt){G===null&&(G=zt);const Nt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,St=Mu(R,G,Z,X,Y);dt.setMaterial(X,Nt);let Rt=Z.index,kt=1;if(X.wireframe===!0){if(Rt=W.getWireframeAttribute(Z),Rt===void 0)return;kt=2}const qt=Z.drawRange,ce=Z.attributes.position;let Ut=qt.start*kt,le=(qt.start+qt.count)*kt;Mt!==null&&(Ut=Math.max(Ut,Mt.start*kt),le=Math.min(le,(Mt.start+Mt.count)*kt)),Rt!==null?(Ut=Math.max(Ut,0),le=Math.min(le,Rt.count)):ce!=null&&(Ut=Math.max(Ut,0),le=Math.min(le,ce.count));const De=le-Ut;if(De<0||De===1/0)return;bt.setup(Y,X,St,Z,Rt);let we,Me=J;if(Rt!==null&&(we=E.get(Rt),Me=lt,Me.setIndex(we)),Y.isMesh)X.wireframe===!0?(dt.setLineWidth(X.wireframeLinewidth*Kt()),Me.setMode(k.LINES)):Me.setMode(k.TRIANGLES);else if(Y.isLine){let $e=X.linewidth;$e===void 0&&($e=1),dt.setLineWidth($e*Kt()),Y.isLineSegments?Me.setMode(k.LINES):Y.isLineLoop?Me.setMode(k.LINE_LOOP):Me.setMode(k.LINE_STRIP)}else Y.isPoints?Me.setMode(k.POINTS):Y.isSprite&&Me.setMode(k.TRIANGLES);if(Y.isBatchedMesh)if(Jt.get("WEBGL_multi_draw"))Me.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const $e=Y._multiDrawStarts,Ft=Y._multiDrawCounts,en=Y._multiDrawCount,ge=Rt?E.get(Rt).bytesPerElement:1,Mi=Gt.get(X).currentProgram.getUniforms();for(let Ke=0;Ke<en;Ke++)Mi.setValue(k,"_gl_DrawID",Ke),Me.render($e[Ke]/ge,Ft[Ke])}else if(Y.isInstancedMesh)Me.renderInstances(Ut,De,Y.count);else if(Z.isInstancedBufferGeometry){const $e=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ft=Math.min(Z.instanceCount,$e);Me.renderInstances(Ut,De,Ft)}else Me.render(Ut,De)};function Ml(R,G,Z,X){F!==null&&R.isNodeMaterial&&F.setObject(X,R),et===!0&&tt.setState(R,Z,!1),R.transparent===!0&&R.side===je&&R.forceSinglePass===!1?(R.side=an,R.needsUpdate=!0,Ss(R,G,X),R.side=Ii,R.needsUpdate=!0,Ss(R,G,X),R.side=je):Ss(R,G,X)}this.compile=function(R,G,Z=null){Z===null&&(Z=R),F!==null&&F.renderStart(R,G,Z),b=j.get(Z),b.init(G),M.push(b),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(G.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),R!==Z&&R.traverseVisible(function(Y){Y.isLight&&Y.layers.test(G.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),b.setupLights(),F!==null&&F.updateLights(b.state.lightsArray),ft=this.localClippingEnabled,et=tt.init(this.clippingPlanes,ft),et===!0&&tt.setGlobalState(this.clippingPlanes,G),F!==null&&vt.render(b.state.shadowsArray,Z,G);const X=new Set;return R.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Mt=Y.material;if(Mt)if(Array.isArray(Mt))for(let Nt=0;Nt<Mt.length;Nt++){const St=Mt[Nt];Ml(St,Z,G,Y),X.add(St)}else Ml(Mt,Z,G,Y),X.add(Mt)}),b=M.pop(),F!==null&&F.renderEnd(),X},this.compileAsync=function(R,G,Z=null){const X=this.compile(R,G,Z);return new Promise(Y=>{function Mt(){if(X.forEach(function(Nt){const Rt=Gt.get(Nt).currentProgram;(Rt===void 0||Rt.isReady())&&X.delete(Nt)}),X.size===0){Y(R);return}setTimeout(Mt,10)}Jt.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let ua=null;function yu(R){ua&&ua(R)}function Sl(){_i.stop()}function bl(){_i.start()}const _i=new nu;_i.setAnimationLoop(yu),typeof self<"u"&&_i.setContext(self),this.setAnimationLoop=function(R){ua=R,ct.setAnimationLoop(R),R===null?_i.stop():_i.start()},ct.addEventListener("sessionstart",Sl),ct.addEventListener("sessionend",bl),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;F!==null&&F.renderStart(R,G);const Z=ct.enabled===!0&&ct.isPresenting===!0,X=A!==null&&(B===null||Z)&&A.begin(T,B);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(G),G=ct.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,G,B),b=j.get(R,M.length),b.init(G),b.state.textureUnits=Wt.getTextureUnits(),M.push(b),rt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?at.setFromArrayCamera(G):$.setFromProjectionMatrix(rt,Cn,G.reversedDepth),ft=this.localClippingEnabled,et=tt.init(this.clippingPlanes,ft),w=_t.get(R,x.length),w.init(),x.push(w),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){const Nt=T.xr.getDepthSensingMesh();Nt!==null&&da(Nt,G,-1/0,T.sortObjects)}da(R,G,0,T.sortObjects),w.finish(),F!==null&&F.updateLights(b.state.lightsArray),T.sortObjects===!0&&w.sort(Lt,oe),Vt=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Vt&&Dt.addToRenderList(w,R),this.info.autoReset===!0&&this.info.reset(),et===!0&&tt.beginShadows();const Y=b.state.shadowsArray;if(vt.render(Y,R,G),et===!0&&tt.endShadows(),(X&&A.hasRenderPass())===!1){const Nt=w.opaque,St=w.transmissive;if(b.setupLights(),G.isArrayCamera){const Rt=G.cameras;if(St.length>0)for(let kt=0,qt=Rt.length;kt<qt;kt++){const ce=Rt[kt];Tl(Nt,St,R,ce)}Vt&&Dt.render(R);for(let kt=0,qt=Rt.length;kt<qt;kt++){const ce=Rt[kt];wl(w,R,ce,ce.viewport)}}else St.length>0&&Tl(Nt,St,R,G),Vt&&Dt.render(R),wl(w,R,G)}B!==null&&L===0&&(Wt.updateMultisampleRenderTarget(B),Wt.updateRenderTargetMipmap(B)),X&&A.end(T),R.isScene===!0&&R.onAfterRender(T,R,G),bt.resetDefaultState(),O=-1,q=null,M.pop(),M.length>0?(b=M[M.length-1],Wt.setTextureUnits(b.state.textureUnits),et===!0&&tt.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,F!==null&&F.renderEnd()};function da(R,G,Z,X){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)Z=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){const Nt=G.isArrayCamera?at:$;if(!R.frustumCulled||R.intersectsFrustum(Nt)){X&&ut.setFromMatrixPosition(R.matrixWorld).applyMatrix4(rt);const St=ot.update(R),Rt=R.material;Rt.visible&&w.push(R,St,Rt,Z,ut.z,null,G)}}else if(R.isMesh||R.isLine||R.isPoints){const Nt=G.isArrayCamera?at:$;if(!R.frustumCulled||R.intersectsFrustum(Nt)){const St=ot.update(R),Rt=R.material;if(X&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ut.copy(R.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),ut.copy(St.boundingSphere.center)),ut.applyMatrix4(R.matrixWorld).applyMatrix4(rt)),Array.isArray(Rt)){const kt=St.groups;for(let qt=0,ce=kt.length;qt<ce;qt++){const Ut=kt[qt],le=Rt[Ut.materialIndex];le&&le.visible&&w.push(R,St,le,Z,ut.z,Ut,G)}}else Rt.visible&&w.push(R,St,Rt,Z,ut.z,null,G)}}}const Mt=R.children;for(let Nt=0,St=Mt.length;Nt<St;Nt++)da(Mt[Nt],G,Z,X)}function wl(R,G,Z,X){const{opaque:Y,transmissive:Mt,transparent:Nt}=R;b.setupLightsView(Z),et===!0&&tt.setGlobalState(T.clippingPlanes,Z),X&&dt.viewport(Q.copy(X)),Y.length>0&&Qs(Y,G,Z),Mt.length>0&&Qs(Mt,G,Z),Nt.length>0&&Qs(Nt,G,Z),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Tl(R,G,Z,X){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[X.id]===void 0){const Ut=Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[X.id]=new Hn(1,1,{generateMipmaps:!0,type:Ut?qn:un,minFilter:Fi,samples:Math.max(4,jt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}const Mt=b.state.transmissionRenderTarget[X.id],Nt=X.viewport||Q;Mt.setSize(Nt.z*T.transmissionResolutionScale,Nt.w*T.transmissionResolutionScale);const St=T.getRenderTarget(),Rt=T.getActiveCubeFace(),kt=T.getActiveMipmapLevel();T.setRenderTarget(Mt),T.getClearColor(V),ht=T.getClearAlpha(),ht<1&&T.setClearColor(16777215,.5),T.clear(),Vt&&Dt.render(Z);const qt=T.toneMapping;T.toneMapping=ni;const ce=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),b.setupLightsView(X),et===!0&&tt.setGlobalState(T.clippingPlanes,X),Qs(R,Z,X),Wt.updateMultisampleRenderTarget(Mt),Wt.updateRenderTargetMipmap(Mt),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let le=0,De=G.length;le<De;le++){const we=G[le],{object:Me,geometry:$e,material:Ft,group:en}=we;if(Ft.side===je&&Me.layers.test(X.layers)){const ge=Ft.side;Ft.side=an,Ft.needsUpdate=!0,El(Me,Z,X,$e,Ft,en),Ft.side=ge,Ft.needsUpdate=!0,Ut=!0}}Ut===!0&&(Wt.updateMultisampleRenderTarget(Mt),Wt.updateRenderTargetMipmap(Mt))}T.setRenderTarget(St,Rt,kt),T.setClearColor(V,ht),ce!==void 0&&(X.viewport=ce),T.toneMapping=qt}function Qs(R,G,Z){const X=G.isScene===!0?G.overrideMaterial:null;for(let Y=0,Mt=R.length;Y<Mt;Y++){const Nt=R[Y],{object:St,geometry:Rt,group:kt}=Nt;let qt=Nt.material;qt.allowOverride===!0&&X!==null&&(qt=X),St.layers.test(Z.layers)&&El(St,G,Z,Rt,qt,kt)}}function El(R,G,Z,X,Y,Mt){F!==null&&Y.isNodeMaterial&&F.setObject(R,Y),R.onBeforeRender(T,G,Z,X,Y,Mt),R.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Y.onBeforeRender(T,G,Z,X,R,Mt),Y.transparent===!0&&Y.side===je&&Y.forceSinglePass===!1?(Y.side=an,Y.needsUpdate=!0,T.renderBufferDirect(Z,G,X,Y,R,Mt),Y.side=Ii,Y.needsUpdate=!0,T.renderBufferDirect(Z,G,X,Y,R,Mt),Y.side=je):T.renderBufferDirect(Z,G,X,Y,R,Mt),R.onAfterRender(T,G,Z,X,Y,Mt)}function Al(R){let G=0;for(const Z of R)Z.texture!==null&&G++;return G}function Ss(R,G,Z){G.isScene!==!0&&(G=zt);const X=Gt.get(R),Y=b.state.lights,Mt=b.state.shadowsArray,Nt=Y.state.version,St=nt.getParameters(R,Y.state,Mt,G,Z,b.state.lightProbeGridArray),Rt=nt.getProgramCacheKey(St);let kt=X.programs;X.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?G.environment:null,X.fog=G.fog;const qt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;X.envMap=D.get(R.envMap||X.environment,qt),X.envMapRotation=X.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,kt===void 0&&(R.addEventListener("dispose",ie),kt=new Map,X.programs=kt,X.programVariants=new Map);let ce=kt.get(Rt);if(ce!==void 0){if(X.currentProgram===ce&&X.lightsStateVersion===Nt)return Cl(R,St),ce}else St.uniforms=nt.getUniforms(R),F!==null&&R.isNodeMaterial&&F.build(R,Z,St),R.onBeforeCompile(St,T),ce=nt.acquireProgram(St,Rt),kt.set(Rt,ce),X.uniforms=St.uniforms;const Ut=X.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ut.clippingPlanes=tt.uniform),Cl(R,St),X.needsLights=bu(R),X.lightsStateVersion=Nt,X.needsLights&&(Ut.ambientLightColor.value=Y.state.ambient,Ut.sunLights.value=Y.state.sun,Ut.sunLightShadows.value=Y.state.sunShadow,Ut.directionalLights.value=Y.state.directional,Ut.directionalLightShadows.value=Y.state.directionalShadow,Ut.spotLights.value=Y.state.spot,Ut.spotLightShadows.value=Y.state.spotShadow,Ut.rectAreaLights.value=Y.state.rectArea,Ut.ltc_1.value=Y.state.rectAreaLTC1,Ut.ltc_2.value=Y.state.rectAreaLTC2,Ut.pointLights.value=Y.state.point,Ut.pointLightShadows.value=Y.state.pointShadow,Ut.hemisphereLights.value=Y.state.hemi,Ut.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ut.sunShadowCascade.value=Y.state.sunShadowCascade,Ut.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ut.spotLightMatrix.value=Y.state.spotLightMatrix,Ut.spotLightMap.value=Y.state.spotLightMap,Ut.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=Al(b.state.lightProbeGridArray),X.currentProgram=ce,X.uniformsList=null,ce}function _u(R,G,Z,X,Y){const Mt=Gt.get(R),Nt=Mt.currentProgram.id+","+X+","+Y;let St=Mt.programVariants.get(Nt);return St===void 0?(St=Ss(R,G,Z),Mt.programVariants.set(Nt,St)):(Mt.currentProgram=St,Mt.uniformsList=null,Mt.outputColorSpace=X,Mt.toneMapping=Y),St}function Rl(R){if(R.uniformsList===null){const G=R.currentProgram.getUniforms();R.uniformsList=zr.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function Cl(R,G){const Z=Gt.get(R);Z.outputColorSpace=G.outputColorSpace,Z.batching=G.batching,Z.batchingColor=G.batchingColor,Z.instancing=G.instancing,Z.instancingColor=G.instancingColor,Z.instancingMorph=G.instancingMorph,Z.skinning=G.skinning,Z.morphTargets=G.morphTargets,Z.morphNormals=G.morphNormals,Z.morphColors=G.morphColors,Z.morphTargetsCount=G.morphTargetsCount,Z.numClippingPlanes=G.numClippingPlanes,Z.numIntersection=G.numClipIntersection,Z.vertexAlphas=G.vertexAlphas,Z.vertexTangents=G.vertexTangents,Z.toneMapping=G.toneMapping}function Mu(R,G,Z,X,Y){G.isScene!==!0&&(G=zt),Wt.resetTextureUnits();const Mt=G.fog,Nt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?G.environment:null,St=B===null?T.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:he.workingColorSpace,Rt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,kt=D.get(X.envMap||Nt,Rt),qt=X.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ce=!!Z.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ut=!!Z.morphAttributes.position,le=!!Z.morphAttributes.normal,De=!!Z.morphAttributes.color;let we=ni;X.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(we=T.toneMapping);const Me=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,$e=Me!==void 0?Me.length:0,Ft=Gt.get(X),en=b.state.lights;if(et===!0&&(ft===!0||R!==q)){const Re=R===q&&X.id===O;tt.setState(X,R,Re)}let ge=!1,Mi=!1;X.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==en.state.version||Y.isBatchedMesh&&Ft.batching===!1||!Y.isBatchedMesh&&Ft.batching===!0||Y.isBatchedMesh&&Ft.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ft.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ft.instancing===!1||!Y.isInstancedMesh&&Ft.instancing===!0||Y.isSkinnedMesh&&Ft.skinning===!1||!Y.isSkinnedMesh&&Ft.skinning===!0||Y.isInstancedMesh&&Ft.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ft.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ft.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ft.instancingMorph===!1&&Y.morphTexture!==null||Ft.envMap!==kt||X.fog===!0&&Ft.fog!==Mt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==tt.numPlanes||Ft.numIntersection!==tt.numIntersection)||Ft.vertexAlphas!==qt||Ft.vertexTangents!==ce||Ft.morphTargets!==Ut||Ft.morphNormals!==le||Ft.morphColors!==De||Ft.morphTargetsCount!==$e||Ft.numLightProbeGrids!==Al(b.state.lightProbeGridArray)?ge=!0:(Ft.outputColorSpace!==St||Ft.toneMapping!==we)&&(Mi=!0):(ge=!0,Ft.__version=X.version);let Ke=Ft.currentProgram;(ge===!0||Mi===!0)&&(Ke=Mi===!0?_u(X,G,Y,St,we):Ss(X,G,Y),F&&X.isNodeMaterial&&F.onUpdateProgram(X,Ke,Ft));let js=!1,ci=!1,Si=!1;const ue=Ke.getUniforms(),Xe=Ft.uniforms;if(dt.useProgram(Ke.program)&&(js=!0,ci=!0,Si=!0),X.id!==O&&(O=X.id,ci=!0),js||q!==R){dt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ue.setValue(k,"projectionMatrix",R.projectionMatrix),ue.setValue(k,"viewMatrix",R.matrixWorldInverse);const Oe=ue.map.cameraPosition;Oe!==void 0&&Oe.setValue(k,Ct.setFromMatrixPosition(R.matrixWorld)),jt.logarithmicDepthBuffer&&ue.setValue(k,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ue.setValue(k,"isOrthographic",R.isOrthographicCamera===!0),q!==R&&(q=R,ci=!0,Si=!0)}if(Ft.needsLights&&(en.state.sunShadowMap.length>0&&ue.setValue(k,"sunShadowMap",en.state.sunShadowMap,Wt),en.state.directionalShadowMap.length>0&&ue.setValue(k,"directionalShadowMap",en.state.directionalShadowMap,Wt),en.state.spotShadowMap.length>0&&ue.setValue(k,"spotShadowMap",en.state.spotShadowMap,Wt),en.state.pointShadowMap.length>0&&ue.setValue(k,"pointShadowMap",en.state.pointShadowMap,Wt)),Y.isSkinnedMesh){ue.setOptional(k,Y,"bindMatrix"),ue.setOptional(k,Y,"bindMatrixInverse");const Re=Y.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),ue.setValue(k,"boneTexture",Re.boneTexture,Wt))}Y.isBatchedMesh&&(ue.setOptional(k,Y,"batchingTexture"),ue.setValue(k,"batchingTexture",Y._matricesTexture,Wt),ue.setOptional(k,Y,"batchingIdTexture"),ue.setValue(k,"batchingIdTexture",Y._indirectTexture,Wt),ue.setOptional(k,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ue.setValue(k,"batchingColorTexture",Y._colorsTexture,Wt));const Sn=Z.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&U.update(Y,Z,Ke),(ci||Ft.receiveShadow!==Y.receiveShadow)&&(Ft.receiveShadow=Y.receiveShadow,ue.setValue(k,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&G.environment!==null&&(Xe.envMapIntensity.value=G.environmentIntensity),Xe.dfgLUT!==void 0&&(Xe.dfgLUT.value=Tx()),ci){if(ue.setValue(k,"toneMappingExposure",T.toneMappingExposure),Ft.needsLights&&Su(Xe,Si),Mt&&X.fog===!0&&xt.refreshFogUniforms(Xe,Mt),xt.refreshMaterialUniforms(Xe,X,st,At,b.state.transmissionRenderTarget[R.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){const Re=S;let Oe=0;for(const Pn of b.state.lightProbeGridArray)Pn.texture!==null&&(Re.textures[Oe]=Pn.texture,Re.min[Oe]=Pn.boundingBox.min,Re.max[Oe]=Pn.boundingBox.max,Re.resolution[Oe]=Pn.resolution,Re.intensity[Oe]=Pn.intensity,Oe++);for(const Pn in Re)Re[Pn].length=Oe;Xe.probesSH.value=Re.textures,Xe.probesMin.value=Re.min,Xe.probesMax.value=Re.max,Xe.probesResolution.value=Re.resolution,Xe.probesIntensity.value=Re.intensity}zr.upload(k,Rl(Ft),Xe,Wt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(zr.upload(k,Rl(Ft),Xe,Wt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ue.setValue(k,"center",Y.center),ue.setValue(k,"modelViewMatrix",Y.modelViewMatrix),ue.setValue(k,"normalMatrix",Y.normalMatrix),ue.setValue(k,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){const Re=X.uniformsGroups;for(let Oe=0,Pn=Re.length;Oe<Pn;Oe++){const Pl=Re[Oe];wt.update(Pl,Ke),wt.bind(Pl,Ke)}}return Ke}function Su(R,G){R.ambientLightColor.needsUpdate=G,R.sunLights.needsUpdate=G,R.sunLightShadows.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function bu(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(R,G,Z){const X=Gt.get(R);X.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Gt.get(R.texture).__webglTexture=G,Gt.get(R.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Z,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,G){const Z=Gt.get(R);Z.__webglFramebuffer=G,Z.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(R,G=0,Z=0){B=R,H=G,L=Z;let X=null,Y=!1,Mt=!1;if(R){const St=Gt.get(R);if(St.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(k.FRAMEBUFFER,St.__webglFramebuffer),Q.copy(R.viewport),it.copy(R.scissor),yt=R.scissorTest,dt.viewport(Q),dt.scissor(it),dt.setScissorTest(yt),O=-1;return}else if(St.__webglFramebuffer===void 0)Wt.setupRenderTarget(R);else if(St.__hasExternalTextures)Wt.rebindTextures(R,Gt.get(R.texture).__webglTexture,Gt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const qt=R.depthTexture;if(St.__boundDepthTexture!==qt){if(qt!==null&&Gt.has(qt)&&(R.width!==qt.image.width||R.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(R)}}const Rt=R.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(Mt=!0);const kt=Gt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(kt[G])?X=kt[G][Z]:X=kt[G],Y=!0):R.samples>0&&Wt.useMultisampledRTT(R)===!1?X=Gt.get(R).__webglMultisampledFramebuffer:Array.isArray(kt)?X=kt[Z]:X=kt,Q.copy(R.viewport),it.copy(R.scissor),yt=R.scissorTest}else Q.copy(It).multiplyScalar(st).round(),it.copy(Bt).multiplyScalar(st).round(),yt=Ht;if(Z!==0&&(X=N),dt.bindFramebuffer(k.FRAMEBUFFER,X)&&dt.drawBuffers(R,X),dt.viewport(Q),dt.scissor(it),dt.setScissorTest(yt),Y){const St=Gt.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+G,St.__webglTexture,Z)}else if(Mt){const St=G;for(let Rt=0;Rt<R.textures.length;Rt++){const kt=Gt.get(R.textures[Rt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Rt,kt.__webglTexture,Z,St)}}else if(R!==null&&Z!==0){const St=Gt.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,St.__webglTexture,Z)}O=-1};function Ll(R){const G=Gt.get(R);return(G.__readFormat!==R.format||G.__readType!==R.type)&&(G.__readFormat=R.format,G.__readType=R.type,G.__formatReadable=jt.textureFormatReadable(R.format),G.__typeReadable=jt.textureTypeReadable(R.type)),G}this.readRenderTargetPixels=function(R,G,Z,X,Y,Mt,Nt,St=0){if(!(R&&R.isWebGLRenderTarget)){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Gt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Nt!==void 0&&(Rt=Rt[Nt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt){const kt=dt.getBoundFramebuffer(k.READ_FRAMEBUFFER);dt.bindFramebuffer(k.READ_FRAMEBUFFER,Rt);try{const qt=R.textures[St],ce=qt.format,Ut=qt.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+St);const le=Ll(qt);if(le.__formatReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(le.__typeReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-X&&Z>=0&&Z<=R.height-Y&&k.readPixels(G,Z,X,Y,mt.convert(ce),mt.convert(Ut),Mt)}finally{dt.bindFramebuffer(k.READ_FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(R,G,Z,X,Y,Mt,Nt,St=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Gt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Nt!==void 0&&(Rt=Rt[Nt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt)if(G>=0&&G<=R.width-X&&Z>=0&&Z<=R.height-Y){const kt=dt.getBoundFramebuffer(k.READ_FRAMEBUFFER);dt.bindFramebuffer(k.READ_FRAMEBUFFER,Rt);const qt=R.textures[St],ce=qt.format,Ut=qt.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+St);const le=Ll(qt);if(le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const De=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,De),k.bufferData(k.PIXEL_PACK_BUFFER,Mt.byteLength,k.STREAM_READ),k.readPixels(G,Z,X,Y,mt.convert(ce),mt.convert(Ut),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),dt.bindFramebuffer(k.READ_FRAMEBUFFER,kt);const we=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await od(k,we,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,De),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Mt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(De),k.deleteSync(we),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,G=null,Z=0){const X=Math.pow(2,-Z),Y=Math.floor(R.image.width*X),Mt=Math.floor(R.image.height*X),Nt=G!==null?G.x:0,St=G!==null?G.y:0;Wt.setTexture2D(R,0),dt.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,Z,0,0,Nt,St,Y,Mt),dt.unbindTexture()},this.copyTextureToTexture=function(R,G,Z=null,X=null,Y=0,Mt=0){let Nt,St,Rt,kt,qt,ce,Ut,le,De;const we=R.isCompressedTexture?R.mipmaps[Mt]:R.image;if(Z!==null)Nt=Z.max.x-Z.min.x,St=Z.max.y-Z.min.y,Rt=Z.isBox3?Z.max.z-Z.min.z:1,kt=Z.min.x,qt=Z.min.y,ce=Z.isBox3?Z.min.z:0;else{const ue=Math.pow(2,-Y);Nt=Math.floor(R.width*ue),St=Math.floor(R.height*ue),R.isDataArrayTexture?Rt=we.depth:R.isData3DTexture?Rt=Math.floor(we.depth*ue):Rt=1,kt=0,qt=0,ce=0}X!==null?(Ut=X.x,le=X.y,De=X.z):(Ut=0,le=0,De=0);const Me=mt.convert(G.format),$e=mt.convert(G.type);let Ft;G.isData3DTexture?(Wt.setTexture3D(G,0),Ft=k.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Wt.setTexture2DArray(G,0),Ft=k.TEXTURE_2D_ARRAY):(Wt.setTexture2D(G,0),Ft=k.TEXTURE_2D),dt.activeTexture(k.TEXTURE0),dt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,G.flipY),dt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),dt.pixelStorei(k.UNPACK_ALIGNMENT,G.unpackAlignment);const en=dt.getParameter(k.UNPACK_ROW_LENGTH),ge=dt.getParameter(k.UNPACK_IMAGE_HEIGHT),Mi=dt.getParameter(k.UNPACK_SKIP_PIXELS),Ke=dt.getParameter(k.UNPACK_SKIP_ROWS),js=dt.getParameter(k.UNPACK_SKIP_IMAGES);dt.pixelStorei(k.UNPACK_ROW_LENGTH,we.width),dt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,we.height),dt.pixelStorei(k.UNPACK_SKIP_PIXELS,kt),dt.pixelStorei(k.UNPACK_SKIP_ROWS,qt),dt.pixelStorei(k.UNPACK_SKIP_IMAGES,ce);const ci=R.isDataArrayTexture||R.isData3DTexture,Si=G.isDataArrayTexture||G.isData3DTexture;if(R.isDepthTexture){const ue=Gt.get(R),Xe=Gt.get(G),Sn=Gt.get(ue.__renderTarget),Re=Gt.get(Xe.__renderTarget);dt.bindFramebuffer(k.READ_FRAMEBUFFER,Sn.__webglFramebuffer),dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Oe=0;Oe<Rt;Oe++)ci&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Gt.get(R).__webglTexture,Y,ce+Oe),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Gt.get(G).__webglTexture,Mt,De+Oe)),k.blitFramebuffer(kt,qt,kt+Nt,qt+St,Ut,le,Ut+Nt,le+St,k.DEPTH_BUFFER_BIT,k.NEAREST);dt.bindFramebuffer(k.READ_FRAMEBUFFER,null),dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Y!==0||R.isRenderTargetTexture||Gt.has(R)){const ue=Gt.get(R),Xe=Gt.get(G);dt.bindFramebuffer(k.READ_FRAMEBUFFER,z),dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,I);for(let Sn=0;Sn<Rt;Sn++)ci?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ue.__webglTexture,Y,ce+Sn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ue.__webglTexture,Y),Si?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Xe.__webglTexture,Mt,De+Sn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Xe.__webglTexture,Mt),Y!==0?k.blitFramebuffer(kt,qt,kt+Nt,qt+St,Ut,le,Ut+Nt,le+St,k.COLOR_BUFFER_BIT,k.NEAREST):Si?k.copyTexSubImage3D(Ft,Mt,Ut,le,De+Sn,kt,qt,Nt,St):k.copyTexSubImage2D(Ft,Mt,Ut,le,kt,qt,Nt,St);dt.bindFramebuffer(k.READ_FRAMEBUFFER,null),dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Si?R.isDataTexture||R.isData3DTexture?k.texSubImage3D(Ft,Mt,Ut,le,De,Nt,St,Rt,Me,$e,we.data):G.isCompressedArrayTexture?k.compressedTexSubImage3D(Ft,Mt,Ut,le,De,we.width,we.height,Rt,Me,we.data):k.texSubImage3D(Ft,Mt,Ut,le,De,Nt,St,Rt,Me,$e,we):R.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Mt,Ut,le,Nt,St,Me,$e,we.data):R.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Mt,Ut,le,we.width,we.height,Me,we.data):k.texSubImage2D(k.TEXTURE_2D,Mt,Ut,le,Nt,St,Me,$e,we);dt.pixelStorei(k.UNPACK_ROW_LENGTH,en),dt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ge),dt.pixelStorei(k.UNPACK_SKIP_PIXELS,Mi),dt.pixelStorei(k.UNPACK_SKIP_ROWS,Ke),dt.pixelStorei(k.UNPACK_SKIP_IMAGES,js),Mt===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&k.generateMipmap(Ft),dt.unbindTexture()},this.initRenderTarget=function(R){Gt.get(R).__webglFramebuffer===void 0&&Wt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Wt.setTextureCube(R,0):R.isData3DTexture?Wt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Wt.setTexture2DArray(R,0):Wt.setTexture2D(R,0),dt.unbindTexture()},this.resetState=function(){H=0,L=0,B=null,dt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}}const $s=6378137,Pi=2*Math.PI*$s,ns=Pi/2,$c=85.05112878,gs=Math.PI/180,Kc=180/Math.PI;function _s(i){return Math.max(-$c,Math.min($c,i))}function Zs(i){let t=((i+180)%360+360)%360-180;return t===-180&&i>0&&(t=180),t===180?-180:t}function Zc(i,t){const e=_s(i),n=Zs(t),s=$s*n*gs,r=$s*Math.log(Math.tan(Math.PI/4+e*gs/2));return{mx:s,my:r}}function Ax(i,t){const e=Zs(i/$s*Kc);return{lat:_s((2*Math.atan(Math.exp(t/$s))-Math.PI/2)*Kc),lon:e}}class Rx{constructor(t=0,e=0){this.set(t,e)}set(t,e){return this.lat=_s(t),this.lon=Zs(e),this.merc=Zc(this.lat,this.lon),this.cosLat=Math.max(.08,Math.cos(this.lat*gs)),this}latLonToLocal(t,e,n=0){const{mx:s,my:r}=Zc(t,e);let a=s-this.merc.mx;return a>ns&&(a-=Pi),a<-ns&&(a+=Pi),{x:a*this.cosLat,y:n,z:-(r-this.merc.my)*this.cosLat}}localToLatLon(t,e){const n=this.merc.mx+t/this.cosLat,s=this.merc.my-e/this.cosLat;return Ax(n,s)}tileBoundsLocal(t,e,n){const s=Math.pow(2,t),r=Pi/s,a=-ns+e*r,o=ns-n*r,l=o-r;let c=a-this.merc.mx;c>ns&&(c-=Pi),c<-ns&&(c+=Pi);const h=c+r,d=c*this.cosLat,u=h*this.cosLat,m=-(o-this.merc.my)*this.cosLat,f=-(l-this.merc.my)*this.cosLat;return{xMin:d,xMax:u,zMin:m,zMax:f,width:u-d,depth:f-m,centerX:(d+u)*.5,centerZ:(m+f)*.5}}}function pu(i,t,e){const n=Math.pow(2,e),s=_s(i),r=Zs(t),a=Math.floor((r+180)/360*n),o=s*gs,l=Math.floor((1-Math.log(Math.tan(o)+1/Math.cos(o))/Math.PI)/2*n);return{x:(a%n+n)%n,y:Math.max(0,Math.min(n-1,l))}}function hs(i,t,e){const n=Math.pow(2,e),s=_s(i),a=(Zs(t)+180)/360*n,o=s*gs,l=(1-Math.log(Math.tan(o)+1/Math.cos(o))/Math.PI)/2*n,c=(Math.floor(a)%n+n)%n,h=Math.max(0,Math.min(n-1,Math.floor(l)));return{tx:c,ty:h,u:a-Math.floor(a),v:Math.max(0,Math.min(1,l-h))}}function Jc(i,t){const e=Math.pow(2,t);return Pi/e*Math.max(.08,Math.cos(_s(i)*gs))}function Cx(i,t,e){return i*256+t+e/256-32768}function Lx(i,t,e){return`https://elevation-tiles-prod.s3.amazonaws.com/terrarium/${i}/${t}/${e}.png`}function Px(i,t,e){return`https://tiles.mapterhorn.com/${i}/${t}/${e}.webp`}function ml(i,t,e,n){return i==="topo"?`https://tile.opentopomap.org/${t}/${e}/${n}.png`:i==="sentinel"?`https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2021_3857/default/GoogleMapsCompatible/${t}/${n}/${e}.jpg`:`https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${t}/${n}/${e}`}function Dx(i,t){const e=i>=0?"N":"S",n=t>=0?"E":"W";return`${Math.abs(i).toFixed(4)}°${e} ${Math.abs(t).toFixed(4)}°${n}`}const Li=[{id:"grand-canyon",name:"Grand Canyon",region:"Arizona, USA",lat:36.0998,lon:-112.1125,spawnAltAGL:550,headingDeg:275,recommendedAircraft:"fighter",tagline:"Deep red-rock gorges for canyon runs & Mach passes"},{id:"iowa-farmlands",name:"Heartland Farmlands",region:"Iowa, USA",lat:42.0308,lon:-93.6319,spawnAltAGL:90,headingDeg:90,recommendedAircraft:"cropduster",tagline:"Grid agricultural fields built for low-level ag spraying"},{id:"swiss-alps",name:"Matterhorn & Zermatt",region:"Swiss Alps",lat:45.9766,lon:7.6586,spawnAltAGL:750,headingDeg:210,recommendedAircraft:"airliner",tagline:"Dramatic alpine ridges, glaciers & high valleys"},{id:"sf-bay",name:"Golden Gate & SF Bay",region:"California, USA",lat:37.8199,lon:-122.4783,spawnAltAGL:350,headingDeg:155,recommendedAircraft:"bushplane",tagline:"Coastal headlands, bay waters & Marin hills"},{id:"yosemite",name:"Yosemite Valley",region:"California, USA",lat:37.7425,lon:-119.563,spawnAltAGL:320,headingDeg:75,recommendedAircraft:"drone",tagline:"Shear granite cliffs ideal for FPV drone dives"},{id:"mount-fuji",name:"Mount Fuji",region:"Honshu, Japan",lat:35.3606,lon:138.7274,spawnAltAGL:900,headingDeg:315,recommendedAircraft:"fighter",tagline:"Iconic volcanic cone rising over coastal plains"},{id:"denver-front-range",name:"Rocky Mtn Front Range",region:"Colorado, USA",lat:39.7392,lon:-105.22,spawnAltAGL:500,headingDeg:270,recommendedAircraft:"bushplane",tagline:"High-altitude foothills meeting the Continental Divide"},{id:"ksfo",name:"San Francisco Intl (KSFO 28R)",region:"California Airport · Runway",lat:37.6152,lon:-122.3583,spawnAltAGL:0,headingDeg:298,onRunway:!0,recommendedAircraft:"airliner",tagline:"Bayshore Runway 28R takeoff straight toward SF skyline",runway:{lat:37.6152,lon:-122.3583,headingDeg:298,lengthM:3600,widthM:60,icao:"KSFO",rwyName:"28R"}},{id:"kase",name:"Aspen / Pitkin Co. (KASE 33)",region:"Colorado Airport · Runway",lat:39.2232,lon:-106.8688,spawnAltAGL:0,headingDeg:330,onRunway:!0,recommendedAircraft:"bushplane",tagline:"High-altitude mountain runway flanked by Rocky peaks",runway:{lat:39.2232,lon:-106.8688,headingDeg:330,lengthM:2440,widthM:45,icao:"KASE",rwyName:"33"}},{id:"kjfk",name:"JFK Intl / NYC (KJFK 31L)",region:"New York Airport · Runway",lat:40.6258,lon:-73.7702,spawnAltAGL:0,headingDeg:314,onRunway:!0,recommendedAircraft:"fighter",tagline:"Runway 31L launch lined up toward Manhattan skyscrapers",runway:{lat:40.6258,lon:-73.7702,headingDeg:314,lengthM:4400,widthM:60,icao:"KJFK",rwyName:"31L"}},{id:"manhattan",name:"Manhattan & NYC Harbor",region:"New York, USA · 3D Skyline",lat:40.7061,lon:-74.0131,spawnAltAGL:95,headingDeg:18,recommendedAircraft:"drone",tagline:"Real-world OSM 3D skyscrapers over Hudson & East River"}];function Ix(i){const t=i.trim().match(/^(-?\d+(?:\.\d+)?)\s*[,;\s]\s*(-?\d+(?:\.\d+)?)$/);if(!t)return null;const e=Number(t[1]),n=Number(t[2]);return!Number.isFinite(e)||!Number.isFinite(n)||e<-85||e>85||n<-180||n>180?null:{id:`coord-${e.toFixed(4)}-${n.toFixed(4)}`,name:`${e.toFixed(4)}, ${n.toFixed(4)}`,region:"Custom GPS Coordinates",lat:e,lon:n,spawnAltAGL:450,headingDeg:0,tagline:"Direct GPS jump"}}async function Nx(i,t){const e=(i||"").trim();if(!e)return[];const n=Ix(e);if(n)return[n];const s=`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(e)}&format=json&limit=5`,r=await fetch(s,{signal:t,mode:"cors",headers:{Accept:"application/json"}});if(!r.ok)throw new Error(`Search failed (${r.status})`);const a=await r.json();return Array.isArray(a)?a.map((o,l)=>{const c=Number(o.lat),h=Number(o.lon);if(!Number.isFinite(c)||!Number.isFinite(h))return null;const d=String(o.display_name||e).split(","),u=d[0].trim(),m=d.slice(1,3).map(f=>f.trim()).join(", ")||"Earth";return{id:`search-${l}-${o.place_id||l}`,name:u,region:m,lat:c,lon:h,spawnAltAGL:450,headingDeg:0,tagline:o.type?o.type.replace(/_/g," "):"Location"}}).filter(Boolean):[]}const te=256,Ya=15;function Fx(i,t,e,n=1){const s=1/Math.pow(2,n),r=t*s*(te-1),a=e*s*(te-1),o=s*(te-1),l=new Float32Array(te*te);for(let c=0;c<te;c++){const h=Math.min(te-1,Math.max(0,a+c/(te-1)*o)),d=Math.floor(h),u=Math.min(te-1,d+1),m=h-d,f=d*te,y=u*te;for(let p=0;p<te;p++){const g=Math.min(te-1,Math.max(0,r+p/(te-1)*o)),v=Math.floor(g),_=Math.min(te-1,v+1),S=g-v,w=i[f+v],b=i[f+_],x=i[y+v],M=i[y+_],A=w+(b-w)*S,T=x+(M-x)*S;l[c*te+p]=A+(T-A)*m}}return l}class Qc{constructor(t=6){this.maxConcurrent=t,this.active=0,this.queue=[]}enqueue(t,e,n=100){return new Promise((s,r)=>{if(e!=null&&e.aborted){r(new DOMException("Aborted","AbortError"));return}const a={task:t,resolve:s,reject:r,signal:e,priority:n,aborted:!1};if(e){const o=()=>{a.aborted=!0;const l=this.queue.indexOf(a);l!==-1&&(this.queue.splice(l,1),r(new DOMException("Aborted","AbortError")))};e.addEventListener("abort",o,{once:!0})}this.queue.push(a),this.queue.sort((o,l)=>o.priority-l.priority),this._drain()})}_drain(){var t;for(;this.active<this.maxConcurrent&&this.queue.length>0;){const e=this.queue.shift();if(e.aborted||(t=e.signal)!=null&&t.aborted){e.reject(new DOMException("Aborted","AbortError"));continue}this.active+=1,Promise.resolve().then(()=>e.task()).then(e.resolve,e.reject).finally(()=>{this.active-=1,this._drain()})}}}function Ux(i,t,e){const n=new Float32Array(te*te),s=Math.pow(2,i);for(let r=0;r<te;r++)for(let a=0;a<te;a++){const o=(t+a/255)/s,l=(e+r/255)/s,c=Math.sin(o*900)*Math.cos(l*850)*180+Math.sin(o*2100+l*1600)*75+Math.cos(o*4300-l*3800)*28;n[r*te+a]=Math.max(20,260+c)}return n}function Ox(i,t){const n=document.createElement("canvas");n.width=128,n.height=128;const s=n.getContext("2d"),r=s.createImageData(128,128),a=r.data;for(let l=0;l<128;l++){const c=Math.min(255,Math.floor(l/127*255));for(let h=0;h<128;h++){const d=Math.min(255,Math.floor(h/127*255)),u=i?i[c*256+d]:200;let m=84,f=108,y=76;if(t==="topo"){const g=Math.floor(u/150)%2;u<=2?(m=95,f=148,y=186):u<900?(m=g?196:210,f=g?212:222,y=g?168:182):u<2200?(m=g?204:188,f=g?192:176,y=g?148:134):(m=228,f=232,y=236)}else u<=1?(m=20,f=58,y=92):u<400?(m=68,f=98,y=58):u<1400?(m=108,f=104,y=72):u<2600?(m=128,f=114,y=98):(m=216,f=222,y=228);const p=(l*128+h)*4;a[p]=m,a[p+1]=f,a[p+2]=y,a[p+3]=255}}s.putImageData(r,0,0);const o=new _n(n);return o.colorSpace=ve,o.wrapS=rn,o.wrapT=rn,o.minFilter=Ye,o.magFilter=Ye,o.needsUpdate=!0,o}class zx{constructor(t=!1){this.isMobile=t,this.elevQueue=new Qc(t?10:16),this.imgQueue=new Qc(t?10:18),this.decodeCanvas=document.createElement("canvas"),this.decodeCanvas.width=te,this.decodeCanvas.height=te,this.decodeCtx=this.decodeCanvas.getContext("2d",{willReadFrequently:!0}),this.rawElevCache=new Map,this.maxRawElevCache=t?160:280}async _decodeBlobToImageData(t){if(typeof createImageBitmap=="function")try{const e=await createImageBitmap(t,{colorSpaceConversion:"none"});return this.decodeCtx.clearRect(0,0,te,te),this.decodeCtx.drawImage(e,0,0,te,te),e.close(),this.decodeCtx.getImageData(0,0,te,te)}catch{}return this._decodeBlobWithImage(t)}_decodeBlobWithImage(t){return new Promise((e,n)=>{const s=URL.createObjectURL(t),r=new Image;r.crossOrigin="anonymous",r.onload=()=>{try{this.decodeCtx.clearRect(0,0,te,te),this.decodeCtx.drawImage(r,0,0,te,te);const a=this.decodeCtx.getImageData(0,0,te,te);e(a)}catch(a){n(a)}finally{URL.revokeObjectURL(s)}},r.onerror=a=>{URL.revokeObjectURL(s),n(a)},r.src=s})}_decodeTerrariumImageData(t){const e=t.data,n=new Float32Array(te*te);for(let s=0;s<te*te;s++){const r=s*4,a=Cx(e[r],e[r+1],e[r+2]);n[s]=Number.isFinite(a)?Math.max(-500,Math.min(9e3,a)):0}return n}_cacheElev(t,e){if(this.rawElevCache.has(t)&&this.rawElevCache.delete(t),this.rawElevCache.set(t,e),this.rawElevCache.size>this.maxRawElevCache){const n=this.rawElevCache.keys().next().value;this.rawElevCache.delete(n)}}async loadElevationTile(t,e,n,s,r=100){if(t>Ya){const o=t-Ya,l=e>>o,c=n>>o,h=(1<<o)-1,d=await this.loadElevationTile(Ya,l,c,s,r);if(s!=null&&s.aborted)throw new DOMException("Aborted","AbortError");return{elev:Fx(d.elev,e&h,n&h,o),synthetic:d.synthetic}}const a=`${t}/${e}/${n}`;if(this.rawElevCache.has(a)){const o=this.rawElevCache.get(a);return this.rawElevCache.delete(a),this.rawElevCache.set(a,o),{elev:o,synthetic:!1}}return this.elevQueue.enqueue(async()=>{const o=[Lx(t,e,n),Px(t,e,n)];for(const l of o)try{const c=await fetch(l,{mode:"cors",signal:s});if(!c.ok)continue;const h=await c.blob();if(s!=null&&s.aborted)throw new DOMException("Aborted","AbortError");const d=await this._decodeBlobToImageData(h),u=this._decodeTerrariumImageData(d);return this._cacheElev(a,u),{elev:u,synthetic:!1}}catch(c){if((c==null?void 0:c.name)==="AbortError")throw c}return{elev:Ux(t,e,n),synthetic:!0}},s,r)}async loadImageryTexture(t,e,n,s,r,a,o,l=100){return this.imgQueue.enqueue(async()=>{const c=ml(t,e,n,s);try{const h=await fetch(c,{mode:"cors",signal:o});if(!h.ok)throw new Error(`HTTP ${h.status}`);const d=await h.blob();if(o!=null&&o.aborted)throw new DOMException("Aborted","AbortError");let u;if(typeof createImageBitmap=="function")try{const m=await createImageBitmap(d,{imageOrientation:"flipY"});if(o!=null&&o.aborted)throw m.close(),new DOMException("Aborted","AbortError");u=new Ge(m),u.flipY=!1,u.userData={bitmap:m},u.addEventListener("dispose",()=>{var f;if((f=u.userData)!=null&&f.bitmap){try{u.userData.bitmap.close()}catch{}u.userData.bitmap=null}})}catch(m){if((m==null?void 0:m.name)==="AbortError")throw m}if(!u){const m=await new Promise((f,y)=>{const p=URL.createObjectURL(d),g=new Image;g.crossOrigin="anonymous",g.onload=()=>{URL.revokeObjectURL(p),f(g)},g.onerror=v=>{URL.revokeObjectURL(p),y(v)},g.src=p});u=new Ge(m),u.flipY=!0}return u.colorSpace=ve,u.wrapS=rn,u.wrapT=rn,u.anisotropy=Math.min(8,Math.max(1,r||1)),u.minFilter=Fi,u.magFilter=Ye,u.generateMipmaps=!0,u.needsUpdate=!0,{texture:u,fallback:!1}}catch(h){if((h==null?void 0:h.name)==="AbortError")throw h;return{texture:Ox(a,t),fallback:!0}}},o,l)}}const $a=10;function Un(i,t,e){const n=Math.max(0,Math.min(255,t)),s=Math.max(0,Math.min(255,e)),r=Math.floor(n),a=Math.floor(s),o=Math.min(255,r+1),l=Math.min(255,a+1),c=n-r,h=s-a,d=i[a*te+r],u=i[a*te+o],m=i[l*te+r],f=i[l*te+o],y=d+(u-d)*c,p=m+(f-m)*c;return y+(p-y)*h}function Bx(i,t,e,n,s){const r=n+1,a=r*r,o=r*4,l=a+o,c=new Float32Array(l*3),h=new Float32Array(l*3),d=new Float32Array(l*2),u=t/255,m=e/255;for(let w=0;w<=n;w++){const b=w/n,x=b*255,M=(b-.5)*e;for(let A=0;A<=n;A++){const T=A/n,P=T*255,F=(T-.5)*t,N=Un(i,P,x),z=N<=.15?-8:N<1.5?-8+(N-.15)/1.35*9.5:N,I=w*r+A;c[I*3]=F,c[I*3+1]=z,c[I*3+2]=M,d[I*2]=T,d[I*2+1]=1-b;const H=Un(i,P-1,x),L=Un(i,P+1,x),B=Un(i,P,x-1),O=Un(i,P,x+1),q=(L-H)/(2*u),Q=(O-B)/(2*m);let it=-q,yt=1,V=-Q;const ht=1/Math.hypot(it,yt,V);h[I*3]=it*ht,h[I*3+1]=yt*ht,h[I*3+2]=V*ht}}const f=n*n*2,y=n*4*2,p=new Uint32Array((f+y)*3);let g=0;for(let w=0;w<n;w++)for(let b=0;b<n;b++){const x=w*r+b,M=x+1,A=x+r,T=A+1;p[g++]=x,p[g++]=A,p[g++]=M,p[g++]=M,p[g++]=A,p[g++]=T}const v=(w,b)=>{const x=a+v.offset;v.offset+=r;for(let M=0;M<r;M++){const A=w(M),T=x+M;c[T*3]=c[A*3],c[T*3+1]=c[A*3+1]-s,c[T*3+2]=c[A*3+2],h[T*3]=h[A*3],h[T*3+1]=h[A*3+1],h[T*3+2]=h[A*3+2],d[T*2]=d[A*2],d[T*2+1]=d[A*2+1]}for(let M=0;M<n;M++){const A=w(M),T=w(M+1),P=x+M,F=x+M+1;b?(p[g++]=A,p[g++]=P,p[g++]=T,p[g++]=T,p[g++]=P,p[g++]=F):(p[g++]=A,p[g++]=T,p[g++]=P,p[g++]=T,p[g++]=F,p[g++]=P)}};v.offset=0,v(w=>w,!1),v(w=>n*r+w,!0),v(w=>w*r,!0),v(w=>w*r+n,!1);const _=new Float32Array(l*3);for(let w=0;w<l;w++){const b=h[w*3+1],x=c[w*3+1];let M=1,A=1,T=1;if(b<.78){const F=1-Math.min(1,(.78-b)*2.2)*.24;M=F*1.02,A=F*.96,T=F*.92}if(x>2900){const P=Math.min(1,(x-2900)/1400)*Math.max(0,(b-.55)*2);M+=(1.1-M)*P*.45,A+=(1.12-A)*P*.45,T+=(1.16-T)*P*.45}_[w*3]=Math.min(1,M),_[w*3+1]=Math.min(1,A),_[w*3+2]=Math.min(1,T)}const S=new ye;return S.setAttribute("position",new Ae(c,3)),S.setAttribute("normal",new Ae(h,3)),S.setAttribute("uv",new Ae(d,2)),S.setAttribute("color",new Ae(_,3)),S.setIndex(new Ae(p,1)),S.computeBoundingSphere(),S}function kx(){if(typeof document>"u")return null;const i=256,t=new Float32Array(i*i),e=(h,d)=>{const u=Math.sin(h*127.1+d*311.7)*43758.5453123;return u-Math.floor(u)},n=(h,d,u)=>{const m=Math.floor(h),f=Math.floor(d),y=h-m,p=d-f,g=y*y*(3-2*y),v=p*p*(3-2*p),_=(m%u+u)%u,S=(_+1)%u,w=(f%u+u)%u,b=(w+1)%u,x=e(_,w),M=e(S,w),A=e(_,b),T=e(S,b);return x+(M-x)*g+(A-x+(x-M-A+T)*g)*v};for(let h=0;h<i;h++)for(let d=0;d<i;d++)t[h*i+d]=n(d/i*8,h/i*8,8)*.44+n(d/i*16,h/i*16,16)*.28+n(d/i*32,h/i*32,32)*.18+n(d/i*64,h/i*64,64)*.1;const s=document.createElement("canvas");s.width=i,s.height=i;const r=s.getContext("2d"),a=r.createImageData(i,i),o=a.data,l=5.2;for(let h=0;h<i;h++){const d=(h+i-1)%i,u=(h+1)%i;for(let m=0;m<i;m++){const f=(m+i-1)%i,y=(m+1)%i,p=(t[h*i+y]-t[h*i+f])*l,g=(t[u*i+m]-t[d*i+m])*l,v=Math.hypot(-p,-g,1),_=(h*i+m)*4;o[_]=Math.round((-p/v*.5+.5)*255),o[_+1]=Math.round((-g/v*.5+.5)*255),o[_+2]=Math.round((1/v*.5+.5)*255),o[_+3]=255}}r.putImageData(a,0,0);const c=new _n(s);return c.colorSpace=gn,c.wrapS=ke,c.wrapT=ke,c.repeat.set(8,8),c.needsUpdate=!0,c}function Gx(i,t){i.customProgramCacheKey=()=>"aeroearth-terrain-v40",i.onBeforeCompile=e=>{e.uniforms.uCliffTex=t.uCliffTex,e.uniforms.uCliffReady=t.uCliffReady,e.uniforms.uGroundTex=t.uGroundTex,e.uniforms.uGroundReady=t.uGroundReady,e.uniforms.uSnowTex=t.uSnowTex,e.uniforms.uSnowReady=t.uSnowReady,e.uniforms.uSunDir=t.uSunDir,e.uniforms.uSnowLine=t.uSnowLine,e.uniforms.uCliffTint=t.uCliffTint,e.uniforms.uGroundTint=t.uGroundTint,e.uniforms.uHazeColor=t.uHazeColor,e.uniforms.uHazeScale=t.uHazeScale,e.uniforms.uDetailStrength=t.uDetailStrength,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 vTerrainWorldPos;
        varying vec3 vTerrainWorldNormal;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
        vTerrainWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vTerrainWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D uCliffTex;
        uniform float uCliffReady;
        uniform sampler2D uGroundTex;
        uniform float uGroundReady;
        uniform sampler2D uSnowTex;
        uniform float uSnowReady;
        uniform vec3 uSunDir;
        uniform float uSnowLine;
        uniform vec3 uCliffTint;
        uniform vec3 uGroundTint;
        uniform vec3 uHazeColor;
        uniform float uHazeScale;
        uniform float uDetailStrength;
        varying vec3 vTerrainWorldPos;
        varying vec3 vTerrainWorldNormal;`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 twN = normalize(vTerrainWorldNormal);
        float twDist = length(vTerrainWorldPos - cameraPosition);
        float twMacroFade = 1.0 - smoothstep(1400.0, 6800.0, twDist);
        float twMicroFade = 1.0 - smoothstep(320.0, 1800.0, twDist);
        float twSlope = 1.0 - clamp(twN.y, 0.0, 1.0);
        float twMicro1 = sin(vTerrainWorldPos.x * 0.24 + vTerrainWorldPos.z * 0.17) * cos(vTerrainWorldPos.z * 0.29 - vTerrainWorldPos.x * 0.13);
        float twMicro2 = sin(vTerrainWorldPos.x * 1.15 - vTerrainWorldPos.z * 0.92) * 0.5;
        diffuseColor.rgb *= (1.0 + (twMicro1 * 0.03 + twMicro2 * 0.02) * twMicroFade);

        // Dual-scale ground biome micro-detail over satellite photography
        if (twSlope < 0.55 && vTerrainWorldPos.y > 2.0) {
          float flatMask = (1.0 - smoothstep(0.18, 0.55, twSlope)) * twMacroFade;
          if (uGroundReady > 0.5) {
            vec3 gMacro = texture2D(uGroundTex, vTerrainWorldPos.xz * 0.014).rgb;
            vec3 gMicro = texture2D(uGroundTex, vTerrainWorldPos.xz * 0.068).rgb;
            vec3 gBlend = mix(gMacro, gMicro, 0.42 * twMicroFade);
            vec3 gMod = clamp(gBlend * 1.45, 0.62, 1.32) * uGroundTint;
            diffuseColor.rgb *= mix(vec3(1.0), gMod, flatMask * 0.46 * uDetailStrength);
          } else {
            diffuseColor.rgb *= mix(vec3(1.0), uGroundTint, flatMask * 0.22);
          }
        }

        // True tri-planar cliff strata projection (crisp on every compass face)
        if (twSlope > 0.16) {
          float cliffMask = smoothstep(0.16, 0.52, twSlope) * twMacroFade;
          if (uCliffReady > 0.5) {
            vec2 triW = abs(twN.xz);
            triW /= max(0.001, triW.x + triW.y);
            vec3 cZYm = texture2D(uCliffTex, vTerrainWorldPos.zy * 0.0045).rgb;
            vec3 cXYm = texture2D(uCliffTex, vTerrainWorldPos.xy * 0.0045).rgb;
            vec3 cMacro = cZYm * triW.x + cXYm * triW.y;
            vec3 cZYf = texture2D(uCliffTex, vTerrainWorldPos.zy * 0.017).rgb;
            vec3 cXYf = texture2D(uCliffTex, vTerrainWorldPos.xy * 0.017).rgb;
            vec3 cMicro = cZYf * triW.x + cXYf * triW.y;
            vec3 rockSample = mix(cMacro, cMicro, 0.42 * twMicroFade);
            vec3 rockDetail = mix(vec3(1.0), clamp(rockSample * 1.36, 0.52, 1.28) * uCliffTint, cliffMask * 0.78 * uDetailStrength);
            diffuseColor.rgb *= rockDetail;
          } else {
            float strata = sin(vTerrainWorldPos.y * 0.22 + twMicro1 * 1.4) * 0.5 + 0.5;
            float fineStrata = sin(vTerrainWorldPos.y * 0.85 + vTerrainWorldPos.x * 0.03) * 0.5 + 0.5;
            vec3 rockTint = mix(vec3(0.72, 0.67, 0.62), vec3(0.98, 0.92, 0.84), strata * 0.7 + fineStrata * 0.3) * uCliffTint;
            diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * rockTint, cliffMask * 0.58 * uDetailStrength);
          }
        }

        // Dynamic alpine snow & glacier sastrugi splatting
        float snowMask = smoothstep(uSnowLine - 180.0, uSnowLine + 520.0, vTerrainWorldPos.y) * smoothstep(0.32, 0.68, twN.y);
        if (snowMask > 0.01) {
          vec3 sCol = uSnowReady > 0.5
            ? texture2D(uSnowTex, vTerrainWorldPos.xz * 0.009).rgb
            : vec3(0.93, 0.96, 1.0);
          float sparkle = pow(max(dot(twN, normalize(uSunDir)), 0.0), 6.0) * 0.12;
          vec3 snowRgb = clamp(sCol * 1.08 + vec3(sparkle), 0.78, 1.0);
          diffuseColor.rgb = mix(diffuseColor.rgb, snowRgb, snowMask * 0.84);
        }

        // Topographic sun-slope relief & valley aerial perspective
        float sunDot = clamp(dot(twN, normalize(uSunDir)), 0.0, 1.0);
        diffuseColor.rgb *= (0.93 + 0.14 * sunDot);
        float valleyHaze = smoothstep(3200.0, 22000.0, twDist) * exp(-max(0.0, vTerrainWorldPos.y) * 0.00028) * 0.28 * uHazeScale;
        diffuseColor.rgb = mix(diffuseColor.rgb, uHazeColor, clamp(valleyHaze, 0.0, 0.36));`)}}class Hx{constructor(t,e,{isMobile:n=!1,maxAnisotropy:s=8}={}){this.scene=t,this.origin=e,this.isMobile=n,this.maxAnisotropy=s,this.segments=n?36:48,this.highSegments=n?44:72,this.maxCacheSize=n?130:240,this.imageryStyle="satellite",this.detailNormalTex=kx();const r=new Uint8Array([255,255,255,255]);this.cliffFallbackTex=new Qr(r,1,1),this.cliffFallbackTex.needsUpdate=!0,this.terrainUniforms={uCliffTex:{value:this.cliffFallbackTex},uCliffReady:{value:0},uGroundTex:{value:this.cliffFallbackTex},uGroundReady:{value:0},uSnowTex:{value:this.cliffFallbackTex},uSnowReady:{value:0},uSunDir:{value:new C(-.78,.28,-.56).normalize()},uSnowLine:{value:2900},uCliffTint:{value:new Pt(1,1,1)},uGroundTint:{value:new Pt(1,1,1)},uHazeColor:{value:new Pt(14467240)},uHazeScale:{value:.75},uDetailStrength:{value:.85}},this.cliffUniforms=this.terrainUniforms,this._loadAiTextures(),this.group=new Zt,this.group.name="AeroEarthTerrain",this.scene.add(this.group),this.loader=new zx(n),this.tiles=new Map,this.frameCounter=0,this.lastUpdateTime=-1/0,this.lastCameraPos=new C,this.readyCount=0}_loadAiTextures(){if(typeof window>"u"||typeof Image>"u")return;const t=new Yr,e=(n,s,r,a,o=4)=>{t.load(n,l=>{l.colorSpace=ve,l.wrapS=ke,l.wrapT=ke,l.anisotropy=o,this[s]=l,this.terrainUniforms[r].value=l,this.terrainUniforms[a].value=1},void 0,()=>{})};e("./ai-assets/tex/cliff-rock.webp","cliffTex","uCliffTex","uCliffReady",4),e("./ai-assets/tex/ground-biome.webp","groundTex","uGroundTex","uGroundReady",4),e("./ai-assets/tex/alpine-snow.webp","snowTex","uSnowTex","uSnowReady",4)}setBiome(t){if(!t)return;const e=this.terrainUniforms;Number.isFinite(t.snowLineM)&&(e.uSnowLine.value=t.snowLineM),Array.isArray(t.cliffTint)&&t.cliffTint.length>=3&&e.uCliffTint.value.setRGB(t.cliffTint[0],t.cliffTint[1],t.cliffTint[2]),Array.isArray(t.groundTint)&&t.groundTint.length>=3&&e.uGroundTint.value.setRGB(t.groundTint[0],t.groundTint[1],t.groundTint[2]),typeof t.hazeColor=="string"&&e.uHazeColor.value.set(t.hazeColor),Number.isFinite(t.hazeScale)&&(e.uHazeScale.value=t.hazeScale),Number.isFinite(t.detailStrength)&&(e.uDetailStrength.value=t.detailStrength)}setSunDir(t){t&&this.terrainUniforms.uSunDir.value.copy(t).normalize()}_tileKey(t,e,n){return`${t}/${e}/${n}`}_wrapTileX(t,e){const n=Math.pow(2,t);return(e%n+n)%n}_disposeTile(t){var e,n,s,r;t.abort&&(t.abort.abort(),t.abort=null),t.mesh&&(this.group.remove(t.mesh),(e=t.mesh.geometry)==null||e.dispose(),(s=(n=t.mesh.material)==null?void 0:n.map)==null||s.dispose(),(r=t.mesh.material)==null||r.dispose(),t.mesh=null),t.elev=null,t.ready=!1}_getOrCreateTile(t,e,n,s=100){const r=Math.pow(2,t);if(n<0||n>=r)return null;const a=this._wrapTileX(t,e),o=this._tileKey(t,a,n);let l=this.tiles.get(o);if(l)return l.lastUsed=this.frameCounter,l;const c=new AbortController;return l={key:o,z:t,x:a,y:n,elev:null,mesh:null,ready:!1,loading:!0,style:this.imageryStyle,lastUsed:this.frameCounter,abort:c,baseWidth:1,baseDepth:1},this.tiles.set(o,l),this._fetchTile(l,s),l}async _fetchTile(t,e=100){var r;const n=t.abort.signal,s=this.imageryStyle;try{const[a,o]=await Promise.all([this.loader.loadElevationTile(t.z,t.x,t.y,n,e),this.loader.loadImageryTexture(s,t.z,t.x,t.y,this.maxAnisotropy,null,n,e)]);if(n.aborted||this.tiles.get(t.key)!==t){(r=o.texture)==null||r.dispose();return}const{elev:l}=a,{texture:c}=o;t.elev=l;const h=this.origin.tileBoundsLocal(t.z,t.x,t.y),d=Math.max(120,h.width*.06),u=t.z>=13?this.highSegments:this.segments,m=Bx(l,h.width,h.depth,u,d),f=new on({map:c,normalMap:this.detailNormalTex,normalScale:new gt(t.z>=14?.9:.55,t.z>=14?.9:.55),vertexColors:!0,roughness:.9,metalness:.02,envMapIntensity:.22});Gx(f,this.cliffUniforms);const y=new K(m,f);y.position.set(h.centerX,0,h.centerZ),y.visible=!1,y.matrixAutoUpdate=!0,t.baseWidth=h.width,t.baseDepth=h.depth,t.mesh=y,t.style=s,t.ready=!0,t.loading=!1,this.group.add(y)}catch(a){(a==null?void 0:a.name)!=="AbortError"&&(t.loading=!1)}}async _reloadTileImagery(t){var n;const e=this.imageryStyle;if(!(!t.elev||t.style===e)){t.style=e;try{const{texture:s}=await this.loader.loadImageryTexture(e,t.z,t.x,t.y,this.maxAnisotropy,t.elev,(n=t.abort)==null?void 0:n.signal);if(t.style!==e||!t.mesh){s.dispose();return}const r=t.mesh.material.map;t.mesh.material.map=s,t.mesh.material.needsUpdate=!0,r==null||r.dispose()}catch{}}}setImageryStyle(t){if(t!==this.imageryStyle){this.imageryStyle=t;for(const e of this.tiles.values())e.ready&&this._reloadTileImagery(e)}}repositionAllTiles(t){this.origin=t;for(const e of this.tiles.values()){if(!e.mesh)continue;const n=this.origin.tileBoundsLocal(e.z,e.x,e.y);e.mesh.position.set(n.centerX,0,n.centerZ),e.mesh.scale.set(n.width/e.baseWidth,1,n.depth/e.baseDepth)}}clearAll(){for(const t of this.tiles.values())this._disposeTile(t);this.tiles.clear(),this.readyCount=0}_getMaxZoom(t){return this.imageryStyle==="topo"?Math.min(15,this.isMobile?14:15):this.imageryStyle==="sentinel"?14:this.isMobile?t<240?15:t<850?14:t<2800?13:12:t<260?16:t<780?15:t<2100?14:t<5200?13:12}update(t,e,n,s,r=performance.now()){this.frameCounter+=1;const a=Math.hypot(t.x-this.lastCameraPos.x,t.z-this.lastCameraPos.z);if(r-this.lastUpdateTime<160&&a<60)return;this.lastUpdateTime=r,this.lastCameraPos.copy(t);for(const f of this.tiles.values())f.mesh&&(f.mesh.visible=!1);const o=this._getMaxZoom(Math.max(0,s)),l=pu(e,n,$a),c=this.isMobile?1.65:2.05,h=[],d=(f,y,p)=>{const g=this.origin.tileBoundsLocal(f,y,p),v=Math.hypot(t.x-g.centerX,t.z-g.centerZ),_=this._getOrCreateTile(f,y,p,Math.round(v*.05));if(!_)return!1;if(_.lastUsed=this.frameCounter,f<o&&v<g.width*c){const w=_.x*2,b=_.y*2,M=[[f+1,w,b],[f+1,w+1,b],[f+1,w,b+1],[f+1,w+1,b+1]].map(([T,P,F])=>{const N=this.origin.tileBoundsLocal(T,P,F),z=Math.hypot(t.x-N.centerX,t.z-N.centerZ);return this._getOrCreateTile(T,P,F,Math.round(z*.05))}).filter(Boolean);if(M.length>0&&M.every(T=>T.ready)){for(const T of M)d(T.z,T.x,T.y);return!0}for(const T of M)T.lastUsed=this.frameCounter}return _.ready&&_.mesh&&(_.mesh.visible=!0,h.push(_)),_.ready},u=2,m=[];for(let f=-u;f<=u;f++)for(let y=-u;y<=u;y++)m.push({dx:y,dy:f,ring:Math.hypot(y,f)});m.sort((f,y)=>f.ring-y.ring);for(const{dx:f,dy:y}of m)d($a,l.x+f,l.y+y);if(this.readyCount=h.length,this.tiles.size>this.maxCacheSize){const f=Array.from(this.tiles.values()).filter(y=>y.lastUsed<this.frameCounter-4).sort((y,p)=>y.lastUsed-p.lastUsed);for(;this.tiles.size>this.maxCacheSize&&f.length>0;){const y=f.shift();this._disposeTile(y),this.tiles.delete(y.key)}}}getStats(){let t=0,e=0;for(const n of this.tiles.values())n.ready?t+=1:n.loading&&(e+=1);return{cached:this.tiles.size,loaded:t,loading:e,visible:this.readyCount,tileSizeMeters:Jc(this.origin.lat,this._getMaxZoom(200))}}getElevationAt(t,e){for(let n=16;n>=$a;n--){const s=hs(t,e,n),r=this._tileKey(n,s.tx,s.ty),a=this.tiles.get(r);if(a!=null&&a.elev){const o=s.u*255,l=s.v*255,c=Math.max(0,Un(a.elev,o,l)),h=Jc(t,n)/255,d=(Un(a.elev,o+1,l)-Un(a.elev,o-1,l))/(2*h),u=(Un(a.elev,o,l+1)-Un(a.elev,o,l-1))/(2*h),m=Math.hypot(-d,1,-u);return{elevation:c,loaded:!0,normal:{x:-d/m,y:1/m,z:-u/m}}}}return{elevation:0,loaded:!1,normal:{x:0,y:1,z:0}}}dispose(){var t,e,n,s,r;this.clearAll(),(t=this.detailNormalTex)==null||t.dispose(),(e=this.cliffTex)==null||e.dispose(),(n=this.groundTex)==null||n.dispose(),(s=this.snowTex)==null||s.dispose(),(r=this.cliffFallbackTex)==null||r.dispose(),this.scene.remove(this.group)}}const hn={golden:{label:"Golden",zenith:2513302,horizon:16040597,groundTint:4931128,sunColor:16769202,sunDir:new C(-.78,.28,-.56).normalize(),sunIntensity:2.45,hemiSky:16773337,hemiGround:6050631,hemiIntensity:1.25,fogColor:14467240,fogDensity:13e-6,stars:0,oceanDeep:731716,oceanShallow:1726068},noon:{label:"Noon",zenith:2121896,horizon:12113903,groundTint:5663869,sunColor:16777215,sunDir:new C(.32,.88,-.35).normalize(),sunIntensity:2.55,hemiSky:14281983,hemiGround:5857871,hemiIntensity:1.15,fogColor:12375787,fogDensity:14e-6,stars:0,oceanDeep:537693,oceanShallow:1797524},dawn:{label:"Dawn",zenith:2042713,horizon:15902617,groundTint:3353400,sunColor:16760739,sunDir:new C(.85,.16,-.5).normalize(),sunIntensity:1.9,hemiSky:16239549,hemiGround:3813952,hemiIntensity:.88,fogColor:12028816,fogDensity:22e-6,stars:.12,oceanDeep:794939,oceanShallow:2378859},dusk:{label:"Dusk",zenith:1252669,horizon:13921111,groundTint:2234920,sunColor:16747356,sunDir:new C(-.88,.09,.45).normalize(),sunIntensity:1.5,hemiSky:14190709,hemiGround:2301994,hemiIntensity:.65,fogColor:7360608,fogDensity:24e-6,stars:.45,oceanDeep:530219,oceanShallow:1652820},night:{label:"Night",zenith:330004,horizon:1188408,groundTint:395534,sunColor:10074342,sunDir:new C(.35,.65,.65).normalize(),sunIntensity:.62,hemiSky:2834786,hemiGround:1119517,hemiIntensity:.45,fogColor:857894,fogDensity:2e-5,stars:1,oceanDeep:133138,oceanShallow:531763}};function Vx(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.clearRect(0,0,128,128);const n=[[64,64,42,.58],[40,68,30,.44],[88,70,32,.46],[55,48,28,.42],[76,52,26,.4]];for(const[r,a,o,l]of n){const c=e.createRadialGradient(r,a,2,r,a,o);c.addColorStop(0,`rgba(255, 255, 255, ${l})`),c.addColorStop(.55,`rgba(242, 246, 252, ${l*.55})`),c.addColorStop(1,"rgba(240, 244, 250, 0)"),e.fillStyle=c,e.beginPath(),e.arc(r,a,o,0,Math.PI*2),e.fill()}const s=new _n(t);return s.colorSpace=ve,s}class Wx{constructor(t,e=!1){this.scene=t,this.isMobile=e,this.presetKey="golden",this.cloudDensity="scattered",this.cloudWrapRadius=32e3,this.pmremGenerator=null,this.envRenderTarget=null,this.scene.fog=new il(13477005,18e-6),this.sunLight=new eu(16765597,2.35),this.sunLight.castShadow=!1,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.hemiLight=new Tf(16770244,4932152,1.05),this.scene.add(this.hemiLight),this.skyUniforms={uZenith:{value:new Pt(1784942)},uHorizon:{value:new Pt(15247484)},uGround:{value:new Pt(3878703)},uSunColor:{value:new Pt(16765597)},uSunDir:{value:new C(-.78,.24,-.58).normalize()},uStars:{value:0},uTime:{value:0}};const n=new Be(14e4,32,20),s=new li({uniforms:this.skyUniforms,side:an,depthWrite:!1,fog:!1,vertexShader:`
        varying vec3 vWorldDir;
        void main() {
          vWorldDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uZenith;
        uniform vec3 uHorizon;
        uniform vec3 uGround;
        uniform vec3 uSunColor;
        uniform vec3 uSunDir;
        uniform float uStars;
        uniform float uTime;
        varying vec3 vWorldDir;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
        }

        void main() {
          vec3 dir = normalize(vWorldDir);
          float h = dir.y;
          vec3 col;
          if (h >= 0.0) {
            float t = pow(clamp(h, 0.0, 1.0), 0.48);
            col = mix(uHorizon, uZenith, t);
            // Soft Rayleigh horizon veil & natural Mie solar corona
            float horizonBand = exp(-h * 7.5);
            col = mix(col, uHorizon * 1.06, horizonBand * 0.32);
            float sunAmt = max(dot(dir, normalize(uSunDir)), 0.0);
            col += uSunColor * pow(sunAmt, 6.0) * 0.22;
            col += uSunColor * pow(sunAmt, 42.0) * 0.55;
            col += mix(uSunColor, vec3(1.0), 0.65) * smoothstep(0.9986, 0.99975, sunAmt) * 2.1;
          } else {
            float t = clamp(-h * 4.5, 0.0, 1.0);
            col = mix(uHorizon, uGround, t);
          }

          if (uStars > 0.01 && h > 0.03) {
            vec2 starUv = floor(dir.xz / (h + 0.12) * 180.0);
            float n = hash(starUv);
            if (n > 0.9965) {
              float twinkle = 0.65 + 0.35 * sin(uTime * 1.8 + n * 420.0);
              col += vec3(0.88, 0.92, 1.0) * uStars * twinkle * smoothstep(0.03, 0.28, h);
            }
          }

          gl_FragColor = vec4(col, 1.0);
        }
      `});this.skyDome=new K(n,s),this.skyDome.frustumCulled=!1,this.skyDome.renderOrder=-10,this.scene.add(this.skyDome);const r=new Uint8Array([128,128,255,255]);this.waterFallbackTex=new Qr(r,1,1),this.waterFallbackTex.needsUpdate=!0,this.oceanUniforms={uTime:{value:0},uSunDir:{value:new C(-.78,.24,-.58).normalize()},uSunColor:{value:new Pt(16765597)},uDeep:{value:new Pt(731716)},uShallow:{value:new Pt(1726068)},uHorizon:{value:new Pt(15247484)},uCamPos:{value:new C},uWaterNormal:{value:this.waterFallbackTex},uWaterNormalReady:{value:0}};const a=new ze(18e4,18e4,1,1);a.rotateX(-Math.PI/2);const o=new li({uniforms:this.oceanUniforms,transparent:!0,depthWrite:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,vertexShader:`
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform vec3 uSunDir;
        uniform vec3 uSunColor;
        uniform vec3 uDeep;
        uniform vec3 uShallow;
        uniform vec3 uHorizon;
        uniform vec3 uCamPos;
        uniform sampler2D uWaterNormal;
        uniform float uWaterNormalReady;
        varying vec3 vWorldPos;

        void main() {
          vec3 V = normalize(uCamPos - vWorldPos);
          float dist = length(uCamPos - vWorldPos);
          float w1 = sin(vWorldPos.x * 0.018 + uTime * 1.1) * cos(vWorldPos.z * 0.015 - uTime * 0.8);
          vec3 N;
          if (uWaterNormalReady > 0.5) {
            vec2 uv1 = vWorldPos.xz * 0.0055 + vec2(uTime * 0.018, -uTime * 0.012);
            vec2 uv2 = vWorldPos.xz * 0.017 + vec2(-uTime * 0.026, uTime * 0.021);
            vec3 n1 = texture2D(uWaterNormal, uv1).rgb * 2.0 - 1.0;
            vec3 n2 = texture2D(uWaterNormal, uv2).rgb * 2.0 - 1.0;
            float nearFade = 1.0 - smoothstep(4000.0, 32000.0, dist);
            vec2 chop = (n1.xy * 0.6 + n2.xy * 0.4) * (0.28 + 0.36 * nearFade);
            N = normalize(vec3(chop.x, 1.0, chop.y));
          } else {
            float w2 = sin(vWorldPos.x * 0.043 - vWorldPos.z * 0.031 + uTime * 1.7);
            N = normalize(vec3((w1 + w2 * 0.5) * 0.016, 1.0, (w1 - w2 * 0.5) * 0.016));
          }

          float fresnel = pow(1.0 - max(dot(N, V), 0.0), 4.0);
          float waveCrest = clamp(0.25 + 0.15 * w1 + length(N.xz) * 0.65, 0.0, 1.0);
          vec3 base = mix(uDeep, uShallow, waveCrest);
          vec3 col = mix(base, uHorizon, fresnel * 0.68);

          vec3 H = normalize(normalize(uSunDir) + V);
          float spec = pow(max(dot(N, H), 0.0), 140.0);
          float broadSpec = pow(max(dot(N, H), 0.0), 28.0);
          col += uSunColor * (spec * 1.45 + broadSpec * 0.16);

          float fogFactor = 1.0 - exp(-pow(dist * 0.000018, 2.0));
          col = mix(col, uHorizon, clamp(fogFactor, 0.0, 0.92));

          gl_FragColor = vec4(col, 0.92);
        }
      `});this.ocean=new K(a,o),this.ocean.position.y=0,this.ocean.renderOrder=1,this.scene.add(this.ocean),this.cloudCount=e?65:115,this.cloudData=[],this.cloudTex=Vx();const c=(()=>{const d=new ze(1,1);d.rotateX(-Math.PI/2);const u=new ze(.76,.72);u.rotateX(-Math.PI/2),u.rotateY(Math.PI*.42),u.translate(.06,110,-.04);const m=d.toNonIndexed(),f=u.toNonIndexed(),y=m.attributes.position.array,p=f.attributes.position.array,g=m.attributes.uv.array,v=f.attributes.uv.array,_=new Float32Array(y.length+p.length);_.set(y,0),_.set(p,y.length);const S=new Float32Array(g.length+v.length);S.set(g,0),S.set(v,g.length),d.dispose(),u.dispose(),m.dispose(),f.dispose();const w=new ye;return w.setAttribute("position",new Ae(_,3)),w.setAttribute("uv",new Ae(S,2)),w})(),h=new Ee({map:this.cloudTex,transparent:!0,opacity:.52,depthWrite:!1,side:je});this.clouds=new as(c,h,this.cloudCount),this.clouds.frustumCulled=!1,this.clouds.renderOrder=2,this._dummy=new He;for(let d=0;d<this.cloudCount;d++)this.cloudData.push({x:(Math.random()-.5)*this.cloudWrapRadius*2,y:1900+Math.random()*2400,z:(Math.random()-.5)*this.cloudWrapRadius*2,sx:1200+Math.random()*3200,sz:900+Math.random()*2600,rot:Math.random()*Math.PI*2,drift:8+Math.random()*14});this.scene.add(this.clouds),this._updateCloudMatrices(),this.setTimePreset("golden"),this.setCloudDensity("scattered"),this._loadAiCloudTexture(),this._loadAiOceanTexture()}_loadAiOceanTexture(){if(typeof window>"u"||typeof Image>"u")return;new Yr().load("./ai-assets/tex/water-normal.webp",e=>{e.colorSpace=gn,e.wrapS=ke,e.wrapT=ke,e.anisotropy=4,this.waterNormalTex=e,this.oceanUniforms.uWaterNormal.value=e,this.oceanUniforms.uWaterNormalReady.value=1},void 0,()=>{})}_loadAiCloudTexture(){if(typeof window>"u"||typeof Image>"u")return;new Yr().load("./ai-assets/tex/cloud-puff.webp",e=>{e.colorSpace=ve;const n=this.cloudTex;this.cloudTex=e,this.clouds.material.map=e,this.clouds.material.opacity=.68,this.clouds.material.alphaTest=.01,this.clouds.material.needsUpdate=!0,n==null||n.dispose()},void 0,()=>{})}setTimePreset(t){const e=hn[t]||hn.golden;this.presetKey=t in hn?t:"golden",this.skyUniforms.uZenith.value.setHex(e.zenith),this.skyUniforms.uHorizon.value.setHex(e.horizon),this.skyUniforms.uGround.value.setHex(e.groundTint),this.skyUniforms.uSunColor.value.setHex(e.sunColor),this.skyUniforms.uSunDir.value.copy(e.sunDir),this.skyUniforms.uStars.value=e.stars,this.oceanUniforms.uSunDir.value.copy(e.sunDir),this.oceanUniforms.uSunColor.value.setHex(e.sunColor),this.oceanUniforms.uDeep.value.setHex(e.oceanDeep),this.oceanUniforms.uShallow.value.setHex(e.oceanShallow),this.oceanUniforms.uHorizon.value.setHex(e.horizon),this.sunLight.color.setHex(e.sunColor),this.sunLight.intensity=e.sunIntensity,this.hemiLight.color.setHex(e.hemiSky),this.hemiLight.groundColor.setHex(e.hemiGround),this.hemiLight.intensity=e.hemiIntensity,this.scene.fog.color.setHex(e.fogColor),this.scene.fog.density=e.fogDensity;const n=new Pt(e.horizon).lerp(new Pt(16777215),.58);this.presetKey==="night"&&n.setHex(2635080),this.clouds.material.color.copy(n),this.pmremGenerator&&this._updateEnvironment(e)}initEnvironment(t){var e,n;!t||typeof document>"u"||this.pmremGenerator||(this.pmremGenerator=new Ys(t),(n=(e=this.pmremGenerator).compileEquirectangularShader)==null||n.call(e),this._updateEnvironment(hn[this.presetKey]||hn.golden))}_updateEnvironment(t){if(!this.pmremGenerator||typeof document>"u")return;const e=256,n=128,s=document.createElement("canvas");s.width=e,s.height=n;const r=s.getContext("2d"),a=new Pt(t.zenith),o=new Pt(t.horizon),l=new Pt(t.groundTint).lerp(new Pt(t.hemiGround),.45),c=new Pt(t.sunColor),h=r.createLinearGradient(0,0,0,n);h.addColorStop(0,`#${a.getHexString()}`),h.addColorStop(.46,`#${o.getHexString()}`),h.addColorStop(.54,`#${o.clone().lerp(l,.55).getHexString()}`),h.addColorStop(1,`#${l.getHexString()}`),r.fillStyle=h,r.fillRect(0,0,e,n);const d=t.sunDir.clone().normalize(),u=.5+Math.atan2(d.z,d.x)/(Math.PI*2),m=Math.acos(Math.max(-1,Math.min(1,d.y)))/Math.PI,f=u*e,y=m*n,p=this.presetKey==="night"?18:34,g=r.createRadialGradient(f,y,2,f,y,p);g.addColorStop(0,`rgba(255, 255, 255, ${this.presetKey==="night"?.5:.95})`),g.addColorStop(.35,`rgba(${Math.round(c.r*255)}, ${Math.round(c.g*255)}, ${Math.round(c.b*255)}, 0.55)`),g.addColorStop(1,"rgba(255, 255, 255, 0)"),r.fillStyle=g,r.beginPath(),r.arc(f,y,p,0,Math.PI*2),r.fill();const v=new _n(s);v.mapping=Fs,v.colorSpace=ve,v.needsUpdate=!0;const _=this.pmremGenerator.fromEquirectangular(v);v.dispose(),this.envRenderTarget&&this.envRenderTarget.dispose(),this.envRenderTarget=_,this.scene.environment=this.envRenderTarget.texture,this.scene.environmentIntensity=this.presetKey==="night"?.38:.85}setCloudDensity(t){this.cloudDensity=t,t==="clear"?this.clouds.visible=!1:t==="overcast"?(this.clouds.visible=!0,this.clouds.material.opacity=.78,this.clouds.count=this.cloudCount):(this.clouds.visible=!0,this.clouds.material.opacity=.5,this.clouds.count=Math.floor(this.cloudCount*.65))}shiftOrigin(t,e){for(let n=0;n<this.cloudData.length;n++)this.cloudData[n].x-=t,this.cloudData[n].z-=e}_updateCloudMatrices(){for(let t=0;t<this.clouds.count;t++){const e=this.cloudData[t];this._dummy.position.set(e.x,e.y,e.z),this._dummy.rotation.set(0,e.rot,0),this._dummy.scale.set(e.sx,1,e.sz),this._dummy.updateMatrix(),this.clouds.setMatrixAt(t,this._dummy.matrix)}this.clouds.instanceMatrix.needsUpdate=!0}update(t,e,n,s){this.skyUniforms.uTime.value=e,this.oceanUniforms.uTime.value=e,this.oceanUniforms.uCamPos.value.copy(n),this.skyDome.position.copy(n),this.ocean.position.x=s.x,this.ocean.position.z=s.z;const r=hn[this.presetKey];if(this.sunLight.position.set(s.x+r.sunDir.x*2e4,s.y+r.sunDir.y*2e4,s.z+r.sunDir.z*2e4),this.sunLight.target.position.copy(s),this.sunLight.target.updateMatrixWorld(),this.clouds.visible){const a=this.cloudWrapRadius;for(let o=0;o<this.cloudData.length;o++){const l=this.cloudData[o];l.x+=l.drift*t,l.x-s.x>a&&(l.x-=a*2),l.x-s.x<-a&&(l.x+=a*2),l.z-s.z>a&&(l.z-=a*2),l.z-s.z<-a&&(l.z+=a*2)}this._updateCloudMatrices()}}applyBiomeHaze(t){if(!t||!this.scene.fog)return;const e=hn[this.presetKey]||hn.golden,n=Number.isFinite(t.hazeScale)?Math.max(.55,Math.min(1.45,t.hazeScale)):1;if(this.scene.fog.density=e.fogDensity*(.78+.32*n),typeof t.hazeColor=="string"&&this.presetKey!=="night"){const s=new Pt(e.fogColor);s.lerp(new Pt(t.hazeColor),.22),this.scene.fog.color.copy(s)}}dispose(){var t,e;this.skyDome.geometry.dispose(),this.skyDome.material.dispose(),this.ocean.geometry.dispose(),this.ocean.material.dispose(),(t=this.waterNormalTex)==null||t.dispose(),(e=this.waterFallbackTex)==null||e.dispose(),this.clouds.geometry.dispose(),this.clouds.material.dispose(),this.cloudTex.dispose(),this.envRenderTarget&&(this.envRenderTarget.dispose(),this.envRenderTarget=null),this.pmremGenerator&&(this.pmremGenerator.dispose(),this.pmremGenerator=null)}}function ti(i,t){this.x=i,this.y=t}ti.prototype={clone(){return new ti(this.x,this.y)},add(i){return this.clone()._add(i)},sub(i){return this.clone()._sub(i)},multByPoint(i){return this.clone()._multByPoint(i)},divByPoint(i){return this.clone()._divByPoint(i)},mult(i){return this.clone()._mult(i)},div(i){return this.clone()._div(i)},rotate(i){return this.clone()._rotate(i)},rotateAround(i,t){return this.clone()._rotateAround(i,t)},matMult(i){return this.clone()._matMult(i)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(i){return this.x===i.x&&this.y===i.y},dist(i){return Math.sqrt(this.distSqr(i))},distSqr(i){const t=i.x-this.x,e=i.y-this.y;return t*t+e*e},angle(){return Math.atan2(this.y,this.x)},angleTo(i){return Math.atan2(this.y-i.y,this.x-i.x)},angleWith(i){return this.angleWithSep(i.x,i.y)},angleWithSep(i,t){return Math.atan2(this.x*t-this.y*i,this.x*i+this.y*t)},_matMult(i){const t=i[0]*this.x+i[1]*this.y,e=i[2]*this.x+i[3]*this.y;return this.x=t,this.y=e,this},_add(i){return this.x+=i.x,this.y+=i.y,this},_sub(i){return this.x-=i.x,this.y-=i.y,this},_mult(i){return this.x*=i,this.y*=i,this},_div(i){return this.x/=i,this.y/=i,this},_multByPoint(i){return this.x*=i.x,this.y*=i.y,this},_divByPoint(i){return this.x/=i.x,this.y/=i.y,this},_unit(){return this._div(this.mag()),this},_perp(){const i=this.y;return this.y=this.x,this.x=-i,this},_rotate(i){const t=Math.cos(i),e=Math.sin(i),n=t*this.x-e*this.y,s=e*this.x+t*this.y;return this.x=n,this.y=s,this},_rotateAround(i,t){const e=Math.cos(i),n=Math.sin(i),s=t.x+e*(this.x-t.x)-n*(this.y-t.y),r=t.y+n*(this.x-t.x)+e*(this.y-t.y);return this.x=s,this.y=r,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:ti};ti.convert=function(i){if(i instanceof ti)return i;if(Array.isArray(i))return new ti(+i[0],+i[1]);if(i.x!==void 0&&i.y!==void 0)return new ti(+i.x,+i.y);throw new Error("Expected [x, y] or {x, y} point format")};class mu{constructor(t,e,n,s,r){for(this.properties=Object.create(null),this.extent=n,this.type=0,this.id=void 0,this._pbf=t,this._geometry=-1,this._keys=s,this._values=r;t.pos<e;){const a=t.readVarint();if(a===8)this.id=t.readVarint();else if(a===18){const o=t.readVarint()+t.pos;for(;t.pos<o;){const l=s[t.readVarint()],c=r[t.readVarint()];this.properties[l]=c}}else a===24?this.type=t.readVarint():(a===34&&(this._geometry=t.pos),t.skip(a))}}loadGeometry(){if(this._geometry<0)throw new Error("feature has no geometry");const t=this._pbf;t.pos=this._geometry;const e=t.readVarint()+t.pos,n=[];let s,r=1,a=0,o=0,l=0;for(;t.pos<e;){if(a<=0){const c=t.readVarint();if(r=c&7,a=c>>3,a===0)continue}if(a--,r===1)o+=t.readSVarint(),l+=t.readSVarint(),s&&n.push(s),s=[new ti(o,l)];else if(r===2)o+=t.readSVarint(),l+=t.readSVarint(),s&&s.push(new ti(o,l));else if(r===7)s&&s.push(s[0].clone());else throw new Error(`unknown command ${r}`)}return s&&n.push(s),n}bbox(){if(this._geometry<0)throw new Error("feature has no geometry");const t=this._pbf;t.pos=this._geometry;const e=t.readVarint()+t.pos;let n=1,s=0,r=0,a=0,o=1/0,l=-1/0,c=1/0,h=-1/0;for(;t.pos<e;){if(s<=0){const d=t.readVarint();if(n=d&7,s=d>>3,s===0)continue}if(s--,n===1||n===2)r+=t.readSVarint(),a+=t.readSVarint(),r<o&&(o=r),r>l&&(l=r),a<c&&(c=a),a>h&&(h=a);else if(n!==7)throw new Error(`unknown command ${n}`)}return[o,c,l,h]}toGeoJSON(t,e,n){const s=this.extent*Math.pow(2,n),r=this.extent*t,a=this.extent*e,o=this.loadGeometry();function l(u){return[(u.x+r)*360/s-180,360/Math.PI*Math.atan(Math.exp((1-(u.y+a)*2/s)*Math.PI))-90]}function c(u){return u.map(l)}let h;if(this.type===1){const u=[];for(const f of o)u.push(f[0]);const m=c(u);h=u.length===1?{type:"Point",coordinates:m[0]}:{type:"MultiPoint",coordinates:m}}else if(this.type===2){const u=o.map(c);h=u.length===1?{type:"LineString",coordinates:u[0]}:{type:"MultiLineString",coordinates:u}}else if(this.type===3){const u=Xx(o),m=[];for(const f of u)m.push(f.map(c));h=m.length===1?{type:"Polygon",coordinates:m[0]}:{type:"MultiPolygon",coordinates:m}}else throw new Error("unknown feature type");const d={type:"Feature",geometry:h,properties:this.properties};return this.id!=null&&(d.id=this.id),d}}mu.types=["Unknown","Point","LineString","Polygon"];function Xx(i){const t=i.length;if(t<=1)return[i];const e=[];let n,s;for(let r=0;r<t;r++){const a=qx(i[r]);a!==0&&(s===void 0&&(s=a<0),s===a<0?(n&&e.push(n),n=[i[r]]):n&&n.push(i[r]))}return n&&e.push(n),e}function qx(i){let t=0;for(let e=0,n=i.length,s=n-1,r,a;e<n;s=e++)r=i[e],a=i[s],t+=(a.x-r.x)*(r.y+a.y);return t}class Yx{constructor(t,e){for(this.version=1,this.name="",this.extent=4096,this.length=0,this._pbf=t,this._keys=[],this._values=[],this._features=[],e===void 0&&(e=t.length);t.pos<e;){const n=t.readVarint();n===10?this.name=t.readString():n===18?(this._features.push(t.pos),t.skip(n)):n===26?this._keys.push(t.readString()):n===34?this._values.push($x(t)):n===40?this.extent=t.readVarint():n===120?this.version=t.readVarint():t.skip(n)}this.length=this._features.length}feature(t){if(t<0||t>=this._features.length)throw new Error("feature index out of bounds");this._pbf.pos=this._features[t];const e=this._pbf.readVarint()+this._pbf.pos;return new mu(this._pbf,e,this.extent,this._keys,this._values)}}function $x(i){let t=null;const e=i.readVarint()+i.pos;for(;i.pos<e;){const n=i.readVarint();t=n===10?i.readString():n===21?i.readFloat():n===25?i.readDouble():n===32?i.readVarint(!0):n===40?i.readVarint():n===48?i.readSVarint():n===56?i.readBoolean():(i.skip(n),null)}if(t==null)throw new Error("unknown feature value");return t}class Kx{constructor(t,e=t.length){const n=Object.create(null);for(;t.pos<e;){const s=t.readVarint();if(s===26){const r=new Yx(t,t.readVarint()+t.pos);r.length&&(n[r.name]=r)}else t.skip(s)}this.layers=n}}const jc=65536*65536,Zx=12,Jx=32,gu=new TextDecoder,Qx=0,jx=1,th=2,tv=5;class ev{constructor(t){this.buf=ArrayBuffer.isView(t)?t:new Uint8Array(t),this.dataView=new DataView(this.buf.buffer,this.buf.byteOffset,this.buf.byteLength),this.pos=0,this.type=0,this._valueStart=-1,this.length=this.buf.length}readFields(t,e,n=this.length){let s;for(;s=this.nextField(n);)t(s,e,this);return e}readMessage(t,e){return this.readFields(t,e,this.readVarint()+this.pos)}readFixed32(){const t=this.dataView.getUint32(this.pos,!0);return this.pos+=4,t}readSFixed32(){const t=this.dataView.getInt32(this.pos,!0);return this.pos+=4,t}readFixed64(){const t=this.dataView.getUint32(this.pos,!0)+this.dataView.getUint32(this.pos+4,!0)*jc;return this.pos+=8,t}readSFixed64(){const t=this.dataView.getUint32(this.pos,!0)+this.dataView.getInt32(this.pos+4,!0)*jc;return this.pos+=8,t}readFloat(){const t=this.dataView.getFloat32(this.pos,!0);return this.pos+=4,t}readDouble(){const t=this.dataView.getFloat64(this.pos,!0);return this.pos+=8,t}readVarint(t){const e=this.buf,n=e[this.pos++];if(n<128)return n;let s=n&127,r;return r=e[this.pos++],s|=(r&127)<<7,r<128||(r=e[this.pos++],s|=(r&127)<<14,r<128)||(r=e[this.pos++],s|=(r&127)<<21,r<128)?s:(r=e[this.pos],s|=(r&15)<<28,nv(s,t,this))}readSVarint(){const t=this.readVarint();return t<4294967296?t>>>1^-(t&1):t%2===1?(t+1)/-2:t/2}readBoolean(){return!!this.readVarint()}readString(){const t=this.readVarint()+this.pos,e=this.pos;return this.pos=t,t-e>=(this.buf[e]<128?Zx:Jx)?gu.decode(this.buf.subarray(e,t)):iv(this.buf,e,t)}readBytes(){const t=this.readVarint()+this.pos,e=this.buf.subarray(this.pos,t);return this.pos=t,e}readPackedVarint(t=[],e){const n=this.readPackedEnd(),s=this.buf;let r=this.pos;for(;r<n;){const a=s[r];if(a<128){t.push(a),r++;continue}const o=s[r+1];if(o<128){t.push(a&127|o<<7),r+=2;continue}this.pos=r,t.push(this.readVarint(e)),r=this.pos}return this.pos=r,t}readPackedSVarint(t=[]){const e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSVarint());return t}readPackedBoolean(t=[]){const e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readBoolean());return t}readPackedFloat(t=[]){const e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFloat());return t}readPackedDouble(t=[]){const e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readDouble());return t}readPackedFixed32(t=[]){const e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed32());return t}readPackedSFixed32(t=[]){const e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed32());return t}readPackedFixed64(t=[]){const e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed64());return t}readPackedSFixed64(t=[]){const e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed64());return t}readPackedEnd(){return this.type===th?this.readVarint()+this.pos:this.pos+1}nextField(t=this.length){if(this.pos===this._valueStart&&this.skip(this.type),this.pos>=t)return 0;const e=this.readVarint();return this.type=e&7,this._valueStart=this.pos,e>>>3}skip(t){const e=t&7;if(e===Qx)for(;this.buf[this.pos++]>127;);else if(e===th)this.pos=this.readVarint()+this.pos;else if(e===tv)this.pos+=4;else if(e===jx)this.pos+=8;else throw new Error(`Unimplemented type: ${e}`)}}function nv(i,t,e){const n=e.buf;let s,r;if(r=n[e.pos++],s=(r&112)>>4,r<128||(r=n[e.pos++],s|=(r&127)<<3,r<128)||(r=n[e.pos++],s|=(r&127)<<10,r<128)||(r=n[e.pos++],s|=(r&127)<<17,r<128)||(r=n[e.pos++],s|=(r&127)<<24,r<128)||(r=n[e.pos++],s|=(r&1)<<31,r<128))return is(i,s,t);throw new Error("Expected varint not more than 10 bytes")}function is(i,t,e){return e?t*4294967296+(i>>>0):(t>>>0)*4294967296+(i>>>0)}function iv(i,t,e){let n="";for(let s=t;s<e;s++){let r=i[s];if(r>127){const a=i[s+1]^128,o=i[s+2]^128;if(r>=194&&r<224&&a<64&&s+1<e)r=(r&31)<<6|a,s++;else if((r&240)===224&&a<64&&o<64&&s+2<e&&(r=(r&15)<<12|a<<6|o)>=2048&&(r<55296||r>57343))s+=2;else return gu.decode(i.subarray(t,e))}n+=String.fromCharCode(r)}return n}const Ri=14,sv="https://tiles.openfreemap.org/planet";function rv(i={}){const t=Number(i.render_height??i.height??0);if(Number.isFinite(t)&&t>1)return Math.min(560,t);const e=Number(i.levels??i["building:levels"]??0);return Number.isFinite(e)&&e>0?Math.min(420,e*3.6):10}function av(i={},t=10){if(typeof i.colour=="string"&&/^#[0-9a-fA-F]{6}$/.test(i.colour)){const e=new Pt(i.colour);return[e.r,e.g,e.b]}return t>90?[.46,.56,.68]:t>45?[.58,.64,.72]:t>20?[.74,.73,.7]:[.78,.75,.71]}function Qe(i){const t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)}function ov(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d"),n=document.createElement("canvas");n.width=512,n.height=512;const s=n.getContext("2d"),r=document.createElement("canvas");r.width=512,r.height=512;const a=r.getContext("2d"),o=document.createElement("canvas");o.width=512,o.height=512;const l=o.getContext("2d");e.fillStyle="#c8cfd8",e.fillRect(0,0,512,512),s.fillStyle="#d8d8d8",s.fillRect(0,0,512,512),a.fillStyle="#a0a0a0",a.fillRect(0,0,512,512),l.fillStyle="#000000",l.fillRect(0,0,512,512);const c=8,h=8,d=512/c,u=512/h;for(let f=0;f<h;f++){const y=f*u;e.fillStyle="#aab4c0",e.fillRect(0,y,512,10),a.fillStyle="#c0c0c0",a.fillRect(0,y,512,10)}for(let f=0;f<h;f++)for(let y=0;y<c;y++){const p=Qe(f*17+y*31+1.3),g=y*d+7,v=f*u+13,_=d-14,S=u-20,w=e.createLinearGradient(g,v,g,v+S);p>.55?(w.addColorStop(0,"#5a728c"),w.addColorStop(.6,"#394c60"),w.addColorStop(1,"#2a3848")):p>.25?(w.addColorStop(0,"#495d70"),w.addColorStop(1,"#2c3a46")):(w.addColorStop(0,"#6a7a8a"),w.addColorStop(1,"#44505e")),e.fillStyle=w,e.fillRect(g,v,_,S),e.fillStyle="#9aa4b0",e.fillRect(g+_*.5-1,v,2,S),s.fillStyle="#242424",s.fillRect(g,v,_,S),a.fillStyle="#505050",a.fillRect(g,v,_,S),p>.58&&(l.fillStyle=p>.82?"#ffe4aa":"#ffd080",l.fillRect(g+2,v+2,_-4,S-4))}const m=(f,y=!0)=>{const p=new _n(f);return p.colorSpace=y?ve:gn,p.wrapS=ke,p.wrapT=ke,p.anisotropy=4,p};return{map:m(t,!0),roughnessMap:m(n,!1),bumpMap:m(r,!1),emissiveMap:m(o,!0)}}function lv(){const e=document.createElement("canvas");e.width=256,e.height=1024;const n=e.getContext("2d");n.fillStyle="#25292e",n.fillRect(0,0,256,1024);for(let r=0;r<400;r++){const a=Math.random()*256,o=Math.random()*1024;n.fillStyle=r%2===0?"rgba(255,255,255,0.03)":"rgba(0,0,0,0.08)",n.fillRect(a,o,4+Math.random()*6,8+Math.random()*14)}n.fillStyle="#e7edf2",n.fillRect(10,0,6,1024),n.fillRect(240,0,6,1024);for(let r=0;r<2;r++){const a=r===0?18:938;for(let l=0;l<6;l++){const c=28+l*34;n.fillRect(c,a,20,68)}const o=r===0?148:816;n.fillRect(46,o,36,60),n.fillRect(174,o,36,60)}n.fillStyle="#f0f4f7";for(let r=110;r<914;r+=64)n.fillRect(256*.5-4,r,8,36);const s=new _n(e);return s.colorSpace=ve,s.anisotropy=4,s.needsUpdate=!0,s}function xu(i){const t=i.reduce((h,d)=>h+d.pos.length,0),e=i.reduce((h,d)=>h+d.uv.length,0),n=new Float32Array(t),s=new Float32Array(t),r=new Float32Array(t),a=new Float32Array(e);let o=0,l=0;for(const h of i)n.set(h.pos,o),s.set(h.norm,o),r.set(h.col,o),a.set(h.uv,l),o+=h.pos.length,l+=h.uv.length;const c=new ye;return c.setAttribute("position",new Ae(n,3)),c.setAttribute("normal",new Ae(s,3)),c.setAttribute("color",new Ae(r,3)),c.setAttribute("uv",new Ae(a,2)),c}function On(i,t,e,n,s,r=0,a=0,o=0){var f;const l=t.index?t.toNonIndexed():t.clone();l.translate(r,a,o);const c=l.attributes.position.array,h=l.attributes.normal.array,d=(f=l.attributes.uv)==null?void 0:f.array,u=new Float32Array(c.length/3*2);if(d&&d.length===u.length)u.set(d);else for(let y=0,p=0;y<c.length;y+=3,p+=2)u[p]=c[y]*.14,u[p+1]=c[y+1]*.14+c[y+2]*.14;const m=new Float32Array(c.length);for(let y=0;y<c.length;y+=3)m[y]=e,m[y+1]=n,m[y+2]=s;i.push({pos:c,norm:h,col:m,uv:u}),l.dispose(),t.dispose()}function cv(){const i=[];return On(i,new pe(.38,.78,5.2,7),.42,.3,.2,0,2.6,0),On(i,new dn(4.8,7,9),.56,.7,.54,.15,6.8,-.1),On(i,new dn(4,6.6,9),.66,.8,.62,-.12,9.8,.12),On(i,new dn(3,5.8,8),.76,.9,.72,.08,12.6,-.05),On(i,new dn(1.9,4.6,7),.86,.98,.8,0,15,0),xu(i)}function hv(){const i=[];return On(i,new pe(.35,.68,5.4,7),.46,.34,.24,0,2.7,0),On(i,new os(3.8,1),.7,.84,.62,0,7.6,0),On(i,new os(2.8,1),.78,.92,.68,2,6.9,1),On(i,new os(2.7,1),.62,.76,.56,-1.9,6.8,-1.2),On(i,new os(2.5,1),.84,.98,.72,-.4,9.2,.5),xu(i)}function uv(){const i=new ol(3.6,1),t=i.attributes.position;for(let o=0;o<t.count;o++){const l=t.getX(o),c=t.getY(o),h=t.getZ(o),d=.78+.38*Qe(Math.round(l*13)*19+Math.round(c*17)*23+Math.round(h*11)*31);t.setXYZ(o,l*d*1.25,c*d*.72,h*d*1.1)}i.computeVertexNormals();const e=i.toNonIndexed();i.dispose();const n=e.attributes.position.array,s=n.length,r=new Float32Array(s),a=new Float32Array(s/3*2);for(let o=0,l=0;o<s;o+=3,l+=2){const c=n[o],h=n[o+1],d=n[o+2],u=.58+Math.max(0,Math.min(.28,(h+2)*.06));r[o]=u*1.02,r[o+1]=u*.99,r[o+2]=u*.95,a[l]=(c+d)*.12,a[l+1]=h*.14}return e.setAttribute("color",new Ae(r,3)),e.setAttribute("uv",new Ae(a,2)),e}function dv(i,t,e){let n=!1;for(let s=0,r=e.length-1;s<e.length;r=s++){const a=e[s].x,o=e[s].y,l=e[r].x,c=e[r].y;o>t!=c>t&&i<(l-a)*(t-o)/(c-o+1e-9)+a&&(n=!n)}return n}class fv{constructor(t,e,n,{isMobile:s=!1}={}){this.scene=t,this.origin=e,this.terrain=n,this.isMobile=s,this.enabled=!0,this.group=new Zt,this.group.name="OsmWorld",this.scene.add(this.group),this.curatedGroup=new Zt,this.curatedGroup.name="CuratedRunway",this.group.add(this.curatedGroup),this.tileTemplate=null,this.templatePromise=null,this.tiles=new Map,this.maxCache=s?20:32,this.activeFetches=0,this.maxConcurrent=6,this.frameCounter=0,this.lastUpdate=-1/0,this.curatedRunway=null,this.osmRunways=[];const r=ov();this.buildingMat=new on({map:r.map,roughnessMap:r.roughnessMap,bumpMap:r.bumpMap,bumpScale:.35,emissive:new Pt(16765573),emissiveMap:r.emissiveMap,emissiveIntensity:.08,vertexColors:!0,roughness:1,metalness:.32,envMapIntensity:.9}),this.runwayTex=lv(),this.runwayMat=new on({map:this.runwayTex,roughness:.88,metalness:.05,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),this.apronMat=new on({color:3356992,roughness:.92,metalness:.04,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),this.treeGeo=cv(),this.deciduousGeo=hv(),this.rockGeo=uv(),this.treeMat=new on({color:16777215,vertexColors:!0,roughness:.88,metalness:0}),this.rockMat=new on({color:16777215,vertexColors:!0,roughness:.94,metalness:.02}),this.lightBulbGeo=new Be(.95,6,6),this.edgeLightMat=new Ee({color:16773299}),this.redLightMat=new Ee({color:16726832}),this.whiteLightMat=new Ee({color:16777215}),this._ensureTileTemplate(),this._loadAiTextures()}_loadAiTextures(){if(typeof window>"u"||typeof Image>"u")return;const t=new Yr;t.load("./ai-assets/tex/facade-glass.webp",e=>{e.colorSpace=ve,e.wrapS=ke,e.wrapT=ke,e.anisotropy=4;const n=this.buildingMat.map;this.buildingMat.map=e,this.buildingMat.needsUpdate=!0,n==null||n.dispose()},void 0,()=>{}),t.load("./ai-assets/tex/runway-asphalt.webp",e=>{e.colorSpace=ve,e.anisotropy=8;const n=this.runwayMat.map;this.runwayMat.map=e,this.runwayTex=e,this.runwayMat.needsUpdate=!0,n==null||n.dispose()},void 0,()=>{}),t.load("./ai-assets/tex/foliage-canopy.webp",e=>{e.colorSpace=ve,e.wrapS=ke,e.wrapT=ke,e.anisotropy=4;const n=this.treeMat.map;this.treeMat.map=e,this.treeMat.needsUpdate=!0,n==null||n.dispose()},void 0,()=>{}),t.load("./ai-assets/tex/cliff-rock.webp",e=>{e.colorSpace=ve,e.wrapS=ke,e.wrapT=ke,e.anisotropy=4;const n=this.rockMat.map;this.rockMat.map=e,this.rockMat.needsUpdate=!0,n==null||n.dispose()},void 0,()=>{})}setBiome(t){t&&(typeof t.rockColor=="string"&&this.rockMat.color.set(t.rockColor),Array.isArray(t.foliageTint)&&t.foliageTint.length>=3&&this.treeMat.color.setRGB(t.foliageTint[0],t.foliageTint[1],t.foliageTint[2]))}async _ensureTileTemplate(){return this.tileTemplate?this.tileTemplate:this.templatePromise?this.templatePromise:(this.templatePromise=(async()=>{var t;try{const e=await fetch(sv,{mode:"cors"});if(!e.ok)return null;const n=await e.json(),s=(t=n==null?void 0:n.tiles)==null?void 0:t[0];if(typeof s=="string"&&s.includes("{z}"))return this.tileTemplate=s,s}catch{}return null})(),this.templatePromise)}setEnabled(t){this.enabled=!!t,this.group.visible=this.enabled}setNightFactor(t){const e=Math.max(0,Math.min(1,t));this.buildingMat.emissiveIntensity=.05+e*1.15,this.edgeLightMat.color.setHex(e>.3?16770184:16774097)}clearAll(){for(const t of this.tiles.values())this._disposeEntry(t);this.tiles.clear(),this.osmRunways=[],this.clearCuratedRunway()}clearCuratedRunway(){var t;for(;this.curatedGroup.children.length>0;){const e=this.curatedGroup.children.pop();(t=e.geometry)==null||t.dispose(),e.material&&e.material!==this.runwayMat&&e.material!==this.apronMat&&e.material!==this.edgeLightMat&&e.material!==this.redLightMat&&e.material!==this.whiteLightMat&&(Array.isArray(e.material)?e.material.forEach(n=>n.dispose()):e.material.dispose())}this.curatedRunway=null}_sampleRunwayDeckElev(t,e=0){const n=t.headingDeg*Math.PI/180,s=Math.sin(n),r=-Math.cos(n),a=t.lengthM||3200,o=this.origin.latLonToLocal(t.lat,t.lon,e),l=this.terrain.getElevationAt(t.lat,t.lon);if(!l.loaded)return{loaded:!1,elevation:e};const c=l.elevation,h=this.origin.localToLatLon(o.x+s*(a*.5),o.z+r*(a*.5)),d=this.terrain.getElevationAt(h.lat,h.lon),u=d.loaded?d.elevation:c,m=this.origin.localToLatLon(o.x+s*a,o.z+r*a),f=this.terrain.getElevationAt(m.lat,m.lon),y=f.loaded?f.elevation:c;return{loaded:!0,elevation:Math.min(c+25,Math.max(c,u,y))}}buildCuratedRunway(t,e=0){if(this.clearCuratedRunway(),!t)return;const n=this._sampleRunwayDeckElev(t,e),s=n.loaded?n.elevation:e,r=t.lengthM||3200,a=t.widthM||56,o=-t.headingDeg*Math.PI/180,l=this.origin.latLonToLocal(t.lat,t.lon,s),c=new Zt;c.position.set(l.x,s+.85,l.z),c.rotation.y=o;const h=new ze(a,r);h.rotateX(-Math.PI/2);const d=new K(h,this.runwayMat);d.position.set(0,0,-r*.5),c.add(d);const u=new ze(a+36,r+120);u.rotateX(-Math.PI/2);const m=new K(u,this.apronMat);m.position.set(0,-.25,-r*.5),c.add(m);const f=Math.max(8,Math.floor(r/120)),y=new as(this.lightBulbGeo,this.edgeLightMat,f*2),p=new He;let g=0;for(let x=0;x<f;x++){const M=-x*(r/(f-1));for(const A of[-1,1])p.position.set(A*(a*.5+2.5),.9,M),p.scale.setScalar(1),p.updateMatrix(),y.setMatrixAt(g++,p.matrix)}y.instanceMatrix.needsUpdate=!0,c.add(y);for(let x=0;x<4;x++){const M=new K(this.lightBulbGeo,x<2?this.whiteLightMat:this.redLightMat);M.position.set(-a*.5-12-x*6,1.3,-240),M.scale.setScalar(1.3),c.add(M)}const v=new on({color:13226458,roughness:.5}),_=new on({color:2508902,roughness:.1,metalness:.85,emissive:1718354,emissiveIntensity:.45}),S=new K(new re(10,34,10),v);S.position.set(a*.5+78,17,-r*.35),c.add(S);const w=new K(new pe(9.5,7,7,8),_);w.position.set(a*.5+78,37.5,-r*.35),c.add(w);const b=new K(new pe(10.5,10.5,1.6,8),v);b.position.set(a*.5+78,41.8,-r*.35),c.add(b),this.curatedGroup.add(c),this.curatedRunway={...t,elevation:s,group:c,lengthM:r,widthM:a}}_disposeEntry(t){var e;(e=t.abort)==null||e.abort(),t.group&&(this.group.remove(t.group),t.group.traverse(n=>{n.geometry&&n.geometry!==this.treeGeo&&n.geometry!==this.deciduousGeo&&n.geometry!==this.rockGeo&&n.geometry!==this.lightBulbGeo&&n.geometry.dispose()}),t.group=null),t.colliders=null,this.osmRunways=this.osmRunways.filter(n=>n.tileKey!==t.key)}repositionAll(t){var e;if(this.origin=t,(e=this.curatedRunway)!=null&&e.group){const n=this.origin.latLonToLocal(this.curatedRunway.lat,this.curatedRunway.lon,this.curatedRunway.elevation);this.curatedRunway.group.position.set(n.x,this.curatedRunway.elevation+.85,n.z)}for(const n of this.tiles.values()){if(!n.group||!n.boundsRef)continue;const s=this.origin.tileBoundsLocal(Ri,n.x,n.y);n.group.position.set(s.centerX,0,s.centerZ),n.tileCenter={x:s.centerX,z:s.centerZ}}}isInsideRunwayCorridor(t,e,n=220,s=55){if(!this.curatedRunway)return!1;const r=this.curatedRunway,a=this.origin.latLonToLocal(r.lat,r.lon,r.elevation||0),o=t-a.x,l=e-a.z,c=r.headingDeg*Math.PI/180,h=Math.sin(c),d=-Math.cos(c),u=Math.cos(c),m=Math.sin(c),f=o*h+l*d,y=o*u+l*m;return f>=-n&&f<=r.lengthM+n&&Math.abs(y)<=r.widthM*.5+s}checkBuildingCollision(t,e,n,s=1.6,r=.5){var c;if(!this.enabled)return null;let a=null,o=null;const l=e-r;for(const h of this.tiles.values()){if(!((c=h.colliders)!=null&&c.length)||!h.tileCenter)continue;const d=t-h.tileCenter.x,u=n-h.tileCenter.z;if(!(Math.abs(d)>1800||Math.abs(u)>1800))for(let m=0;m<h.colliders.length;m++){const f=h.colliders[m];if(!(d+s<f.minX||d-s>f.maxX||u+s<f.minZ||u-s>f.maxZ)){if(d>=f.minX-.5&&d<=f.maxX+.5&&u>=f.minZ-.5&&u<=f.maxZ+.5&&l>=f.topY-2.6&&l<=f.topY+1.8){(!a||f.topY>a)&&(a=f.topY);continue}if(e<f.topY-1.2&&e>f.baseY-2){const y=d+s-f.minX,p=f.maxX-(d-s),g=u+s-f.minZ,v=f.maxZ-(u-s),_=Math.min(y,p,g,v);_===y?o={hit:!0,pushX:-y,pushZ:0,normalX:-1,normalZ:0}:_===p?o={hit:!0,pushX:p,pushZ:0,normalX:1,normalZ:0}:_===g?o={hit:!0,pushX:0,pushZ:-g,normalX:0,normalZ:-1}:o={hit:!0,pushX:0,pushZ:v,normalX:0,normalZ:1}}}}}return a!==null?{hit:!1,onRoof:!0,roofY:a,pushX:0,pushZ:0,normalX:0,normalZ:1}:o}getRunwayInfoAt(t,e){var n;if(this.curatedRunway){const s=this.curatedRunway,r=this.origin.latLonToLocal(s.lat,s.lon,s.elevation),a=t-r.x,o=e-r.z,l=s.headingDeg*Math.PI/180,c=Math.sin(l),h=-Math.cos(l),d=Math.cos(l),u=Math.sin(l),m=a*c+o*h,f=a*d+o*u;if(m>=-150&&m<=s.lengthM+180&&Math.abs(f)<=s.widthM*.85)return{onRunway:!0,elevation:s.elevation+.85,headingDeg:s.headingDeg,label:`${s.icao} ${s.rwyName}`}}if((n=this.osmRunways)!=null&&n.length)for(const s of this.osmRunways){const r=s.x1-s.x0,a=s.z1-s.z0,o=Math.hypot(r,a);if(o<8)continue;const l=r/o,c=a/o,h=t-s.x0,d=e-s.z0,u=h*l+d*c,m=Math.abs(-h*c+d*l);if(u>=-40&&u<=o+40&&m<=34){const f=(Math.atan2(l,-c)*180/Math.PI+360)%360;return{onRunway:!0,elevation:s.elev,headingDeg:f,label:"OSM RWY"}}}return{onRunway:!1,elevation:0,headingDeg:0,label:""}}update(t,e,n,s,r=performance.now()){if(!this.enabled||(this.frameCounter+=1,r-this.lastUpdate<450))return;if(this.lastUpdate=r,this.curatedRunway){const c=this._sampleRunwayDeckElev(this.curatedRunway,this.curatedRunway.elevation);if(c.loaded&&Math.abs(c.elevation-this.curatedRunway.elevation)>1.5){this.curatedRunway.elevation=c.elevation;const h=this.origin.latLonToLocal(this.curatedRunway.lat,this.curatedRunway.lon,c.elevation);this.curatedRunway.group.position.set(h.x,c.elevation+.85,h.z)}}if(!this.tileTemplate||s>3800)return;const a=pu(e,n,Ri),o=this.isMobile?1:2,l=[];for(let c=-o;c<=o;c++)for(let h=-o;h<=o;h++){const d=Math.hypot(h,c);!this.isMobile&&d>2.05||l.push({x:a.x+h,y:a.y+c,dist:d})}l.sort((c,h)=>c.dist-h.dist);for(const c of l){const h=Math.pow(2,Ri);if(c.y<0||c.y>=h)continue;const d=(c.x%h+h)%h,u=`${Ri}/${d}/${c.y}`,m=this.tiles.get(u);if(m){m.lastUsed=this.frameCounter;continue}if(this.activeFetches>=this.maxConcurrent)break;const f=this.origin.tileBoundsLocal(Ri,d,c.y),y=this.origin.localToLatLon(f.centerX,f.centerZ);if(!this.terrain.getElevationAt(y.lat,y.lon).loaded)continue;const g={key:u,x:d,y:c.y,lastUsed:this.frameCounter,abort:new AbortController,group:null,colliders:null,tileCenter:{x:f.centerX,z:f.centerZ},boundsRef:f};this.tiles.set(u,g),this._fetchTile(g)}if(this.tiles.size>this.maxCache){const c=Array.from(this.tiles.values()).filter(h=>h.lastUsed<this.frameCounter-3).sort((h,d)=>h.lastUsed-d.lastUsed);for(;this.tiles.size>this.maxCache&&c.length>0;){const h=c.shift();this._disposeEntry(h),this.tiles.delete(h.key)}}}async _fetchTile(t){this.activeFetches+=1;try{const e=this.tileTemplate.replace("{z}",String(Ri)).replace("{x}",String(t.x)).replace("{y}",String(t.y)),n=await fetch(e,{mode:"cors",signal:t.abort.signal});if(!n.ok)return;const s=await n.arrayBuffer();if(t.abort.signal.aborted||this.tiles.get(t.key)!==t)return;const r=new Kx(new ev(new Uint8Array(s))),a=this._buildTileGroup(r,t);if(!a)return;t.group=a,this.group.add(a)}catch{}finally{this.activeFetches-=1}}_buildTileGroup(t,e){const n=this.origin.tileBoundsLocal(Ri,e.x,e.y),s=new Zt;s.position.set(n.centerX,0,n.centerZ),e.tileCenter={x:n.centerX,z:n.centerZ};const r=[],a=(v,_)=>({x:(v.x/_-.5)*n.width,z:(v.y/_-.5)*n.depth}),o=(v,_)=>{const S=this.origin.localToLatLon(n.centerX+v,n.centerZ+_);return this.terrain.getElevationAt(S.lat,S.lon).elevation},l=[],c=[];if(t.layers.aeroway){const v=t.layers.aeroway;for(let _=0;_<v.length;_++){const S=v.feature(_),w=S.properties.class;if(w!=="runway"&&w!=="taxiway"&&w!=="apron")continue;const b=S.loadGeometry();if(S.type===2&&w==="runway"){for(const x of b)if(!(x.length<2))for(let M=0;M<x.length-1;M++){const A=a(x[M],S.extent),T=a(x[M+1],S.extent),P=Math.hypot(T.x-A.x,T.z-A.z);if(P<8)continue;const F=(A.x+T.x)*.5,N=(A.z+T.z)*.5,z=o(F,N)+.65,I=new ze(46,P+2);I.rotateX(-Math.PI/2);const H=new K(I,this.runwayMat);H.position.set(F,z,N),H.rotation.y=Math.atan2(T.x-A.x,T.z-A.z),s.add(H),l.push([A,T]),this.osmRunways.push({tileKey:e.key,x0:n.centerX+A.x,z0:n.centerZ+A.z,x1:n.centerX+T.x,z1:n.centerZ+T.z,elev:z})}}else if(S.type===3&&(w==="apron"||w==="runway")){const x=b[0];if(!x||x.length<4)continue;const M=x.slice(0,-1).map(I=>a(I,S.extent)),A=M.map(I=>new gt(I.x,I.z)),T=xi.triangulateShape(A,[]);if(!T.length)continue;const P=new Float32Array(T.length*9);let F=0;const N=o(M[0].x,M[0].z)+.45;for(const[I,H,L]of T)for(const B of[I,L,H])P[F++]=M[B].x,P[F++]=N,P[F++]=M[B].z;const z=new ye;z.setAttribute("position",new Ae(P,3)),z.computeVertexNormals(),s.add(new K(z,w==="runway"?this.runwayMat:this.apronMat))}}}if(t.layers.building){const v=t.layers.building,_=[];for(let P=0;P<v.length;P++){const F=v.feature(P);if(F.type!==3||F.properties.hide_3d)continue;const N=rv(F.properties);_.push({f:F,height:N})}_.sort((P,F)=>F.height-P.height);const S=this.isMobile?360:820,w=_.slice(0,S),b=[],x=[],M=[],A=[],T=(P,F,N,z,I,H,L,B,O,q,Q=1,it=1)=>{const yt=[[P[0],P[1],P[2],0,0],[F[0],F[1],F[2],Q,0],[N[0],N[1],N[2],Q,it],[P[0],P[1],P[2],0,0],[N[0],N[1],N[2],Q,it],[z[0],z[1],z[2],0,it]];for(const[V,ht,pt,At,st]of yt)b.push(V,ht,pt),x.push(I,H,L),M.push(At,st),A.push(B,O,q)};for(const{f:P,height:F}of w){const z=P.loadGeometry()[0];if(!z||z.length<4)continue;const I=z.slice(0,-1).map($=>a($,P.extent));if(I.length<3)continue;let H=0,L=0,B=1/0,O=-1/0,q=1/0,Q=-1/0;for(const $ of I)H+=$.x,L+=$.z,$.x<B&&(B=$.x),$.x>O&&(O=$.x),$.z<q&&(q=$.z),$.z>Q&&(Q=$.z);H/=I.length,L/=I.length;const it=O-B,yt=Q-q,V=it*yt,ht=Number(P.properties.render_min_height)||0;if(V<16&&F>30||ht>F*.6&&V<180||this.isInsideRunwayCorridor(n.centerX+H,n.centerZ+L)||this.isInsideRunwayCorridor(n.centerX+B,n.centerZ+q)||this.isInsideRunwayCorridor(n.centerX+O,n.centerZ+q)||this.isInsideRunwayCorridor(n.centerX+B,n.centerZ+Q)||this.isInsideRunwayCorridor(n.centerX+O,n.centerZ+Q))continue;const pt=o(H,L);if(pt<=1.2&&ht>3||pt<=.5&&V<2400&&F<90)continue;const At=ht>0?pt+ht:pt-6,st=pt+F,[Lt,oe,It]=av(P.properties,F);c.push({cx:H,cz:L,pts:z}),r.push({minX:B,maxX:O,minZ:q,maxZ:Q,baseY:pt,topY:st});for(let $=0;$<I.length;$++){const at=I[$],et=I[($+1)%I.length],ft=et.x-at.x,rt=et.z-at.z,Ct=Math.hypot(ft,rt);if(Ct<.5)continue;const ut=rt/Ct,zt=-ft/Ct,Vt=Ct/22,Kt=(st-At)/22;T([at.x,At,at.z],[et.x,At,et.z],[et.x,st,et.z],[at.x,st,at.z],ut,0,zt,Lt,oe,It,Vt,Kt)}const Bt=I.map($=>new gt($.x,$.z));let Ht=[];try{Ht=xi.triangulateShape(Bt,[])}catch{Ht=[]}for(const[$,at,et]of Ht)for(const ft of[$,et,at]){const rt=I[ft];b.push(rt.x,st,rt.z),x.push(0,1,0),M.push(.02,.02),A.push(Lt*.78,oe*.78,It*.82)}if(F>18&&it>9&&yt>9){const $=Math.min(it*.42,22),at=Math.min(yt*.42,22),et=Math.min(9,2.8+F*.03),ft=H-$*.5,rt=H+$*.5,Ct=L-at*.5,ut=L+at*.5,zt=Lt*.74,Vt=oe*.74,Kt=It*.78;T([ft,st,ut],[rt,st,ut],[rt,st+et,ut],[ft,st+et,ut],0,0,1,zt,Vt,Kt,.5,.25),T([rt,st,Ct],[ft,st,Ct],[ft,st+et,Ct],[rt,st+et,Ct],0,0,-1,zt,Vt,Kt,.5,.25),T([ft,st,Ct],[ft,st,ut],[ft,st+et,ut],[ft,st+et,Ct],-1,0,0,zt,Vt,Kt,.5,.25),T([rt,st,ut],[rt,st,Ct],[rt,st+et,Ct],[rt,st+et,ut],1,0,0,zt,Vt,Kt,.5,.25),T([ft,st+et,ut],[rt,st+et,ut],[rt,st+et,Ct],[ft,st+et,Ct],0,1,0,zt*.9,Vt*.9,Kt*.92,.02,.02)}}if(b.length>0){const P=new ye;P.setAttribute("position",new ee(b,3)),P.setAttribute("normal",new ee(x,3)),P.setAttribute("uv",new ee(M,2)),P.setAttribute("color",new ee(A,3));const F=new K(P,this.buildingMat);s.add(F)}}e.colliders=r;const h=this.isMobile?200:420,d=[],u=[],m=[],f=[],y=new He,p=v=>{if(v)for(let _=0;_<v.length&&d.length+m.length<h;_++){const S=v.feature(_),w=S.properties.class,b=w==="park"||S.layer==="park";if(S.type!==3||w!=="wood"&&w!=="forest"&&!b)continue;const M=S.loadGeometry()[0];if(!M||M.length<4)continue;let A=1/0,T=-1/0,P=1/0,F=-1/0;for(const I of M)I.x<A&&(A=I.x),I.x>T&&(T=I.x),I.y<P&&(P=I.y),I.y>F&&(F=I.y);const N=(T-A)*(F-P)/(S.extent*S.extent),z=Math.min(56,Math.max(5,Math.round(N*220)));for(let I=0;I<z&&d.length+m.length<h;I++){const H=A+Qe(_*97+I*13+e.x)*(T-A),L=P+Qe(_*53+I*29+e.y)*(F-P);if(!dv(H,L,M))continue;const B=a({x:H,y:L},S.extent),O=n.centerX+B.x,q=n.centerZ+B.z,Q=o(B.x,B.z);if(Q<3||Q>2800||this.getRunwayInfoAt(O,q).onRunway)continue;let it=!1;for(const[pt,At]of l)if(Math.hypot((pt.x+At.x)*.5-B.x,(pt.z+At.z)*.5-B.z)<95){it=!0;break}if(it||c.some(pt=>Math.hypot(pt.cx-B.x,pt.cz-B.z)<22))continue;const yt=.8+Qe(_*19+I*41)*1.2;y.position.set(B.x,Q-1,B.z),y.rotation.set(0,Qe(I*71)*Math.PI*2,0),y.scale.set(yt,yt*(.85+Qe(I*17)*.5),yt),y.updateMatrix();const V=.82+Qe(_+I*7)*.34;b||Qe(_*31+I*19)>.62?(m.push(y.matrix.clone()),f.push(new Pt(V,V*1.04,V*.9))):(d.push(y.matrix.clone()),u.push(new Pt(V*.95,V*1.06,V*.94)))}}};if(p(t.layers.landcover),p(t.layers.park),d.length>0){const v=new as(this.treeGeo,this.treeMat,d.length);for(let _=0;_<d.length;_++)v.setMatrixAt(_,d[_]),v.setColorAt(_,u[_]);v.instanceMatrix.needsUpdate=!0,v.instanceColor&&(v.instanceColor.needsUpdate=!0),s.add(v)}if(m.length>0){const v=new as(this.deciduousGeo,this.treeMat,m.length);for(let _=0;_<m.length;_++)v.setMatrixAt(_,m[_]),v.setColorAt(_,f[_]);v.instanceMatrix.needsUpdate=!0,v.instanceColor&&(v.instanceColor.needsUpdate=!0),s.add(v)}const g=this.isMobile?28:56;if(r.length<25){const v=[];for(let _=0;_<g;_++){const S=(Qe(e.x*41+_*17)-.5)*n.width*.9,w=(Qe(e.y*59+_*23)-.5)*n.depth*.9,b=this.origin.localToLatLon(n.centerX+S,n.centerZ+w),x=this.terrain.getElevationAt(b.lat,b.lon);if(!x.loaded||x.elevation<15||x.normal.y>.96&&x.elevation<1200||this.getRunwayInfoAt(n.centerX+S,n.centerZ+w).onRunway)continue;const M=.7+Qe(_*83+e.x)*2.1;y.position.set(S,x.elevation-M*.9,w),y.rotation.set(Qe(_*13)*.4,Qe(_*29)*Math.PI*2,Qe(_*37)*.4),y.scale.set(M*(.9+Qe(_)*.5),M*.8,M),y.updateMatrix(),v.push(y.matrix.clone())}if(v.length>0){const _=new as(this.rockGeo,this.rockMat,v.length);for(let S=0;S<v.length;S++)_.setMatrixAt(S,v[S]);_.instanceMatrix.needsUpdate=!0,s.add(_)}}return s}dispose(){var t,e,n,s,r,a;this.clearAll(),(t=this.buildingMat.map)==null||t.dispose(),(e=this.buildingMat.roughnessMap)==null||e.dispose(),(n=this.buildingMat.bumpMap)==null||n.dispose(),(s=this.buildingMat.emissiveMap)==null||s.dispose(),this.buildingMat.dispose(),this.runwayTex.dispose(),this.runwayMat.dispose(),this.apronMat.dispose(),this.treeGeo.dispose(),this.deciduousGeo.dispose(),this.rockGeo.dispose(),(r=this.treeMat.map)==null||r.dispose(),this.treeMat.dispose(),(a=this.rockMat.map)==null||a.dispose(),this.rockMat.dispose(),this.lightBulbGeo.dispose(),this.edgeLightMat.dispose(),this.redLightMat.dispose(),this.whiteLightMat.dispose(),this.scene.remove(this.group)}}function pv(){const t=document.createElement("canvas");t.width=32,t.height=32;const e=t.getContext("2d"),n=e.createRadialGradient(32/2,32/2,1,32/2,32/2,32/2);return n.addColorStop(0,"rgba(255,255,255,0.95)"),n.addColorStop(.55,"rgba(235,244,255,0.65)"),n.addColorStop(1,"rgba(235,244,255,0)"),e.fillStyle=n,e.fillRect(0,0,32,32),new _n(t)}class mv{constructor(t,e=!1){this.scene=t,this.isMobile=e,this.mode="clear",this.boxSize=95,this.flashIntensity=0,this.nextLightningSec=5.5,this.boltTimer=0,this.rainCount=e?420:900,this.rainCoords=new Float32Array(this.rainCount*3),this.rainPositions=new Float32Array(this.rainCount*6);for(let c=0;c<this.rainCount;c++)this.rainCoords[c*3]=(Math.random()-.5)*this.boxSize,this.rainCoords[c*3+1]=(Math.random()-.5)*this.boxSize,this.rainCoords[c*3+2]=(Math.random()-.5)*this.boxSize;const n=new ye;n.setAttribute("position",new Ae(this.rainPositions,3));const s=new Go({color:12769520,transparent:!0,opacity:.42,depthWrite:!1});this.rainLines=new Ud(n,s),this.rainLines.frustumCulled=!1,this.rainLines.visible=!1,this.rainLines.renderOrder=6,this.scene.add(this.rainLines),this.snowCount=e?420:880,this.snowPositions=new Float32Array(this.snowCount*3),this.snowDrift=new Float32Array(this.snowCount);for(let c=0;c<this.snowCount;c++)this.snowPositions[c*3]=(Math.random()-.5)*this.boxSize,this.snowPositions[c*3+1]=(Math.random()-.5)*this.boxSize,this.snowPositions[c*3+2]=(Math.random()-.5)*this.boxSize,this.snowDrift[c]=Math.random()*Math.PI*2;this.snowTex=pv();const r=new ye;r.setAttribute("position",new Ae(this.snowPositions,3));const a=new al({map:this.snowTex,size:.65,transparent:!0,opacity:.85,depthWrite:!1});this.snowPoints=new Oh(r,a),this.snowPoints.frustumCulled=!1,this.snowPoints.visible=!1,this.snowPoints.renderOrder=6,this.scene.add(this.snowPoints),this.boltPositions=new Float32Array(42);const o=new ye;o.setAttribute("position",new Ae(this.boltPositions,3));const l=new Go({color:15135743,transparent:!0,opacity:.95});this.boltLine=new Uh(o,l),this.boltLine.visible=!1,this.boltLine.frustumCulled=!1,this.scene.add(this.boltLine),this.flashLight=new eu(14281727,0),this.scene.add(this.flashLight)}setMode(t){this.mode=["clear","rain","snow","storm"].includes(t)?t:"clear",this.rainLines.visible=this.mode==="rain"||this.mode==="storm",this.snowPoints.visible=this.mode==="snow",this.rainLines.material.opacity=this.mode==="storm"?.56:.36,this.mode!=="storm"&&(this.boltLine.visible=!1,this.flashIntensity=0,this.flashLight.intensity=0)}_spawnLightning(t){const e=Math.random()*Math.PI*2,n=550+Math.random()*1400,s=t.x+Math.cos(e)*n,r=t.z+Math.sin(e)*n,a=t.y+1650,o=Math.max(0,t.y-800);for(let l=0;l<14;l++){const c=l/13,h=l===0||l===13?0:(Math.random()-.5)*140;this.boltPositions[l*3]=s+h,this.boltPositions[l*3+1]=a+(o-a)*c,this.boltPositions[l*3+2]=r+(l===0||l===13?0:(Math.random()-.5)*140)}this.boltLine.geometry.attributes.position.needsUpdate=!0,this.boltLine.visible=!0,this.boltTimer=.24,this.flashIntensity=2.8,this.flashLight.position.set(s,a,r)}update(t,e,n,s,r,a,o){const l=this.boxSize*.5,c=(h,d)=>{let u=h-d;return u>l?u-=this.boxSize:u<-l&&(u+=this.boxSize),d+u};if(this.rainLines.visible){const h=this.mode==="storm"?-42:-30,d=a.x-(r.x||0)*.16,u=h-(r.y||0)*.16,m=a.z-(r.z||0)*.16,f=.055;for(let y=0;y<this.rainCount;y++){let p=this.rainCoords[y*3]+d*t,g=this.rainCoords[y*3+1]+u*t,v=this.rainCoords[y*3+2]+m*t;p=c(p,n.x),g=c(g,n.y),v=c(v,n.z),this.rainCoords[y*3]=p,this.rainCoords[y*3+1]=g,this.rainCoords[y*3+2]=v;const _=y*6;this.rainPositions[_]=p,this.rainPositions[_+1]=g,this.rainPositions[_+2]=v,this.rainPositions[_+3]=p-d*f,this.rainPositions[_+4]=g-u*f,this.rainPositions[_+5]=v-m*f}this.rainLines.geometry.attributes.position.needsUpdate=!0}if(this.snowPoints.visible){for(let h=0;h<this.snowCount;h++){const d=this.snowDrift[h]+e*1.4;let u=this.snowPositions[h*3]+(a.x*.35+Math.sin(d)*2.2)*t,m=this.snowPositions[h*3+1]-4.2*t,f=this.snowPositions[h*3+2]+(a.z*.35+Math.cos(d*.8)*2.2)*t;this.snowPositions[h*3]=c(u,n.x),this.snowPositions[h*3+1]=c(m,n.y),this.snowPositions[h*3+2]=c(f,n.z)}this.snowPoints.geometry.attributes.position.needsUpdate=!0}this.mode==="storm"&&(this.nextLightningSec-=t,this.nextLightningSec<=0&&(this._spawnLightning(s),this.nextLightningSec=4.2+Math.random()*6.5,o&&o()),this.boltTimer>0&&(this.boltTimer-=t,this.boltTimer<=0&&(this.boltLine.visible=!1)),this.flashIntensity>.01&&(this.flashIntensity=Math.max(0,this.flashIntensity-t*8.5),this.flashLight.intensity=this.flashIntensity))}getWeatherTurbulence(t){return this.mode==="storm"?{x:Math.sin(t*1.7)*5.2,y:Math.cos(t*2.3)*1.8,z:Math.cos(t*1.3)*4.5}:this.mode==="rain"?{x:Math.sin(t*.9)*2.2,y:0,z:Math.cos(t*.7)*1.8}:{x:0,y:0,z:0}}dispose(){this.rainLines.geometry.dispose(),this.rainLines.material.dispose(),this.snowPoints.geometry.dispose(),this.snowPoints.material.dispose(),this.snowTex.dispose(),this.boltLine.geometry.dispose(),this.boltLine.material.dispose(),this.scene.remove(this.rainLines,this.snowPoints,this.boltLine,this.flashLight)}}const Ka=["Flyby","Chase","Wingman","Orbit"];class gv{constructor(t=600,e=.05){this.maxFrames=t,this.sampleIntervalSec=e,this.frames=[],this.accumSec=0,this.active=!1,this.playing=!0,this.speed=1,this.cursor=0,this.angleIdx=0}clear(){this.frames=[],this.accumSec=0,this.cursor=0,this.active=!1,this.playing=!0}record(t,e,n,s){this.active||(this.accumSec+=s,!(this.accumSec<this.sampleIntervalSec)&&(this.accumSec=0,this.frames.push({lat:e,lon:n,alt:t.position.y,qx:t.quaternion.x,qy:t.quaternion.y,qz:t.quaternion.z,qw:t.quaternion.w,throttle:t.throttle,gearDeploy:t.gearDeploy??0,afterburnerActive:!!t.afterburnerActive,spraying:!!t.spraying,airspeedKts:t.airspeedKts,headingDeg:t.headingDeg,pitchDeg:t.pitchDeg,rollDeg:t.rollDeg}),this.frames.length>this.maxFrames&&this.frames.shift()))}enterReplay(){return this.frames.length<4?!1:(this.active=!0,this.playing=!0,this.cursor=0,!0)}exitReplay(){this.active=!1,this.playing=!0}togglePlay(){return this.playing=!this.playing,this.playing}setSpeed(t){this.speed=t}cycleAngle(){return this.angleIdx=(this.angleIdx+1)%Ka.length,Ka[this.angleIdx]}getAngleName(){return Ka[this.angleIdx]}seek(t){if(!this.frames.length)return;const e=Math.max(0,Math.min(1,t));this.cursor=e*(this.frames.length-1)}getProgress(){return this.frames.length<=1?0:this.cursor/(this.frames.length-1)}getDurationSec(){return Math.max(0,(this.frames.length-1)*this.sampleIntervalSec)}stepAndSample(t){if(!this.active||this.frames.length===0)return null;this.playing&&this.frames.length>1&&(this.cursor+=t*this.speed/this.sampleIntervalSec,this.cursor>=this.frames.length-1&&(this.cursor=this.frames.length-1,this.playing=!1));const e=Math.floor(this.cursor),n=Math.min(this.frames.length-1,e+1),s=this.cursor-e,r=this.frames[e],a=this.frames[n],o=(v,_)=>v+(_-v)*s;let l=a.qx,c=a.qy,h=a.qz,d=a.qw;r.qx*l+r.qy*c+r.qz*h+r.qw*d<0&&(l=-l,c=-c,h=-h,d=-d);let m=o(r.qx,l),f=o(r.qy,c),y=o(r.qz,h),p=o(r.qw,d);const g=Math.hypot(m,f,y,p)||1;return m/=g,f/=g,y/=g,p/=g,{lat:o(r.lat,a.lat),lon:o(r.lon,a.lon),alt:o(r.alt,a.alt),quaternion:{x:m,y:f,z:y,w:p},throttle:o(r.throttle,a.throttle),gearDeploy:o(r.gearDeploy,a.gearDeploy),afterburnerActive:r.afterburnerActive,spraying:r.spraying,airspeedKts:o(r.airspeedKts,a.airspeedKts),headingDeg:o(r.headingDeg,a.headingDeg),pitchDeg:o(r.pitchDeg,a.pitchDeg),rollDeg:o(r.rollDeg,a.rollDeg)}}}class xv{constructor(t){this.scene=t,this.group=new Zt,this.group.name="SkyRingsCourse",this.scene.add(this.group),this.active=!1,this.rings=[],this.currentIndex=0,this.elapsedSec=0,this.completed=!1,this.ringGeo=new Ks(48,3.2,12,36),this.activeMat=new on({color:3073437,emissive:1685625,emissiveIntensity:.75,roughness:.3,metalness:.2}),this.pendingMat=new on({color:16041008,emissive:11173384,emissiveIntensity:.38,roughness:.4,metalness:.3,transparent:!0,opacity:.72}),this.doneMat=new on({color:6059397,transparent:!0,opacity:.2,roughness:.6})}startCourse(t,e,n,s,r="fixed-wing"){this.clear(),this.active=!0,this.currentIndex=0,this.elapsedSec=0,this.completed=!1;const a=10,o=r==="multicopter",l=r==="cropduster"||r==="bushplane",c=o?190:l?520:1200,h=o?.42:l?.85:1.35,d=48*h,u=n*Math.PI/180;let m=e.x,f=e.z,y=u;for(let p=0;p<a;p++){y+=Math.sin(p*.85)*.16,m+=Math.sin(y)*c,f-=Math.cos(y)*c;const g=t.localToLatLon(m,f),v=s.getElevationAt(g.lat,g.lon),_=v.loaded?v.elevation:e.y-120,S=o?60+Math.sin(p*1.1)*28:l?110+Math.cos(p*.9)*45:260+Math.sin(p*.7)*140,w=Math.max(e.y-120,_+S),b=new K(this.ringGeo,p===0?this.activeMat:this.pendingMat);b.position.set(m,w,f),b.rotation.y=-y,b.scale.setScalar(h),this.group.add(b),this.rings.push({mesh:b,lat:g.lat,lon:g.lon,alt:w,radius:d*1.35,passed:!1})}}reposition(t){for(const e of this.rings){const n=t.latLonToLocal(e.lat,e.lon,e.alt);e.mesh.position.set(n.x,n.y,n.z)}}clear(){for(const t of this.rings)this.group.remove(t.mesh);this.rings=[],this.active=!1,this.currentIndex=0,this.completed=!1}update(t,e,n){if(!this.active||this.completed)return;this.elapsedSec+=t;const s=this.rings[this.currentIndex];if(!s)return;s.mesh.rotation.z+=t*.7,e.distanceTo(s.mesh.position)<=s.radius&&(s.passed=!0,s.mesh.material=this.doneMat,this.currentIndex+=1,this.currentIndex>=this.rings.length?this.completed=!0:this.rings[this.currentIndex].mesh.material=this.activeMat,n&&n(this.currentIndex,this.rings.length,this.completed,this.elapsedSec))}getStatus(){return this.active?{current:this.currentIndex,total:this.rings.length,elapsedSec:this.elapsedSec,completed:this.completed}:null}dispose(){this.clear(),this.ringGeo.dispose(),this.activeMat.dispose(),this.pendingMat.dispose(),this.doneMat.dispose(),this.scene.remove(this.group)}}const Kr=[{id:"drone",name:"AeroQuad X4",role:"FPV & Cinema Drone",type:"multicopter",cockpitStyle:"drone",retractableGear:!1,mass:1.8,maxThrustRatio:6.2,maxSpeedKts:118,hoverDrag:.62,acroRollRate:440,acroPitchRate:420,yawRate:240,gearHeight:.45,cameraDist:4.8,cameraHeight:1.55,cockpitOffset:[0,.14,-.58],fpvOffset:[0,.1,-.75],specialAction:"HOVER / ACRO",defaultLocation:"manhattan",accent:"#2ee59d",specs:"118 KTS · 6S High-Speed FPV · 360° Acro"},{id:"cropduster",name:"TerraDust AT-802",role:"Agricultural Turboprop",type:"fixed-wing",cockpitStyle:"cropduster",retractableGear:!1,mass:4200,wingArea:37,maxThrustN:18500,cruiseKts:135,stallKts:50,maxKts:190,cl0:.34,clAlpha:4.8,clMax:1.65,cd0:.032,aspectRatio:7.4,rollRate:130,pitchRate:72,yawRate:44,flapSteps:[0,15,30],hasSpray:!0,spraySwathMeters:24,gearHeight:2.35,cameraDist:23,cameraHeight:6.2,cockpitOffset:[0,2.05,-.35],fpvOffset:[0,1.35,-3.5],specialAction:"SPRAY BOOM",defaultLocation:"iowa-farmlands",accent:"#f4c430",specs:"190 KTS · 24m Spray Boom · STOL"},{id:"bushplane",name:"SkyRanger 182",role:"STOL Bush & GA Prop",type:"fixed-wing",cockpitStyle:"bushplane",retractableGear:!1,mass:1150,wingArea:16.5,maxThrustN:5200,cruiseKts:110,stallKts:38,maxKts:150,cl0:.32,clAlpha:5,clMax:1.72,cd0:.028,aspectRatio:8.2,rollRate:105,pitchRate:62,yawRate:46,flapSteps:[0,15,35],gearHeight:1.9,cameraDist:19,cameraHeight:5,cockpitOffset:[0,1.5,-.45],fpvOffset:[0,1.15,-2.5],specialAction:"FLAPS",defaultLocation:"sf-bay",accent:"#e85d56",specs:"150 KTS · Backcountry STOL"},{id:"fighter",name:"Viper-X22",role:"Supersonic Fighter Jet",type:"fixed-wing",cockpitStyle:"fighter",retractableGear:!0,mass:16500,wingArea:52,maxThrustN:155e3,afterburnerMult:1.72,cruiseKts:560,stallKts:115,maxKts:1420,maxMach:2.15,cl0:.18,clAlpha:4.2,clMax:1.65,cd0:.017,aspectRatio:4.1,rollRate:255,pitchRate:115,yawRate:50,flapSteps:[0,15,30],hasAfterburner:!0,hasAirbrake:!0,gearHeight:2.45,cameraDist:30,cameraHeight:7.4,cockpitOffset:[0,1.85,-3.1],fpvOffset:[0,1.05,-7.2],specialAction:"AFTERBURNER",defaultLocation:"grand-canyon",accent:"#5ea8ff",specs:"Mach 2.15 · Afterburner · 9G"},{id:"airliner",name:"SkyLiner 737-X",role:"Twin-Jet Airliner",type:"fixed-wing",cockpitStyle:"airliner",retractableGear:!0,mass:62e3,wingArea:125,maxThrustN:29e4,cruiseKts:460,stallKts:118,maxKts:540,maxMach:.84,cl0:.28,clAlpha:4.6,clMax:1.62,cd0:.021,aspectRatio:9.4,rollRate:52,pitchRate:34,yawRate:22,flapSteps:[0,10,25,40],hasAirbrake:!0,gearHeight:3.6,cameraDist:56,cameraHeight:13.5,cockpitOffset:[0,2.55,-13.6],fpvOffset:[0,1.8,-16.8],specialAction:"FLAPS",defaultLocation:"swiss-alps",accent:"#8cb8d6",specs:"540 KTS · Mach 0.84 · High-Alt"}],vv=Object.fromEntries(Kr.map(i=>[i.id,i]));function eh(i){return vv[i]||Kr[0]}const qe=new Map;function Ms(){return typeof document<"u"&&typeof document.createElement=="function"}function Vn(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,{canvas:e,ctx:e.getContext("2d")}}function Wn(i,{srgb:t=!0,repeat:e=!1}={}){const n=new _n(i);return n.colorSpace=t?ve:gn,n.anisotropy=4,e?(n.wrapS=ke,n.wrapT=ke):(n.wrapS=rn,n.wrapT=rn),n.needsUpdate=!0,n}function sa(i={}){const t=`panel:${JSON.stringify(i)}`;if(qe.has(t))return qe.get(t);if(!Ms())return{map:null,bumpMap:null,emissiveMap:null};const{base:e="#d9dfe6",secondary:n=null,accent:s="#1f5c99",accent2:r=null,seamColor:a="rgba(20, 28, 38, 0.24)",rivetColor:o="rgba(20, 28, 38, 0.16)",weathering:l=.08,reg:c="",windows:h=!1,cockpitStripe:d=!1}=i,u=512,{canvas:m,ctx:f}=Vn(u,u),{canvas:y,ctx:p}=Vn(u,u);let g=null,v=null;if(f.fillStyle=e,f.fillRect(0,0,u,u),p.fillStyle="#808080",p.fillRect(0,0,u,u),n&&(f.fillStyle=n,f.fillRect(0,0,u*.5,u*.35),f.fillRect(u*.35,u*.48,u*.65,u*.28),f.beginPath(),f.moveTo(0,u*.72),f.lineTo(u*.48,u*.65),f.lineTo(u*.38,u),f.lineTo(0,u),f.closePath(),f.fill()),l>0)for(let M=0;M<65;M++){const A=M*73%u,T=4+M*19%16;f.fillStyle=M%2===0?`rgba(255,255,255,${l*.45})`:`rgba(18,24,32,${l*.6})`,f.fillRect(0,A,u,T)}s&&!n&&(f.fillStyle=s,f.fillRect(0,Math.round(u*.47),u,Math.round(u*.08)),r&&(f.fillStyle=r,f.fillRect(0,Math.round(u*.56),u,Math.round(u*.025)))),d&&(f.fillStyle="rgba(20, 26, 32, 0.85)",f.fillRect(0,Math.round(u*.14),u,28));const _=8,S=8,w=u/_,b=u/S;f.strokeStyle=a,f.lineWidth=1.4,p.strokeStyle="#404040",p.lineWidth=2;for(let M=0;M<=_;M++){const A=Math.round(M*w);f.beginPath(),f.moveTo(A,0),f.lineTo(A,u),f.stroke(),p.beginPath(),p.moveTo(A,0),p.lineTo(A,u),p.stroke()}for(let M=0;M<=S;M++){const A=Math.round(M*b);f.beginPath(),f.moveTo(0,A),f.lineTo(u,A),f.stroke(),p.beginPath(),p.moveTo(0,A),p.lineTo(u,A),p.stroke()}f.fillStyle=o,p.fillStyle="#5e5e5e";for(let M=1;M<S;M++){const A=M*b;for(let T=8;T<u;T+=16)f.fillRect(T,A-4,1.5,1.5),f.fillRect(T,A+3,1.5,1.5),p.fillRect(T,A-4,1.5,1.5),p.fillRect(T,A+3,1.5,1.5)}if(h){const M=Vn(u,u);g=M.canvas,v=M.ctx,v.fillStyle="#000000",v.fillRect(0,0,u,u);const A=Math.round(u*.38);f.strokeStyle="rgba(25, 35, 48, 0.5)",f.lineWidth=2;for(const T of[34,456])f.strokeRect(T,A-10,22,46),f.fillStyle="rgba(25, 42, 62, 0.78)",f.fillRect(T+7,A-2,8,12);for(let T=76;T<436;T+=18)f.fillStyle="#1b2c3e",f.beginPath(),f.roundRect(T,A,10,14,4),f.fill(),T%36!==0&&(v.fillStyle="#ffe5ad",v.beginPath(),v.roundRect(T+1,A+1,8,12,3),v.fill())}c&&(f.fillStyle=n?"rgba(220, 228, 236, 0.55)":"rgba(22, 34, 48, 0.75)",f.font="bold 26px ui-monospace, SFMono-Regular, monospace",f.textAlign="center",f.textBaseline="middle",f.fillText(c,u*.5,u*.72));const x={map:Wn(m,{srgb:!0,repeat:!0}),bumpMap:Wn(y,{srgb:!1,repeat:!0}),emissiveMap:g?Wn(g,{srgb:!0,repeat:!0}):null};return qe.set(t,x),x}function gl(){const i="propBlur";if(qe.has(i))return qe.get(i);if(!Ms())return null;const t=256,{canvas:e,ctx:n}=Vn(t,t),s=t/2,r=t/2;n.clearRect(0,0,t,t);const a=n.createRadialGradient(s,r,12,s,r,s-2);a.addColorStop(0,"rgba(30, 36, 42, 0.45)"),a.addColorStop(.7,"rgba(215, 228, 238, 0.16)"),a.addColorStop(.92,"rgba(244, 196, 48, 0.45)"),a.addColorStop(1,"rgba(244, 196, 48, 0)"),n.fillStyle=a,n.beginPath(),n.arc(s,r,s-2,0,Math.PI*2),n.fill();for(let l=0;l<4;l++){const c=l*(Math.PI/2);n.save(),n.translate(s,r),n.rotate(c);const h=n.createLinearGradient(0,-30,0,30);h.addColorStop(0,"rgba(28, 34, 42, 0)"),h.addColorStop(.5,"rgba(28, 34, 42, 0.46)"),h.addColorStop(1,"rgba(28, 34, 42, 0)"),n.fillStyle=h,n.beginPath(),n.moveTo(0,0),n.arc(0,0,s-10,-.26,.26),n.closePath(),n.fill(),n.restore()}const o=Wn(e,{srgb:!0,repeat:!1});return qe.set(i,o),o}function yv(){const i="turbineFan";if(qe.has(i))return qe.get(i);if(!Ms())return null;const t=256,{canvas:e,ctx:n}=Vn(t,t),s=t/2,r=t/2;n.fillStyle="#121820",n.fillRect(0,0,t,t);const a=24;for(let l=0;l<a;l++){const c=l/a*Math.PI*2,h=c+Math.PI*2/a*.52;n.fillStyle=l%2===0?"#4e5d6b":"#2d3742",n.beginPath(),n.moveTo(s,r),n.arc(s,r,s-8,c,h),n.closePath(),n.fill()}n.fillStyle="#181e24",n.beginPath(),n.arc(s,r,34,0,Math.PI*2),n.fill(),n.strokeStyle="#f2f6fa",n.lineWidth=6,n.beginPath();for(let l=0;l<=1;l+=.05){const c=4+l*26,h=l*Math.PI*2.2,d=s+Math.cos(h)*c,u=r+Math.sin(h)*c;l===0?n.moveTo(d,u):n.lineTo(d,u)}n.stroke();const o=Wn(e,{srgb:!0,repeat:!1});return qe.set(i,o),o}function _v(){const i="carbon";if(qe.has(i))return qe.get(i);if(!Ms())return null;const t=128,{canvas:e,ctx:n}=Vn(t,t);n.fillStyle="#161b20",n.fillRect(0,0,t,t);const s=16;for(let a=0;a<t;a+=s)for(let o=0;o<t;o+=s){const l=(o+a)/s%2===0,c=n.createLinearGradient(o,a,o+s,a+s);c.addColorStop(0,l?"#2e3640":"#1b2128"),c.addColorStop(.5,l?"#3f4a56":"#262d36"),c.addColorStop(1,l?"#1f252c":"#14181d"),n.fillStyle=c,n.fillRect(o,a,s,s)}const r=Wn(e,{srgb:!0,repeat:!0});return r.repeat.set(3,3),qe.set(i,r),r}function ra(i={}){const t=`wing:${JSON.stringify(i)}`;if(qe.has(t))return qe.get(t);if(!Ms())return{map:null,bumpMap:null};const{base:e="#e4e9ee",secondary:n=null,leColor:s=null,ramColor:r=null,corogard:a=!1,wingWalk:o=!1,stripeColor:l=null,insignia:c=null,reg:h="",seamColor:d="rgba(20, 28, 38, 0.24)",rivetColor:u="rgba(20, 28, 38, 0.16)",weathering:m=.06}=i,f=512,{canvas:y,ctx:p}=Vn(f,f),{canvas:g,ctx:v}=Vn(f,f);p.fillStyle=e,p.fillRect(0,0,f,f),v.fillStyle="#808080",v.fillRect(0,0,f,f);const _=x=>Math.round((1-x)*f),S=(x,M,A,T,P,F=p)=>{const N=Math.round(x*f),z=Math.round((A-x)*f),I=_(T),H=Math.max(1,_(M)-I);F.fillStyle=P,F.fillRect(N,I,z,H)};if(n&&(p.fillStyle=n,p.beginPath(),p.moveTo(0,_(.08)),p.lineTo(f*.42,_(.18)),p.lineTo(f*.34,_(.76)),p.lineTo(0,_(.84)),p.closePath(),p.fill(),p.beginPath(),p.moveTo(f*.54,_(.16)),p.lineTo(f*.88,_(.32)),p.lineTo(f*.82,_(.78)),p.lineTo(f*.48,_(.64)),p.closePath(),p.fill()),m>0)for(let x=0;x<64;x++){const M=x*47%f,A=3+x*13%10;p.fillStyle=x%2===0?`rgba(255,255,255,${m*.35})`:`rgba(18,24,32,${m*.5})`,p.fillRect(M,0,A,f)}if(a){S(.03,.24,.82,.68,"#7e8894"),p.strokeStyle="rgba(204, 48, 42, 0.85)",p.lineWidth=3;const x=Math.round(.05*f),M=Math.round(.75*f),A=_(.66),T=_(.26)-A;p.strokeRect(x,A,M,T),p.fillStyle="rgba(204, 48, 42, 0.72)",p.font="bold 12px ui-monospace, SFMono-Regular, monospace",p.textAlign="center",p.textBaseline="middle";for(const P of[.22,.44,.66])p.fillText("NO STEP",f*P,_(.69))}if(o){S(.01,.28,.19,.84,"rgba(24, 28, 34, 0.86)"),p.strokeStyle="rgba(244, 196, 48, 0.8)",p.lineWidth=2;const x=Math.round(.01*f),M=Math.round(.18*f),A=_(.84),T=_(.28)-A;p.strokeRect(x,A,M,T)}l&&(S(.78,0,.86,1,l),S(0,.11,.96,.15,l)),s&&S(0,0,1,.11,s),r&&(S(0,0,1,.075,r),S(0,.92,1,1,r),S(.93,0,1,1,r),p.strokeStyle=r,p.lineWidth=2.5,p.beginPath(),p.moveTo(f*.25,_(.32)),p.lineTo(f*.34,_(.42)),p.lineTo(f*.25,_(.52)),p.lineTo(f*.16,_(.42)),p.closePath(),p.stroke()),p.strokeStyle=d,p.lineWidth=1.6,v.strokeStyle="#404040",v.lineWidth=2;for(const x of[.11,.2,.45,.74]){const M=_(x);p.beginPath(),p.moveTo(0,M),p.lineTo(f,M),p.stroke(),v.beginPath(),v.moveTo(0,M),v.lineTo(f,M),v.stroke()}const w=8;for(let x=0;x<=w;x++){const M=Math.round(x/w*f);p.beginPath(),p.moveTo(M,0),p.lineTo(M,f),p.stroke(),v.beginPath(),v.moveTo(M,0),v.lineTo(M,f),v.stroke()}p.fillStyle=u,v.fillStyle="#5e5e5e";for(const x of[.2,.45,.74]){const M=_(x);for(let A=8;A<f;A+=14)p.fillRect(A,M-4,1.5,1.5),p.fillRect(A,M+3,1.5,1.5),v.fillRect(A,M-4,1.5,1.5),v.fillRect(A,M+3,1.5,1.5)}for(const x of[.28,.56]){const M=f*x,A=_(.36);p.strokeStyle=d,p.lineWidth=1.5,p.beginPath(),p.arc(M,A,7,0,Math.PI*2),p.stroke(),v.strokeStyle="#484848",v.beginPath(),v.arc(M,A,7,0,Math.PI*2),v.stroke()}if(c==="usaf"){const x=f*.65,M=_(.48);p.save(),p.translate(x,M),p.fillStyle="rgba(42, 50, 60, 0.55)",p.fillRect(-38,-7,76,14),p.fillStyle="rgba(182, 192, 204, 0.55)",p.fillRect(-36,-3,72,6),p.beginPath(),p.arc(0,0,17,0,Math.PI*2),p.fillStyle="rgba(42, 50, 60, 0.68)",p.fill(),p.fillStyle="rgba(196, 206, 218, 0.72)",p.beginPath();for(let A=0;A<10;A++){const T=A%2===0?13:5,P=-Math.PI/2+A*Math.PI/5,F=Math.cos(P)*T,N=Math.sin(P)*T;A===0?p.moveTo(F,N):p.lineTo(F,N)}p.closePath(),p.fill(),p.restore()}h&&(p.fillStyle=n?"rgba(218, 226, 236, 0.45)":"rgba(22, 34, 48, 0.72)",p.font="bold 28px ui-monospace, SFMono-Regular, monospace",p.textAlign="center",p.textBaseline="middle",p.fillText(h,f*.42,_(.52)));const b={map:Wn(y,{srgb:!0,repeat:!1}),bumpMap:Wn(g,{srgb:!1,repeat:!1})};return qe.set(t,b),b}function aa(i={}){const t=`tail:${JSON.stringify(i)}`;if(qe.has(t))return qe.get(t);if(!Ms())return{map:null,bumpMap:null};const{base:e="#1b5a96",accent:n="#d9a441",accent2:s="#f2f5f8",leColor:r=null,ramColor:a=null,style:o="airliner",code:l="",seamColor:c="rgba(18, 24, 34, 0.28)"}=i,h=512,{canvas:d,ctx:u}=Vn(h,h),{canvas:m,ctx:f}=Vn(h,h),y=v=>Math.round((1-v)*h),p=(v,_,S,w,b)=>{const x=Math.round(v*h),M=Math.round((S-v)*h),A=y(w),T=Math.max(1,y(_)-A);u.fillStyle=b,u.fillRect(x,A,M,T)};u.fillStyle=e,u.fillRect(0,0,h,h),f.fillStyle="#808080",f.fillRect(0,0,h,h),o==="airliner"?(u.fillStyle=s,u.beginPath(),u.moveTo(0,y(.32)),u.lineTo(h,y(.18)),u.lineTo(h,y(.32)),u.lineTo(0,y(.56)),u.closePath(),u.fill(),u.fillStyle=n,u.beginPath(),u.moveTo(0,y(.52)),u.lineTo(h,y(.32)),u.lineTo(h,y(.42)),u.lineTo(0,y(.68)),u.closePath(),u.fill()):o==="stealth"?(u.fillStyle=n,u.beginPath(),u.moveTo(0,y(.12)),u.lineTo(h*.72,y(.28)),u.lineTo(h*.65,y(.82)),u.lineTo(0,y(.76)),u.closePath(),u.fill()):(o==="ga"||o==="ag")&&(p(0,0,.24,1,n),p(.78,0,.94,1,n),s&&p(.72,0,.78,1,s)),r&&p(0,0,1,.12,r),a&&(p(0,0,1,.08,a),p(0,.92,1,1,a),p(.92,0,1,1,a)),u.strokeStyle=c,u.lineWidth=2,f.strokeStyle="#3c3c3c",f.lineWidth=2.5;for(const v of[.14,.42,.74]){const _=y(v);u.beginPath(),u.moveTo(0,_),u.lineTo(h,_),u.stroke(),f.beginPath(),f.moveTo(0,_),f.lineTo(h,_),f.stroke()}for(let v=1;v<6;v++){const _=Math.round(v/6*h);u.beginPath(),u.moveTo(_,0),u.lineTo(_,h),u.stroke(),f.beginPath(),f.moveTo(_,0),f.lineTo(_,h),f.stroke()}l&&(u.save(),u.translate(h*.46,y(.5)),u.rotate(-Math.PI/2),u.fillStyle=o==="stealth"?"rgba(220, 228, 238, 0.58)":"rgba(245, 248, 252, 0.88)",u.font="bold 40px ui-monospace, SFMono-Regular, monospace",u.textAlign="center",u.textBaseline="middle",u.fillText(l,0,0),u.restore());const g={map:Wn(d,{srgb:!0,repeat:!1}),bumpMap:Wn(m,{srgb:!1,repeat:!1})};return qe.set(t,g),g}function de(i,t=.42,e=.25,n={}){return new on({color:i,roughness:t,metalness:e,...n})}function xn(i,t=.28,e=.18,n=.85,s=.1,r={}){return new ea({color:i,roughness:t,metalness:e,clearcoat:n,clearcoatRoughness:s,reflectivity:.9,...r})}function yn(i,t=.3,e=.2,n=.82,s=.12,r={}){const a={roughness:t,metalness:e,clearcoat:n,clearcoatRoughness:s,reflectivity:.9,...r};return i!=null&&i.map&&(a.map=i.map),i!=null&&i.bumpMap&&(a.bumpMap=i.bumpMap,a.bumpScale=r.bumpScale??.03),i!=null&&i.emissiveMap&&(a.emissive=new Pt(16769187),a.emissiveMap=i.emissiveMap,a.emissiveIntensity=r.emissiveIntensity??.35),new ea(a)}function Js(i,t=.72,e={}){return new ea({color:i,roughness:.05,metalness:.18,clearcoat:1,clearcoatRoughness:.04,reflectivity:.95,transparent:t<1,opacity:t,...e})}function $t(i,t,e,n,s,r=0,a=0,o=0,l=0,c=0,h=0){const d=new K(new re(t,e,n),s);return d.position.set(r,a,o),d.rotation.set(l,c,h),i.add(d),d}function sn(i,t,e,n,s,r){const a=new C().subVectors(e,t),o=a.length(),l=new pe(n,n,o,10);l.scale(1,1,s/Math.max(.001,n));const c=new K(l,r);return c.position.copy(t).addScaledVector(a,.5),c.quaternion.setFromUnitVectors(new C(0,1,0),a.normalize()),i.add(c),c}function tn(i,t=20){const e=i.length,n=t+1,s=[],r=[],a=[];for(let c=0;c<e;c++){const[h,d,u,m,f=0,y=0]=i[c],p=c/Math.max(1,e-1);for(let g=0;g<=t;g++){const _=g/t*Math.PI*2,S=Math.cos(_),w=Math.sin(_);let b=S*d,x=f+w*(w>=0?u:m);if(y>0){const M=1-Math.abs(w);b*=1+y*M*M}s.push(b,x,h),r.push(p,.5+w*.5)}}for(let c=0;c<e-1;c++)for(let h=0;h<t;h++){const d=c*n+h,u=(c+1)*n+h,m=d+1,f=u+1;a.push(d,m,u),a.push(m,f,u)}const o=(c,h)=>{const[d,,,,u=0]=i[c],m=s.length/3;s.push(0,u,d),r.push(.5,c===0?0:1);const f=c*n;for(let y=0;y<t;y++)h?a.push(m,f+y+1,f+y):a.push(m,f+y,f+y+1)};o(0,!1),o(e-1,!0);const l=new ye;return l.setAttribute("position",new ee(s,3)),l.setAttribute("uv",new ee(r,2)),l.setIndex(a),l.computeVertexNormals(),l}function vu(i){return 5*(.2969*Math.sqrt(Math.max(0,i))-.126*i-.3516*i*i+.2843*i*i*i-.1015*i*i*i*i)}function si(i,t=!1,e=14){const n=[];for(let v=0;v<=e;v++){const _=v/e*Math.PI,S=.5*(1+Math.cos(_));n.push([S,1])}for(let v=1;v<=e;v++){const _=v/e*Math.PI,S=.5*(1-Math.cos(_));n.push([S,-1])}const s=n.length,r=i.length,a=t?-1:1,o=[0];for(let v=1;v<r;v++){const _=i[v].x-i[v-1].x,S=i[v].y-i[v-1].y;o.push(o[v-1]+Math.hypot(_,S))}const l=Math.max(.001,o[r-1]),c=[],h=[],d=[];for(let v=0;v<r;v++){const _=i[v],S=_.chord,w=_.thick,b=_.camber??.02,x=_.roll??0,M=Math.cos(x),A=Math.sin(x),T=o[v]/l;for(let P=0;P<s;P++){const[F,N]=n[P],z=vu(F)*w,H=(b*Math.sin(Math.PI*F)+N*z)*S,L=a*_.x-a*H*A,B=_.y+H*M,O=_.zLE+F*S;c.push(L,B,O),h.push(T,F)}}for(let v=0;v<r-1;v++){const _=v*s,S=(v+1)*s;for(let w=0;w<s-1;w++){const b=_+w,x=_+w+1,M=S+w,A=S+w+1;t?(d.push(b,x,M),d.push(x,A,M)):(d.push(b,M,x),d.push(x,M,A))}}const u=(r-1)*s;let m=0,f=0,y=0;for(let v=0;v<s;v++)m+=c[(u+v)*3],f+=c[(u+v)*3+1],y+=c[(u+v)*3+2];const p=c.length/3;c.push(m/s,f/s,y/s),h.push(1,.5);for(let v=0;v<s-1;v++)t?d.push(p,u+v,u+v+1):d.push(p,u+v+1,u+v);if(i[0].x>.01){let v=0,_=0,S=0;for(let b=0;b<s;b++)v+=c[b*3],_+=c[b*3+1],S+=c[b*3+2];const w=c.length/3;c.push(v/s,_/s,S/s),h.push(0,.5);for(let b=0;b<s-1;b++)t?d.push(w,b+1,b):d.push(w,b,b+1)}const g=new ye;return g.setAttribute("position",new ee(c,3)),g.setAttribute("uv",new ee(h,2)),g.setIndex(d),g.computeVertexNormals(),g}function oa(i,t=12){const e=[];for(let p=0;p<=t;p++){const g=p/t*Math.PI,v=.5*(1+Math.cos(g));e.push([v,1])}for(let p=1;p<=t;p++){const g=p/t*Math.PI,v=.5*(1-Math.cos(g));e.push([v,-1])}const n=e.length,s=i.length,r=i[0].y,a=Math.max(.001,i[s-1].y-r),o=[],l=[],c=[];for(let p=0;p<s;p++){const g=i[p],v=(g.y-r)/a;for(let _=0;_<n;_++){const[S,w]=e[_],b=w*vu(S)*g.thick*g.chord,x=g.zLE+S*g.chord;o.push(b,g.y,x),l.push(v,S)}}for(let p=0;p<s-1;p++){const g=p*n,v=(p+1)*n;for(let _=0;_<n-1;_++){const S=g+_,w=g+_+1,b=v+_,x=v+_+1;c.push(S,w,b),c.push(w,x,b)}}const h=(s-1)*n;let d=0,u=0,m=0;for(let p=0;p<n;p++)d+=o[(h+p)*3],u+=o[(h+p)*3+1],m+=o[(h+p)*3+2];const f=o.length/3;o.push(d/n,u/n,m/n),l.push(1,.5);for(let p=0;p<n-1;p++)c.push(f,h+p,h+p+1);const y=new ye;return y.setAttribute("position",new ee(o,3)),y.setAttribute("uv",new ee(l,2)),y.setIndex(c),y.computeVertexNormals(),y}function us(i,t){if(t<=i[0].x){const n=i[0];return{...n,camber:n.camber??.02,zTE:n.zLE+n.chord}}for(let n=0;n<i.length-1;n++){const s=i[n],r=i[n+1];if(t<=r.x||n===i.length-2){const a=Math.max(0,Math.min(1,(t-s.x)/Math.max(1e-4,r.x-s.x))),o=s.y+(r.y-s.y)*a,l=s.zLE+(r.zLE-s.zLE)*a,c=s.chord+(r.chord-s.chord)*a,h=s.thick+(r.thick-s.thick)*a,d=(s.camber??.02)+((r.camber??.02)-(s.camber??.02))*a;return{x:t,y:o,zLE:l,chord:c,zTE:l+c,thick:h,camber:d}}}const e=i[i.length-1];return{...e,camber:e.camber??.02,zTE:e.zLE+e.chord}}function nh(i,t){if(t<=i[0].y){const n=i[0];return{...n,zTE:n.zLE+n.chord}}for(let n=0;n<i.length-1;n++){const s=i[n],r=i[n+1];if(t<=r.y||n===i.length-2){const a=Math.max(0,Math.min(1,(t-s.y)/Math.max(1e-4,r.y-s.y))),o=s.zLE+(r.zLE-s.zLE)*a,l=s.chord+(r.chord-s.chord)*a,c=s.thick+(r.thick-s.thick)*a;return{y:t,zLE:o,chord:l,zTE:o+l,thick:c}}}const e=i[i.length-1];return{...e,zTE:e.zLE+e.chord}}function pn(i,t,e,n,s){i.push(t[0],t[1],t[2],e[0],e[1],e[2],n[0],n[1],n[2],t[0],t[1],t[2],n[0],n[1],n[2],s[0],s[1],s[2])}function Mv(i,t,e,n,s,r=.016){const a=i*.5,o=n*.5,l=s*.5,c=r*.5,h=-.015,d=[-a,o,h],u=[-a,-o,h],m=[-a,c,t+.02],f=[-a,-c,t+.02],y=[a,l,h],p=[a,-l,h],g=[a,c,e+.02],v=[a,-c,e+.02],_=[];pn(_,d,m,g,y),pn(_,u,p,v,f),pn(_,u,d,y,p),pn(_,f,v,g,m),pn(_,u,f,m,d),pn(_,p,y,g,v);const S=new ye;return S.setAttribute("position",new ee(_,3)),S.computeVertexNormals(),S}function Sv(i,t,e,n,s,r=.016){const a=i*.5,o=n*.5,l=s*.5,c=r*.5,h=-.015,d=[o,-a,h],u=[-o,-a,h],m=[c,-a,t+.02],f=[-c,-a,t+.02],y=[l,a,h],p=[-l,a,h],g=[c,a,e+.02],v=[-c,a,e+.02],_=[];pn(_,d,y,g,m),pn(_,u,f,v,p),pn(_,u,p,y,d),pn(_,m,g,v,f),pn(_,u,d,m,f),pn(_,p,v,g,y);const S=new ye;return S.setAttribute("position",new ee(_,3)),S.computeVertexNormals(),S}function vn(i,t,e,n,s,r,a=!1){const o=a?-1:1,l=us(t,e),c=us(t,n),h=l.chord*s,d=c.chord*s,u=l.thick*l.chord*.54+.014,m=c.thick*c.chord*.54+.014,f=new C(o*e,l.y+l.camber*.25*l.chord,l.zTE-h),y=new C(o*n,c.y+c.camber*.25*c.chord,c.zTE-d),p=a?y:f,g=a?f:y,v=a?d:h,_=a?h:d,S=a?m:u,w=a?u:m,b=new C().addVectors(p,g).multiplyScalar(.5),x=new C().subVectors(g,p),M=x.length();x.normalize();const A=new C(0,0,1).addScaledVector(x,-x.z).normalize(),T=new C().crossVectors(A,x).normalize(),P=new me().makeBasis(x,T,A),F=new Zt;F.position.copy(b),F.quaternion.setFromRotationMatrix(P);const N=new Zt,z=new K(Mv(M,v,_,S,w,.016),r);return N.add(z),F.add(N),i.add(F),N}function la(i,t,e,n,s,r){const a=nh(t,e),o=nh(t,n),l=a.chord*s,c=o.chord*s,h=a.thick*a.chord*.54+.014,d=o.thick*o.chord*.54+.014,u=new C(0,e,a.zTE-l),m=new C(0,n,o.zTE-c),f=new C().addVectors(u,m).multiplyScalar(.5),y=new C().subVectors(m,u),p=y.length();y.normalize();const g=new C(0,0,1).addScaledVector(y,-y.z).normalize(),v=new C().crossVectors(y,g).normalize(),_=new me().makeBasis(v,y,g),S=new Zt;S.position.copy(f),S.quaternion.setFromRotationMatrix(_);const w=new Zt,b=new K(Sv(p,l,c,h,d,.016),r);return w.add(b),S.add(w),i.add(S),w}function ca(i,t,e,n,s=null,r=null){const a=new Ee({color:16726832}),o=new Ee({color:3073437}),l=new Ee({color:16777215}),c=[],h=new K(new Be(.14,8,8),a);h.position.copy(t),i.add(h);const d=new K(new Be(.14,8,8),o);d.position.copy(e),i.add(d);const u=new K(new Be(.16,8,8),l);u.position.set(t.x,t.y,t.z+.14),i.add(u),c.push({mesh:u,phase:0,type:"white"});const m=new K(new Be(.16,8,8),l);if(m.position.set(e.x,e.y,e.z+.14),i.add(m),c.push({mesh:m,phase:0,type:"white"}),n){const f=new K(new Be(.13,8,8),l);f.position.copy(n),i.add(f)}if(s){const f=new K(new Be(.17,8,8),a);f.position.copy(s),i.add(f),c.push({mesh:f,phase:.5,type:"red"})}if(r){const f=new K(new Be(.17,8,8),a);f.position.copy(r),i.add(f),c.push({mesh:f,phase:.5,type:"red"})}return c}function Bn(i,t,e,n,s,r,a,o){const l=new Zt;l.position.set(t,e,n);const c=new K(new pe(s,s,r,18),a);c.rotation.z=Math.PI/2,l.add(c);const h=new K(new pe(s*.52,s*.52,r+.04,14),o);return h.rotation.z=Math.PI/2,l.add(h),i.add(l),l}function bv(){const i=new Zt,t=[],e=[],n=[],s=_v(),r=xn(2633784,.34,.42,.55,.22,s?{map:s}:{}),a=de(8951976,.22,.88),o=de(13136956,.3,.84),l=xn(3073437,.26,.46,.85,.12),c=xn(16739115,.26,.35,.88,.12),h=de(1448479,.88,.08),d=gl(),u=new Ee({color:15134709,map:d||null,transparent:!0,opacity:d?.62:.3,side:je,depthWrite:!1});$t(i,.46,.035,.94,r,0,-.06,0),$t(i,.44,.035,.9,r,0,.08,0);const m=tn([[-.46,.16,.09,.04,.1,.25],[-.24,.21,.18,.05,.12,.28],[.1,.22,.2,.05,.12,.24],[.36,.16,.13,.04,.1,.18],[.48,.08,.06,.03,.08,.12]],14);i.add(new K(m,xn(1844269,.24,.38,.9,.1))),$t(i,.12,.02,.46,l,0,.295,-.04);for(const[w,b]of[[-.19,-.34],[.19,-.34],[-.19,.34],[.19,.34],[-.19,0],[.19,0]]){const x=new K(new pe(.022,.022,.14,8),l);x.position.set(w,.01,b),i.add(x)}$t(i,.28,.09,.28,de(1583908,.5,.3),0,.01,0),$t(i,.32,.16,.48,de(1712168,.55,.22),0,.2,.12),$t(i,.34,.032,.09,l,0,.2,.01),$t(i,.34,.032,.09,l,0,.2,.23);const f=new K(new pe(.012,.012,.24,8),h);f.rotation.x=-.35,f.position.set(0,.16,.52),i.add(f);const y=new K(new Be(.052,12,10),xn(14042429,.26,.24));y.position.set(0,.28,.57),i.add(y),$t(i,.38,.015,.015,h,0,.06,.56);const p=new Zt;p.position.set(0,.03,-.45),p.rotation.x=.436,$t(p,.24,.19,.16,a,0,0,0),$t(p,.025,.22,.2,c,-.125,0,-.02),$t(p,.025,.22,.2,c,.125,0,-.02);const g=new K(new pe(.072,.082,.12,20),de(1581612,.22,.85));g.rotation.x=Math.PI/2,g.position.set(0,0,-.1),p.add(g);const v=new K(new oi(.058,20),Js(1989768,.94,{metalness:.45}));v.position.set(0,0,-.162),v.rotation.y=Math.PI,p.add(v),i.add(p),$t(i,.17,.12,.11,de(2106926,.32,.45),0,.23,-.28,.42,0,0);const _=new K(new pe(.042,.042,.03,14),l);_.rotation.x=Math.PI/2+.42,_.position.set(0,.255,-.34),i.add(_);const S=[[-.82,.02,-.76,3073437,!0],[.82,.02,-.76,3073437,!0],[-.82,.02,.76,16729402,!1],[.82,.02,.76,16729402,!1]];for(const[w,b,x,M,A]of S){const T=Math.hypot(w,x),P=$t(i,T,.055,.11,r,w*.5,b-.03,x*.5);P.rotation.y=-Math.atan2(x,w);const F=new K(new pe(.04,.05,.24,10),h);F.position.set(w,b-.14,x),i.add(F);const N=new K(new Ks(.148,.016,8,22),A?c:l);N.rotation.x=Math.PI/2,N.position.set(w,b+.035,x),i.add(N);const z=new K(new pe(.095,.095,.09,14),o);z.position.set(w,b+.04,x),i.add(z);const I=new K(new pe(.115,.112,.075,16),a);I.position.set(w,b+.095,x),i.add(I);const H=new K(new dn(.042,.07,10),A?c:l);H.position.set(w,b+.165,x),i.add(H);const L=new Zt;L.position.set(w,b+.145,x);const B=A?c:l;for(let Q=0;Q<3;Q++){const it=new Zt;it.rotation.y=Q*Math.PI*2/3,$t(it,.34,.014,.068,de(2634300,.32,.25),.17,0,0,.22,0,0),$t(it,.13,.012,.06,B,.395,0,0,.28,0,0),L.add(it)}const O=new K(new oi(.47,26),u);O.rotation.x=-Math.PI/2,L.add(O),i.add(L),t.push(L);const q=new K(new re(.16,.035,.05),new Ee({color:M}));q.position.set(w*.78,b-.06,x*.78),q.rotation.y=-Math.atan2(x,w),i.add(q),e.push(q),x<0&&n.push({mesh:q,phase:0,type:"led"})}return i.userData={rotors:t,leds:e,strobes:n,afterburners:[],controlSurfaces:{ailerons:[],elevators:[],rudder:[],flaps:[],airbrakes:[]},wingTips:[new C(-.9,0,0),new C(.9,0,0)],sprayNozzles:[]},i}function wv(){const i=new Zt,t=sa({base:"#f4c430",accent:"#162a45",accent2:"#f0f4f7",reg:"N802AG",weathering:.08}),e=ra({base:"#f4c430",leColor:"#1e2833",wingWalk:!0,stripeColor:"#162a45",seamColor:"rgba(20, 28, 38, 0.28)",weathering:.06}),n=aa({base:"#f4c430",accent:"#162a45",accent2:"#f0f4f7",style:"ag",code:"802"}),s=yn(t,.3,.16,.85,.12),r=yn(e,.3,.16,.82,.14,{bumpScale:.025}),a=yn(n,.3,.16,.82,.14,{bumpScale:.025}),o=xn(16041008,.3,.16,.85,.12),l=xn(1452613,.32,.24,.82,.14),c=de(13819108,.14,.92),h=de(2435891,.45,.65),d=de(12097088,.35,.78),u=de(1514272,.88,.08),m=Js(1782858,.7),f=tn([[-5.05,.36,.35,.35,.22],[-4.35,.6,.54,.58,.24],[-2.45,.76,.72,.76,.28],[-.45,.78,.78,.76,.32],[1.65,.7,.72,.64,.36],[3.85,.46,.5,.44,.44],[5.65,.2,.3,.22,.5]],22);i.add(new K(f,s)),$t(i,.86,.08,2.2,de(1777702,.9,.08),0,.97,-1.65),$t(i,.54,.11,.6,l,0,1.03,-1.25),$t(i,.4,.28,.95,h,0,-.44,-3.55);for(const I of[-1,1]){const H=new hl([new C(I*.48,.14,-4.08),new C(I*.72,.12,-3.96),new C(I*.9,.1,-3.66),new C(I*.96,.08,-3.28)]),L=new ta(H,14,.105,12,!1);i.add(new K(L,c));const B=new K(new pe(.095,.095,.04,12),de(1316894,.85,.3));B.rotation.x=Math.PI/2,B.position.set(I*.96,.08,-3.28),i.add(B)}const y=tn([[-.36,.48,.08,.12,.94],[.08,.56,.62,.12,1.02],[.95,.54,.62,.12,1.02],[1.65,.44,.44,.1,.94],[2.85,.28,.16,.08,.82]],14),p=new K(tn([[1.35,.48,.52,.1,.96],[2.2,.38,.34,.08,.86],[3.6,.24,.16,.08,.74]],12),o);i.add(p),i.add(new K(y,m)),$t(i,.96,.06,1.12,l,0,1.62,.58);for(const I of[-1,1])sn(i,new C(I*.5,.98,-.32),new C(I*.46,1.6,.06),.032,.038,l),sn(i,new C(I*.54,.98,.62),new C(I*.47,1.6,.62),.028,.034,l),sn(i,new C(I*.48,.98,1.38),new C(I*.46,1.6,1.12),.032,.038,l);$t(i,.34,.36,.22,de(2634816,.7,.1),0,1.1,.56);const g=new K(new Be(.13,12,10),de(15791351,.25,.2));g.position.set(0,1.36,.56),i.add(g);const v=[{x:0,y:-.26,zLE:-1.75,chord:2.55,thick:.135,camber:.028,roll:0},{x:1.6,y:-.24,zLE:-1.75,chord:2.55,thick:.135,camber:.028,roll:0},{x:8.6,y:.19,zLE:-1.52,chord:1.8,thick:.105,camber:.025,roll:0},{x:9.05,y:.56,zLE:-1.35,chord:1.35,thick:.078,camber:.015,roll:.68}],_=[],S=[];for(const I of[!1,!0]){const H=I?-1:1,L=si(v,I,14);i.add(new K(L,r));const B=vn(i,v,1.65,4.85,.24,l,I);S.push(B);const O=vn(i,v,4.95,8.45,.22,l,I);_.push({pivot:O,sign:H})}const w=[];for(const I of[-1,1])sn(i,new C(I*1.15,-.58,.58),new C(I*7.8,-.18,.58+.12),.036,.036,c);for(const I of[-7.4,-5.8,-4.2,-2.7,-1.45,1.45,2.7,4.2,5.8,7.4]){const H=Math.abs(I),L=(H-1.15)/(7.8-1.15),B=-.58+.4*Math.max(0,Math.min(1,L)),O=.58+.12*Math.max(0,Math.min(1,L)),q=us(v,H),Q=q.y-q.thick*q.chord*.28;sn(i,new C(I,B,O),new C(I,Q,O),.022,.035,h);const it=new K(new pe(.032,.024,.11,8),d);it.position.set(I,B-.05,O+.04),it.rotation.x=.52,i.add(it),w.push(new C(I,B-.1,O+.08))}const b=[{x:0,y:.5,zLE:4.55,chord:1.42,thick:.09,camber:0},{x:3,y:.5,zLE:4.92,chord:.88,thick:.07,camber:0}],x=[];for(const I of[!1,!0])i.add(new K(si(b,I,10),o)),x.push(vn(i,b,.28,2.88,.3,l,I));const M=[{y:.52,zLE:3.85,chord:2.3,thick:.085},{y:.92,zLE:4.55,chord:1.65,thick:.09},{y:2.95,zLE:5.2,chord:.96,thick:.065}];i.add(new K(oa(M,12),a));const A=[la(i,M,.65,2.88,.32,l)];for(const I of[-1,1])sn(i,new C(I*.65,-.35,-1.25),new C(I*1.72,-1.78,-1.25),.085,.14,l),Bn(i,I*1.72,-1.78,-1.25,.48,.34,u,c),$t(i,.3,.04,.16,h,I*.9,-.78,.55);sn(i,new C(0,.35,5.45),new C(0,-.45,5.88),.04,.055,h),Bn(i,0,-.45,5.88,.22,.15,u,c);const T=new Zt;T.position.set(0,.22,-5.18);const P=new K(new dn(.35,.84,20),c);P.rotation.x=-Math.PI/2,P.position.z=-.3,T.add(P);for(let I=0;I<5;I++){const H=new Zt;H.rotation.z=I*Math.PI*2/5,$t(H,.17,1.38,.042,h,0,.72,0,0,.32,0),$t(H,.175,.2,.045,o,0,1.38,0,0,.32,0),T.add(H)}const F=gl(),N=new K(new oi(1.62,28),new Ee({color:16777215,map:F||null,transparent:!0,opacity:F?.55:.2,side:je,depthWrite:!1}));T.add(N),i.add(T);const z=ca(i,new C(-9.05,.56,-.68),new C(9.05,.56,-.68),new C(0,.92,6.22),new C(0,2.98,5.65));return i.userData={rotors:[T],spinAxis:"z",strobes:z,afterburners:[],controlSurfaces:{ailerons:_,elevators:x,rudder:A,flaps:S,airbrakes:[]},wingTips:[new C(-9.05,.56,-.68),new C(9.05,.56,-.68)],sprayNozzles:w},i}function Tv(){const i=new Zt,t=sa({base:"#f1f5f8",accent:"#cf3e36",accent2:"#232c35",reg:"N182SR",weathering:.05}),e=ra({base:"#f2f5f8",leColor:"#252c35",stripeColor:"#cf3e36",seamColor:"rgba(20, 28, 38, 0.24)",weathering:.04}),n=aa({base:"#f2f5f8",accent:"#cf3e36",accent2:"#232c35",style:"ga",code:"182"}),s=yn(t,.28,.12,.88,.1),r=yn(e,.28,.12,.84,.12,{bumpScale:.025}),a=yn(n,.28,.12,.84,.12,{bumpScale:.025}),o=xn(15857144,.28,.12,.88,.1),l=xn(13581878,.3,.16,.86,.12),c=de(13621730,.14,.92),h=de(2502198,.45,.65),d=de(1448479,.9,.06),u=Js(1717068,.72),m=tn([[-2.78,.44,.4,.38,.14],[-2.22,.66,.56,.6,.16],[-1.45,.7,.68,.64,.2],[-.95,.72,.9,.66,.24],[.65,.7,.88,.64,.24],[1.85,.54,.56,.48,.26],[3.45,.34,.4,.32,.3],[4.65,.2,.3,.22,.33],[5.4,.1,.18,.12,.35]],24);i.add(new K(m,s)),$t(i,.26,.16,.22,h,-.25,.18,-2.7),$t(i,.26,.16,.22,h,.25,.18,-2.7);for(const N of[-1,1]){const z=new K(new pe(.052,.058,.52,8),c);z.rotation.x=.4,z.position.set(N*.28,-.44,-2.15),i.add(z)}const f=new K(new pe(.012,.018,.82,6),h);f.rotation.x=-.35,f.position.set(0,1.56,1.35),i.add(f);const y=new K(tn([[-1.42,.62,.12,.06,.72],[-.92,.66,.36,.04,.76],[-.15,.69,.34,.02,.76]],14),u);y.position.y=.03,i.add(y);for(const N of[-1,1])$t(i,.04,.42,1.38,u,N*.695,.74,-.18,0,0,N*.1),$t(i,.048,.44,.06,h,N*.7,.74,-.12,0,0,N*.1);const p=new K(new Be(.12,10,8),de(2635332,.4,.2));p.position.set(-.22,.84,-.42),i.add(p);const g=[{x:0,y:1.1,zLE:-1.45,chord:1.72,thick:.12,camber:.028,roll:0},{x:2.5,y:1.17,zLE:-1.45,chord:1.72,thick:.118,camber:.028,roll:0},{x:5.65,y:1.28,zLE:-1.24,chord:1.18,thick:.098,camber:.022,roll:0},{x:5.98,y:1.3,zLE:-1.1,chord:.8,thick:.065,camber:.012,roll:.1}],v=[],_=[];for(const N of[!1,!0]){const z=N?-1:1;i.add(new K(si(g,N,14),r));const I=new K(new Be(.12,10,8),l);I.scale.set(.55,.34,3.2),I.position.set(z*5.98,1.3,-.72),i.add(I);const H=new C(z*.66,-.24,-.58),L=new C(z*2.85,1.14,-.58);sn(i,H,L,.032,.062,h);const B=new C().lerpVectors(H,L,.56);sn(i,B,new C(B.x,1.15,-.58),.018,.028,h),_.push(vn(i,g,.85,3.2,.25,l,N));const O=vn(i,g,3.3,5.55,.22,l,N);v.push({pivot:O,sign:z})}const S=[{x:0,y:.36,zLE:4.32,chord:1.14,thick:.09,camber:0},{x:2.35,y:.36,zLE:4.65,chord:.72,thick:.07,camber:0}],w=[];for(const N of[!1,!0])i.add(new K(si(S,N,10),o)),w.push(vn(i,S,.2,2.25,.32,l,N));const b=[{y:.38,zLE:3.15,chord:2.22,thick:.075},{y:.85,zLE:4.18,chord:1.38,thick:.09},{y:2.25,zLE:4.92,chord:.74,thick:.065}];i.add(new K(oa(b,12),a));const x=[la(i,b,.46,2.18,.34,l)];for(const N of[-1,1])sn(i,new C(N*.56,-.32,-.72),new C(N*1.48,-1.32,-.72),.065,.11,h),Bn(i,N*1.48,-1.32,-.72,.56,.4,d,c);sn(i,new C(0,.24,5.05),new C(0,-.28,5.38),.032,.045,h),Bn(i,0,-.28,5.38,.19,.13,d,c);const M=new Zt;M.position.set(0,.16,-2.92);const A=new K(new dn(.27,.62,18),l);A.rotation.x=-Math.PI/2,A.position.z=-.22,M.add(A);for(let N=0;N<2;N++){const z=new Zt;z.rotation.z=N*Math.PI,$t(z,.15,1.15,.038,h,0,.6,0,0,.28,0),$t(z,.155,.16,.04,l,0,1.12,0,0,.28,0),M.add(z)}const T=gl(),P=new K(new oi(1.25,24),new Ee({color:16777215,map:T||null,transparent:!0,opacity:T?.48:.18,side:je,depthWrite:!1}));M.add(P),i.add(M);const F=ca(i,new C(-5.98,1.3,-.7),new C(5.98,1.3,-.7),new C(0,.56,5.66),new C(0,2.28,5.25));return i.userData={rotors:[M],spinAxis:"z",strobes:F,afterburners:[],controlSurfaces:{ailerons:v,elevators:w,rudder:x,flaps:_,airbrakes:[]},wingTips:[new C(-5.98,1.3,-.7),new C(5.98,1.3,-.7)],sprayNozzles:[]},i}function ih(){const i=new Zt,t=sa({base:"#8c98a6",secondary:"#5c6876",seamColor:"rgba(18, 24, 32, 0.34)",rivetColor:"rgba(18, 24, 32, 0.20)",weathering:.08,reg:"AF-22"}),e=ra({base:"#8c98a6",secondary:"#5c6876",ramColor:"#b8c2cc",insignia:"usaf",seamColor:"rgba(18, 24, 32, 0.30)",weathering:.06}),n=aa({base:"#8c98a6",accent:"#5c6876",ramColor:"#b8c2cc",style:"stealth",code:"FF-22"}),s=yn(t,.34,.44,.38,.32,{bumpScale:.04}),r=yn(e,.34,.44,.38,.32,{bumpScale:.03}),a=yn(n,.34,.44,.38,.32,{bumpScale:.03}),o=xn(8556702,.34,.44,.38,.32),l=de(3818576,.4,.58),c=de(12108492,.38,.4),h=de(6319226,.46,.28),d=de(10266288,.22,.88),u=de(1448479,.88,.08),m=Js(13935688,.68,{metalness:.45,clearcoat:1}),f=tn([[-9.8,.12,.12,.12,0,.1],[-7.8,.65,.42,.36,.04,.22],[-5.4,1.15,.6,.46,.06,.32],[-2.5,1.56,.7,.54,.08,.36],[1.5,1.88,.66,.54,.1,.34],[4.6,1.66,.56,.46,.08,.28],[6.1,1.38,.44,.38,.08,.18]],24);i.add(new K(f,s));const y=new K(new dn(.62,2.55,18),h);y.rotation.x=-Math.PI/2,y.scale.set(1.16,1,.76),y.position.set(0,.02,-9.2),i.add(y);const p=new K(new pe(.015,.028,1.1,6),d);p.rotation.x=-Math.PI/2,p.position.set(0,.02,-10.8),i.add(p);for(const L of[-1,1]){const B=tn([[-3.95,.4,.34,.32,-.02,.42],[-2.85,.49,.39,.37,0,.38],[-.65,.5,.4,.38,.02,.36],[1.15,.36,.3,.26,.04,.28]],12),O=new K(B,o);O.position.x=L*1.48,O.rotation.z=L*.18,i.add(O),$t(i,.78,.6,.24,de(790549,.85,.15),L*1.48,-.02,-3.96,-.18,L*.28,L*.18),$t(i,.055,.66,1.32,c,L*1.05,-.02,-3.52,0,L*.12,L*.16);const q=tn([[3.2,.36,.32,.24,.1,.32],[4.9,.3,.26,.22,.1,.36],[6.45,.16,.16,.14,.1,.28],[6.95,.05,.08,.06,.1,.18]],10),Q=new K(q,o);Q.position.x=L*1.62,i.add(Q)}$t(i,.42,.54,.34,l,0,.6,-2.95,-.22,0,0);const g=new K(new Be(.22,14,12),de(14673644,.25,.2));g.position.set(0,.88,-3.12),i.add(g);const v=new K(new Be(.18,12,10),l);v.position.set(0,.9,-3.22),i.add(v);const _=tn([[-5.65,.14,.1,.04,.56,.12],[-4.8,.58,.48,.06,.62,.08],[-3.7,.78,.74,.08,.66,.06],[-2.55,.74,.7,.08,.66,.08],[-1.4,.58,.48,.06,.62,.14],[-.5,.36,.24,.04,.56,.22]],20);i.add(new K(_,m));const S=tn([[-.85,.44,.26,.06,.58,.24],[.55,.52,.22,.06,.6,.28],[1.85,.46,.12,.04,.62,.26]],14);i.add(new K(S,o)),$t(i,1.56,.1,4.45,l,0,.48,-3.15);const w=new Zt;w.position.set(0,.68,1.8),$t(w,1.32,.06,1.8,l,0,.03,.9),i.add(w);const b=[{x:.72,y:.08,zLE:-3.6,chord:7.3,thick:.055,camber:.008},{x:1.85,y:.06,zLE:-2.2,chord:5.9,thick:.052,camber:.008},{x:4.4,y:.04,zLE:.25,chord:3.45,thick:.044,camber:.006},{x:6.95,y:.01,zLE:2.6,chord:1,thick:.036,camber:.004}],x=[],M=[];for(const L of[!1,!0]){const B=L?-1:1;i.add(new K(si(b,L,14),r)),M.push(vn(i,b,2,4.3,.17,l,L));const O=vn(i,b,4.4,6.6,.2,l,L);x.push({pivot:O,sign:B})}const A=[{x:1.15,y:.06,zLE:4.15,chord:2.35,thick:.045,camber:0},{x:4.3,y:.04,zLE:6.45,chord:.82,thick:.032,camber:0}],T=[];for(const L of[!1,!0]){const B=new Zt,O=5.3;B.position.set(0,0,O);const q=A.map(Q=>({...Q,zLE:Q.zLE-O}));B.add(new K(si(q,L,10),r)),i.add(B),T.push(B)}const P=[{y:0,zLE:3.1,chord:2.75,thick:.05},{y:2.45,zLE:5.15,chord:.95,thick:.036}],F=[];for(const L of[-1,1]){const B=new Zt;B.position.set(L*1.48,.34,0),B.rotation.z=-L*.489,B.add(new K(oa(P,12),a)),F.push(la(B,P,.16,2.34,.24,l)),i.add(B)}const N=[],z=[];for(const L of[-1,1]){const B=L*.72,O=.06;$t(i,1.12,.68,1.05,l,B,O,6.22);const q=new Zt;q.position.set(B,O+.26,6.42),$t(q,1,.1,.68,d,0,0,.3,-.1,0,0),i.add(q);const Q=new Zt;Q.position.set(B,O-.26,6.42),$t(Q,1,.1,.68,d,0,0,.3,.1,0,0),i.add(Q),z.push(q,Q),$t(i,.12,.56,.62,c,B-.52,O,6.62),$t(i,.12,.56,.62,c,B+.52,O,6.62),$t(i,.86,.38,.22,de(1053722,.85,.3),B,O,6.66);const it=new Zt;it.position.set(B,O,6.82);const yt=new K(new dn(.38,4.6,16),new Ee({color:16743209,transparent:!0,opacity:.8}));yt.rotation.x=Math.PI/2,yt.scale.set(1.25,1,.72),yt.position.z=2.3,it.add(yt);const V=new K(new dn(.22,2.9,14),new Ee({color:12774655,transparent:!0,opacity:.94}));V.rotation.x=Math.PI/2,V.scale.set(1.2,1,.7),V.position.z=1.45,it.add(V),it.scale.set(1,1,.15),it.visible=!1,i.add(it),N.push(it)}const I=new Zt;$t(I,.16,1.9,.2,d,0,-1.05,-5),$t(I,.08,.55,.16,d,0,-1.45,-4.85,.5,0,0),Bn(I,0,-2.02,-5,.34,.22,u,d);for(const L of[-1,1])$t(I,.2,1.95,.24,d,L*1.95,-1.05,1.35),$t(I,.34,.8,.08,o,L*2.15,-.85,1.35),Bn(I,L*1.95,-2,1.35,.46,.32,u,d);I.visible=!1,i.add(I);const H=ca(i,new C(-6.95,.02,2.95),new C(6.95,.02,2.95),new C(0,.22,6.45),new C(2.62,2.55,5.45));return i.userData={rotors:[],strobes:H,afterburners:N,gearGroup:I,controlSurfaces:{ailerons:x,elevators:T,rudder:F,flaps:M,airbrakes:[w],tvcPaddles:z},wingTips:[new C(-6.95,.02,2.95),new C(6.95,.02,2.95)],sprayNozzles:[]},i}function Ev(){const i=new Zt,t=sa({base:"#f2f5f8",accent:"#1b5a96",accent2:"#d9a441",windows:!0,weathering:.04}),e=ra({base:"#e4e9ee",leColor:"#cfd7df",corogard:!0,seamColor:"rgba(20, 28, 38, 0.26)",weathering:.05}),n=aa({base:"#1b5a96",accent:"#d9a441",accent2:"#f2f5f8",leColor:"#cfd7df",style:"airliner",code:"737X"}),s=yn(t,.24,.14,.88,.1,{bumpScale:.025,emissiveIntensity:.32}),r=yn(e,.28,.2,.72,.16,{bumpScale:.03}),a=yn(n,.26,.16,.85,.12,{bumpScale:.025}),o=xn(15922680,.22,.14,.9,.09),l=xn(1792662,.26,.2,.86,.11),c=de(13950180,.12,.94),h=de(2634300,.42,.65),d=de(1448479,.9,.06),u=Js(1189434,.92,{metalness:.35}),m=tn([[-15.6,.22,.22,.22,-.35],[-14.6,1.05,.85,.95,-.25],[-12.6,1.8,1.62,1.7,-.05],[-9,1.92,1.92,1.88,0],[7.5,1.92,1.92,1.88,0],[13.2,1.44,1.48,1.28,.22],[17.6,.5,.58,.44,.52],[18.8,.24,.24,.22,.56]],32);i.add(new K(m,s));const f=tn([[-5.4,.4,.35,.35,-1.32],[-3.8,1.88,.85,.82,-1.25],[2.6,1.88,.85,.82,-1.25],[4.8,.5,.35,.35,-1.32]],20);i.add(new K(f,o));const y=tn([[-13.95,.88,.32,.02,.46],[-13.3,1.38,.48,.02,.62],[-12.55,1.66,.46,.02,.72]],18);i.add(new K(y,u));const p=de(14476266,.32,.22);sn(i,new C(0,.78,-13.96),new C(0,1.18,-13.26),.032,.035,p);for(const O of[-1,1])sn(i,new C(O*.62,.68,-13.84),new C(O*.78,1.1,-13.22),.03,.034,p),sn(i,new C(O*1.12,.66,-13.48),new C(O*1.24,1.08,-13.06),.03,.034,p),sn(i,new C(O*1.48,.72,-12.95),new C(O*1.56,1.1,-12.66),.032,.034,p);const g=new K(new Be(.92,18,14),de(2239542,.38,.22));g.scale.set(.92,.8,1.15),g.position.set(0,-.26,-14.88),i.add(g);const v=new K(new Be(.68,14,10),o);v.scale.set(.75,.44,2.15),v.position.set(0,1.98,-3.5),i.add(v);const _=[{x:0,y:-.78,zLE:-4.2,chord:6.4,thick:.125,camber:.022,roll:0},{x:1.85,y:-.68,zLE:-3.9,chord:6.1,thick:.118,camber:.022,roll:0},{x:5.8,y:-.28,zLE:-1.6,chord:4.5,thick:.102,camber:.024,roll:0},{x:15.6,y:.67,zLE:4.3,chord:1.65,thick:.084,camber:.022,roll:0},{x:16.35,y:1.38,zLE:5.1,chord:1.25,thick:.072,camber:.015,roll:.68},{x:16.95,y:2.85,zLE:6.1,chord:.78,thick:.058,camber:.008,roll:1.35}],S=[],w=[],b=[],x=[],M=yv(),A=new Ee({color:16777215,map:M||null}),T=tn([[-2.05,1.04,1.02,.9,0],[-1.65,1.22,1.2,1.04,0],[-.4,1.26,1.24,1.08,0],[1.15,1.16,1.15,1.02,0],[2.05,.96,.96,.88,0]],22),P=new qh;P.moveTo(-1.1,0),P.lineTo(1.7,0),P.lineTo(2.4,.65),P.lineTo(-.4,.65),P.closePath();const F=new ul(P,{depth:.36,bevelEnabled:!1});F.center(),F.rotateY(Math.PI/2),F.rotateY(Math.PI);for(const O of[!1,!0]){const q=O?-1:1;i.add(new K(si(_,O,16),r));const Q=[{x:15.62,y:.62,zLE:4.55,chord:1.32,thick:.068,camber:0,roll:-.95},{x:16.45,y:-.22,zLE:5.45,chord:.64,thick:.052,camber:0,roll:-1.15}];i.add(new K(si(Q,O,8),l));for(const jt of[4.4,8.2,11.8]){const dt=us(_,jt),be=dt.y-dt.thick*dt.chord*.42-.14,Gt=dt.zTE-.35,Wt=tn([[-1.35,.06,.08,.08,0],[-.2,.19,.22,.18,0],[.95,.13,.14,.12,0],[1.65,.04,.05,.05,0]],10),D=new K(Wt,o);D.position.set(q*jt,be,Gt),i.add(D)}w.push(vn(i,_,2,5.7,.21,o,O)),w.push(vn(i,_,5.9,11.2,.23,o,O));const it=vn(i,_,11.4,15.3,.22,o,O);S.push({pivot:it,sign:q});const yt=us(_,6.2),V=us(_,10.6),ht=yt.zLE+yt.chord*.56,pt=V.zLE+V.chord*.56,At=yt.y+(yt.camber+yt.thick*.44)*yt.chord+.025,st=V.y+(V.camber+V.thick*.44)*V.chord+.025,Lt=new C(O?-10.6:6.2,O?st:At,O?pt:ht),oe=new C(O?-6.2:10.6,O?At:st,O?ht:pt),It=new C().addVectors(Lt,oe).multiplyScalar(.5),Bt=new C().subVectors(oe,Lt),Ht=Bt.length();Bt.normalize();const $=new C(0,0,1).addScaledVector(Bt,-Bt.z).normalize(),at=new C().crossVectors($,Bt).normalize(),et=new Zt;et.position.copy(It),et.quaternion.setFromRotationMatrix(new me().makeBasis(Bt,at,$));const ft=new Zt;$t(ft,Ht,.04,.62,h,0,.01,.31),et.add(ft),i.add(et),b.push(ft);const rt=q*5.8,Ct=-1.92,ut=-3.35,zt=new K(F,o);zt.position.set(rt,-.78,-2.15),i.add(zt);const Vt=new K(T,o);Vt.position.set(rt,Ct,ut),i.add(Vt);const Kt=new K(new Ks(1.03,.14,12,24),c);Kt.position.set(rt,Ct,ut-1.98),Kt.scale.set(1,.96,1),i.add(Kt);const k=new Zt;k.position.set(rt,Ct,ut-1.86);const Se=new K(new oi(1,22),A);Se.rotation.y=Math.PI,k.add(Se),i.add(k),x.push(k);const Jt=new K(new pe(.68,.4,1.55,16),h);Jt.rotation.x=Math.PI/2,Jt.position.set(rt,Ct,ut+2.42),i.add(Jt)}const N=[{x:.35,y:.68,zLE:13.6,chord:3.35,thick:.09,camber:0},{x:6.9,y:1.32,zLE:17.2,chord:1.15,thick:.065,camber:0}],z=[];for(const O of[!1,!0])i.add(new K(si(N,O,12),o)),z.push(vn(i,N,.55,6.72,.28,o,O));const I=[{y:1.25,zLE:11.4,chord:6.4,thick:.088},{y:2,zLE:12.6,chord:5,thick:.095},{y:7.85,zLE:16.9,chord:1.75,thick:.065}];i.add(new K(oa(I,14),a));const H=la(i,I,1.85,7.65,.26,l),L=new Zt;$t(L,.3,2.2,.3,c,0,-2.05,-10.8),Bn(L,-.32,-3.15,-10.8,.46,.26,d,c),Bn(L,.32,-3.15,-10.8,.46,.26,d,c);for(const O of[-1,1])$t(L,.36,2.45,.42,c,O*3.15,-1.85,.65),Bn(L,O*3.15-.42,-3.05,.65,.66,.34,d,c),Bn(L,O*3.15+.42,-3.05,.65,.66,.34,d,c);L.visible=!1,i.add(L);const B=ca(i,new C(-15.95,.88,4.95),new C(15.95,.88,4.95),new C(0,.65,18.9),new C(0,2.02,-.8),new C(0,-2.06,-1.8));return i.userData={rotors:x,spinAxis:"z",strobes:B,afterburners:[],gearGroup:L,controlSurfaces:{ailerons:S,elevators:z,rudder:[H],flaps:w,airbrakes:b},wingTips:[new C(-16.95,2.85,6.75),new C(16.95,2.85,6.75)],sprayNozzles:[]},i}function sh(i){switch(i){case"drone":return bv();case"cropduster":return wv();case"bushplane":return Tv();case"fighter":return ih();case"airliner":return Ev();default:return ih()}}function rh(i,t,e,n=null){if(!(i!=null&&i.userData))return;const{rotors:s,afterburners:r,gearGroup:a,spinAxis:o,controlSurfaces:l,strobes:c}=i.userData;i.userData._animTime=(i.userData._animTime||0)+e;const h=i.userData._animTime,d=14+(t.throttle||0)*46;if(s&&s.length)for(let u=0;u<s.length;u++){const m=u%2===0?1:-1;o==="z"?s[u].rotation.z+=e*d:s[u].rotation.y+=e*d*m}if(r&&r.length){const u=!!(t.afterburnerActive||t.throttle>.82),m=t.afterburnerActive?1+Math.random()*.22:(t.throttle-.82)*2.5;for(const f of r)if(f.visible=u&&m>.05,f.visible){const y=Math.max(.25,m*1.2),p=t.afterburnerActive?1.05:.72;f.scale.set(p,p,y)}}if(a){const u=Math.max(0,Math.min(1,t.gearDeploy??0));a.visible=u>.03,a.visible&&(a.scale.set(1,u,1),a.rotation.x=(1-u)*-.9)}if(l){const u=Math.max(-1,Math.min(1,(n==null?void 0:n.roll)??0)),m=Math.max(-1,Math.min(1,(n==null?void 0:n.pitch)??0)),f=Math.max(-1,Math.min(1,(n==null?void 0:n.yaw)??0)),y=(t.flapsIndex||0)*.26,p=t.airbrake?.65:0;for(const g of l.ailerons||[]){const v=-u*.34*g.sign;g.pivot.rotation.x+=(v-g.pivot.rotation.x)*Math.min(1,e*12)}for(const g of l.elevators||[]){const v=-m*.32;g.rotation.x+=(v-g.rotation.x)*Math.min(1,e*12)}for(const g of l.rudder||[]){const v=f*.34;g.rotation.y+=(v-g.rotation.y)*Math.min(1,e*12)}for(const g of l.flaps||[])g.rotation.x+=(y-g.rotation.x)*Math.min(1,e*5);for(const g of l.airbrakes||[])g.rotation.x+=(-p-g.rotation.x)*Math.min(1,e*8);for(const g of l.tvcPaddles||[]){const v=m*.28;g.rotation.x+=(v-g.rotation.x)*Math.min(1,e*12)}}if(c&&c.length)for(const u of c)if(u.type==="white"){const m=(h+u.phase)%1.4;u.mesh.visible=m<.08||m>.16&&m<.23}else if(u.type==="red"){const m=(h+u.phase)%1.2;u.mesh.visible=m<.22}else u.mesh.visible=!0}function xe(i,t=.72,e=.25,n={}){return new on({color:i,roughness:t,metalness:e,...n})}function Av(i,t=.14,e=.05){return new ea({color:i,roughness:e,metalness:.1,transmission:0,transparent:!0,opacity:t,clearcoat:1,clearcoatRoughness:.04,depthWrite:!1})}function Ci(i,t,e,n,s=14){const r=new hl(t.map(o=>new C(o[0],o[1],o[2]))),a=new K(new ta(r,s,e,8,!1),n);return i.add(a),a}function Rv(){if(typeof document>"u")return null;const i=document.createElement("canvas");i.width=512,i.height=128;const t=i.getContext("2d");t.fillStyle="#3b4652",t.fillRect(0,0,512,128),t.strokeStyle="#232b34",t.lineWidth=3;for(let n=0;n<=512;n+=64)t.strokeRect(n+2,4,60,120);for(let n=0;n<4;n++)for(let s=0;s<16;s++){const r=10+s*31,a=14+n*28,o=(n*13+s*7)%11===0,l=(n+s)%17===0;t.fillStyle=l?"#f4b440":o?"#46b8ff":"#1b222a",t.fillRect(r,a,18,12),t.fillStyle="#8b99a8",t.beginPath(),t.arc(r+9,a+18,3.5,0,Math.PI*2),t.fill()}const e=new _n(i);return e.colorSpace=ve,e}class Cv{constructor(t){var e;this.camera=t,this.group=new Zt,this.group.name="CockpitInterior",this.group.visible=!1,(e=this.camera)!=null&&e.add&&this.camera.add(this.group),this.style=null,this.stickPivot=null,this.throttleLever=null,this.propBlur=null,this.lastDrawMs=0,this.hasCanvas=typeof document<"u"&&typeof document.createElement=="function",this.hasCanvas?(this.panelCanvas=document.createElement("canvas"),this.panelCanvas.width=1024,this.panelCanvas.height=512,this.panelCtx=this.panelCanvas.getContext("2d"),this.panelTex=new _n(this.panelCanvas),this.panelTex.colorSpace=ve,this.panelTex.anisotropy=4,this.lightbarCanvas=document.createElement("canvas"),this.lightbarCanvas.width=512,this.lightbarCanvas.height=64,this.lightbarCtx=this.lightbarCanvas.getContext("2d"),this.lightbarTex=new _n(this.lightbarCanvas),this.lightbarTex.colorSpace=ve,this.overheadTex=Rv(),this.screenMat=new Ee({map:this.panelTex,transparent:!1}),this.osdMat=new Ee({map:this.panelTex,transparent:!0,depthWrite:!1}),this.lightbarMat=new Ee({map:this.lightbarTex})):(this.screenMat=new Ee,this.osdMat=new Ee,this.lightbarMat=new Ee)}buildForStyle(t){const e=t==="prop"?"bushplane":t||"fighter";if(this.style!==e){for(this.style=e;this.group.children.length>0;)this.group.children.pop().traverse(s=>{s.geometry&&s.geometry.dispose(),s.material&&s.material!==this.screenMat&&s.material!==this.osdMat&&s.material!==this.lightbarMat&&(Array.isArray(s.material)?s.material.forEach(r=>r.dispose()):s.material.dispose())});this.stickPivot=null,this.throttleLever=null,this.propBlur=null,e==="drone"?this._buildDroneFpv():e==="fighter"?this._buildFighterCockpit():e==="airliner"?this._buildAirlinerCockpit():e==="cropduster"?this._buildCropDusterCockpit():this._buildBushPlaneCockpit()}}_buildDroneFpv(){const t=xe(1251616,.55,.45);for(const n of[-1,1]){const s=new K(new re(.14,.025,.04),t);s.position.set(n*.54,.34,-.45),s.rotation.z=n*.25,this.group.add(s);const r=new K(new re(.18,.012,.04),xe(2634300,.45,.35));r.position.set(n*.48,-.34,-.52),r.rotation.z=-n*.14,this.group.add(r)}const e=new K(new ze(.84,.18),this.osdMat);e.position.set(0,-.29,-.56),this.group.add(e)}_buildFighterCockpit(){const t=xe(1844012,.78,.28),e=xe(3029060,.48,.45),n=xe(1185565,.92,.08),s=xe(8161172,.32,.78);for(const f of[-1,1])Ci(this.group,[[f*.54,-.14,-.58],[f*.62,.12,-.5],[f*.56,.36,-.46]],.015,e,12);const r=new K(new re(1.16,.34,.22),t);r.position.set(0,-.29,-.74),this.group.add(r);const a=new K(new re(.92,.036,.24),n);a.position.set(0,-.105,-.71),this.group.add(a);const o=new K(new re(.84,.31,.025),e);o.position.set(0,-.255,-.595),o.rotation.x=-.14,this.group.add(o);const l=new K(new ze(.79,.28),this.screenMat);l.position.set(0,-.255,-.578),l.rotation.x=-.14,this.group.add(l);const c=new K(new re(.22,.065,.06),e);c.position.set(0,-.075,-.59),this.group.add(c);const h=new K(new ze(.28,.17),Av(3073437,.1,.03));h.position.set(0,.045,-.57),h.rotation.x=-.28,this.group.add(h);for(const f of[-1,1]){const y=new K(new re(.011,.175,.016),s);y.position.set(f*.142,.045,-.57),y.rotation.x=-.28,this.group.add(y)}for(const f of[-1,1]){const y=new K(new re(.18,.14,.42),t);y.position.set(f*.46,-.37,-.52),this.group.add(y)}this.stickPivot=new Zt,this.stickPivot.position.set(.32,-.39,-.45);const d=new K(new pe(.036,.045,.04,10),e);this.stickPivot.add(d);const u=new K(new pe(.016,.022,.14,10),xe(3819092,.5,.4));u.position.y=.08,u.rotation.x=.16,this.stickPivot.add(u);const m=new K(new re(.024,.016,.02),xe(16732754,.4,.2));m.position.set(0,.15,.01),this.stickPivot.add(m),this.group.add(this.stickPivot),this.throttleLever=new Zt,this.throttleLever.position.set(-.34,-.31,-.46);for(const f of[-.018,.018]){const y=new K(new re(.014,.085,.018),e);y.position.set(f,-.02,0),this.throttleLever.add(y);const p=new K(new re(.028,.026,.045),xe(3073437,.35,.3));p.position.set(f,.03,0),this.throttleLever.add(p)}this.group.add(this.throttleLever)}_buildAirlinerCockpit(){const t=xe(4609380,.72,.18),e=xe(1975339,.9,.1),n=xe(2897474,.55,.32),s=new K(new re(.028,.58,.045),t);s.position.set(0,.22,-.6),s.rotation.x=.22,this.group.add(s);for(const f of[-1,1]){const y=new K(new re(.032,.62,.05),t);y.position.set(f*.42,.21,-.61),y.rotation.z=f*.16,y.rotation.x=.2,this.group.add(y);const p=new K(new re(.038,.6,.05),t);p.position.set(f*.72,.18,-.54),p.rotation.z=f*.24,this.group.add(p)}const r=this.overheadTex?new Ee({map:this.overheadTex}):xe(3095368,.7,.2),a=new K(new re(.86,.13,.04),t);a.position.set(0,.39,-.54),a.rotation.x=.65,this.group.add(a);const o=new K(new ze(.8,.11),r);o.position.set(0,.382,-.518),o.rotation.x=.65,this.group.add(o);const l=new K(new re(1.52,.38,.24),t);l.position.set(0,-.3,-.75),this.group.add(l);const c=new K(new re(1.56,.048,.27),e);c.position.set(0,-.095,-.72),this.group.add(c);const h=new K(new ze(.88,.31),this.screenMat);h.position.set(0,-.255,-.568),h.rotation.x=-.1,this.group.add(h),this.stickPivot=new Zt,this.stickPivot.position.set(-.24,-.46,-.44);const d=new K(new pe(.018,.024,.12,10),n);d.position.y=.05,this.stickPivot.add(d),Ci(this.stickPivot,[[-.085,.16,0],[-.075,.095,0],[0,.082,0],[.075,.095,0],[.085,.16,0]],.011,xe(2634300,.6,.25),14),this.group.add(this.stickPivot);const u=new K(new re(.24,.14,.36),t);u.position.set(.29,-.39,-.5),this.group.add(u),this.throttleLever=new Zt,this.throttleLever.position.set(.29,-.32,-.46);for(const f of[-.032,.012]){const y=new K(new re(.012,.08,.014),xe(10266288,.3,.8));y.position.set(f,-.02,0),this.throttleLever.add(y);const p=new K(new pe(.016,.016,.038,10),e);p.rotation.z=Math.PI/2,p.position.set(f,.025,0),this.throttleLever.add(p)}const m=new K(new re(.018,.055,.018),xe(14476266,.4,.3));m.position.set(.068,-.01,.02),this.throttleLever.add(m),this.group.add(this.throttleLever)}_buildCropDusterCockpit(){const t=xe(2634301,.48,.62),e=xe(1778218,.78,.25),n=xe(14461220,.44,.18),s=xe(1448737,.92,.06);for(const f of[-1,1])Ci(this.group,[[f*.5,-.14,-.58],[f*.46,.22,-.55],[f*.38,.41,-.49]],.018,t,8);Ci(this.group,[[-.38,.41,-.49],[0,.43,-.5],[.38,.41,-.49]],.018,t,8),Ci(this.group,[[.22,-.09,-.57],[.06,.12,-.57]],.005,t,4);const r=new K(new re(.56,.17,1.05),n);r.position.set(0,-.16,-1.18),this.group.add(r);const a=new K(new re(.32,.025,1.02),s);a.position.set(0,-.072,-1.18),this.group.add(a);const o=new K(new oi(.46,24),new Ee({color:15265781,transparent:!0,opacity:.16,side:je}));o.position.set(0,-.1,-1.72),this.group.add(o),this.propBlur=o;const l=new K(new re(.34,.048,.042),t);l.position.set(0,-.042,-.595),this.group.add(l);const c=new K(new ze(.31,.036),this.lightbarMat);c.position.set(0,-.042,-.572),this.group.add(c);const h=new K(new re(1.18,.34,.22),e);h.position.set(0,-.29,-.74),this.group.add(h);const d=new K(new ze(.76,.28),this.screenMat);d.position.set(0,-.25,-.57),d.rotation.x=-.12,this.group.add(d),this.stickPivot=new Zt,this.stickPivot.position.set(.24,-.42,-.45);const u=new K(new pe(.014,.017,.16,8),t);u.position.y=.08,this.stickPivot.add(u);const m=new K(new re(.024,.022,.024),xe(15022389,.35,.2));m.position.set(0,.17,0),this.stickPivot.add(m),this.group.add(this.stickPivot),this.throttleLever=new K(new re(.028,.085,.028),xe(16041008,.35,.3)),this.throttleLever.position.set(-.34,-.32,-.47),this.group.add(this.throttleLever)}_buildBushPlaneCockpit(){const t=xe(2633270,.8,.12),e=xe(8156524,.72,.1),n=xe(15659765,.38,.14),s=xe(13581878,.38,.18);for(const g of[-1,1])Ci(this.group,[[g*.56,-.15,-.58],[g*.52,.2,-.56],[g*.44,.39,-.5]],.02,e,10);const r=new K(new re(1.1,.055,.1),e);r.position.set(0,.4,-.5),this.group.add(r);const a=new K(new pe(.008,.008,.14,6),t);a.position.set(0,.31,-.55),this.group.add(a);const o=new K(new re(.06,.042,.045),t);o.position.set(0,.25,-.55),this.group.add(o);const l=new K(new re(.64,.16,.85),n);l.position.set(0,-.19,-1.16),this.group.add(l);const c=new K(new re(.14,.165,.86),s);c.position.set(0,-.19,-1.16),this.group.add(c);const h=new K(new oi(.42,24),new Ee({color:15397109,transparent:!0,opacity:.14,side:je}));h.position.set(0,-.14,-1.62),this.group.add(h),this.propBlur=h;const d=new K(new re(1.3,.35,.23),t);d.position.set(0,-.3,-.75),this.group.add(d);const u=new K(new re(1.34,.036,.26),xe(1448479,.92,.08));u.position.set(0,-.105,-.72),this.group.add(u);const m=new K(new ze(.84,.29),this.screenMat);m.position.set(0,-.25,-.568),m.rotation.x=-.1,this.group.add(m),this.stickPivot=new Zt,this.stickPivot.position.set(-.22,-.45,-.44),Ci(this.stickPivot,[[-.085,.155,0],[-.07,.095,0],[0,.08,0],[.07,.095,0],[.085,.155,0]],.011,t,14),this.group.add(this.stickPivot),this.throttleLever=new Zt,this.throttleLever.position.set(.24,-.33,-.48);const f=new K(new pe(.016,.016,.025,10),xe(1711652,.5,.2));f.rotation.x=Math.PI/2,this.throttleLever.add(f);const y=new K(new pe(.014,.014,.025,8),xe(1997e3,.45,.2));y.rotation.x=Math.PI/2,y.position.set(.048,0,-.02),this.throttleLever.add(y);const p=new K(new pe(.014,.014,.025,8),xe(13908530,.45,.2));p.rotation.x=Math.PI/2,p.position.set(.092,0,-.02),this.throttleLever.add(p),this.group.add(this.throttleLever)}setVisible(t){this.group.visible=!!t}update(t,e,n,s=performance.now()){this.group.visible&&(this.buildForStyle(e.cockpitStyle||"fighter"),this.stickPivot&&(this.stickPivot.rotation.x=-((n==null?void 0:n.pitch)||0)*.22,this.stickPivot.rotation.z=-((n==null?void 0:n.roll)||0)*.28),this.throttleLever&&(this.throttleLever.position.z=-.39-(t.throttle||0)*.12),this.propBlur&&(this.propBlur.rotation.z+=.45+(t.throttle||0)*.8),!(!this.hasCanvas||s-this.lastDrawMs<50)&&(this.lastDrawMs=s,this.style==="drone"?this._drawDroneOsd(t):this.style==="fighter"?this._drawFighterMfds(t,e):this.style==="airliner"?this._drawAirlinerDeck(t,e):this.style==="cropduster"?(this._drawCropDusterPanel(t,e),this._drawLightbar(t)):this._drawBushPlaneG1000(t,e)))}_drawHorizon(t,e,n,s,r,a,o="#1b5a99",l="#6e4a2b"){t.save(),t.beginPath(),t.arc(e,n,s,0,Math.PI*2),t.clip(),t.translate(e,n),t.rotate(-a*Math.PI/180);const c=Math.max(-s*.72,Math.min(s*.72,r*2.2));t.fillStyle=o,t.fillRect(-s*1.4,-s*1.4,s*2.8,s*1.4+c),t.fillStyle=l,t.fillRect(-s*1.4,c,s*2.8,s*1.6),t.strokeStyle="#ffffff",t.lineWidth=2.5,t.beginPath(),t.moveTo(-s,c),t.lineTo(s,c),t.stroke(),t.restore(),t.strokeStyle="#5c7286",t.lineWidth=3,t.beginPath(),t.arc(e,n,s,0,Math.PI*2),t.stroke(),t.strokeStyle="#f4c430",t.lineWidth=3,t.beginPath(),t.moveTo(e-s*.5,n),t.lineTo(e-s*.14,n),t.moveTo(e+s*.14,n),t.lineTo(e+s*.5,n),t.stroke()}_drawDial(t,e,n,s,r,a,o,l){t.fillStyle="#101822",t.beginPath(),t.arc(e,n,s,0,Math.PI*2),t.fill(),t.strokeStyle="#4e6378",t.lineWidth=4,t.stroke();const c=Math.PI*.75,h=Math.PI*1.5;t.strokeStyle=l,t.lineWidth=7,t.beginPath(),t.arc(e,n,s-12,c,c+h*Math.max(0,Math.min(1,o))),t.stroke();const d=c+h*Math.max(0,Math.min(1,o));t.strokeStyle="#f5f8fa",t.lineWidth=3.5,t.beginPath(),t.moveTo(e,n),t.lineTo(e+Math.cos(d)*(s-18),n+Math.sin(d)*(s-18)),t.stroke(),t.fillStyle="#9bb0c4",t.font="bold 16px ui-monospace, monospace",t.textAlign="center",t.textBaseline="middle",t.fillText(r,e,n+s*.34),t.fillStyle="#eef4f8",t.font="bold 26px ui-monospace, monospace",t.fillText(String(a),e,n+s*.64)}_drawDroneOsd(t){const e=this.panelCtx;e.clearRect(0,0,1024,512),e.fillStyle="rgba(10, 16, 22, 0.50)",e.fillRect(36,344,952,112),e.font="bold 26px ui-monospace, monospace",e.textBaseline="middle",e.fillStyle="#2ee59d",e.textAlign="left",e.fillText(t.droneHoverMode?"SPORT HOVER":"FPV ACRO",62,400),e.fillStyle="#ffffff",e.textAlign="center",e.fillText(`${Math.round(t.airspeedKts)} KTS  ·  ${Math.round(t.altitudeAGL*3.28084)} FT`,530,400),e.fillStyle="#ffd166",e.textAlign="right",e.fillText(`6S 23.${Math.max(0,4-Math.round((t.throttle||0)*1.5))}V`,962,400),this.panelTex.needsUpdate=!0}_drawFighterMfds(t,e){const n=this.panelCtx;n.fillStyle="#090f16",n.fillRect(0,0,1024,512);const s=(l,c,h,d,u)=>{n.fillStyle="#0e1722",n.fillRect(l,c,h,d),n.strokeStyle="#33485e",n.lineWidth=4,n.strokeRect(l,c,h,d),n.fillStyle="#6ce5b8",n.font="bold 18px ui-monospace, monospace",n.textAlign="left",n.textBaseline="top",n.fillText(u,l+14,c+12)};s(24,24,286,464,"ENG · F119-PW-100");const r=Math.round((t.throttle||0)*100);for(let l=0;l<2;l++){const c=66+l*116;n.fillStyle="#1b2836",n.fillRect(c,108,62,230);const h=Math.round(224*Math.min(1,t.throttle*(t.afterburnerActive?1.1:1)));n.fillStyle=t.afterburnerActive?"#ff9138":"#2ee59d",n.fillRect(c+3,335-h,56,h),n.fillStyle="#e8f1f5",n.font="bold 20px ui-monospace, monospace",n.textAlign="center",n.fillText(`E${l+1} ${r}%`,c+31,366)}n.fillStyle=t.afterburnerActive?"#ff9138":"#8cb8d6",n.font="bold 24px ui-monospace, monospace",n.fillText(t.afterburnerActive?"MAX AB ACTIVE":`G-LOAD ${t.gLoad.toFixed(1)}`,167,434),s(328,24,368,464,"PMFD · TACTICAL"),this._drawHorizon(n,512,215,118,t.pitchDeg,t.rollDeg),n.fillStyle="#2ee59d",n.font="bold 28px ui-monospace, monospace",n.textAlign="center",n.fillText(`${Math.round(t.airspeedKts)} KTS`,408,386),n.fillStyle="#60b8ff",n.fillText(`${Math.round(t.altitudeMSL*3.28084)} FT`,614,386),n.fillStyle="#e8f1f5",n.font="bold 24px ui-monospace, monospace",n.fillText(`HDG ${Math.round(t.headingDeg).toString().padStart(3,"0")}°  ·  M ${t.mach.toFixed(2)}`,512,442),s(714,24,286,464,"SMS · SYSTEMS");const a=[["MACH",t.mach.toFixed(2),"#60b8ff"],["AOA",`${t.aoaDeg.toFixed(1)}°`,"#f4c430"],["AGL",`${Math.round(t.altitudeAGL*3.28084)} FT`,"#e8f1f5"],["GEAR",t.gearDeploy>.8?"DOWN (3G)":"UP/CLEAN",t.gearWarning?"#ff7066":"#2ee59d"],["AP",t.autopilot?"ENGAGED":"STBY",t.autopilot?"#2ee59d":"#7b90a6"],["BRK",t.airbrake?"OPEN":"STOW",t.airbrake?"#f4c430":"#7b90a6"]];let o=86;for(const[l,c,h]of a)n.fillStyle="#8fa4ba",n.font="bold 20px ui-monospace, monospace",n.textAlign="left",n.fillText(l,740,o),n.fillStyle=h,n.textAlign="right",n.fillText(c,974,o),o+=60;this.panelTex.needsUpdate=!0}_drawAirlinerDeck(t,e){var a;const n=this.panelCtx;n.fillStyle="#202830",n.fillRect(0,0,1024,512),n.fillStyle="#181e24",n.fillRect(18,14,988,72),n.strokeStyle="#4f5e6e",n.lineWidth=3,n.strokeRect(18,14,988,72);const s=[["IAS/M",Math.round(t.airspeedKts),120],["HDG",`${Math.round(t.headingDeg).toString().padStart(3,"0")}`,310],["ALT",`${Math.round(t.altitudeMSL*3.28084)}`,512],["V/S",`${Math.round(t.verticalSpeedFpm)}`,720]];n.textAlign="center";for(const[o,l,c]of s)n.fillStyle="#aab8c6",n.font="bold 14px ui-monospace, monospace",n.fillText(o,c,30),n.fillStyle="#ffbf5c",n.font="bold 28px ui-monospace, monospace",n.fillText(String(l),c,58);n.fillStyle=t.autopilot?"#2ee59d":"#2a3440",n.fillRect(855,28,126,44),n.fillStyle=t.autopilot?"#0a1218":"#7b8c9e",n.font="bold 18px ui-monospace, monospace",n.fillText("CMD A/P",918,52),n.fillStyle="#090d12",n.fillRect(20,102,316,390),n.strokeStyle="#4f5e6e",n.strokeRect(20,102,316,390),this._drawHorizon(n,178,290,96,t.pitchDeg,t.rollDeg,"#2072b8","#7d5430"),n.fillStyle="#2ee59d",n.font="bold 18px ui-monospace, monospace",n.textAlign="center",n.fillText(t.autopilot?"SPD · HDG · ALT":"MAN · F/D",178,128),n.fillStyle="#ffffff",n.font="bold 22px ui-monospace, monospace",n.fillText(`${Math.round(t.airspeedKts)}`,56,292),n.fillText(`${Math.round(t.altitudeMSL*3.28084)}`,298,292),n.fillStyle="#d44aff",n.font="bold 18px ui-monospace, monospace",n.fillText(`MACH ${t.mach.toFixed(2)}`,178,456),n.fillStyle="#080c10",n.fillRect(354,102,316,390),n.strokeStyle="#4f5e6e",n.strokeRect(354,102,316,390),n.strokeStyle="#d9e4ec",n.lineWidth=3,n.beginPath(),n.arc(512,355,130,Math.PI*1.15,Math.PI*1.85),n.stroke(),n.strokeStyle="#d44aff",n.lineWidth=3,n.beginPath(),n.moveTo(512,355),n.lineTo(512,215),n.stroke(),n.fillStyle="#2ee59d",n.font="bold 22px ui-monospace, monospace",n.textAlign="center",n.fillText(`TRK ${Math.round(t.headingDeg).toString().padStart(3,"0")}°`,512,136),n.fillStyle="#ffffff",n.font="bold 18px ui-monospace, monospace",n.fillText(`GS ${Math.round(t.airspeedKts)} KT`,432,464),n.fillText(`FLAP ${((a=e.flapSteps)==null?void 0:a[t.flapsIndex])||0}°`,596,464),n.fillStyle="#090d12",n.fillRect(688,102,316,390),n.strokeStyle="#4f5e6e",n.strokeRect(688,102,316,390);const r=Math.round(22+(t.throttle||0)*78);this._drawDial(n,772,226,62,"ENG 1 N1",`${r}%`,r/100,"#2ee59d"),this._drawDial(n,920,226,62,"ENG 2 N1",`${r}%`,r/100,"#2ee59d"),n.fillStyle="#8fa6bc",n.font="bold 18px ui-monospace, monospace",n.textAlign="center",n.fillText("LANDING GEAR",846,350);for(let o=0;o<3;o++){const l=770+o*76,c=t.gearDeploy>.8;n.fillStyle=c?"#2ee59d":"#1b2632",n.fillRect(l-28,378,56,34),n.fillStyle=c?"#091216":"#6c8296",n.font="bold 15px ui-monospace, monospace",n.fillText(["L","N","R"][o],l,395)}n.fillStyle=t.airbrake?"#f4c430":"#586d82",n.font="bold 18px ui-monospace, monospace",n.fillText(t.airbrake?"SPEEDBRAKE ARMED":"EICAS NORMAL",846,456),this.panelTex.needsUpdate=!0}_drawLightbar(t){const e=this.lightbarCtx;e.fillStyle="#0d141c",e.fillRect(0,0,512,64);const n=t.altitudeAGL>=3&&t.altitudeAGL<=42,s=13;for(let r=0;r<s;r++){const a=26+r*36,o=r===6,l=o||t.spraying&&Math.abs(r-6)<=4;e.fillStyle=l?n&&t.spraying?"#2ee59d":o?"#f4c430":"#4cc3ff":"#1e2833",e.beginPath(),e.arc(a,32,o?13:9,0,Math.PI*2),e.fill()}this.lightbarTex.needsUpdate=!0}_drawCropDusterPanel(t,e){const n=this.panelCtx;n.fillStyle="#182028",n.fillRect(0,0,1024,512),this._drawDial(n,180,185,118,"KTS",Math.round(t.airspeedKts),t.airspeedKts/(e.maxKts||190),"#2ee59d"),this._drawHorizon(n,512,185,128,t.pitchDeg,t.rollDeg);const s=Math.round(t.altitudeMSL*3.28084);this._drawDial(n,844,185,118,"ALT FT",s,s%1e4/1e4,"#60b8ff"),n.fillStyle="#10161e",n.fillRect(28,344,968,140),n.strokeStyle="#3b4a59",n.lineWidth=4,n.strokeRect(28,344,968,140);const r=Math.round(t.hopperPct??100);n.fillStyle="#e8f1f5",n.font="bold 24px ui-monospace, monospace",n.textAlign="left",n.fillText(`HOPPER ${r}%`,58,386),n.fillStyle="#1e2a36",n.fillRect(58,412,320,34),n.fillStyle=r>20?"#f4c430":"#ff7066",n.fillRect(58,412,Math.round(3.2*r),34),n.fillStyle=t.spraying?"#2ee59d":"#90a4b8",n.textAlign="center",n.font="bold 28px ui-monospace, monospace",n.fillText(t.spraying?"SPRAY ON":"SPRAY OFF",550,392),n.fillStyle="#60b8ff",n.font="bold 22px ui-monospace, monospace",n.fillText(`AGL ${Math.round(t.altitudeAGL*3.28084)} FT  ·  ${t.acresSprayed.toFixed(1)} AC`,550,440),n.fillStyle="#f4c430",n.textAlign="right",n.font="bold 24px ui-monospace, monospace",n.fillText(`TQ ${Math.round(t.throttle*100)}%`,960,392),n.fillStyle="#e8f1f5",n.fillText(`HDG ${Math.round(t.headingDeg).toString().padStart(3,"0")}°`,960,440),this.panelTex.needsUpdate=!0}_drawBushPlaneG1000(t,e){var o;const n=this.panelCtx;n.fillStyle="#14191f",n.fillRect(0,0,1024,512),n.fillStyle="#0c131b",n.fillRect(20,20,466,472),n.strokeStyle="#384654",n.lineWidth=4,n.strokeRect(20,20,466,472),this._drawHorizon(n,253,210,128,t.pitchDeg,t.rollDeg,"#2672c0","#7e552c"),n.fillStyle="rgba(10,16,22,0.88)",n.fillRect(36,178,86,62),n.fillRect(384,178,86,62),n.strokeStyle="#60b8ff",n.strokeRect(36,178,86,62),n.strokeRect(384,178,86,62),n.fillStyle="#ffffff",n.font="bold 26px ui-monospace, monospace",n.textAlign="center",n.fillText(`${Math.round(t.airspeedKts)}`,79,212),n.fillText(`${Math.round(t.altitudeMSL*3.28084)}`,427,212),n.strokeStyle="#b4c6d8",n.lineWidth=3,n.beginPath(),n.arc(253,412,58,0,Math.PI*2),n.stroke(),n.fillStyle="#2ee59d",n.font="bold 22px ui-monospace, monospace",n.fillText(`HDG ${Math.round(t.headingDeg).toString().padStart(3,"0")}°`,253,414);for(let l=0;l<3;l++)n.fillStyle="#18212b",n.beginPath(),n.arc(512,130+l*126,22,0,Math.PI*2),n.fill(),n.strokeStyle="#5a6b7d",n.lineWidth=2,n.stroke();n.fillStyle="#0c131b",n.fillRect(538,20,466,472),n.strokeStyle="#384654",n.lineWidth=4,n.strokeRect(538,20,466,472);const r=[["RPM",Math.round(900+(t.throttle||0)*1800),t.throttle,"#2ee59d"],["MAN",`${(14+t.throttle*15).toFixed(1)}"`,t.throttle,"#60b8ff"],["FLAP",`${((o=e.flapSteps)==null?void 0:o[t.flapsIndex])||0}°`,(t.flapsIndex||0)/2,"#f4c430"]];let a=78;for(const[l,c,h,d]of r)n.fillStyle="#9db2c6",n.font="bold 20px ui-monospace, monospace",n.textAlign="left",n.fillText(l,566,a),n.fillStyle=d,n.textAlign="right",n.fillText(String(c),972,a),n.fillStyle="#1e2833",n.fillRect(566,a+18,406,20),n.fillStyle=d,n.fillRect(566,a+18,Math.round(406*Math.max(0,Math.min(1,h))),20),a+=88;n.fillStyle=t.autopilot?"#2ee59d":"#8094a8",n.textAlign="center",n.font="bold 26px ui-monospace, monospace",n.fillText(t.autopilot?"GFC 700 AP ON":"VFR · MANUAL",771,376),n.fillStyle="#e8f1f5",n.font="bold 22px ui-monospace, monospace",n.fillText(`AGL ${Math.round(t.altitudeAGL*3.28084)} FT  ·  ${Math.round(t.verticalSpeedFpm)} FPM`,771,434),this.panelTex.needsUpdate=!0}dispose(){var t,e,n,s,r;(t=this.panelTex)==null||t.dispose(),(e=this.lightbarTex)==null||e.dispose(),(n=this.overheadTex)==null||n.dispose(),this.screenMat.dispose(),this.osdMat.dispose(),this.lightbarMat.dispose(),(r=(s=this.camera)==null?void 0:s.remove)==null||r.call(s,this.group)}}function ah(i,t){const n=document.createElement("canvas");n.width=64,n.height=64;const s=n.getContext("2d"),r=s.createRadialGradient(64/2,64/2,2,64/2,64/2,64/2);r.addColorStop(0,i),r.addColorStop(.5,i),r.addColorStop(1,t),s.fillStyle=r,s.fillRect(0,0,64,64);const a=new _n(n);return a.colorSpace=ve,a}class oh{constructor(t,e,n,s,r=.6){this.maxCount=e,this.cursor=0,this.positions=new Float32Array(e*3),this.velocities=new Float32Array(e*3),this.ages=new Float32Array(e),this.lifetimes=new Float32Array(e),this.ages.fill(999),this.lifetimes.fill(1),this.positions.fill(-99999),this.geo=new ye,this.geo.setAttribute("position",new Ae(this.positions,3)),this.mat=new al({map:s,size:n,transparent:!0,opacity:r,depthWrite:!1,sizeAttenuation:!0}),this.points=new Oh(this.geo,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=3,t.add(this.points)}emit(t,e,n,s,r,a,o=2.4){const l=this.cursor;this.cursor=(this.cursor+1)%this.maxCount,this.positions[l*3]=t,this.positions[l*3+1]=e,this.positions[l*3+2]=n,this.velocities[l*3]=s,this.velocities[l*3+1]=r,this.velocities[l*3+2]=a,this.ages[l]=0,this.lifetimes[l]=o}shiftOrigin(t,e){for(let n=0;n<this.maxCount;n++)this.ages[n]<this.lifetimes[n]&&(this.positions[n*3]-=t,this.positions[n*3+2]-=e);this.geo.attributes.position.needsUpdate=!0}update(t,e=0){for(let n=0;n<this.maxCount;n++)this.ages[n]<this.lifetimes[n]&&(this.ages[n]+=t,this.ages[n]>=this.lifetimes[n]?this.positions[n*3+1]=-99999:(this.positions[n*3]+=this.velocities[n*3]*t,this.positions[n*3+1]+=this.velocities[n*3+1]*t,this.positions[n*3+2]+=this.velocities[n*3+2]*t,this.velocities[n*3+1]+=e*t));this.geo.attributes.position.needsUpdate=!0}clear(){this.ages.fill(999),this.positions.fill(-99999),this.geo.attributes.position.needsUpdate=!0}dispose(){var t;(t=this.points.parent)==null||t.remove(this.points),this.geo.dispose(),this.mat.dispose()}}class Lv{constructor(t,e=!1){this.scene=t,this.sprayTex=ah("rgba(202, 255, 232, 0.72)","rgba(130, 235, 195, 0)"),this.vaporTex=ah("rgba(248, 252, 255, 0.65)","rgba(248, 252, 255, 0)"),this.sprayPool=new oh(t,e?220:420,3.8,this.sprayTex,.42),this.contrailPool=new oh(t,e?220:440,4.4,this.vaporTex,.36),this.maxSwaths=e?160:320,this.swathCursor=0,this.swathTimer=0;const n=new ze(22,16);n.rotateX(-Math.PI/2);const s=new Ee({color:3073437,transparent:!0,opacity:.36,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});this.swaths=new as(n,s,this.maxSwaths),this.swaths.frustumCulled=!1,this.swathData=[],this._dummy=new He;for(let a=0;a<this.maxSwaths;a++)this._dummy.position.set(0,-99999,0),this._dummy.scale.set(0,0,0),this._dummy.updateMatrix(),this.swaths.setMatrixAt(a,this._dummy.matrix);this.swaths.instanceMatrix.needsUpdate=!0,t.add(this.swaths);const r=new dn(8.5,16,24,1,!0);r.rotateX(Math.PI/2),this.machCone=new K(r,new Ee({color:16777215,transparent:!0,opacity:0,side:je,depthWrite:!1})),this.machCone.visible=!1,t.add(this.machCone),this.machFlash=0,this.wasSupersonic=!1,this._tmpVec=new C,this._tmpQuat=new Gn}shiftOrigin(t,e){this.sprayPool.shiftOrigin(t,e),this.contrailPool.shiftOrigin(t,e);let n=!1;for(let s=0;s<this.swathData.length;s++){const r=this.swathData[s];r&&(r.x-=t,r.z-=e,this._dummy.position.set(r.x,r.y,r.z),this._dummy.rotation.set(0,r.rotY,0),this._dummy.scale.set(1,1,1),this._dummy.updateMatrix(),this.swaths.setMatrixAt(s,this._dummy.matrix),n=!0)}n&&(this.swaths.instanceMatrix.needsUpdate=!0)}clear(){this.sprayPool.clear(),this.contrailPool.clear(),this.swathData=[],this.swathCursor=0;for(let t=0;t<this.maxSwaths;t++)this._dummy.position.set(0,-99999,0),this._dummy.scale.set(0,0,0),this._dummy.updateMatrix(),this.swaths.setMatrixAt(t,this._dummy.matrix);this.swaths.instanceMatrix.needsUpdate=!0,this.wasSupersonic=!1,this.machFlash=0,this.machCone.visible=!1}update(t,e,n,s,r,a,o){var d,u;const l=this._tmpQuat.set(e.quaternion.x,e.quaternion.y,e.quaternion.z,e.quaternion.w);if(n.hasSpray&&e.spraying&&e.hopperPct>0&&((d=s==null?void 0:s.userData)!=null&&d.sprayNozzles)){const m=s.userData.sprayNozzles;for(const f of m)this._tmpVec.copy(f).applyQuaternion(l),this.sprayPool.emit(e.position.x+this._tmpVec.x,e.position.y+this._tmpVec.y,e.position.z+this._tmpVec.z,r.x+(Math.random()-.5)*4,-2.4-Math.random()*1.6,r.z+(Math.random()-.5)*4,2.2+Math.random()*1.2);if(e.altitudeAGL>=2.5&&e.altitudeAGL<=42&&e.airspeedKts>=42&&(this.swathTimer+=t,this.swathTimer>=.14)){this.swathTimer=0;const f=this.swathCursor;this.swathCursor=(this.swathCursor+1)%this.maxSwaths;const y=-e.headingDeg*Math.PI/180,p=a+1.1;this.swathData[f]={x:e.position.x,y:p,z:e.position.z,rotY:y},this._dummy.position.set(e.position.x,p,e.position.z),this._dummy.rotation.set(0,y,0),this._dummy.scale.set(1,1,1),this._dummy.updateMatrix(),this.swaths.setMatrixAt(f,this._dummy.matrix),this.swaths.instanceMatrix.needsUpdate=!0}}if((n.id==="fighter"&&(Math.abs(e.gLoad)>3.2||e.altitudeMSL>6500||e.afterburnerActive)||n.id==="airliner"&&e.altitudeMSL>5200)&&((u=s==null?void 0:s.userData)!=null&&u.wingTips))for(const m of s.userData.wingTips)this._tmpVec.copy(m).applyQuaternion(l),this.contrailPool.emit(e.position.x+this._tmpVec.x,e.position.y+this._tmpVec.y,e.position.z+this._tmpVec.z,(Math.random()-.5)*1.4,(Math.random()-.5)*.8,(Math.random()-.5)*1.4,2.6);const h=n.hasAfterburner&&e.mach>=1;if(h&&!this.wasSupersonic&&(this.machFlash=1,o&&o()),this.wasSupersonic=h,this.machFlash>.01){this.machFlash=Math.max(0,this.machFlash-t*1.4),this.machCone.visible=!0,this.machCone.position.set(e.position.x,e.position.y,e.position.z),this.machCone.quaternion.copy(l);const m=1+(1-this.machFlash)*1.4;this.machCone.scale.set(m,m,1),this.machCone.material.opacity=this.machFlash*.58}else this.machCone.visible=!1;this.sprayPool.update(t,-1.2),this.contrailPool.update(t,.1)}emitTouchdownSmoke(t,e={x:0,z:0}){if(!t)return;const n=t.y-1.2;for(let s=0;s<14;s++){const a=(s%2===0?-2.2:2.2)+(Math.random()-.5)*3.4,o=(Math.random()-.5)*4.5;this.contrailPool.emit(t.x+a,n+Math.random()*.5,t.z+o,(e.x||0)*.4+(Math.random()-.5)*4.2,1.1+Math.random()*1.4,(e.z||0)*.4+(Math.random()-.5)*4.2,1.6+Math.random()*.9)}}dispose(){this.sprayPool.dispose(),this.contrailPool.dispose(),this.sprayTex.dispose(),this.vaporTex.dispose(),this.scene.remove(this.swaths),this.swaths.geometry.dispose(),this.swaths.material.dispose(),this.scene.remove(this.machCone),this.machCone.geometry.dispose(),this.machCone.material.dispose()}}const Di=9.80665,Rn=1.943844,lh=196.8504,Le=Math.PI/180,Br=180/Math.PI,Pv=4046.8564;function Te(i,t,e){return i<t?t:i>e?e:i}function Ie(i,t=0){return Number.isFinite(i)?i:t}function ha(i){const t=Math.hypot(i.x,i.y,i.z,i.w);if(t<1e-8||!Number.isFinite(t))return i.x=0,i.y=0,i.z=0,i.w=1,i;const e=1/t;return i.x*=e,i.y*=e,i.z*=e,i.w*=e,i}function ei(i,t,e){const n=i.x,s=i.y,r=i.z,a=i.w,o=t.x,l=t.y,c=t.z,h=t.w;return e.x=a*o+n*h+s*c-r*l,e.y=a*l-n*c+s*h+r*o,e.z=a*c+n*l-s*o+r*h,e.w=a*h-n*o-s*l-r*c,e}function kn(i,t,e,n){const s=n*.5,r=Math.sin(s);return{x:i*r,y:t*r,z:e*r,w:Math.cos(s)}}function Zr(i,t,e){const n=kn(0,1,0,i),s=kn(1,0,0,t),r=kn(0,0,1,e),a={x:0,y:0,z:0,w:1},o={x:0,y:0,z:0,w:1};return ei(n,s,a),ei(a,r,o),ha(o)}function ri(i,t,e,n){const s=n.x,r=n.y,a=n.z,o=n.w,l=o*i+r*e-a*t,c=o*t+a*i-s*e,h=o*e+s*t-r*i,d=-s*i-r*t-a*e;return{x:l*o+d*-s+c*-a-h*-r,y:c*o+d*-r+h*-s-l*-a,z:h*o+d*-a+l*-r-c*-s}}function Dv(i,t,e,n){return ri(i,t,e,{x:-n.x,y:-n.y,z:-n.z,w:n.w})}function zs(i){const t=ri(0,0,-1,i),e=ri(1,0,0,i),n=ri(0,1,0,i),s=(Math.atan2(t.x,-t.z)*Br%360+360)%360,r=Math.asin(Te(t.y,-1,1))*Br,a=Math.atan2(-e.y,n.y)*Br;return{headingDeg:s,pitchDeg:r,rollDeg:a}}function Za(i,t={x:0,y:400,z:0},e=0,n={}){var h;const s=!!n.onRunway,r=-e*Math.PI/180,a=Zr(r,0,0),o=s||i.type==="multicopter"?0:(i.cruiseKts||120)/Rn,l=ri(0,0,-1,a),c=s||!i.retractableGear;return{position:{x:t.x,y:t.y,z:t.z},velocity:{x:l.x*o,y:0,z:l.z*o},quaternion:a,angularVelocity:{p:0,q:0,r:0},throttle:s?0:i.type==="multicopter"?.5:i.id==="fighter"?.68:.62,flapsIndex:s&&((h=i.flapSteps)!=null&&h.length)?1:0,airbrake:!1,gearDown:c,gearDeploy:c?1:0,gearWarning:!1,autopilot:!1,apTargetAlt:t.y,apTargetHdg:e,apTargetSpeedKts:i.cruiseKts||140,flightAssist:!0,onRunway:s,droneHoverMode:!0,spraying:!1,hopperPct:100,acresSprayed:0,sprayEfficiencyPct:0,sprayTotalSec:0,sprayOptimalSec:0,airspeedMs:o,airspeedKts:o*Rn,mach:o/340.3,altitudeMSL:t.y,altitudeAGL:s?0:t.y,verticalSpeedFpm:0,headingDeg:e,pitchDeg:0,rollDeg:0,aoaDeg:0,gLoad:1,onGround:s,lastTouchdownFpm:0,autoGearDeployed:!1,stalling:!1,terrainWarning:!1,crashed:!1,afterburnerActive:!1}}function Ja(i,t=1){const e=Math.max(.3,Math.min(2,Ie(t,1)));return Te(Math.sign(i)*Math.pow(Math.abs(i),1.35)*e,-1.5,1.5)}function Iv(i,t,e,n,s=0,r={x:0,y:0,z:0},a={}){const o=Te(Ie(n,.016),.001,.05);if(i.crashed)return i.airspeedMs=0,i.airspeedKts=0,i.verticalSpeedFpm=0,i;const l=Ie(a.sensitivity??e.sensitivity,1);i.onRunway=!!a.onRunway;const c=i.onGround,h=Math.max(0,i.position.y-(t.gearHeight||2)-s);if(i.flightAssist&&t.retractableGear&&!i.gearDown&&!i.onGround&&(h<105&&i.velocity.y<-.5&&i.airspeedKts<t.stallKts*2||i.onRunway&&h<150&&i.velocity.y<-.2)&&(i.gearDown=!0,i.autoGearDeployed=!0),t.retractableGear){const H=i.gearDown?1:0,L=o*(H===1&&h<120?1.6:.75);i.gearDeploy<H?i.gearDeploy=Math.min(1,i.gearDeploy+L):i.gearDeploy>H&&(i.gearDeploy=Math.max(0,i.gearDeploy-L))}else i.gearDown=!0,i.gearDeploy=1;typeof e.throttleTarget=="number"&&Number.isFinite(e.throttleTarget)?i.throttle=Te(e.throttleTarget,0,1):e.throttleDelta?i.throttle=Te(i.throttle+e.throttleDelta*o*(t.type==="multicopter"?.9:.55),0,1):t.type==="multicopter"&&i.droneHoverMode&&!i.onGround&&(i.throttle+=(.5-i.throttle)*Math.min(1,o*6));const d=Te(Ie(e.pitch),-1,1),u=Te(Ie(e.roll),-1,1),m=Te(Ie(e.yaw),-1,1);let f=Ja(d,l),y=Ja(u,l);const p=Ja(m,l);if(i.autopilot)if(Math.abs(d)>.45||Math.abs(u)>.45)i.autopilot=!1;else if(t.type==="multicopter"){f=0,y=0;const H=i.apTargetAlt-i.position.y;i.throttle=Te(.5+H*.04,.25,.75)}else{const H=zs(i.quaternion),L=i.apTargetAlt-i.position.y,O=Te(L*.14-i.velocity.y*.35,-12,12)-H.pitchDeg;f=Te(-O*.08,-.65,.65);let q=(i.apTargetHdg-H.headingDeg+540)%360-180;const it=Te(q*.85,-24,24)-H.rollDeg;y=Te(it*.045,-.65,.65);const yt=(i.apTargetSpeedKts||t.cruiseKts||140)-i.airspeedKts;i.throttle=Te(i.throttle+yt*.004*o,.25,.92)}i.airbrake=!!e.airbrake;const g=i.velocity.y,v=a.obstacleHit||null;if(t.type==="multicopter"?Nv(i,t,f,y,p,o,r):Fv(i,t,f,y,p,!!e.boost,o,r,s),i.position.x=Ie(i.position.x+i.velocity.x*o),i.position.y=Ie(i.position.y+i.velocity.y*o),i.position.z=Ie(i.position.z+i.velocity.z*o),v!=null&&v.hit&&!i.onRunway){i.position.x=Ie(i.position.x+(v.pushX||0)),i.position.z=Ie(i.position.z+(v.pushZ||0));const H=v.normalX||0,L=v.normalZ||0,B=i.velocity.x*H+i.velocity.z*L;t.type==="multicopter"?-B>=22?(i.velocity.x=0,i.velocity.y=0,i.velocity.z=0,i.crashed=!0):(B<0&&(i.velocity.x-=1.35*B*H,i.velocity.z-=1.35*B*L),i.velocity.x*=.78,i.velocity.z*=.78):(i.velocity.x=0,i.velocity.y=0,i.velocity.z=0,i.crashed=!0)}const _=v!=null&&v.onRoof?Math.max(s,v.roofY):s,S=t.gearHeight||2,w=_+S,b=i.onGround&&i.velocity.y<=1.2?w+.45:w,x=zs(i.quaternion);if(i.position.y<=b){const H=-i.velocity.y,L=t.retractableGear&&!i.gearDown&&i.gearDeploy<.35&&!i.onGround&&H>5,B=t.type==="multicopter"?18:i.onRunway?17.5:t.id==="bushplane"||t.id==="cropduster"?14.5:13,O=i.onRunway?48:45;if((L||H>B||t.type==="fixed-wing"&&Math.abs(x.rollDeg)>O)&&!i.onGround)i.position.y=w,i.velocity.x=0,i.velocity.y=0,i.velocity.z=0,i.crashed=!0,i.onGround=!0;else{c||(i.lastTouchdownFpm=Math.round(Math.max(0,H)*lh)),i.position.y=w,i.velocity.y<0&&(i.velocity.y=0),i.onGround=!0;const Q=i.airbrake?16:t.type==="multicopter"?9:i.throttle<.08?i.onRunway?4.2:5.8:i.onRunway?.3:1.2,it=Math.hypot(i.velocity.x,i.velocity.z);if(it>.01){const V=Math.max(0,it-Q*o)/it;i.velocity.x*=V,i.velocity.z*=V}if(t.hasSpray&&it<12&&(i.hopperPct=Math.min(100,i.hopperPct+o*35)),t.type==="fixed-wing"){const yt=Math.hypot(i.velocity.x,i.velocity.z)*Rn,ht=2+Te((yt-t.stallKts*.62)/Math.max(12,t.stallKts*.33),0,1)*10.5,pt=Te(x.pitchDeg,-.8,ht),At=Te(x.rollDeg*Math.exp(-o*14),-2.5,2.5);i.quaternion=Zr(-x.headingDeg*Math.PI/180,pt*Le,At*Le)}else(Math.abs(x.rollDeg)>.5||Math.abs(x.pitchDeg)>.5)&&(i.quaternion=Zr(-x.headingDeg*Math.PI/180,Te(x.pitchDeg*.72,-6,6)*Le,x.rollDeg*.72*Le))}}else i.onGround=!1;if(t.hasSpray&&i.spraying&&i.hopperPct>0){i.hopperPct=Math.max(0,i.hopperPct-o*1.4),i.sprayTotalSec+=o;const H=i.position.y-S-s,L=i.airspeedMs*Rn;H>=3&&H<=42&&L>=45&&(i.sprayOptimalSec+=o,i.acresSprayed+=i.airspeedMs*(t.spraySwathMeters||24)*o/Pv),i.sprayEfficiencyPct=i.sprayTotalSec>.1?Math.round(i.sprayOptimalSec/i.sprayTotalSec*100):0}const M=zs(i.quaternion),A=i.position.y,T=Math.max(0,A-S-s),P=Math.max(295,340.3-.004*Math.min(Math.max(0,A),11e3)),F=Math.hypot(i.velocity.x-r.x,i.velocity.y-r.y,i.velocity.z-r.z);i.airspeedMs=Ie(F),i.airspeedKts=Ie(F*Rn),i.mach=Ie(F/P),i.altitudeMSL=Ie(A),i.altitudeAGL=Ie(T),i.verticalSpeedFpm=Ie(i.velocity.y*lh),i.headingDeg=Ie(M.headingDeg),i.pitchDeg=Ie(M.pitchDeg),i.rollDeg=Ie(M.rollDeg);const N=(i.velocity.y-g)/o,z=Math.max(.25,Math.cos(M.rollDeg*Le)),I=i.onGround?1:Te((N+Di)/Di+(1/z-1)*.65,-4,10);return i.gLoad=Ie(i.gLoad+(I-i.gLoad)*Math.min(1,o*8),1),i.gearWarning=!i.onGround&&!!t.retractableGear&&i.gearDeploy<.7&&T<120&&i.verticalSpeedFpm<-200,i.terrainWarning=!i.onGround&&t.type==="fixed-wing"&&T<Math.max(55,i.airspeedMs*.85)&&i.velocity.y<-8,ha(i.quaternion),i}function Nv(i,t,e,n,s,r,a){const o=54*Le,l=t.yawRate*Le,c=t.maxSpeedKts/Rn;if(i.droneHoverMode){const d=zs(i.quaternion),u=Math.hypot(i.velocity.x,i.velocity.z),m=Te(e,-1,1)*o,f=-Te(n,-1,1)*o,y=u>10?n*Math.min(1,u/28)*38:0,p=d.headingDeg+(s*t.yawRate+y)*r,g=Math.min(1,r*9.5),v=d.pitchDeg*Le+(m-d.pitchDeg*Le)*g,_=d.rollDeg*Le+(f-d.rollDeg*Le)*g;i.quaternion=Zr(-p*Le,v,_);const w=(Math.abs(i.throttle-.5)<.04?0:(i.throttle-.5)*2)*26;i.velocity.y+=(w-i.velocity.y)*Math.min(1,r*5.5);const b=ri(0,1,0,i.quaternion),x=Di*5.2,M=Math.abs(e)<.05&&Math.abs(n)<.05,A=i.airbrake?3.2:M?Math.max(1.35,t.hoverDrag||.62):t.hoverDrag||.62;i.velocity.x+=(b.x*x-(i.velocity.x-a.x)*A)*r,i.velocity.z+=(b.z*x-(i.velocity.z-a.z)*A)*r}else{const d=e*t.acroPitchRate*Le,u=-n*t.acroRollRate*Le,m=-s*l,f=kn(1,0,0,d*r),y=kn(0,0,1,u*r),p=kn(0,1,0,m*r),g={x:0,y:0,z:0,w:1},v={x:0,y:0,z:0,w:1};ei(i.quaternion,p,g),ei(g,f,v),ei(v,y,i.quaternion),ha(i.quaternion);const _=ri(0,1,0,i.quaternion),S=i.throttle*t.maxThrustRatio*Di,w=i.airbrake?2.4:.36;i.velocity.x+=(_.x*S-(i.velocity.x-a.x)*w)*r,i.velocity.y+=(_.y*S-Di-i.velocity.y*w)*r,i.velocity.z+=(_.z*S-(i.velocity.z-a.z)*w)*r}const h=Math.hypot(i.velocity.x,i.velocity.y,i.velocity.z);if(h>c){const d=c/h;i.velocity.x*=d,i.velocity.y*=d,i.velocity.z*=d}i.stalling=!1,i.aoaDeg=0,i.afterburnerActive=!1}function Fv(i,t,e,n,s,r,a,o,l=0){const c=Math.max(0,i.position.y),h=1.225*Math.exp(-c/8500),d=i.velocity.x-o.x,u=i.velocity.y-o.y,m=i.velocity.z-o.z,f=Dv(d,u,m,i.quaternion),y=Math.max(.1,-f.z),p=Math.hypot(f.x,f.y,f.z),g=.5*h*p*p,v=Math.atan2(-f.y,Math.max(1.5,y));i.aoaDeg=Ie(Te(v*Br,-45,45));const S=(t.flapSteps&&t.flapSteps[i.flapsIndex]||0)/35,w=Math.max(0,i.position.y-(t.gearHeight||2)-l),b=w<18?Math.pow(1-w/18,1.5):0,x=(16.5+S*2.5)*Le;let M=t.cl0+S*.45+t.clAlpha*v,A=!1;if(Math.abs(v)>x){const jt=Math.abs(v)-x;M=Math.sign(v)*Math.max(.25,t.clMax-jt*3.1),A=!0}M=Te(M,-t.clMax,t.clMax+S*.42),M*=1+.24*b,!i.onGround&&p*Rn<t.stallKts*(1-S*.16)&&(A=!0),i.stalling=A;const T=1/(Math.PI*.82*(t.aspectRatio||6)),P=t.retractableGear?i.gearDeploy*.018:0,F=t.cd0+T*M*M*(1-.22*b)+S*.045+P+(i.airbrake?.095:0),N=t.wingArea||25,z=g*N*M,I=g*N*F,H=!!(t.hasAfterburner&&(r||i.throttle>.86));i.afterburnerActive=H;const L=H?t.afterburnerMult||1.65:1,B=Math.max(.32,Math.pow(h/1.225,t.hasAfterburner?.58:.72)),O=t.maxThrustN*i.throttle*L*B,q=-f.x*g*N*.015,Q=z*Math.cos(v)+I*Math.sin(v),it=-O+I*Math.cos(v)-z*Math.sin(v),yt=ri(q,Q,it,i.quaternion),V=1/t.mass;let ht=yt.x*V,pt=yt.y*V-Di,At=yt.z*V;const st=ri(0,0,-1,i.quaternion),Lt=Math.hypot(d,u,m),oe=i.onGround?1.8:2.25;Lt>8&&(ht+=(st.x*Lt-d)*oe*.35,At+=(st.z*Lt-m)*oe*.35),i.velocity.x+=ht*a,i.velocity.y+=pt*a,i.velocity.z+=At*a;const It=(t.maxKts||220)/Rn,Bt=Math.hypot(i.velocity.x,i.velocity.y,i.velocity.z);if(Bt>It){const jt=It/Bt;i.velocity.x*=jt,i.velocity.y*=jt,i.velocity.z*=jt}const Ht=zs(i.quaternion);let $=0,at=0,et=0,ft=0,rt=0,Ct=0;if(i.onGround){const jt=p*Rn,dt=Te((jt-t.stallKts*.6)/Math.max(12,t.stallKts*.35),.05,1);$=-e*t.pitchRate*Le*dt,i.flightAssist&&i.throttle>.75&&jt>t.stallKts*1.1&&e<=.05&&Ht.pitchDeg<10.5&&($+=.18),at=0;const be=Te(p/12,0,1);et=-(s+n*.75)*(36*Le)*be,ft=0}else{const jt=Te(p/(t.stallKts/Rn*.9),.25,1);if(ft=-Math.sin(Ht.rollDeg*Le)*(Di/Math.max(22,p))*.92,$=-e*t.pitchRate*Le*jt+(A?-.32:0),i.flightAssist&&$>0){w<55&&Ht.pitchDeg>13.5&&($*=Math.max(0,(17.5-Ht.pitchDeg)/4));const dt=v/x;dt>.8&&($*=Math.max(0,(.96-dt)/.16))}at=-n*t.rollRate*Le*jt,et=-s*t.yawRate*Le*jt,rt=Math.abs(n)<.04&&(i.flightAssist||t.id!=="fighter")?Ht.rollDeg*Le*(i.flightAssist?.55:.35):0,!A&&!i.autopilot&&i.flightAssist&&Math.abs(e)<.04&&(w<65&&i.throttle>.78&&p*Rn>t.stallKts*.95?Ct=(10-Ht.pitchDeg)*Le*.55:Ct=-Ht.pitchDeg*Le*.14)}const ut=kn(1,0,0,($+Ct)*a),zt=kn(0,0,1,(at+rt)*a),Vt=kn(0,1,0,et*a),Kt=kn(0,1,0,ft*a),k={x:0,y:0,z:0,w:1},Se={x:0,y:0,z:0,w:1},Jt={x:0,y:0,z:0,w:1};ei(Kt,i.quaternion,k),ei(k,Vt,Se),ei(Se,ut,Jt),ei(Jt,zt,i.quaternion),ha(i.quaternion),i.angularVelocity.p=$,i.angularVelocity.q=at,i.angularVelocity.r=et}class Uv{constructor(){this.ctx=null,this.master=null,this.muted=!1,this.initialized=!1,this.aircraftId="fighter",this.lastBeepTime=0,this.engineOsc1=null,this.engineOsc2=null,this.engineOsc3=null,this.engineGain=null,this.propLfo=null,this.propLfoGain=null,this.canopyFilter=null,this.noiseFilter=null,this.noiseGain=null,this.jetLowFilter=null,this.jetLowGain=null,this.airFilter=null,this.airGain=null,this.sprayFilter=null,this.sprayGain=null,this.abOsc=null,this.abGain=null,this.musicEnabled=!0,this.musicMode="adrenaline",this.musicStarted=!1,this._atcSpeaking=!1,this._lastPaused=!1,this._gpwsCooldown={},this.resetCallouts()}resetCallouts(){this._passed500=!1,this._passed100=!1,this._passed50=!1}unlock(){var e;if(this.initialized){((e=this.ctx)==null?void 0:e.state)==="suspended"&&this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(t)try{this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.24,this.master.connect(this.ctx.destination),this.canopyFilter=this.ctx.createBiquadFilter(),this.canopyFilter.type="lowpass",this.canopyFilter.frequency.value=14e3,this.canopyFilter.Q.value=.45,this.canopyFilter.connect(this.master);const n=this.ctx.sampleRate*2,s=this.ctx.createBuffer(1,n,this.ctx.sampleRate),r=s.getChannelData(0);for(let m=0;m<n;m++)r[m]=Math.random()*2-1;const a=this.ctx.createBufferSource();a.buffer=s,a.loop=!0,this.noiseFilter=this.ctx.createBiquadFilter(),this.noiseFilter.type="bandpass",this.noiseFilter.frequency.value=380,this.noiseFilter.Q.value=.8,this.noiseGain=this.ctx.createGain(),this.noiseGain.gain.value=0,a.connect(this.noiseFilter),this.noiseFilter.connect(this.noiseGain),this.noiseGain.connect(this.canopyFilter),a.start();const o=this.ctx.createBufferSource();o.buffer=s,o.loop=!0,this.jetLowFilter=this.ctx.createBiquadFilter(),this.jetLowFilter.type="lowpass",this.jetLowFilter.frequency.value=150,this.jetLowGain=this.ctx.createGain(),this.jetLowGain.gain.value=0,o.connect(this.jetLowFilter),this.jetLowFilter.connect(this.jetLowGain),this.jetLowGain.connect(this.canopyFilter),o.start();const l=this.ctx.createBufferSource();l.buffer=s,l.loop=!0,this.airFilter=this.ctx.createBiquadFilter(),this.airFilter.type="bandpass",this.airFilter.frequency.value=920,this.airFilter.Q.value=.7,this.airGain=this.ctx.createGain(),this.airGain.gain.value=0,l.connect(this.airFilter),this.airFilter.connect(this.airGain),this.airGain.connect(this.canopyFilter),l.start();const c=this.ctx.createBufferSource();c.buffer=s,c.loop=!0,this.sprayFilter=this.ctx.createBiquadFilter(),this.sprayFilter.type="bandpass",this.sprayFilter.frequency.value=2600,this.sprayFilter.Q.value=.6,this.sprayGain=this.ctx.createGain(),this.sprayGain.gain.value=0,c.connect(this.sprayFilter),this.sprayFilter.connect(this.sprayGain),this.sprayGain.connect(this.canopyFilter),c.start(),this.engineOsc1=this.ctx.createOscillator(),this.engineOsc2=this.ctx.createOscillator(),this.engineOsc3=this.ctx.createOscillator(),this.engineGain=this.ctx.createGain(),this.engineGain.gain.value=0;const h=this.ctx.createGain();h.gain.value=.35;const d=this.ctx.createBiquadFilter();d.type="lowpass",d.frequency.value=1100,this.engineOsc1.connect(d),this.engineOsc2.connect(d),this.engineOsc3.connect(h),h.connect(d),d.connect(this.engineGain),this.engineGain.connect(this.canopyFilter),this.engineOsc1.start(),this.engineOsc2.start(),this.engineOsc3.start(),this.propLfo=this.ctx.createOscillator(),this.propLfo.type="sine",this.propLfo.frequency.value=26,this.propLfoGain=this.ctx.createGain(),this.propLfoGain.gain.value=0,this.propLfo.connect(this.propLfoGain),this.propLfoGain.connect(this.engineGain.gain),this.propLfo.start(),this.abOsc=this.ctx.createOscillator(),this.abOsc.type="sawtooth",this.abOsc.frequency.value=54;const u=this.ctx.createBiquadFilter();u.type="lowpass",u.frequency.value=140,this.abGain=this.ctx.createGain(),this.abGain.gain.value=0,this.abOsc.connect(u),u.connect(this.abGain),this.abGain.connect(this.canopyFilter),this.abOsc.start(),this.initialized=!0,this.setAircraft(this.aircraftId)}catch{this.initialized=!1}}setAircraft(t){this.aircraftId=t,this.initialized&&(t==="drone"?(this.engineOsc1.type="triangle",this.engineOsc2.type="sawtooth",this.engineOsc3.type="sine"):t==="cropduster"||t==="bushplane"?(this.engineOsc1.type="sawtooth",this.engineOsc2.type="triangle",this.engineOsc3.type="triangle"):(this.engineOsc1.type="sine",this.engineOsc2.type="triangle",this.engineOsc3.type="sine"))}setMuted(t){this.muted=t,this.master&&this.ctx&&this.master.gain.setTargetAtTime(t?0:.24,this.ctx.currentTime,.04),this._syncMusicVolume()}toggleMute(){return this.setMuted(!this.muted),this.muted}setMusicForAircraft(t){const e=t==="drone"||t==="fighter"?"adrenaline":"scenic";this.musicMode!==e&&(this.musicMode=e,this._synthStep=0,this.musicStarted&&this.musicEnabled&&!this.muted&&this._playMusicTrack(e))}startMusic(){this.musicStarted=!0,this.musicEnabled&&!this.muted&&this._playMusicTrack(this.musicMode||"adrenaline")}toggleMusic(){return this.musicEnabled=!this.musicEnabled,this.musicEnabled?this.musicStarted&&!this.muted&&this._playMusicTrack(this.musicMode||"adrenaline"):(this._activeMusicEl&&this._activeMusicEl.pause(),this._stopSynthMusic()),this.musicEnabled}_playMusicTrack(t){if(!(typeof window>"u")){this._startSynthMusic();return}}_startSynthMusic(){!this.initialized||!this.ctx||!this.musicEnabled||this.muted||this._lastPaused||(this.musicGain||(this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=.09,this.musicGain.connect(this.master)),this._syncMusicVolume(!1),!this._synthTimer&&(this._synthStep=this._synthStep||0,this._stepSynthMusic(),this._synthTimer=setInterval(()=>this._stepSynthMusic(),500)))}_stopSynthMusic(){this._synthTimer&&(clearInterval(this._synthTimer),this._synthTimer=null)}_stepSynthMusic(){if(!this.initialized||!this.ctx||!this.musicGain||!this.musicEnabled||this.muted||this._lastPaused)return;const t=this.ctx.currentTime,e=this._synthStep||0;if(this._synthStep=e+1,this.musicMode==="adrenaline"){const n=[55,55,65.41,73.42],s=[220,329.63,440,392,261.63,329.63,523.25,392],r=n[Math.floor(e/4)%n.length],a=this.ctx.createOscillator(),o=this.ctx.createBiquadFilter(),l=this.ctx.createGain();a.type="sawtooth",a.frequency.setValueAtTime(r,t),o.type="lowpass",o.frequency.setValueAtTime(280,t),o.frequency.exponentialRampToValueAtTime(110,t+.42),l.gain.setValueAtTime(.001,t),l.gain.linearRampToValueAtTime(.32,t+.03),l.gain.exponentialRampToValueAtTime(.001,t+.45),a.connect(o),o.connect(l),l.connect(this.musicGain),a.start(t),a.stop(t+.48);const c=s[e%s.length],h=this.ctx.createOscillator(),d=this.ctx.createGain();h.type="triangle",h.frequency.setValueAtTime(c,t),d.gain.setValueAtTime(.001,t),d.gain.linearRampToValueAtTime(.11,t+.02),d.gain.exponentialRampToValueAtTime(.001,t+.38),h.connect(d),d.connect(this.musicGain),h.start(t),h.stop(t+.42)}else if(e%4===0){const n=[[146.83,220,277.18,329.63],[123.47,185,220,293.66],[98,146.83,185,246.94],[110,164.81,220,277.18]],s=n[Math.floor(e/4)%n.length];for(const r of s)for(const a of[-4,4]){const o=this.ctx.createOscillator(),l=this.ctx.createBiquadFilter(),c=this.ctx.createGain();o.type=a<0?"sine":"triangle",o.frequency.setValueAtTime(r,t),o.detune.setValueAtTime(a,t),l.type="lowpass",l.frequency.value=a<0?580:460,c.gain.setValueAtTime(.001,t),c.gain.linearRampToValueAtTime(a<0?.085:.045,t+.65),c.gain.exponentialRampToValueAtTime(.001,t+2.55),o.connect(l),l.connect(c),c.connect(this.musicGain),o.start(t),o.stop(t+2.65)}}}_syncMusicVolume(t=!0){var r,a;const e=this._atcSpeaking,n=this.muted||!this.musicEnabled||this._lastPaused;if(this.musicGain&&this.ctx){const o=n?0:e?.035:.095;this.musicGain.gain.setTargetAtTime(o,this.ctx.currentTime,.08),n?this._stopSynthMusic():t&&this.musicStarted&&!this._synthTimer&&this._startSynthMusic()}if(!this._activeMusicEl)return;const s=n?0:e?.08:.22;try{this._activeMusicEl.volume=s,s===0&&!this._activeMusicEl.paused&&(this.muted||!this.musicEnabled)?this._activeMusicEl.pause():s>0&&this._activeMusicEl.paused&&this.musicStarted&&((a=(r=this._activeMusicEl).play)==null||a.call(r).catch(()=>{}))}catch{}}playAtc(t){var r,a;if(!t||this.muted||typeof window>"u"||typeof Audio>"u")return;const e=Date.now();if(this._lastAtcMs=this._lastAtcMs||0,e-this._lastAtcMs<4e3)return;this._lastAtcMs=e;const n=`./ai-assets/audio/atc-${t}.mp3`;if(this._atcEls=this._atcEls||{},!this._atcEls[t]){const o=new Audio(n);o.preload="none",o.volume=.58,o.addEventListener("error",()=>{o.dataset.failed="1"}),o.addEventListener("ended",()=>{this._atcSpeaking=!1,this._syncMusicVolume()}),this._atcEls[t]=o}const s=this._atcEls[t];if(((r=s.dataset)==null?void 0:r.failed)!=="1")try{s.currentTime=0,this._atcSpeaking=!0,this._syncMusicVolume();const o=(a=s.play)==null?void 0:a.call(s);o&&typeof o.catch=="function"&&o.catch(()=>{this._atcSpeaking=!1,this._syncMusicVolume()})}catch{this._atcSpeaking=!1,this._syncMusicVolume()}}playGpws(t){var r,a;if(!t||this.muted||typeof window>"u")return;const e=Date.now();if(this._gpwsCooldown=this._gpwsCooldown||{},e-(this._gpwsCooldown[t]||0)<3500)return;if(this._gpwsCooldown[t]=e,typeof Audio>"u"){this.playChime(t==="pullup"?880:t==="gear"?520:620,.16);return}const n=`./ai-assets/audio/gpws-${t}.mp3`;if(this._gpwsEls=this._gpwsEls||{},!this._gpwsEls[t]){const o=new Audio(n);o.preload="none",o.volume=.78,o.addEventListener("error",()=>{o.dataset.failed="1"}),o.addEventListener("ended",()=>{this._atcSpeaking=!1,this._syncMusicVolume()}),this._gpwsEls[t]=o}const s=this._gpwsEls[t];if(((r=s.dataset)==null?void 0:r.failed)==="1"){this.playChime(t==="pullup"?880:t==="gear"?520:620,.16);return}try{s.currentTime=0,this._atcSpeaking=!0,this._syncMusicVolume();const o=(a=s.play)==null?void 0:a.call(s);o&&typeof o.catch=="function"&&o.catch(()=>{this._atcSpeaking=!1,this._syncMusicVolume(),this.playChime(t==="pullup"?880:t==="gear"?520:620,.16)})}catch{this._atcSpeaking=!1,this._syncMusicVolume(),this.playChime(t==="pullup"?880:t==="gear"?520:620,.16)}}playTouchdownScreech(t=180){if(!this.initialized||this.muted||!this.ctx)return;const e=this.ctx.currentTime,n=Math.max(.45,Math.min(1.25,Math.abs(t||180)/280)),s=this.ctx.createOscillator(),r=this.ctx.createBiquadFilter(),a=this.ctx.createGain();s.type="sawtooth",s.frequency.setValueAtTime(1720,e),s.frequency.exponentialRampToValueAtTime(980,e+.24),r.type="bandpass",r.frequency.value=1400,r.Q.value=3.2,a.gain.setValueAtTime(.001,e),a.gain.linearRampToValueAtTime(.18*n,e+.02),a.gain.exponentialRampToValueAtTime(.001,e+.28),s.connect(r),r.connect(a),a.connect(this.master),s.start(e),s.stop(e+.3);const o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(82,e),o.frequency.exponentialRampToValueAtTime(38,e+.19),l.gain.setValueAtTime(.001,e),l.gain.linearRampToValueAtTime(.42*n,e+.015),l.gain.exponentialRampToValueAtTime(.001,e+.22),o.connect(l),l.connect(this.master),o.start(e),o.stop(e+.24)}playFlapsServo(){if(!this.initialized||this.muted||!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createBiquadFilter(),s=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(210,t),e.frequency.linearRampToValueAtTime(265,t+.18),e.frequency.linearRampToValueAtTime(220,t+.4),n.type="bandpass",n.frequency.value=520,n.Q.value=1.6,s.gain.setValueAtTime(.001,t),s.gain.linearRampToValueAtTime(.09,t+.04),s.gain.exponentialRampToValueAtTime(.001,t+.42),e.connect(n),n.connect(s),s.connect(this.canopyFilter||this.master),e.start(t),e.stop(t+.44)}playChime(t=720,e=.22){if(!this.initialized||this.muted)return;const n=this.ctx.currentTime,s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(t,n),s.frequency.exponentialRampToValueAtTime(t*1.45,n+e),r.gain.setValueAtTime(.001,n),r.gain.linearRampToValueAtTime(.32,n+.02),r.gain.exponentialRampToValueAtTime(.001,n+e),s.connect(r),r.connect(this.master),s.start(n),s.stop(n+e+.04)}playSonicBoom(){if(!this.initialized||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="triangle",e.frequency.setValueAtTime(140,t),e.frequency.exponentialRampToValueAtTime(34,t+.55),n.gain.setValueAtTime(.85,t),n.gain.exponentialRampToValueAtTime(.001,t+.6),e.connect(n),n.connect(this.master),e.start(t),e.stop(t+.62)}playThunder(){if(!this.initialized||this.muted)return;const t=this.ctx.currentTime,e=Math.floor(this.ctx.sampleRate*1.8),n=this.ctx.createBuffer(1,e,this.ctx.sampleRate),s=n.getChannelData(0);for(let l=0;l<e;l++)s[l]=Math.random()*2-1;const r=this.ctx.createBufferSource();r.buffer=n;const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(190,t),a.frequency.exponentialRampToValueAtTime(55,t+1.6);const o=this.ctx.createGain();o.gain.setValueAtTime(.001,t),o.gain.linearRampToValueAtTime(.75,t+.08),o.gain.exponentialRampToValueAtTime(.001,t+1.75),r.connect(a),a.connect(o),o.connect(this.master),r.start(t),r.stop(t+1.8)}playGearMotor(t=!0){if(!this.initialized||this.muted)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sawtooth",n.frequency.setValueAtTime(t?180:240,e),n.frequency.linearRampToValueAtTime(t?135:295,e+.6);const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.value=480,s.gain.setValueAtTime(.001,e),s.gain.linearRampToValueAtTime(.16,e+.06),s.gain.exponentialRampToValueAtTime(.001,e+.68),n.connect(r),r.connect(s),s.connect(this.canopyFilter||this.master),n.start(e),n.stop(e+.72)}playAutopilotTone(t=!0){this.playChime(t?580:420,.14),setTimeout(()=>this.playChime(t?870:310,.14),120)}update(t,e,n=!1,s="clear",r={}){var y,p,g,v,_,S,w,b,x,M,A,T,P,F,N,z,I,H,L,B,O,q,Q,it,yt,V,ht,pt,At,st,Lt,oe,It,Bt,Ht,$,at,et,ft,rt,Ct;if(this._lastPaused!==n&&(this._lastPaused=n,this._syncMusicVolume()),!this.initialized||!this.ctx)return;const a=this.ctx.currentTime;if(n||t.crashed||this.muted){(y=this.engineGain)==null||y.gain.setTargetAtTime(0,a,.06),(p=this.noiseGain)==null||p.gain.setTargetAtTime(0,a,.06),(g=this.jetLowGain)==null||g.gain.setTargetAtTime(0,a,.06),(v=this.airGain)==null||v.gain.setTargetAtTime(0,a,.06),(_=this.sprayGain)==null||_.gain.setTargetAtTime(0,a,.06),(S=this.abGain)==null||S.gain.setTargetAtTime(0,a,.06),(w=this.propLfoGain)==null||w.gain.setTargetAtTime(0,a,.06);return}const o=!!(r!=null&&r.isCockpit);(b=this.canopyFilter)==null||b.frequency.setTargetAtTime(o?2400:14e3,a,.08);const l=Math.max(0,Math.min(1,t.throttle)),c=Math.max(0,t.airspeedKts||0),h=r!=null&&r.inputState?Math.min(1,Math.hypot(r.inputState.pitch||0,r.inputState.roll||0)):0;if(e.type==="multicopter"){const ut=148+l*255+Math.min(140,c*1.6)+h*42;(x=this.engineOsc1)==null||x.frequency.setTargetAtTime(ut,a,.04),(M=this.engineOsc2)==null||M.frequency.setTargetAtTime(ut*1.49,a,.04),(A=this.engineOsc3)==null||A.frequency.setTargetAtTime(ut*2.38,a,.04),(T=this.engineGain)==null||T.gain.setTargetAtTime(.08+l*.14+h*.04,a,.05),(P=this.propLfoGain)==null||P.gain.setTargetAtTime(0,a,.05),(F=this.noiseFilter)==null||F.frequency.setTargetAtTime(560+l*620,a,.06),(N=this.noiseGain)==null||N.gain.setTargetAtTime(.04+l*.08,a,.06),(z=this.jetLowGain)==null||z.gain.setTargetAtTime(0,a,.06),(I=this.abGain)==null||I.gain.setTargetAtTime(0,a,.05)}else if(e.id==="cropduster"||e.id==="bushplane"){const zt=(e.id==="cropduster"?68:54)+l*94+c*.25;(H=this.engineOsc1)==null||H.frequency.setTargetAtTime(zt,a,.06),(L=this.engineOsc2)==null||L.frequency.setTargetAtTime(zt*2.02,a,.06),(B=this.engineOsc3)==null||B.frequency.setTargetAtTime(zt*3.01,a,.06),(O=this.engineGain)==null||O.gain.setTargetAtTime(.13+l*.15,a,.06),(q=this.propLfo)==null||q.frequency.setTargetAtTime(16+l*28,a,.08),(Q=this.propLfoGain)==null||Q.gain.setTargetAtTime(.032+l*.028,a,.08),(it=this.noiseFilter)==null||it.frequency.setTargetAtTime(280+l*320,a,.08),(yt=this.noiseGain)==null||yt.gain.setTargetAtTime(.08+l*.13,a,.08),(V=this.jetLowGain)==null||V.gain.setTargetAtTime(.04+l*.06,a,.08),(ht=this.abGain)==null||ht.gain.setTargetAtTime(0,a,.05)}else{const ut=310+l*580;(pt=this.engineOsc1)==null||pt.frequency.setTargetAtTime(ut,a,.08),(At=this.engineOsc2)==null||At.frequency.setTargetAtTime(ut*1.24,a,.08),(st=this.engineOsc3)==null||st.frequency.setTargetAtTime(ut*2.15,a,.08),(Lt=this.engineGain)==null||Lt.gain.setTargetAtTime(.06+l*.09,a,.06),(oe=this.propLfoGain)==null||oe.gain.setTargetAtTime(0,a,.05),(It=this.noiseFilter)==null||It.frequency.setTargetAtTime(240+l*560+c*.4,a,.08),(Bt=this.noiseGain)==null||Bt.gain.setTargetAtTime(.15+l*.3,a,.08),(Ht=this.jetLowFilter)==null||Ht.frequency.setTargetAtTime(110+l*140,a,.08),($=this.jetLowGain)==null||$.gain.setTargetAtTime(.1+l*.28+(t.afterburnerActive?.16:0),a,.08),(at=this.abGain)==null||at.gain.setTargetAtTime(t.afterburnerActive?.34:0,a,.08)}const d=Math.min(1,c/Math.max(120,e.maxSpeedKts||240)),u=d*d*(o?.11:.16);(et=this.airFilter)==null||et.frequency.setTargetAtTime(520+d*1450,a,.08),(ft=this.airGain)==null||ft.gain.setTargetAtTime(u,a,.08);const m=!!(e.hasSpray&&t.spraying&&t.hopperPct>0),f=s==="storm"?.2:s==="rain"?.12:0;if((rt=this.sprayFilter)==null||rt.frequency.setTargetAtTime(m?2600:1800,a,.08),(Ct=this.sprayGain)==null||Ct.gain.setTargetAtTime(Math.max(m?.18:0,f),a,.08),e.type==="fixed-wing"&&!t.onGround){const ut=t.altitudeAGL||0,zt=t.verticalSpeedFpm||0;ut>220?this.resetCallouts():zt<-120&&(!this._passed500&&ut<=152&&ut>90?(this._passed500=!0,this.playGpws("500")):!this._passed100&&ut<=32&&ut>16?(this._passed100=!0,this.playGpws("100")):!this._passed50&&ut<=16&&ut>2&&(this._passed50=!0,this.playGpws("flare")))}t.terrainWarning?this.playGpws("pullup"):t.stalling?this.playGpws("stall"):t.gearWarning&&this.playGpws("gear")}dispose(){if(this._stopSynthMusic(),this._musicEls){for(const t of Object.values(this._musicEls))try{t.pause()}catch{}this._musicEls=null}if(this._atcEls){for(const t of Object.values(this._atcEls))try{t.pause()}catch{}this._atcEls=null}if(this._gpwsEls){for(const t of Object.values(this._gpwsEls))try{t.pause()}catch{}this._gpwsEls=null}this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null)}}const Qa=3.28084,Ov={0:"N",90:"E",180:"S",270:"W",360:"N"};class zv{constructor(t){hi(this,"_onResize",()=>this.resize());this.canvas=document.createElement("canvas"),this.canvas.className="hud-canvas",t.appendChild(this.canvas),this.ctx=this.canvas.getContext("2d"),this.visible=!0,this.resize(),window.addEventListener("resize",this._onResize)}resize(){const t=Math.min(2,window.devicePixelRatio||1),e=window.innerWidth,n=window.innerHeight;this.canvas.width=Math.max(1,Math.floor(e*t)),this.canvas.height=Math.max(1,Math.floor(n*t)),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${n}px`,this.w=e,this.h=n,this.dpr=t}setVisible(t){this.visible=t,this.canvas.style.opacity=t?"1":"0"}render(t,e,n,s={}){var H;const r=this.ctx,a=this.w,o=this.h;if(r.setTransform(this.dpr,0,0,this.dpr,0,0),r.clearRect(0,0,a,o),!this.visible)return;const l=a<640,c=o<440,h=a*.5,d=c?o*.54:o*.48;if(e.id==="fighter"&&t.gLoad>6.4){const L=Math.min(.65,(t.gLoad-6.4)*.22),B=r.createRadialGradient(h,d,o*.2,h,d,Math.max(a,o)*.7);B.addColorStop(0,"rgba(0,0,0,0)"),B.addColorStop(1,`rgba(6,10,16,${L})`),r.fillStyle=B,r.fillRect(0,0,a,o)}const u=t.terrainWarning||t.stalling?"#ff7066":"#2ee59d";r.strokeStyle=u,r.fillStyle=u,r.lineWidth=l?1.4:1.75,r.shadowColor="rgba(0, 0, 0, 0.72)",r.shadowBlur=4,r.font=`600 ${l?10.5:12}px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace`,r.textBaseline="middle",r.save(),r.translate(h,d),r.beginPath();const m=c?76:l?86:145,f=c?58:m*.85;r.rect(-m,-f,m*2,f*2),r.clip();const y=-t.rollDeg*Math.PI/180,p=c?2.4:l?3:4.4;r.rotate(y);for(let L=-40;L<=40;L+=10){const B=(t.pitchDeg-L)*p;if(!(Math.abs(B)>f*1.15))if(L===0)r.beginPath(),r.moveTo(-m*.9,B),r.lineTo(-22,B),r.moveTo(22,B),r.lineTo(m*.9,B),r.stroke();else{const O=L>0?44:38;r.beginPath(),L<0&&r.setLineDash([5,4]),r.moveTo(-O,B),r.lineTo(-16,B),r.moveTo(16,B),r.lineTo(O,B),r.stroke(),r.setLineDash([]),r.textAlign="right",r.fillText(`${L}`,-O-4,B),r.textAlign="left",r.fillText(`${L}`,O+4,B)}}r.restore(),r.beginPath(),r.moveTo(h-24,d),r.lineTo(h-8,d),r.lineTo(h-4,d+5),r.moveTo(h+24,d),r.lineTo(h+8,d),r.lineTo(h+4,d+5),r.stroke(),r.beginPath(),r.arc(h,d,2,0,Math.PI*2),r.fill();const g=c?54:l?64:74,v=l?156:260,_=v/60;r.save(),r.beginPath(),r.rect(h-v*.5,g-18,v,34),r.clip();const S=t.headingDeg,w=Math.floor((S-35)/5)*5;r.textAlign="center";for(let L=w;L<=S+35;L+=5){const B=h+(L-S)*_,O=L%10===0;if(r.beginPath(),r.moveTo(B,g+(O?4:8)),r.lineTo(B,g+13),r.stroke(),L%30===0){const q=(L%360+360)%360,Q=Ov[q]||String(q).padStart(3,"0");r.fillText(Q,B,g-5)}}r.restore(),r.fillStyle="rgba(11, 17, 24, 0.72)",r.fillRect(h-24,g+15,48,19),r.strokeRect(h-24,g+15,48,19),r.fillStyle=u,r.textAlign="center",r.fillText(`${Math.round(S).toString().padStart(3,"0")}°`,h,g+25);const b=l?68:76,x=l?h-Math.min(92,a*.24):h-172,M=Math.max(8,x-b);this._drawReadoutBox(r,M,d-15,b,30,`${Math.round(t.airspeedKts)}`,"KTS","right",u),r.textAlign="right",t.mach>=.4&&r.fillText(`M ${t.mach.toFixed(2)}`,M+b,d+28),r.fillText(`THR ${Math.round(t.throttle*100)}%`,M+b,d+(t.mach>=.4?44:28)),t.afterburnerActive?(r.fillStyle="#ff9944",r.fillText("AFTERBURNER",M+b,d-28),r.fillStyle=u):t.airbrake&&(r.fillStyle="#f4c430",r.fillText("AIRBRAKE",M+b,d-28),r.fillStyle=u);const A=l?Math.min(a-b-8,h+Math.min(92,a*.24)):h+172,T=Math.round(t.altitudeMSL*Qa),P=Math.round(t.altitudeAGL*Qa);this._drawReadoutBox(r,A,d-15,b,30,`${T}`,"FT","left",u),r.textAlign="left",r.fillText(`AGL ${P}`,A,d+28);const F=t.verticalSpeedFpm>=0?"+":"";r.fillText(`${F}${Math.round(t.verticalSpeedFpm)} FPM`,A,d+44),r.fillText(`${t.gLoad.toFixed(1)} G`,A,d-28);const N=s.isReplay?o-86:c?o-72:o-(l?268:62),z=[];if(t.autopilot&&z.push(`AP · ${Math.round(t.apTargetAlt*Qa)} FT · ${Math.round(t.apTargetHdg).toString().padStart(3,"0")}°`),e.retractableGear&&z.push(t.gearDown?"GEAR DN":"GEAR UP"),t.onRunway&&z.push("ON RWY"),e.hasSpray){const L=t.altitudeAGL>=3&&t.altitudeAGL<=42;z.push(`${t.spraying?"SPRAY ON":"SPRAY OFF"} · ${Math.round(t.hopperPct)}% · ${t.acresSprayed.toFixed(1)} AC${L?" · OPTIMAL":""}`)}else e.type==="multicopter"?z.push(`${t.droneHoverMode?"GPS HOVER":"FPV ACRO"}`):(H=e.flapSteps)!=null&&H.length&&!t.autopilot&&z.push(`FLAPS ${e.flapSteps[t.flapsIndex]||0}°`);let I=z.join(" · ");if(n){const L=n.elapsedSec.toFixed(1);I=n.completed?`RINGS COMPLETE · ${L}s`:`RING ${n.current+1}/${n.total} · ${L}s`}if(I&&!(s.isCockpit&&e.cockpitStyle!=="drone")){r.font=`600 ${l?10:11.5}px "JetBrains Mono", ui-monospace, monospace`;const L=r.measureText(I).width+20;r.fillStyle="rgba(11, 17, 24, 0.72)",r.fillRect(h-L*.5,N-12,L,24),r.strokeRect(h-L*.5,N-12,L,24),r.fillStyle=t.autopilot||e.hasSpray&&t.spraying?"#2ee59d":"#e8f1f5",r.textAlign="center",r.fillText(I,h,N)}if(t.terrainWarning||t.stalling||t.gearWarning){const L=t.terrainWarning?"TERRAIN — PULL UP":t.gearWarning?"DEPLOY GEAR (G)":"STALL WARNING";if(Math.floor(performance.now()/220)%2===0){r.font=`700 ${l?13:16.5}px "JetBrains Mono", ui-monospace, monospace`;const O=r.measureText(L).width+28;r.fillStyle="rgba(140, 22, 18, 0.85)",r.fillRect(h-O*.5,d-66,O,32),r.strokeStyle="#ff7066",r.strokeRect(h-O*.5,d-66,O,32),r.fillStyle="#fff1ef",r.textAlign="center",r.fillText(L,h,d-50)}}else if(t.onGround&&e.type==="fixed-wing"&&!s.isReplay){let L="";if(t.throttle<.2&&t.airspeedKts<12?L="RUNWAY READY · HOLD SHIFT / THROTTLE TO TAKE OFF":t.throttle>=.45&&t.airspeedKts>=e.stallKts*.8?L=`ROTATE · ${s.invertPitch?"S / ↓":"W / ↑"}`:t.throttle<.15&&t.airspeedKts>18&&(L="ROLLOUT · HOLD B TO BRAKE"),L){r.font=`600 ${l?10.5:12}px "JetBrains Mono", ui-monospace, monospace`;const B=r.measureText(L).width+26;r.fillStyle="rgba(10, 24, 34, 0.78)",r.fillRect(h-B*.5,d-66,B,26),r.strokeStyle="#2ee59d",r.strokeRect(h-B*.5,d-66,B,26),r.fillStyle="#e8fff6",r.textAlign="center",r.fillText(L,h,d-53)}}}_drawReadoutBox(t,e,n,s,r,a,o,l,c){t.fillStyle="rgba(11, 17, 24, 0.72)",t.fillRect(e,n,s,r),t.strokeStyle=c,t.strokeRect(e,n,s,r),t.fillStyle=c,t.font='700 13.5px "JetBrains Mono", ui-monospace, monospace',t.textAlign=l==="right"?"right":"left",t.fillText(a,l==="right"?e+s-7:e+7,n+r*.5),t.font='600 9px "JetBrains Mono", ui-monospace, monospace',t.fillStyle="rgba(232, 241, 245, 0.72)",t.textAlign=l==="right"?"left":"right",t.fillText(o,l==="right"?e+5:e+s-5,n+r*.5)}dispose(){window.removeEventListener("resize",this._onResize),this.canvas.remove()}}class Bv{constructor(t,e){this.wrap=document.createElement("button"),this.wrap.type="button",this.wrap.className="minimap-widget",this.wrap.title="Open interactive world map (M)",this.wrap.setAttribute("aria-label","Open interactive world map"),this.canvas=document.createElement("canvas"),this.canvas.width=240,this.canvas.height=240,this.wrap.appendChild(this.canvas),this.coordsLabel=document.createElement("div"),this.coordsLabel.className="minimap-coords",this.wrap.appendChild(this.coordsLabel),this.wrap.addEventListener("click",n=>{n.stopPropagation(),e&&e()}),t.appendChild(this.wrap),this.ctx=this.canvas.getContext("2d"),this.tileCache=new Map,this.trail=[],this.lastTrailTime=0,this.style="satellite",this.zoom=11}setStyle(t){this.style!==t&&(this.style=t,this.tileCache.clear())}clearTrail(){this.trail=[]}_getTileImage(t,e,n){const s=Math.pow(2,t);if(n<0||n>=s)return null;const r=(e%s+s)%s,a=`${this.style}/${t}/${r}/${n}`;let o=this.tileCache.get(a);if(o)return o.loaded?o.img:null;const l=new Image;if(l.crossOrigin="anonymous",o={img:l,loaded:!1},this.tileCache.set(a,o),l.onload=()=>{o.loaded=!0},l.src=ml(this.style==="topo"?"topo":"satellite",t,r,n),this.tileCache.size>48){const c=this.tileCache.keys().next().value;this.tileCache.delete(c)}return null}update(t,e,n,s=performance.now()){s-this.lastTrailTime>900&&(this.lastTrailTime=s,this.trail.push({lat:t,lon:e}),this.trail.length>80&&this.trail.shift());const r=this.ctx,a=this.canvas.width,o=a*.5,l=128;r.fillStyle="#0f1722",r.fillRect(0,0,a,a);const c=hs(t,e,this.zoom);for(let h=-1;h<=1;h++)for(let d=-1;d<=1;d++){const u=this._getTileImage(this.zoom,c.tx+d,c.ty+h);if(!u)continue;const m=o+(d-c.u)*l,f=o+(h-c.v)*l;r.drawImage(u,m,f,l,l)}if(this.trail.length>1){r.beginPath(),r.strokeStyle="#f4c430",r.lineWidth=2.4;for(let h=0;h<this.trail.length;h++){const d=hs(this.trail[h].lat,this.trail[h].lon,this.zoom),u=o+(d.tx+d.u-(c.tx+c.u))*l,m=o+(d.ty+d.v-(c.ty+c.v))*l;h===0?r.moveTo(u,m):r.lineTo(u,m)}r.stroke()}r.save(),r.translate(o,o),r.rotate(n*Math.PI/180),r.fillStyle="#2ee59d",r.strokeStyle="#0b1118",r.lineWidth=2.5,r.beginPath(),r.moveTo(0,-11),r.lineTo(8,9),r.lineTo(0,4),r.lineTo(-8,9),r.closePath(),r.fill(),r.stroke(),r.restore(),this.coordsLabel.textContent=Dx(t,e)}dispose(){this.wrap.remove()}}class kv{constructor(t,e){this.onSelectLocation=e,this.visible=!1,this.centerLat=36.0998,this.centerLon=-112.1125,this.zoom=5,this.dragging=!1,this.dragMoved=!1,this.lastX=0,this.lastY=0,this.tileCache=new Map,this.backdrop=document.createElement("div"),this.backdrop.className="modal-backdrop hidden",this.backdrop.innerHTML=`
      <div class="modal-card map-modal-card">
        <div class="modal-header">
          <div>
            <h2>Global Flight Map</h2>
            <p class="muted">Drag to pan, zoom in/out, or click anywhere on Earth to teleport there</p>
          </div>
          <div class="map-header-actions">
            <button type="button" class="btn-ghost" data-zoom="-1">−</button>
            <span class="map-zoom-label">Z5</span>
            <button type="button" class="btn-ghost" data-zoom="1">+</button>
            <button type="button" class="btn-ghost" data-close>Close</button>
          </div>
        </div>
        <canvas class="world-map-canvas" width="900" height="520"></canvas>
      </div>
    `,t.appendChild(this.backdrop),this.canvas=this.backdrop.querySelector(".world-map-canvas"),this.ctx=this.canvas.getContext("2d"),this.zoomLabel=this.backdrop.querySelector(".map-zoom-label"),this.backdrop.querySelector("[data-close]").addEventListener("click",()=>this.hide()),this.backdrop.querySelectorAll("[data-zoom]").forEach(n=>{n.addEventListener("click",()=>{this.zoom=Math.max(2,Math.min(13,this.zoom+Number(n.dataset.zoom))),this.zoomLabel.textContent=`Z${this.zoom}`,this.draw()})}),this.canvas.addEventListener("pointerdown",n=>{this.dragging=!0,this.dragMoved=!1,this.lastX=n.clientX,this.lastY=n.clientY,this.canvas.setPointerCapture(n.pointerId)}),this.canvas.addEventListener("pointermove",n=>{if(!this.dragging)return;const s=n.clientX-this.lastX,r=n.clientY-this.lastY;Math.hypot(s,r)>3&&(this.dragMoved=!0),this.lastX=n.clientX,this.lastY=n.clientY;const a=this.canvas.getBoundingClientRect(),o=this.canvas.width/a.width,l=256,c=Math.pow(2,this.zoom),h=hs(this.centerLat,this.centerLon,this.zoom),d=h.tx+h.u-s*o/l,u=Math.max(.1,Math.min(c-.1,h.ty+h.v-r*o/l));this.centerLon=(d/c*360-180+540)%360-180;const m=Math.PI-2*Math.PI*u/c;this.centerLat=Math.max(-80,Math.min(80,180/Math.PI*Math.atan(.5*(Math.exp(m)-Math.exp(-m))))),this.draw()}),this.canvas.addEventListener("pointerup",n=>{if(this.dragging&&(this.dragging=!1,!this.dragMoved)){const s=this.canvas.getBoundingClientRect(),r=(n.clientX-s.left)/s.width*this.canvas.width,a=(n.clientY-s.top)/s.height*this.canvas.height,o=256,l=Math.pow(2,this.zoom),c=hs(this.centerLat,this.centerLon,this.zoom),h=c.tx+c.u+(r-this.canvas.width*.5)/o,d=Math.max(.05,Math.min(l-.05,c.ty+c.v+(a-this.canvas.height*.5)/o)),u=(h/l*360-180+540)%360-180,m=Math.PI-2*Math.PI*d/l,f=Math.max(-80,Math.min(80,180/Math.PI*Math.atan(.5*(Math.exp(m)-Math.exp(-m)))));this.hide(),this.onSelectLocation&&this.onSelectLocation(f,u)}}),this.backdrop.addEventListener("click",n=>{n.target===this.backdrop&&this.hide()})}show(t,e){this.centerLat=t,this.centerLon=e,this.visible=!0,this.zoomLabel.textContent=`Z${this.zoom}`,this.backdrop.classList.remove("hidden"),this.draw()}hide(){this.visible=!1,this.backdrop.classList.add("hidden")}_getTile(t,e,n){const s=Math.pow(2,t);if(n<0||n>=s)return null;const r=(e%s+s)%s,a=`${t}/${r}/${n}`;let o=this.tileCache.get(a);if(o)return o.loaded?o.img:null;const l=new Image;return l.crossOrigin="anonymous",o={img:l,loaded:!1},this.tileCache.set(a,o),l.onload=()=>{o.loaded=!0,this.visible&&this.draw()},l.src=ml("satellite",t,r,n),null}draw(){const t=this.ctx,e=this.canvas.width,n=this.canvas.height,s=256;t.fillStyle="#0d1520",t.fillRect(0,0,e,n);const r=hs(this.centerLat,this.centerLon,this.zoom),a=Math.ceil(e/s)+2,o=Math.ceil(n/s)+2,l=-Math.floor(a/2),c=-Math.floor(o/2);for(let h=c;h<=c+o;h++)for(let d=l;d<=l+a;d++){const u=this._getTile(this.zoom,r.tx+d,r.ty+h),m=e*.5+(d-r.u)*s,f=n*.5+(h-r.v)*s;u&&t.drawImage(u,m,f,s,s)}t.strokeStyle="#2ee59d",t.lineWidth=1.5,t.beginPath(),t.moveTo(e*.5-12,n*.5),t.lineTo(e*.5+12,n*.5),t.moveTo(e*.5,n*.5-12),t.lineTo(e*.5,n*.5+12),t.stroke()}dispose(){this.backdrop.remove()}}class Gv{constructor(t={}){hi(this,"_onKeyDown",t=>{var n,s,r,a,o,l,c,h,d,u,m,f,y,p,g,v,_,S,w,b,x,M;if(this._isTyping(t))return;const e=t.code;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e)&&t.preventDefault(),this.keys.add(e),!t.repeat&&(e==="Space"&&((s=(n=this.callbacks).onPrimaryAction)==null||s.call(n)),e==="KeyG"&&((a=(r=this.callbacks).onGear)==null||a.call(r)),e==="KeyF"&&((l=(o=this.callbacks).onFlaps)==null||l.call(o)),e==="KeyT"&&((h=(c=this.callbacks).onAutopilot)==null||h.call(c)),e==="KeyR"&&((u=(d=this.callbacks).onReplay)==null||u.call(d)),e==="KeyK"&&((f=(m=this.callbacks).onToggleControlsOverlay)==null||f.call(m)),e==="KeyC"&&((p=(y=this.callbacks).onCycleCamera)==null||p.call(y)),e==="KeyM"&&((v=(g=this.callbacks).onToggleMap)==null||v.call(g)),e==="KeyH"&&((S=(_=this.callbacks).onToggleHud)==null||S.call(_)),e==="KeyP"&&((b=(w=this.callbacks).onTogglePause)==null||b.call(w)),e==="KeyL"&&((M=(x=this.callbacks).onReset)==null||M.call(x)))});hi(this,"_onKeyUp",t=>{this.keys.delete(t.code)});hi(this,"_onBlur",()=>{this.keys.clear()});hi(this,"_onGyro",t=>{if(!this.gyroEnabled||t.beta==null||t.gamma==null)return;const e=window.innerWidth>window.innerHeight,n=e?t.gamma:t.beta,s=e?-t.beta:t.gamma;(this.gyroBaseBeta==null||this.gyroBaseGamma==null)&&(this.gyroBaseBeta=n,this.gyroBaseGamma=s);const r=(n-this.gyroBaseBeta)/26,a=(s-this.gyroBaseGamma)/26;this.gyroPitch=Math.max(-1,Math.min(1,Math.abs(r)<.06?0:r)),this.gyroRoll=Math.max(-1,Math.min(1,Math.abs(a)<.06?0:a))});this.callbacks=t,this.keys=new Set,this.invertPitch=!1,this.touchInput={pitch:0,roll:0,yaw:0,throttleTarget:null,airbrake:!1,boost:!1},this.gyroEnabled=!1,this.gyroBaseBeta=null,this.gyroBaseGamma=null,this.gyroPitch=0,this.gyroRoll=0,window.addEventListener("keydown",this._onKeyDown,{passive:!1}),window.addEventListener("keyup",this._onKeyUp),window.addEventListener("blur",this._onBlur),window.addEventListener("deviceorientation",this._onGyro)}_isTyping(t){var n;const e=(n=t.target)==null?void 0:n.tagName;return e==="INPUT"||e==="TEXTAREA"||e==="SELECT"}async enableGyro(){return typeof DeviceOrientationEvent<"u"&&typeof DeviceOrientationEvent.requestPermission=="function"&&await DeviceOrientationEvent.requestPermission()!=="granted"?!1:(this.gyroEnabled=!0,this.gyroBaseBeta=null,this.gyroBaseGamma=null,!0)}disableGyro(){this.gyroEnabled=!1,this.gyroPitch=0,this.gyroRoll=0,this.gyroBaseBeta=null,this.gyroBaseGamma=null}poll(t){var h,d;let e=0,n=0,s=0,r=0;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(e-=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(e+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(n-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(n+=1),this.keys.has("KeyQ")&&(s-=1),this.keys.has("KeyE")&&(s+=1),(this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.keys.has("Equal"))&&(r+=1),(this.keys.has("ControlLeft")||this.keys.has("ControlRight")||this.keys.has("Minus"))&&(r-=1),e+=this.touchInput.pitch,n+=this.touchInput.roll,s+=this.touchInput.yaw,this.gyroEnabled&&(e+=this.gyroPitch,n+=this.gyroRoll);const a=navigator.getGamepads?navigator.getGamepads():[],o=a==null?void 0:a[0];if(o){const u=m=>Math.abs(m)<.1?0:m;n+=u(o.axes[0]||0),e+=u(o.axes[1]||0),s+=u(o.axes[2]||0),(h=o.buttons[7])!=null&&h.pressed&&(r+=1),(d=o.buttons[6])!=null&&d.pressed&&(r-=1)}this.invertPitch&&(e=-e);const l=this.keys.has("KeyB")||this.touchInput.airbrake,c=this.touchInput.boost||t==="fixed-wing"&&this.keys.has("Space");return{pitch:Math.max(-1,Math.min(1,e)),roll:Math.max(-1,Math.min(1,n)),yaw:Math.max(-1,Math.min(1,s)),throttleDelta:r,throttleTarget:this.touchInput.throttleTarget,airbrake:l,boost:c}}clearTouchThrottle(){this.touchInput.throttleTarget=null}dispose(){window.removeEventListener("keydown",this._onKeyDown),window.removeEventListener("keyup",this._onKeyUp),window.removeEventListener("blur",this._onBlur),window.removeEventListener("deviceorientation",this._onGyro)}}class Hv{constructor(t,e,n={}){this.inputManager=e,this.callbacks=n,this.visible=!1,this.aircraftType="fixed-wing",this.primaryLabel="AFTERBURNER",this.primaryActive=!1,this.root=document.createElement("div"),this.root.className="touch-controls hidden",this.root.innerHTML=`
      <div class="touch-left-zone">
        <div class="throttle-rail" data-zone="throttle">
          <div class="rail-tick rail-max">MAX</div>
          <div class="rail-tick rail-mid">50</div>
          <div class="rail-tick rail-idle">IDLE</div>
          <div class="throttle-fill"></div>
          <div class="throttle-thumb"></div>
        </div>
        <div class="yaw-rocker" data-zone="yaw">
          <button type="button" class="yaw-btn" data-yaw="-1" aria-label="Yaw Left">◀</button>
          <span class="yaw-label">RUD</span>
          <button type="button" class="yaw-btn" data-yaw="1" aria-label="Yaw Right">▶</button>
        </div>
        <div class="mode2-stick hidden" data-zone="left-stick">
          <div class="stick-ring">
            <div class="stick-crosshair"></div>
            <div class="stick-knob" data-knob="left"></div>
          </div>
          <span class="stick-caption">THR / YAW</span>
        </div>
      </div>

      <div class="touch-action-cluster">
        <button type="button" class="touch-pill primary-action" data-act="primary">ACTION</button>
        <button type="button" class="touch-pill" data-act="ap">AP</button>
        <button type="button" class="touch-pill" data-act="gear">GEAR</button>
        <button type="button" class="touch-pill" data-act="gyro">GYRO</button>
        <button type="button" class="touch-pill" data-act="brake">BRK</button>
        <button type="button" class="touch-pill" data-act="cam">CAM</button>
      </div>

      <div class="touch-right-zone" data-zone="stick">
        <div class="stick-ring">
          <div class="stick-crosshair"></div>
          <div class="stick-knob" data-knob="right"></div>
        </div>
        <span class="stick-caption">PITCH / ROLL</span>
      </div>
    `,t.appendChild(this.root),this.throttleRail=this.root.querySelector('[data-zone="throttle"]'),this.throttleFill=this.root.querySelector(".throttle-fill"),this.throttleThumb=this.root.querySelector(".throttle-thumb"),this.yawRocker=this.root.querySelector('[data-zone="yaw"]'),this.leftStick=this.root.querySelector('[data-zone="left-stick"]'),this.leftKnob=this.root.querySelector('[data-knob="left"]'),this.rightZone=this.root.querySelector('[data-zone="stick"]'),this.rightKnob=this.root.querySelector('[data-knob="right"]'),this.primaryBtn=this.root.querySelector('[data-act="primary"]'),this.apBtn=this.root.querySelector('[data-act="ap"]'),this.gearBtn=this.root.querySelector('[data-act="gear"]'),this.gyroBtn=this.root.querySelector('[data-act="gyro"]'),this.brakeBtn=this.root.querySelector('[data-act="brake"]'),this.camBtn=this.root.querySelector('[data-act="cam"]'),this.throttleVal=.62,this.rightPtr=null,this.rightCenter={x:0,y:0},this.leftPtr=null,this.leftCenter={x:0,y:0},this.throttlePtr=null,this._bindEvents()}_bindEvents(){const t=c=>{const h=this.throttleRail.getBoundingClientRect(),d=1-Math.max(0,Math.min(1,(c-h.top)/h.height));this.setThrottleVisual(d),this.inputManager.touchInput.throttleTarget=d};this.throttleRail.addEventListener("pointerdown",c=>{c.preventDefault(),this.throttlePtr=c.pointerId,this.throttleRail.setPointerCapture(c.pointerId),t(c.clientY)}),this.throttleRail.addEventListener("pointermove",c=>{c.pointerId===this.throttlePtr&&(c.preventDefault(),t(c.clientY))});const e=c=>{c.pointerId===this.throttlePtr&&(this.throttlePtr=null)};this.throttleRail.addEventListener("pointerup",e),this.throttleRail.addEventListener("pointercancel",e),this.yawRocker.querySelectorAll(".yaw-btn").forEach(c=>{const h=Number(c.dataset.yaw);c.addEventListener("pointerdown",u=>{u.preventDefault(),c.setPointerCapture(u.pointerId),this.inputManager.touchInput.yaw=h,c.classList.add("active")});const d=()=>{this.inputManager.touchInput.yaw=0,c.classList.remove("active")};c.addEventListener("pointerup",d),c.addEventListener("pointercancel",d)});const n=46,s=c=>c*c*c*.22+c*.78;this.leftStick.addEventListener("pointerdown",c=>{c.preventDefault(),this.leftPtr=c.pointerId,this.leftStick.setPointerCapture(c.pointerId);const h=this.leftStick.querySelector(".stick-ring").getBoundingClientRect();this.leftCenter={x:h.left+h.width/2,y:h.top+h.height/2},this._moveLeftStick(c.clientX,c.clientY,n)}),this.leftStick.addEventListener("pointermove",c=>{c.pointerId===this.leftPtr&&(c.preventDefault(),this._moveLeftStick(c.clientX,c.clientY,n))});const r=c=>{c.pointerId===this.leftPtr&&(this.leftPtr=null,this.leftKnob.style.transform="translate(0px, 0px)",this.inputManager.touchInput.yaw=0,this.aircraftType==="multicopter"&&(this.inputManager.touchInput.throttleTarget=.5))};this.leftStick.addEventListener("pointerup",r),this.leftStick.addEventListener("pointercancel",r),this.rightZone.addEventListener("pointerdown",c=>{c.preventDefault(),this.rightPtr=c.pointerId,this.rightZone.setPointerCapture(c.pointerId);const h=this.rightZone.querySelector(".stick-ring").getBoundingClientRect();this.rightCenter={x:h.left+h.width/2,y:h.top+h.height/2},this._moveRightStick(c.clientX,c.clientY,n,s)}),this.rightZone.addEventListener("pointermove",c=>{c.pointerId===this.rightPtr&&(c.preventDefault(),this._moveRightStick(c.clientX,c.clientY,n,s))});const a=c=>{c.pointerId===this.rightPtr&&(this.rightPtr=null,this.rightKnob.style.transform="translate(0px, 0px)",this.inputManager.touchInput.pitch=0,this.inputManager.touchInput.roll=0)};this.rightZone.addEventListener("pointerup",a),this.rightZone.addEventListener("pointercancel",a),this.primaryBtn.addEventListener("pointerdown",c=>{var h,d;c.preventDefault(),(d=(h=this.callbacks).onPrimaryAction)==null||d.call(h),this.aircraftType==="fixed-wing"&&this.primaryLabel==="AFTERBURNER"&&(this.inputManager.touchInput.boost=!0,this.primaryBtn.classList.add("active"))});const o=()=>{this.primaryLabel==="AFTERBURNER"&&(this.inputManager.touchInput.boost=!1,this.primaryBtn.classList.remove("active"))};this.primaryBtn.addEventListener("pointerup",o),this.primaryBtn.addEventListener("pointercancel",o),this.gyroBtn.addEventListener("click",async()=>{var c,h;if(this.inputManager.gyroEnabled)this.inputManager.disableGyro(),this.gyroBtn.classList.remove("active");else{const d=await this.inputManager.enableGyro();this.gyroBtn.classList.toggle("active",d),d||(h=(c=this.callbacks).onStatus)==null||h.call(c,"Gyro permission unavailable on this device.")}}),this.brakeBtn.addEventListener("pointerdown",c=>{c.preventDefault(),this.brakeBtn.setPointerCapture(c.pointerId),this.inputManager.touchInput.airbrake=!0,this.brakeBtn.classList.add("active")});const l=()=>{this.inputManager.touchInput.airbrake=!1,this.brakeBtn.classList.remove("active")};this.brakeBtn.addEventListener("pointerup",l),this.brakeBtn.addEventListener("pointercancel",l),this.apBtn.addEventListener("click",()=>{var c,h;return(h=(c=this.callbacks).onAutopilot)==null?void 0:h.call(c)}),this.gearBtn.addEventListener("click",()=>{var c,h;return(h=(c=this.callbacks).onGear)==null?void 0:h.call(c)}),this.camBtn.addEventListener("click",()=>{var c,h;return(h=(c=this.callbacks).onCycleCamera)==null?void 0:h.call(c)})}_moveLeftStick(t,e,n){let s=t-this.leftCenter.x,r=e-this.leftCenter.y;const a=Math.hypot(s,r);a>n&&(s=s/a*n,r=r/a*n),this.leftKnob.style.transform=`translate(${s}px, ${r}px)`,this.inputManager.touchInput.yaw=s/n,this.inputManager.touchInput.throttleTarget=.5-r/n*.5}_moveRightStick(t,e,n,s){let r=t-this.rightCenter.x,a=e-this.rightCenter.y;const o=Math.hypot(r,a);o>n&&(r=r/o*n,a=a/o*n),this.rightKnob.style.transform=`translate(${r}px, ${a}px)`,this.inputManager.touchInput.roll=s(r/n),this.inputManager.touchInput.pitch=s(a/n)}setThrottleVisual(t){this.throttleVal=Math.max(0,Math.min(1,t));const e=this.throttleVal*100;this.throttleFill.style.height=`${e}%`,this.throttleThumb.style.bottom=`calc(${e}% - 12px)`}syncState(t,e){this.apBtn.classList.toggle("active",!!t.autopilot),this.gearBtn.classList.toggle("hidden",!e.retractableGear),e.retractableGear&&(this.gearBtn.classList.toggle("active",!!t.gearDown),this.gearBtn.textContent=t.gearDown?"GDN":"GUP")}configureForAircraft(t,e){this.aircraftType=t.type;const n=t.type==="multicopter";this.throttleRail.classList.toggle("hidden",n),this.yawRocker.classList.toggle("hidden",n),this.leftStick.classList.toggle("hidden",!n);const s=this.rightZone.querySelector(".stick-caption"),r=this.leftStick.querySelector(".stick-caption");r&&(r.textContent=n?"ALT / YAW":"THR / YAW"),s&&(s.textContent=n&&e.droneHoverMode?"FWD / STRAFE":"PITCH / ROLL"),t.hasSpray?(this.primaryLabel="SPRAY",this.primaryBtn.textContent=e.spraying?"SPRAY ON":"SPRAY",this.primaryBtn.classList.toggle("active",!!e.spraying)):n?(this.primaryLabel="MODE",this.primaryBtn.textContent=e.droneHoverMode?"ACRO":"HOVER",this.primaryBtn.classList.toggle("active",!e.droneHoverMode)):t.hasAfterburner?(this.primaryLabel="AFTERBURNER",this.primaryBtn.textContent="BST",this.primaryBtn.classList.remove("active")):(this.primaryLabel="FLAPS",this.primaryBtn.textContent="FLP",this.primaryBtn.classList.remove("active")),this.syncState(e,t),this.setThrottleVisual(e.throttle)}setVisible(t){this.visible=t,this.root.classList.toggle("hidden",!t)}dispose(){this.root.remove()}}const Vv={callsign:"Fresno APP",freq:"119.60",brief:"High density altitude and turbulent canyon winds create severe mountain flying hazards.",tip:"Maintain at least two thousand feet above terrain."},Wv={callsign:"SFO Tower",freq:"120.50",brief:"Closely spaced parallel visual approaches in use; maintain precise lateral runway alignment.",tip:"Monitor wake turbulence behind heavy departures."},Xv={callsign:"Aspen Tower",freq:"118.85",brief:"Steep approach angle requires aggressive descent planning and strictly visual go-around vigilance.",tip:"No missed approach procedure for runway 33."},qv={callsign:"JFK Tower",freq:"119.10",brief:"Execute the Canarsie visual approach carefully, tracking lead-in lighting to short final.",tip:"Bank smoothly onto final over Canarsie."},Yv={callsign:"New York TWR",freq:"123.07",brief:"Comply strictly with Hudson River Special Flight Rules Area speed and altitude limits.",tip:"Turn on all exterior lights continuously."},$v={"grand-canyon":{callsign:"Grand Canyon TWR",freq:"119.00",brief:"Adhere strictly to Special Flight Rules Area corridors and minimum flight altitudes.",tip:"Watch for severe downdrafts near canyon rims."},"iowa-farmlands":{callsign:"Des Moines APP",freq:"125.70",brief:"Expect low-level wind shear and unmarked crop duster traffic over flat terrain.",tip:"Monitor CTAF frequencies for unseen agricultural traffic."},"swiss-alps":{callsign:"Sion Information",freq:"126.82",brief:"Extreme terrain and rapidly shifting alpine weather require strict visual reference.",tip:"Always maintain an escape route down valleys."},"sf-bay":{callsign:"NorCal APP",freq:"135.65",brief:"Navigate complex Bravo airspace corridors while maintaining vigil over dense Bay traffic.",tip:"Stay clear of active Class B boundaries."},yosemite:Vv,"mount-fuji":{callsign:"Tokyo APP",freq:"119.10",brief:"Severe lee-wave turbulence and rotor clouds are common around the volcanic summit.",tip:"Avoid flying directly downwind of the peak."},"denver-front-range":{callsign:"Denver APP",freq:"128.25",brief:"Anticipate strong mountain waves and severe turbulence descending off the Continental Divide.",tip:"Expect sudden airspeed fluctuations on descent."},ksfo:Wv,kase:Xv,kjfk:qv,manhattan:Yv};class Kv{constructor(t,e){this.callbacks=e,this.selectedAircraft="fighter",this.selectedLocation=Li[0],this.startMode="airborne",this.searchAbort=null,this.toastTimer=null,this.sensitivity=Number(localStorage.getItem("aeroearth_sens")||1),Number.isFinite(this.sensitivity)||(this.sensitivity=1),this.controlsCardVisible=localStorage.getItem("aeroearth_keys_vis")!=="0",this.root=document.createElement("div"),this.root.className="ui-layer",t.appendChild(this.root),this._buildTopBar(),this._buildControlsCard(),this._buildReplayBar(),this._buildHangarModal(),this._buildFlyToModal(),this._buildEnvDrawer(),this._buildControlsModal(),this._buildCrashModal(),this._buildToast()}_buildTopBar(){this.topBar=document.createElement("header"),this.topBar.className="top-bar",this.topBar.innerHTML=`
      <div class="bar-group bar-left">
        <button type="button" class="chip chip-brand" data-cmd="hangar" title="Open Hangar">
          <span class="brand-mark">▲</span><span class="hide-xs"> AeroEarth</span>
        </button>
        <button type="button" class="chip" data-cmd="flyto" title="Fly Anywhere"><span class="hide-xs">Fly To</span><span class="show-xs">Fly</span></button>
      </div>
      <div class="bar-group bar-center">
        <button type="button" class="chip" data-cmd="cam" title="Cycle Camera (C)"><span class="hide-xs">Cam: </span><span data-cam-val>Chase</span></button>
        <button type="button" class="chip" data-cmd="layer" title="Switch Map Layer"><span class="hide-xs">Map: </span><span data-layer-val>Sat</span></button>
        <button type="button" class="chip" data-cmd="env" title="Weather, Autopilot & Settings">Env</button>
        <button type="button" class="chip ${this.controlsCardVisible?"chip-active":""}" data-cmd="keys" title="Toggle Controls Overlay (K)">Keys</button>
      </div>
      <div class="bar-group bar-right">
        <button type="button" class="chip" data-cmd="mute" aria-label="Toggle audio">Snd</button>
        <button type="button" class="chip" data-cmd="help" aria-label="Full controls guide">?</button>
      </div>
    `,this.root.appendChild(this.topBar),this.camValEl=this.topBar.querySelector("[data-cam-val]"),this.layerValEl=this.topBar.querySelector("[data-layer-val]"),this.muteBtn=this.topBar.querySelector('[data-cmd="mute"]'),this.keysBtn=this.topBar.querySelector('[data-cmd="keys"]'),this.topBar.querySelector('[data-cmd="hangar"]').addEventListener("click",t=>{var e;(e=t.currentTarget)==null||e.blur(),this.showHangar()}),this.topBar.querySelector('[data-cmd="flyto"]').addEventListener("click",t=>{var e;(e=t.currentTarget)==null||e.blur(),this.showFlyTo()}),this.topBar.querySelector('[data-cmd="cam"]').addEventListener("click",t=>{var e,n,s;(e=t.currentTarget)==null||e.blur(),(s=(n=this.callbacks).onCycleCamera)==null||s.call(n)}),this.topBar.querySelector('[data-cmd="layer"]').addEventListener("click",t=>{var e,n,s;(e=t.currentTarget)==null||e.blur(),(s=(n=this.callbacks).onCycleLayer)==null||s.call(n)}),this.topBar.querySelector('[data-cmd="env"]').addEventListener("click",t=>{var e;(e=t.currentTarget)==null||e.blur(),this.toggleEnvDrawer()}),this.topBar.querySelector('[data-cmd="keys"]').addEventListener("click",t=>{var e;(e=t.currentTarget)==null||e.blur(),this.toggleControlsCard()}),this.topBar.querySelector('[data-cmd="mute"]').addEventListener("click",t=>{var n,s,r;(n=t.currentTarget)==null||n.blur();const e=(r=(s=this.callbacks).onToggleMute)==null?void 0:r.call(s);this.muteBtn.textContent=e?"Off":"Snd"}),this.topBar.querySelector('[data-cmd="help"]').addEventListener("click",t=>{var e;(e=t.currentTarget)==null||e.blur(),this.showControls()})}_buildControlsCard(){this.controlsCard=document.createElement("aside"),this.controlsCard.className="controls-card hidden",this.controlsCard.setAttribute("aria-label","Flight controls quick reference"),this.root.appendChild(this.controlsCard),this.updateControlsCard(null,!1)}updateControlsCard(t,e=!1){var r;if(!this.controlsCard)return;const n=t!=null&&t.hasSpray?"Spray On/Off":(t==null?void 0:t.type)==="multicopter"?"Hover / Acro":t!=null&&t.hasAfterburner?"Afterburner":"Flaps",s=t!=null&&t.retractableGear?"<li><kbd>G</kbd> Landing Gear</li>":"";e?this.controlsCard.innerHTML=`
        <div class="cc-head">
          <strong>Controls</strong>
          <button type="button" class="cc-close" data-cc-hide aria-label="Hide controls">✕</button>
        </div>
        <ul class="cc-list">
          <li><strong>Right Stick:</strong> Pitch &amp; Roll</li>
          <li><strong>Left:</strong> ${(t==null?void 0:t.type)==="multicopter"?"Throttle / Yaw":"Throttle + Rudder"}</li>
          <li><strong>Pills:</strong> ${n} · AP · Gear · Gyro</li>
          <li><strong>Map:</strong> Tap minimap to jump anywhere</li>
        </ul>
      `:this.controlsCard.innerHTML=`
        <div class="cc-head">
          <strong>Controls</strong>
          <button type="button" class="cc-close" data-cc-hide aria-label="Hide controls">Hide (K)</button>
        </div>
        <ul class="cc-list">
          <li><kbd>W/S</kbd> <kbd>↑/↓</kbd> Pitch · <kbd>A/D</kbd> <kbd>←/→</kbd> Roll</li>
          <li><kbd>Q/E</kbd> Yaw · <kbd>Shift/Ctrl</kbd> Throttle</li>
          <li><kbd>Space</kbd>${n==="Flaps"?"/<kbd>F</kbd> Flaps":` ${n} · <kbd>F</kbd> Flaps`}</li>
          ${s}
          <li><kbd>T</kbd> Autopilot · <kbd>B</kbd> Brake · <kbd>R</kbd> Replay</li>
          <li><kbd>C</kbd> Camera · <kbd>M</kbd> Map · <kbd>K</kbd> Keys</li>
        </ul>
      `,(r=this.controlsCard.querySelector("[data-cc-hide]"))==null||r.addEventListener("click",()=>{this.setControlsCardVisible(!1)})}setControlsCardVisible(t){var n;this.controlsCardVisible=!!t,localStorage.setItem("aeroearth_keys_vis",this.controlsCardVisible?"1":"0"),(n=this.keysBtn)==null||n.classList.toggle("chip-active",this.controlsCardVisible);const e=this.controlsCardVisible&&this.hangar.classList.contains("hidden");this.controlsCard.classList.toggle("hidden",!e)}toggleControlsCard(){return this.setControlsCardVisible(!this.controlsCardVisible),this.controlsCardVisible}_buildReplayBar(){this.replayBar=document.createElement("div"),this.replayBar.className="replay-bar hidden",this.replayBar.innerHTML=`
      <span class="replay-badge">REPLAY</span>
      <button type="button" class="btn-ghost btn-sm" data-r="play">Pause</button>
      <input type="range" class="replay-scrubber" min="0" max="1000" value="0" aria-label="Replay timeline" />
      <span class="replay-time" data-r="time">0.0s</span>
      <button type="button" class="btn-ghost btn-sm" data-r="speed">1x</button>
      <button type="button" class="btn-ghost btn-sm" data-r="angle">Flyby</button>
      <button type="button" class="btn-primary btn-sm" data-r="exit">Exit</button>
    `,this.root.appendChild(this.replayBar),this.rPlayBtn=this.replayBar.querySelector('[data-r="play"]'),this.rScrubber=this.replayBar.querySelector(".replay-scrubber"),this.rTimeEl=this.replayBar.querySelector('[data-r="time"]'),this.rSpeedBtn=this.replayBar.querySelector('[data-r="speed"]'),this.rAngleBtn=this.replayBar.querySelector('[data-r="angle"]');const t=[.5,1,2];let e=1;this.rPlayBtn.addEventListener("click",()=>{var s,r;const n=(r=(s=this.callbacks).onReplayTogglePlay)==null?void 0:r.call(s);this.rPlayBtn.textContent=n?"Pause":"Play"}),this.rScrubber.addEventListener("input",()=>{var n,s;(s=(n=this.callbacks).onReplaySeek)==null||s.call(n,Number(this.rScrubber.value)/1e3)}),this.rSpeedBtn.addEventListener("click",()=>{var n,s;e=(e+1)%t.length,this.rSpeedBtn.textContent=`${t[e]}x`,(s=(n=this.callbacks).onReplaySpeed)==null||s.call(n,t[e])}),this.rAngleBtn.addEventListener("click",()=>{var s,r;const n=(r=(s=this.callbacks).onReplayCycleAngle)==null?void 0:r.call(s);n&&(this.rAngleBtn.textContent=n)}),this.replayBar.querySelector('[data-r="exit"]').addEventListener("click",()=>{var n,s;this.hideReplayBar(),(s=(n=this.callbacks).onReplayExit)==null||s.call(n)})}showReplayBar(t="Flyby"){this.rPlayBtn.textContent="Pause",this.rAngleBtn.textContent=t,this.replayBar.classList.remove("hidden")}hideReplayBar(){this.replayBar.classList.add("hidden")}updateReplayBar(t,e,n){this.replayBar.classList.contains("hidden")||(this.rScrubber.value=String(Math.round(t*1e3)),this.rTimeEl.textContent=`${(t*e).toFixed(1)}s`,this.rPlayBtn.textContent=n?"Pause":"Play")}_buildHangarModal(){this.hangar=document.createElement("div"),this.hangar.className="modal-backdrop",this.hangar.innerHTML=`
      <div class="hangar-sheet">
        <div class="hangar-head">
          <div>
            <h1>AeroEarth Flight Simulator</h1>
            <p class="muted">Real-world 3D terrain, OSM skylines, airports &amp; live cockpits</p>
          </div>
          <div class="hangar-cta-group">
            <div class="start-toggle" role="group" aria-label="Spawn mode">
              <button type="button" class="seg-btn active" data-spawn="airborne">Airborne</button>
              <button type="button" class="seg-btn" data-spawn="runway">Runway</button>
            </div>
            <button type="button" class="btn-primary launch-btn" data-launch>LAUNCH FLIGHT</button>
          </div>
        </div>

        <div class="hangar-grid">
          <section class="hangar-section">
            <h3>Select Aircraft</h3>
            <div class="card-list aircraft-list"></div>
          </section>

          <section class="hangar-section">
            <h3>Select Destination or Airport</h3>
            <form class="search-row" data-hangar-search>
              <input type="text" placeholder="Search city, mountain, or lat, lon..." aria-label="Search any place on Earth" />
              <button type="submit" class="btn-ghost">Go</button>
            </form>
            <div class="card-list location-list"></div>
            <div class="ai-brief-bar" data-ai-brief></div>
          </section>
        </div>

        <div class="hangar-foot">
          <span class="muted">Desktop: W/S Pitch · A/D Roll · Shift/Ctrl Throttle · T Autopilot · G Gear · R Replay · K Keys</span>
          <span class="muted">iPhone: Virtual Sticks + Gyro Tilt + AP/Gear Pills</span>
        </div>
      </div>
    `,this.root.appendChild(this.hangar),this.aircraftListEl=this.hangar.querySelector(".aircraft-list"),this.locationListEl=this.hangar.querySelector(".location-list"),this.aiBriefEl=this.hangar.querySelector("[data-ai-brief]"),this.hangar.querySelectorAll("[data-spawn]").forEach(n=>{n.addEventListener("click",()=>{this.startMode=n.dataset.spawn,this._syncSpawnButtons()})}),this.renderAircraftCards(),this.renderLocationCards(Li),this._updateBriefBar(),this.hangar.querySelector("[data-launch]").addEventListener("click",()=>{var n,s;this.hideHangar(),(s=(n=this.callbacks).onLaunch)==null||s.call(n,this.selectedAircraft,this.selectedLocation,this.startMode==="runway")});const t=this.hangar.querySelector("[data-hangar-search]"),e=t.querySelector("input");t.addEventListener("submit",n=>{n.preventDefault(),this._runSearch(e.value,this.locationListEl,!1)})}_syncSpawnButtons(){this.hangar.querySelectorAll("[data-spawn]").forEach(t=>{t.classList.toggle("active",t.dataset.spawn===this.startMode)})}_buildFlyToModal(){this.flyTo=document.createElement("div"),this.flyTo.className="modal-backdrop hidden",this.flyTo.innerHTML=`
      <div class="modal-card flyto-card">
        <div class="modal-header">
          <div>
            <h2>Fly Anywhere on Earth</h2>
            <p class="muted">Jump straight to any real-world airport, city, or GPS coordinates</p>
          </div>
          <button type="button" class="btn-ghost" data-close>Close</button>
        </div>
        <form class="search-row" data-fly-search>
          <input type="text" placeholder="Try: Machu Picchu, Bora Bora, or 40.706, -74.013" />
          <button type="submit" class="btn-primary">Search</button>
        </form>
        <div class="card-list flyto-list"></div>
      </div>
    `,this.root.appendChild(this.flyTo),this.flyToListEl=this.flyTo.querySelector(".flyto-list"),this.renderLocationCards(Li,this.flyToListEl,!0),this.flyTo.querySelector("[data-close]").addEventListener("click",()=>this.hideFlyTo()),this.flyTo.addEventListener("click",n=>{n.target===this.flyTo&&this.hideFlyTo()});const t=this.flyTo.querySelector("[data-fly-search]"),e=t.querySelector("input");t.addEventListener("submit",n=>{n.preventDefault(),this._runSearch(e.value,this.flyToListEl,!0)})}_buildEnvDrawer(){this.envDrawer=document.createElement("div"),this.envDrawer.className="env-drawer hidden";const t=Object.entries(hn).map(([d,u])=>`<button type="button" class="seg-btn ${d==="golden"?"active":""}" data-time="${d}">${u.label}</button>`).join("");this.envDrawer.innerHTML=`
      <div class="drawer-head">
        <strong>Environment, Weather &amp; Flight Assist</strong>
        <button type="button" class="btn-ghost btn-sm" data-close>Done</button>
      </div>
      <div class="drawer-row">
        <span class="drawer-label">Time of Day</span>
        <div class="seg-group">${t}</div>
      </div>
      <div class="drawer-row">
        <span class="drawer-label">Weather</span>
        <div class="seg-group">
          <button type="button" class="seg-btn active" data-weather="clear">Clear</button>
          <button type="button" class="seg-btn" data-weather="rain">Rain</button>
          <button type="button" class="seg-btn" data-weather="snow">Snow</button>
          <button type="button" class="seg-btn" data-weather="storm">Storm</button>
        </div>
      </div>
      <div class="drawer-row">
        <span class="drawer-label">Clouds &amp; Wind</span>
        <div class="seg-group">
          <button type="button" class="seg-btn" data-clouds="clear">Clear</button>
          <button type="button" class="seg-btn active" data-clouds="scattered">Scattered</button>
          <button type="button" class="seg-btn" data-clouds="overcast">Overcast</button>
          <button type="button" class="seg-btn active" data-wind="0">Calm</button>
          <button type="button" class="seg-btn" data-wind="12">12 KT</button>
        </div>
      </div>
      <div class="drawer-row">
        <span class="drawer-label">Control Sensitivity: <span data-sens-val>${this.sensitivity.toFixed(1)}×</span></span>
        <input type="range" class="drawer-slider" min="0.4" max="1.8" step="0.1" value="${this.sensitivity}" data-sens />
      </div>
      <div class="drawer-toggles">
        <button type="button" class="btn-ghost btn-sm active" data-toggle="assist">Assist: On</button>
        <button type="button" class="btn-ghost btn-sm" data-toggle="ap">Autopilot (T)</button>
        <button type="button" class="btn-ghost btn-sm" data-toggle="gear">Gear (G)</button>
        <button type="button" class="btn-ghost btn-sm" data-toggle="replay">Replay (R)</button>
        <button type="button" class="btn-ghost btn-sm active" data-toggle="osm">3D Cities: On</button>
        <button type="button" class="btn-ghost btn-sm" data-toggle="rings">Sky Rings</button>
        <button type="button" class="btn-ghost btn-sm" data-toggle="touch">Touch</button>
        <button type="button" class="btn-ghost btn-sm active" data-toggle="music">Music: On</button>
        <button type="button" class="btn-ghost btn-sm" data-toggle="invert">Invert Pitch</button>
        <button type="button" class="btn-ghost btn-sm" data-toggle="refill">Refill</button>
        <button type="button" class="btn-ghost btn-sm" data-toggle="reset">Reset</button>
      </div>
    `,this.root.appendChild(this.envDrawer),this.envDrawer.querySelector("[data-close]").addEventListener("click",()=>this.envDrawer.classList.add("hidden")),this.envDrawer.querySelectorAll("[data-time]").forEach(d=>{d.addEventListener("click",()=>{var u,m;this.envDrawer.querySelectorAll("[data-time]").forEach(f=>f.classList.remove("active")),d.classList.add("active"),(m=(u=this.callbacks).onTimePreset)==null||m.call(u,d.dataset.time)})}),this.envDrawer.querySelectorAll("[data-weather]").forEach(d=>{d.addEventListener("click",()=>{var u,m;this.envDrawer.querySelectorAll("[data-weather]").forEach(f=>f.classList.remove("active")),d.classList.add("active"),(m=(u=this.callbacks).onWeather)==null||m.call(u,d.dataset.weather)})}),this.envDrawer.querySelectorAll("[data-clouds]").forEach(d=>{d.addEventListener("click",()=>{var u,m;this.envDrawer.querySelectorAll("[data-clouds]").forEach(f=>f.classList.remove("active")),d.classList.add("active"),(m=(u=this.callbacks).onCloudDensity)==null||m.call(u,d.dataset.clouds)})}),this.envDrawer.querySelectorAll("[data-wind]").forEach(d=>{d.addEventListener("click",()=>{var u,m;this.envDrawer.querySelectorAll("[data-wind]").forEach(f=>f.classList.remove("active")),d.classList.add("active"),(m=(u=this.callbacks).onWindSpeed)==null||m.call(u,Number(d.dataset.wind))})});const e=this.envDrawer.querySelector("[data-sens]"),n=this.envDrawer.querySelector("[data-sens-val]");e.addEventListener("input",()=>{var d,u;this.sensitivity=Number(e.value),n.textContent=`${this.sensitivity.toFixed(1)}×`,localStorage.setItem("aeroearth_sens",String(this.sensitivity)),(u=(d=this.callbacks).onSensitivity)==null||u.call(d,this.sensitivity)});const s=this.envDrawer.querySelector('[data-toggle="assist"]');s.addEventListener("click",()=>{var u,m;const d=(m=(u=this.callbacks).onToggleAssist)==null?void 0:m.call(u);s.textContent=`Assist: ${d?"On":"Off"}`,s.classList.toggle("active",!!d)});const r=this.envDrawer.querySelector('[data-toggle="ap"]');r.addEventListener("click",()=>{var u,m;const d=(m=(u=this.callbacks).onAutopilot)==null?void 0:m.call(u);r.classList.toggle("active",!!d)}),this.envDrawer.querySelector('[data-toggle="gear"]').addEventListener("click",()=>{var d,u;(u=(d=this.callbacks).onGear)==null||u.call(d)}),this.envDrawer.querySelector('[data-toggle="replay"]').addEventListener("click",()=>{var d,u;this.envDrawer.classList.add("hidden"),(u=(d=this.callbacks).onReplay)==null||u.call(d)});const a=this.envDrawer.querySelector('[data-toggle="osm"]');a.addEventListener("click",()=>{var u,m;const d=(m=(u=this.callbacks).onToggleOsm)==null?void 0:m.call(u);a.textContent=`3D Cities: ${d?"On":"Off"}`,a.classList.toggle("active",!!d)});const o=this.envDrawer.querySelector('[data-toggle="rings"]');o.addEventListener("click",()=>{var u,m;const d=(m=(u=this.callbacks).onToggleRings)==null?void 0:m.call(u);o.textContent=d?"Clear Rings":"Sky Rings"});const l=this.envDrawer.querySelector('[data-toggle="touch"]');l.addEventListener("click",()=>{var u,m;const d=(m=(u=this.callbacks).onToggleTouch)==null?void 0:m.call(u);l.classList.toggle("active",!!d)});const c=this.envDrawer.querySelector('[data-toggle="music"]');c==null||c.addEventListener("click",()=>{var u,m;const d=(m=(u=this.callbacks).onToggleMusic)==null?void 0:m.call(u);c.textContent=`Music: ${d?"On":"Off"}`,c.classList.toggle("active",!!d)});const h=this.envDrawer.querySelector('[data-toggle="invert"]');h.addEventListener("click",()=>{var u,m;const d=(m=(u=this.callbacks).onToggleInvert)==null?void 0:m.call(u);h.textContent=`Invert: ${d?"On":"Off"}`}),this.envDrawer.querySelector('[data-toggle="refill"]').addEventListener("click",()=>{var d,u;(u=(d=this.callbacks).onRefill)==null||u.call(d),this.showToast("Hopper refilled to 100%")}),this.envDrawer.querySelector('[data-toggle="reset"]').addEventListener("click",()=>{var d,u;this.envDrawer.classList.add("hidden"),(u=(d=this.callbacks).onReset)==null||u.call(d)})}_buildControlsModal(){this.helpModal=document.createElement("div"),this.helpModal.className="modal-backdrop hidden",this.helpModal.innerHTML=`
      <div class="modal-card help-card">
        <div class="modal-header">
          <h2>Flight Controls</h2>
          <button type="button" class="btn-ghost" data-close>Close</button>
        </div>
        <div class="help-grid">
          <div>
            <h3>Desktop Keyboard &amp; Gamepad</h3>
            <ul class="help-list">
              <li><kbd>W</kbd>/<kbd>S</kbd> or <kbd>↑</kbd>/<kbd>↓</kbd> — Pitch</li>
              <li><kbd>A</kbd>/<kbd>D</kbd> or <kbd>←</kbd>/<kbd>→</kbd> — Roll / Bank</li>
              <li><kbd>Q</kbd>/<kbd>E</kbd> — Rudder Yaw</li>
              <li><kbd>Shift</kbd>/<kbd>=</kbd> &amp; <kbd>Ctrl</kbd>/<kbd>-</kbd> — Throttle</li>
              <li><kbd>Space</kbd> — Spray / Hover-Acro / Afterburner / Flaps</li>
              <li><kbd>G</kbd> — Landing Gear · <kbd>F</kbd> — Flaps · <kbd>B</kbd> — Airbrake / Brakes</li>
              <li><kbd>T</kbd> — Autopilot · <kbd>R</kbd> — Instant Replay · <kbd>K</kbd> — Controls Card</li>
              <li><kbd>C</kbd> — Camera (incl. 3D Cockpit) · <kbd>M</kbd> — World Map · <kbd>P</kbd> — Pause</li>
            </ul>
          </div>
          <div>
            <h3>iPhone &amp; Touch</h3>
            <ul class="help-list">
              <li><strong>Right Thumb:</strong> Virtual Pitch &amp; Roll stick</li>
              <li><strong>Left Thumb:</strong> Throttle + rudder rocker (fixed-wing) or Mode 2 stick (drone)</li>
              <li><strong>Action Pills:</strong> Spray/Acro/Boost, <strong>AP</strong>, <strong>Gear</strong>, <strong>Gyro</strong>, Brake &amp; Cam</li>
              <li><strong>Keys Button:</strong> Toggle compact floating controls card anytime</li>
            </ul>
          </div>
        </div>
      </div>
    `,this.root.appendChild(this.helpModal),this.helpModal.querySelector("[data-close]").addEventListener("click",()=>this.helpModal.classList.add("hidden")),this.helpModal.addEventListener("click",t=>{t.target===this.helpModal&&this.helpModal.classList.add("hidden")})}_buildCrashModal(){this.crashModal=document.createElement("div"),this.crashModal.className="modal-backdrop hidden",this.crashModal.innerHTML=`
      <div class="modal-card crash-card">
        <h2>Terrain / Gear Impact</h2>
        <p class="muted">Hard contact detected (or wheels up landing). Recover in midair or reset to spawn.</p>
        <div class="crash-actions">
          <button type="button" class="btn-primary" data-recover>Recover in Air</button>
          <button type="button" class="btn-ghost" data-reset>Reset to Spawn</button>
        </div>
      </div>
    `,this.root.appendChild(this.crashModal),this.crashModal.querySelector("[data-recover]").addEventListener("click",()=>{var t,e;this.hideCrash(),(e=(t=this.callbacks).onRecover)==null||e.call(t)}),this.crashModal.querySelector("[data-reset]").addEventListener("click",()=>{var t,e;this.hideCrash(),(e=(t=this.callbacks).onReset)==null||e.call(t)})}_buildToast(){this.toast=document.createElement("div"),this.toast.className="toast hidden",this.root.appendChild(this.toast)}getBriefingForLocation(t){return $v[t]||null}_updateBriefBar(){var e;if(!this.aiBriefEl)return;const t=this.getBriefingForLocation((e=this.selectedLocation)==null?void 0:e.id);if(!t){this.aiBriefEl.classList.add("hidden");return}this.aiBriefEl.classList.remove("hidden"),this.aiBriefEl.innerHTML=`
      <div class="ai-brief-head">
        <strong>${t.callsign}</strong>
        <span class="pick-tag">${t.freq} MHz</span>
      </div>
      <div>${t.brief}</div>
      <div class="ai-brief-tip">Tip: ${t.tip}</div>
    `}renderAircraftCards(){this.aircraftListEl.innerHTML=Kr.map(t=>`
      <button type="button" class="pick-card pick-card-media ${t.id===this.selectedAircraft?"selected":""}" data-aircraft="${t.id}">
        <img class="pick-thumb" src="./ai-assets/cards/${t.id}.webp" loading="lazy" alt="" onerror="this.remove()" />
        <div class="pick-body">
          <div class="pick-top">
            <strong>${t.name}</strong>
            <span class="pick-tag" style="color:${t.accent}">${t.role}</span>
          </div>
          <span class="pick-meta">${t.specs}</span>
        </div>
      </button>
    `).join(""),this.aircraftListEl.querySelectorAll("[data-aircraft]").forEach(t=>{t.addEventListener("click",()=>{this.selectedAircraft=t.dataset.aircraft,this.renderAircraftCards();const e=Kr.find(n=>n.id===this.selectedAircraft);if(e!=null&&e.defaultLocation){const n=Li.find(s=>s.id===e.defaultLocation);n&&(this.selectedLocation=n,this.startMode=n.onRunway?"runway":"airborne",this._syncSpawnButtons(),this.renderLocationCards(Li),this._updateBriefBar())}})})}renderLocationCards(t,e=this.locationListEl,n=!1){e.innerHTML=t.map(s=>{var r;return`
      <button type="button" class="pick-card ${s.id===((r=this.selectedLocation)==null?void 0:r.id)?"selected":""}" data-loc-id="${s.id}">
        <div class="pick-top">
          <strong>${s.name}</strong>
          <span class="pick-tag">${s.region}</span>
        </div>
        <span class="pick-meta">${s.tagline||`${s.lat.toFixed(3)}, ${s.lon.toFixed(3)}`}</span>
      </button>
    `}).join(""),e.querySelectorAll("[data-loc-id]").forEach(s=>{s.addEventListener("click",()=>{var a,o;const r=t.find(l=>l.id===s.dataset.locId);r&&(this.selectedLocation=r,n?(this.hideFlyTo(),(o=(a=this.callbacks).onTeleport)==null||o.call(a,r)):(this.startMode=r.onRunway?"runway":"airborne",this._syncSpawnButtons(),this.renderLocationCards(t,e,!1),this._updateBriefBar()))})})}async _runSearch(t,e,n){var s;if(!(t!=null&&t.trim())){this.renderLocationCards(Li,e,n);return}(s=this.searchAbort)==null||s.abort(),this.searchAbort=new AbortController,e.innerHTML='<div class="muted search-msg">Searching Earth…</div>';try{const r=await Nx(t,this.searchAbort.signal);if(r.length===0){e.innerHTML='<div class="muted search-msg">No matches found. Try a city name or lat, lon.</div>';return}this.renderLocationCards(r,e,n)}catch(r){if((r==null?void 0:r.name)==="AbortError")return;e.innerHTML='<div class="muted search-msg">Search offline — try GPS coordinates like 40.706, -74.013.</div>'}}showHangar(){var t,e;this.envDrawer.classList.add("hidden"),this.flyTo.classList.add("hidden"),this.controlsCard.classList.add("hidden"),this.hangar.classList.remove("hidden"),(e=(t=this.callbacks).onPauseChange)==null||e.call(t,!0)}hideHangar(){var t,e;this.hangar.classList.add("hidden"),this.controlsCardVisible&&this.controlsCard.classList.remove("hidden"),(e=(t=this.callbacks).onPauseChange)==null||e.call(t,!1)}showFlyTo(){this.envDrawer.classList.add("hidden"),this.flyTo.classList.remove("hidden")}hideFlyTo(){this.flyTo.classList.add("hidden")}toggleEnvDrawer(){this.envDrawer.classList.toggle("hidden")}showControls(){this.helpModal.classList.remove("hidden")}showCrash(){this.crashModal.classList.remove("hidden")}hideCrash(){this.crashModal.classList.add("hidden")}setCameraLabel(t){this.camValEl&&(this.camValEl.textContent=t)}setLayerLabel(t){this.layerValEl&&(this.layerValEl.textContent=t)}showToast(t){this.toast.textContent=t,this.toast.classList.remove("hidden"),clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>{this.toast.classList.add("hidden")},2400)}dispose(){clearTimeout(this.toastTimer),this.root.remove()}}const Zv={biomeType:"granite",snowLineM:3200,cliffTint:[.82,.84,.88],groundTint:[.92,.98,.88],rockColor:"#7a7d82",foliageTint:[.85,1.05,.8],hazeColor:"#b8c9d9",hazeScale:.7,detailStrength:.95,ambientSoundscape:"alpine_gust"},Jv={biomeType:"airport",snowLineM:9999,cliffTint:[.85,.85,.85],groundTint:[.95,.98,.92],rockColor:"#696969",foliageTint:[.9,1.05,.85],hazeColor:"#cbd5e1",hazeScale:.85,detailStrength:.75,ambientSoundscape:"coastal_breeze"},Qv={biomeType:"airport",snowLineM:2800,cliffTint:[.88,.85,.8],groundTint:[.95,1,.9],rockColor:"#635f5a",foliageTint:[.85,1.08,.82],hazeColor:"#c8d6e3",hazeScale:.7,detailStrength:.9,ambientSoundscape:"alpine_gust"},jv={biomeType:"airport",snowLineM:9999,cliffTint:[.85,.85,.85],groundTint:[.92,.95,.9],rockColor:"#606060",foliageTint:[.88,1.05,.82],hazeColor:"#bac8d6",hazeScale:.9,detailStrength:.7,ambientSoundscape:"urban_hum"},ty={biomeType:"urban",snowLineM:9999,cliffTint:[.8,.82,.85],groundTint:[.88,.9,.92],rockColor:"#54575c",foliageTint:[.85,1.02,.8],hazeColor:"#b8c5d1",hazeScale:1,detailStrength:.85,ambientSoundscape:"urban_hum"},ch={"grand-canyon":{biomeType:"canyon",snowLineM:9999,cliffTint:[1.25,.75,.6],groundTint:[1.15,.85,.78],rockColor:"#b85d38",foliageTint:[.9,.95,.8],hazeColor:"#d4a373",hazeScale:1.2,detailStrength:.95,ambientSoundscape:"canyon_wind"},"iowa-farmlands":{biomeType:"farmland",snowLineM:9999,cliffTint:[.85,.85,.85],groundTint:[.95,1.1,.8],rockColor:"#7c7c7c",foliageTint:[.9,1.15,.78],hazeColor:"#b5c7d3",hazeScale:.8,detailStrength:.7,ambientSoundscape:"rural_meadow"},"swiss-alps":{biomeType:"alpine",snowLineM:2400,cliffTint:[.7,.72,.78],groundTint:[.85,.9,.85],rockColor:"#595f66",foliageTint:[.8,.95,.82],hazeColor:"#c5d7e8",hazeScale:.6,detailStrength:1,ambientSoundscape:"alpine_gust"},"sf-bay":{biomeType:"coastal",snowLineM:9999,cliffTint:[.9,.85,.8],groundTint:[1,1.05,.88],rockColor:"#6e665d",foliageTint:[.88,1.1,.82],hazeColor:"#cbd5e1",hazeScale:.9,detailStrength:.8,ambientSoundscape:"coastal_breeze"},yosemite:Zv,"mount-fuji":{biomeType:"volcanic",snowLineM:2600,cliffTint:[.6,.6,.62],groundTint:[.82,.88,.82],rockColor:"#3b3d40",foliageTint:[.82,1.08,.8],hazeColor:"#bccbd8",hazeScale:.75,detailStrength:.9,ambientSoundscape:"alpine_gust"},"denver-front-range":{biomeType:"alpine",snowLineM:3400,cliffTint:[.92,.82,.75],groundTint:[.98,.95,.85],rockColor:"#705c4f",foliageTint:[.88,1.02,.82],hazeColor:"#c4d2df",hazeScale:.8,detailStrength:.9,ambientSoundscape:"alpine_gust"},ksfo:Jv,kase:Qv,kjfk:jv,manhattan:ty,default:{biomeType:"farmland",snowLineM:9999,cliffTint:[.85,.85,.85],groundTint:[1,1,1],rockColor:"#707070",foliageTint:[1,1,1],hazeColor:"#c0cbd5",hazeScale:1,detailStrength:.8,ambientSoundscape:"rural_meadow"}},ss=["Chase","Cockpit","FPV","Orbit"],hh=[{id:"satellite",label:"Sat"},{id:"topo",label:"Topo"},{id:"sentinel",label:"S2"}],ey=4e3;class ny{constructor(){hi(this,"_onResize",()=>{this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)});hi(this,"_loop",t=>{var m,f,y,p,g,v;const e=Math.min(.05,Math.max(.001,(t-this.lastTime)/1e3));if(this.lastTime=t,this.elapsedSec+=e,this.replay.active){const _=this.replay.stepAndSample(e);if(_){const S=this.origin.latLonToLocal(_.lat,_.lon,_.alt);this.aircraftModel.position.set(S.x,S.y,S.z),this._tmpQuat.set(_.quaternion.x,_.quaternion.y,_.quaternion.z,_.quaternion.w),this.aircraftModel.quaternion.copy(this._tmpQuat),rh(this.aircraftModel,_,e),this._updateCamera(e,S,this._tmpQuat,!0),this.atmosphere.update(e,this.elapsedSec,this.camera.position,this.aircraftModel.position),this.weather.update(e,this.elapsedSec,this.camera.position,this.aircraftModel.position,this.state.velocity,this.windVec,()=>this.sound.playThunder()),this.terrain.update(this.aircraftModel.position,_.lat,_.lon,Math.max(120,_.alt),t),this.osm.update(this.aircraftModel.position,_.lat,_.lon,Math.max(120,_.alt),t),this.ui.updateReplayBar(this.replay.getProgress(),this.replay.getDurationSec(),this.replay.playing),this.renderer.render(this.scene,this.camera),this.hud.render({...this.state,..._},this.currentConfig,null,{isReplay:!0,isCockpit:!1})}requestAnimationFrame(this._loop);return}const n=this.origin.localToLatLon(this.state.position.x,this.state.position.z),s=this.terrain.getElevationAt(n.lat,n.lon),r=this.osm.getRunwayInfoAt(this.state.position.x,this.state.position.z),a=r.onRunway?r.elevation:s.elevation,o=this.currentConfig.gearHeight||2;if(this.startOnRunway&&t<(this.runwaySpawnGraceUntil||0)&&this.state.airspeedKts<25&&(this.currentConfig.type==="fixed-wing"||this.state.throttle<=.54)||this.state.onGround&&r.onRunway&&Math.abs(this.state.position.y-(a+o))>.6&&(this.currentConfig.type==="fixed-wing"||this.state.throttle<=.54))this.state.position.y=a+o,this.state.velocity.y=0,this.state.altitudeMSL=this.state.position.y,this.state.altitudeAGL=0,this.state.onGround=!0,this.state.crashed=!1,this.pendingSnapToGround=!1;else if(s.loaded&&(this.pendingSnapToGround||t<this.snapDeadline))if(this.startOnRunway){const _=a+o;(this.pendingSnapToGround||this.state.position.y<_)&&(this.state.position.y=_,this.state.altitudeMSL=_,this.state.altitudeAGL=0,this.pendingSnapToGround=!1)}else{const _=this.currentLocation.spawnAltAGL||420,S=this.currentConfig.type==="multicopter"?Math.min(_,95):_;if(this.pendingSnapToGround){const w=s.elevation+S;this.state.position.y=w,this.state.altitudeMSL=w,this.state.altitudeAGL=S,this.pendingSnapToGround=!1}else if(this.state.position.y<s.elevation+(this.currentConfig.type==="multicopter"?25:65)){const w=s.elevation+Math.min(S,140);this.state.position.y=w,this.state.altitudeMSL=w,this.state.altitudeAGL=w-s.elevation}}const l=this.state.crashed;let c={pitch:0,roll:0,yaw:0,throttleDelta:0};const h=this.weather.getWeatherTurbulence(this.elapsedSec),d={x:this.windVec.x+h.x,y:this.windVec.y+h.y,z:this.windVec.z+h.z};if(!this.paused){c=this.input.poll(this.currentConfig.type);const _=this.currentConfig.type==="multicopter"?1.6:5,S=((f=(m=this.osm).checkBuildingCollision)==null?void 0:f.call(m,this.state.position.x,this.state.position.y,this.state.position.z,_,this.currentConfig.gearHeight||2))||null,w=this.state.onGround,b=this.state.gearDown;Iv(this.state,this.currentConfig,c,e,a,d,{sensitivity:this.sensitivity,onRunway:r.onRunway,obstacleHit:S}),!b&&this.state.gearDown&&this.state.autoGearDeployed&&(this.state.autoGearDeployed=!1,this.sound.playGearMotor(!0),this.sound.playAtc("approach"),this.ui.showToast("Landing Gear Auto-Deployed")),!w&&this.state.onGround&&!this.state.crashed&&this.currentConfig.type==="fixed-wing"&&t>(this.runwaySpawnGraceUntil||0)&&((p=(y=this.sound).playTouchdownScreech)==null||p.call(y,this.state.lastTouchdownFpm),(v=(g=this.effects).emitTouchdownSmoke)==null||v.call(g,this.state.position,d),this.sound.playAtc("touchdown"),this.ui.showToast(`Touchdown! (-${this.state.lastTouchdownFpm} FPM) — Idle or hold B to stop`)),!this.isMobile&&this.touchVisible&&this.touch.throttlePtr==null&&this.touch.setThrottleVisual(this.state.throttle),this.touch.syncState(this.state,this.currentConfig),this.state.crashed&&!l&&this.ui.showCrash(),this.replay.record(this.state,n.lat,n.lon,e)}this.aircraftModel.position.set(this.state.position.x,this.state.position.y,this.state.position.z),this._tmpQuat.set(this.state.quaternion.x,this.state.quaternion.y,this.state.quaternion.z,this.state.quaternion.w),this.aircraftModel.quaternion.copy(this._tmpQuat),rh(this.aircraftModel,this.state,e,c),this._shiftFloatingOriginIfNeeded();const u=this.origin.localToLatLon(this.state.position.x,this.state.position.z);this.terrain.update(this.aircraftModel.position,u.lat,u.lon,this.state.altitudeAGL,t),this.osm.update(this.aircraftModel.position,u.lat,u.lon,this.state.altitudeAGL,t),this._updateCamera(e,this.state.position,this._tmpQuat,!1),this.cockpit.update(this.state,this.currentConfig,c,t),this.atmosphere.update(e,this.elapsedSec,this.camera.position,this.aircraftModel.position),this.weather.update(e,this.elapsedSec,this.camera.position,this.aircraftModel.position,this.state.velocity,d,()=>this.sound.playThunder()),this.effects.update(e,this.state,this.currentConfig,this.aircraftModel,d,a,()=>{this.sound.playSonicBoom(),this.sound.playAtc("supersonic")}),this.challenge.update(e,this.aircraftModel.position,(_,S,w,b)=>{this.sound.playChime(w?880:660,w?.45:.18),this.ui.showToast(w?`Course complete in ${b.toFixed(1)}s!`:`Ring ${_}/${S}`)}),this.sound.update(this.state,this.currentConfig,this.paused,this.weatherMode,{isCockpit:ss[this.camModeIdx]==="Cockpit",inputState:c}),this.renderer.render(this.scene,this.camera),this.hud.render(this.state,this.currentConfig,this.challenge.getStatus(),{isCockpit:ss[this.camModeIdx]==="Cockpit",isReplay:!1,invertPitch:this.input.invertPitch}),this.worldMap.visible||this.minimap.update(u.lat,u.lon,this.state.headingDeg,t),requestAnimationFrame(this._loop)});this.container=document.getElementById("app"),this.isMobile="ontouchstart"in window||navigator.maxTouchPoints>0||window.innerWidth<768,this.paused=!0,this.launched=!1,this.camModeIdx=0,this.layerIdx=0,this.orbitYaw=.65,this.orbitPitch=.28,this.orbitDrag=!1,this.orbitLast={x:0,y:0},this.windVec={x:0,y:0,z:0},this.sensitivity=Number(localStorage.getItem("aeroearth_sens")||1)||1,this.flightAssist=!0,this.weatherMode="clear",this.startOnRunway=!1,this.lastTime=performance.now(),this.elapsedSec=0,this.currentLocation=Li[0],this.currentConfig=eh("fighter"),this.origin=new Rx(this.currentLocation.lat,this.currentLocation.lon),this.state=Za(this.currentConfig,{x:0,y:1850,z:0},this.currentLocation.headingDeg),this._initRenderer(),this._initWorld(),this._initUI(),this._bindOrbitAndUnlock(),this.loadAircraftAndLocation(this.currentConfig.id,this.currentLocation,!0,!1),requestAnimationFrame(this._loop)}_initRenderer(){this.scene=new Td,this.camera=new An(62,window.innerWidth/window.innerHeight,.25,22e4),this.scene.add(this.camera),this.renderer=new Ex({antialias:!this.isMobile,powerPreference:"high-performance",preserveDrawingBuffer:!1}),this.renderer.setPixelRatio(Math.min(this.isMobile?1.5:2,window.devicePixelRatio||1)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.outputColorSpace=ve,this.renderer.toneMapping=Yo,this.renderer.toneMappingExposure=1.05,this.renderer.domElement.className="webgl-canvas",this.container.appendChild(this.renderer.domElement),this.renderer.domElement.addEventListener("webglcontextlost",t=>{var e;t.preventDefault(),(e=this.ui)==null||e.showToast("Graphics context paused — tap to resume")}),window.addEventListener("resize",this._onResize)}_initWorld(){var t,e;this.maxAnisotropy=((e=(t=this.renderer.capabilities).getMaxAnisotropy)==null?void 0:e.call(t))||1,this.atmosphere=new Wx(this.scene,this.isMobile),this.atmosphere.initEnvironment(this.renderer),this.terrain=new Hx(this.scene,this.origin,{isMobile:this.isMobile,maxAnisotropy:this.maxAnisotropy}),this.osm=new fv(this.scene,this.origin,this.terrain,{isMobile:this.isMobile}),this.weather=new mv(this.scene,this.isMobile),this.replay=new gv(600,.05),this.effects=new Lv(this.scene,this.isMobile),this.challenge=new xv(this.scene),this.sound=new Uv,this.cockpit=new Cv(this.camera),this.aircraftModel=sh(this.currentConfig.id),this.scene.add(this.aircraftModel),this._camTargetPos=new C,this._camLookPos=new C,this._tmpQuat=new Gn,this._tmpVec=new C}_initUI(){this.hud=new zv(this.container),this.worldMap=new kv(this.container,(t,e)=>{this.teleportTo({id:`map-${t.toFixed(3)}-${e.toFixed(3)}`,name:`${t.toFixed(3)}, ${e.toFixed(3)}`,region:"World Map",lat:t,lon:e,spawnAltAGL:this.currentConfig.type==="multicopter"?120:520,headingDeg:this.state.headingDeg})}),this.minimap=new Bv(this.container,()=>{const t=this.origin.localToLatLon(this.state.position.x,this.state.position.z);this.worldMap.show(t.lat,t.lon)}),this.input=new Gv({onPrimaryAction:()=>this.handlePrimaryAction(),onGear:()=>this.toggleGear(),onFlaps:()=>this.cycleFlaps(),onAutopilot:()=>this.toggleAutopilot(),onReplay:()=>this.toggleReplay(),onToggleControlsOverlay:()=>{const t=this.ui.toggleControlsCard();this.ui.showToast(t?"Controls shown":"Controls hidden")},onCycleCamera:()=>this.cycleCamera(),onToggleMap:()=>{if(this.worldMap.visible)this.worldMap.hide();else{const t=this.origin.localToLatLon(this.state.position.x,this.state.position.z);this.worldMap.show(t.lat,t.lon)}},onToggleHud:()=>{this.hud.setVisible(!this.hud.visible),this.ui.showToast(this.hud.visible?"HUD On":"HUD Hidden")},onTogglePause:()=>{this.paused=!this.paused,this.ui.showToast(this.paused?"Paused":"Resumed")},onReset:()=>this.resetAircraft()}),this.touch=new Hv(this.container,this.input,{onPrimaryAction:()=>this.handlePrimaryAction(),onAutopilot:()=>this.toggleAutopilot(),onGear:()=>this.toggleGear(),onCycleCamera:()=>this.cycleCamera(),onStatus:t=>this.ui.showToast(t)}),this.touchVisible=this.isMobile,this.touch.setVisible(this.touchVisible&&!this.paused),this.ui=new Kv(this.container,{onLaunch:(t,e,n)=>{var r,a;this.sound.unlock(),this.launched=!0,this.loadAircraftAndLocation(t,e,!1,n),this.sound.setMusicForAircraft(t),this.sound.startMusic(),this.paused=!1,this.touch.setVisible(this.touchVisible),this.ui.updateControlsCard(this.currentConfig,this.isMobile);const s=(a=(r=this.ui).getBriefingForLocation)==null?void 0:a.call(r,e.id);this.ui.showToast(s?`${s.callsign} (${s.freq}) · ${s.brief}`:`${this.currentConfig.name} · ${e.name}`),n?this.sound.playAtc("takeoff"):this.currentConfig.type==="multicopter"?this.sound.playAtc("fpv"):this.sound.playAtc("airborne")},onTeleport:t=>{this.teleportTo(t)},onCycleCamera:()=>this.cycleCamera(),onCycleLayer:()=>this.cycleLayer(),onTimePreset:t=>{var n,s,r;this.atmosphere.setTimePreset(t),(r=(s=this.terrain).setSunDir)==null||r.call(s,((n=hn[t])==null?void 0:n.sunDir)||hn.golden.sunDir);const e=t==="night"?1:t==="dusk"?.65:t==="dawn"?.35:0;this.osm.setNightFactor(e)},onWeather:t=>this.setWeather(t),onCloudDensity:t=>this.atmosphere.setCloudDensity(t),onWindSpeed:t=>{const e=t/1.943844;this.windVec={x:e*.85,y:0,z:e*.52},this.ui.showToast(t>0?`Crosswind ${t} KTS`:"Wind Calm")},onSensitivity:t=>{this.sensitivity=t},onToggleAssist:()=>(this.flightAssist=!this.flightAssist,this.state.flightAssist=this.flightAssist,this.ui.showToast(this.flightAssist?"Flight Assist ON":"Raw Manual Handling"),this.flightAssist),onAutopilot:()=>this.toggleAutopilot(),onGear:()=>this.toggleGear(),onReplay:()=>this.toggleReplay(),onReplayTogglePlay:()=>this.replay.togglePlay(),onReplaySeek:t=>this.replay.seek(t),onReplaySpeed:t=>this.replay.setSpeed(t),onReplayCycleAngle:()=>this.replay.cycleAngle(),onReplayExit:()=>{this.replay.exitReplay(),this.touch.setVisible(this.touchVisible&&!this.paused)},onToggleOsm:()=>(this.osm.setEnabled(!this.osm.enabled),this.ui.showToast(this.osm.enabled?"3D Cities & Trees ON":"3D Cities Hidden"),this.osm.enabled),onToggleRings:()=>this.challenge.active?(this.challenge.clear(),!1):(this.challenge.startCourse(this.origin,new C(this.state.position.x,this.state.position.y,this.state.position.z),this.state.headingDeg,this.terrain,this.currentConfig.type),this.ui.showToast("Sky Rings course started ahead!"),!0),onToggleTouch:()=>(this.touchVisible=!this.touchVisible,this.touch.setVisible(this.touchVisible&&!this.paused&&!this.replay.active),this.touchVisible),onToggleInvert:()=>(this.input.invertPitch=!this.input.invertPitch,this.input.invertPitch),onRefill:()=>{this.state.hopperPct=100},onReset:()=>this.resetAircraft(),onRecover:()=>this.recoverInAir(),onToggleMute:()=>this.sound.toggleMute(),onToggleMusic:()=>{const t=this.sound.toggleMusic();return this.ui.showToast(t?"Music: On":"Music: Off"),t},onPauseChange:t=>{this.paused=t,this.touch.setVisible(this.touchVisible&&!t&&!this.replay.active)}})}_bindOrbitAndUnlock(){const t=()=>{this.sound.unlock(),window.removeEventListener("pointerdown",t),window.removeEventListener("keydown",t)};window.addEventListener("pointerdown",t,{passive:!0}),window.addEventListener("keydown",t,{passive:!0}),this.renderer.domElement.addEventListener("pointerdown",n=>{this.orbitDrag=!0,this.orbitLast={x:n.clientX,y:n.clientY}}),window.addEventListener("pointermove",n=>{!this.orbitDrag||ss[this.camModeIdx]!=="Orbit"&&!(this.replay.active&&this.replay.getAngleName()==="Orbit")||(this.orbitYaw-=(n.clientX-this.orbitLast.x)*.008,this.orbitPitch=Math.max(-.2,Math.min(1.2,this.orbitPitch+(n.clientY-this.orbitLast.y)*.006)),this.orbitLast={x:n.clientX,y:n.clientY})}),window.addEventListener("pointerup",()=>{this.orbitDrag=!1})}_disposeAircraftModel(){this.aircraftModel&&(this.scene.remove(this.aircraftModel),this.aircraftModel.traverse(t=>{var e,n;(e=t.geometry)==null||e.dispose(),Array.isArray(t.material)?t.material.forEach(s=>s.dispose()):(n=t.material)==null||n.dispose()}),this.aircraftModel=null)}setWeather(t){this.weatherMode=t,this.weather.setMode(t),t==="storm"?(this.atmosphere.setCloudDensity("overcast"),this.atmosphere.setTimePreset("dusk"),this.osm.setNightFactor(.75),this.ui.showToast("Thunderstorm active")):t==="rain"?(this.atmosphere.setCloudDensity("overcast"),this.ui.showToast("Rain active")):t==="snow"?(this.atmosphere.setCloudDensity("overcast"),this.ui.showToast("Snowfall active")):(this.atmosphere.setCloudDensity("scattered"),this.ui.showToast("Clear skies"))}_getBiomeForLocation(t){return ch[t==null?void 0:t.id]||ch.default}loadAircraftAndLocation(t,e,n=!1,s=void 0){var m,f,y,p,g,v,_,S,w,b,x,M,A;this.currentConfig=eh(t),this.currentLocation=e,this.startOnRunway=s??!!e.onRunway,this.sound.setAircraft(t),this.sound.setMusicForAircraft(t),(f=(m=this.sound).resetCallouts)==null||f.call(m),this.replay.exitReplay(),this.replay.clear(),(y=this.ui)==null||y.hideReplayBar(),this._disposeAircraftModel(),this.aircraftModel=sh(t),this.scene.add(this.aircraftModel),this.origin.set(e.lat,e.lon),this.terrain.clearAll(),this.terrain.origin=this.origin,this.osm.clearAll(),this.osm.origin=this.origin;const r=this._getBiomeForLocation(e);(g=(p=this.terrain).setBiome)==null||g.call(p,r),(_=(v=this.osm).setBiome)==null||_.call(v,r),(w=(S=this.atmosphere).applyBiomeHaze)==null||w.call(S,r);const a=hn[this.atmosphere.presetKey]||hn.golden;(x=(b=this.terrain).setSunDir)==null||x.call(b,a.sunDir),this.effects.clear(),this.challenge.clear(),this.minimap.clearTrail(),this.input.clearTouchThrottle();const o=e.id==="ksfo"||e.id==="kjfk"?4:e.id==="kase"?2380:e.id==="swiss-alps"?2800:e.id==="denver-front-range"?1950:e.id==="grand-canyon"?1400:e.id==="yosemite"?1220:e.id==="mount-fuji"?2400:e.id==="iowa-farmlands"?300:120,l=e.runway||(this.startOnRunway?{lat:e.lat,lon:e.lon,headingDeg:e.headingDeg||0,lengthM:2200,widthM:48,icao:"AERO",rwyName:"01"}:null);l&&this.osm.buildCuratedRunway(l,o);const c=this.currentConfig.gearHeight||2,d=this.currentConfig.type==="multicopter"?Math.min(e.spawnAltAGL||85,95):e.spawnAltAGL||420,u=this.startOnRunway?o+.85+c:o+d;(M=this.input)==null||M.clearTouchThrottle(),this.runwaySpawnGraceUntil=this.startOnRunway?performance.now()+3500:0,this.state=Za(this.currentConfig,{x:0,y:u,z:0},e.headingDeg||0,{onRunway:this.startOnRunway}),this.state.flightAssist=this.flightAssist,this.terrain.update(new C(0,u,0),e.lat,e.lon,this.startOnRunway?10:d,performance.now()),this.touch.configureForAircraft(this.currentConfig,this.state),(A=this.ui)==null||A.updateControlsCard(this.currentConfig,this.isMobile),this.paused=n,this.pendingSnapToGround=!0,this.snapDeadline=performance.now()+3e3}teleportTo(t){this.loadAircraftAndLocation(this.currentConfig.id,t,!1,!!t.onRunway),this.ui.showToast(`Flying to ${t.name}`)}resetAircraft(){this.loadAircraftAndLocation(this.currentConfig.id,this.currentLocation,!1,this.startOnRunway),this.ui.hideCrash()}recoverInAir(){const t=this.origin.localToLatLon(this.state.position.x,this.state.position.z),n=this.terrain.getElevationAt(t.lat,t.lon).elevation+(this.currentConfig.type==="multicopter"?95:420);this.state=Za(this.currentConfig,{x:this.state.position.x,y:n,z:this.state.position.z},this.state.headingDeg,{onRunway:!1}),this.state.flightAssist=this.flightAssist,this.ui.hideCrash(),this.ui.showToast("Recovered safely in air")}handlePrimaryAction(){this.currentConfig.hasSpray?(this.state.spraying=!this.state.spraying,this.touch.configureForAircraft(this.currentConfig,this.state),this.ui.showToast(this.state.spraying?"Spray boom ON":"Spray boom OFF")):this.currentConfig.type==="multicopter"?(this.state.droneHoverMode=!this.state.droneHoverMode,this.touch.configureForAircraft(this.currentConfig,this.state),this.ui.showToast(this.state.droneHoverMode?"GPS Hover Mode":"FPV Acro Mode (360°)")):this.currentConfig.hasAfterburner?this.ui.showToast("Hold Space / BST for Afterburner"):this.cycleFlaps()}toggleGear(){if(!this.currentConfig.retractableGear){this.ui.showToast("Fixed landing gear");return}this.state.gearDown=!this.state.gearDown,this.sound.playGearMotor(this.state.gearDown),this.state.gearDown&&this.state.altitudeAGL<400&&!this.state.onGround&&this.sound.playAtc("gear"),this.touch.syncState(this.state,this.currentConfig),this.ui.showToast(this.state.gearDown?"Landing Gear DOWN":"Landing Gear UP")}toggleAutopilot(){return this.state.autopilot=!this.state.autopilot,this.state.autopilot&&(this.state.apTargetAlt=Math.max(this.state.position.y,180),this.state.apTargetHdg=this.state.headingDeg,this.state.apTargetSpeedKts=this.currentConfig.cruiseKts||Math.max(90,this.state.airspeedKts)),this.sound.playAutopilotTone(this.state.autopilot),this.touch.syncState(this.state,this.currentConfig),this.ui.showToast(this.state.autopilot?"Autopilot ON (Alt + Hdg Hold)":"Autopilot OFF"),this.state.autopilot}toggleReplay(){if(this.replay.active){this.replay.exitReplay(),this.ui.hideReplayBar(),this.touch.setVisible(this.touchVisible&&!this.paused);return}if(!this.replay.enterReplay()){this.ui.showToast("Fly for a second first to record replay");return}this.touch.setVisible(!1),this.cockpit.setVisible(!1),this.ui.showReplayBar(this.replay.getAngleName())}cycleFlaps(){var t,e,n;(t=this.currentConfig.flapSteps)!=null&&t.length&&(this.state.flapsIndex=(this.state.flapsIndex+1)%this.currentConfig.flapSteps.length,(n=(e=this.sound).playFlapsServo)==null||n.call(e),this.ui.showToast(`Flaps ${this.currentConfig.flapSteps[this.state.flapsIndex]}°`))}cycleCamera(){this.camModeIdx=(this.camModeIdx+1)%ss.length,this.ui.setCameraLabel(ss[this.camModeIdx])}cycleLayer(){this.layerIdx=(this.layerIdx+1)%hh.length;const t=hh[this.layerIdx];this.terrain.setImageryStyle(t.id),this.minimap.setStyle(t.id),this.ui.setLayerLabel(t.label),this.ui.showToast(`Terrain Layer: ${t.label}`)}_shiftFloatingOriginIfNeeded(){if(Math.hypot(this.state.position.x,this.state.position.z)<ey)return;const t=this.state.position.x,e=this.state.position.z,n=this.origin.localToLatLon(t,e);this.origin.set(n.lat,n.lon),this.state.position.x=0,this.state.position.z=0,this.terrain.repositionAllTiles(this.origin),this.osm.repositionAll(this.origin),this.atmosphere.shiftOrigin(t,e),this.effects.shiftOrigin(t,e),this.challenge.reposition(this.origin)}_updateCamera(t,e,n,s=!1){const r=e,a=n;if(s){this.aircraftModel.visible=!0,this.cockpit.setVisible(!1);const d=this.replay.getAngleName();if(d==="Flyby")this._tmpVec.set(42,16,-95).applyQuaternion(a),this.camera.up.set(0,1,0),this.camera.position.lerp(this._camTargetPos.set(r.x+this._tmpVec.x,r.y+this._tmpVec.y,r.z+this._tmpVec.z),Math.min(1,t*1.4)),this.camera.lookAt(r.x,r.y,r.z);else if(d==="Wingman")this._tmpVec.set(22,6,12).applyQuaternion(a),this.camera.up.set(0,1,0),this.camera.position.set(r.x+this._tmpVec.x,r.y+this._tmpVec.y,r.z+this._tmpVec.z),this.camera.lookAt(r.x,r.y,r.z);else if(d==="Orbit"){this.orbitDrag||(this.orbitYaw+=t*.25);const u=this.currentConfig.cameraDist*1.25;this.camera.up.set(0,1,0),this.camera.position.set(r.x+Math.sin(this.orbitYaw)*Math.cos(this.orbitPitch)*u,r.y+Math.sin(this.orbitPitch)*u+2,r.z+Math.cos(this.orbitYaw)*Math.cos(this.orbitPitch)*u),this.camera.lookAt(r.x,r.y,r.z)}else this._tmpVec.set(0,this.currentConfig.cameraHeight,this.currentConfig.cameraDist).applyQuaternion(a),this.camera.up.set(0,1,0),this.camera.position.set(r.x+this._tmpVec.x,r.y+this._tmpVec.y,r.z+this._tmpVec.z),this.camera.lookAt(r.x,r.y,r.z);return}const o=ss[this.camModeIdx];if(this.paused&&!this.launched){this.cockpit.setVisible(!1),this.aircraftModel.visible=!0,this.orbitYaw+=t*.14;const d=this.currentConfig.cameraDist*1.45;this.camera.up.set(0,1,0),this.camera.position.set(r.x+Math.sin(this.orbitYaw)*d,r.y+this.currentConfig.cameraHeight*1.65,r.z+Math.cos(this.orbitYaw)*d),this.camera.lookAt(r.x,r.y,r.z),this.camera.fov=58,this.camera.updateProjectionMatrix();return}if(o==="Cockpit"){const d=this.currentConfig.cockpitOffset||[0,1.5,-1];this._tmpVec.set(d[0],d[1],d[2]).applyQuaternion(a),this.camera.position.set(r.x+this._tmpVec.x,r.y+this._tmpVec.y,r.z+this._tmpVec.z),this.camera.quaternion.copy(a),this.currentConfig.type==="multicopter"&&(this._camTiltQuat=this._camTiltQuat||new Gn().setFromAxisAngle(new C(1,0,0),22*Math.PI/180),this.camera.quaternion.multiply(this._camTiltQuat)),this.aircraftModel.visible=!1,this.cockpit.setVisible(!0)}else if(o==="FPV"){const d=this.currentConfig.fpvOffset||[0,.8,-3];this._tmpVec.set(d[0],d[1],d[2]).applyQuaternion(a),this.camera.position.set(r.x+this._tmpVec.x,r.y+this._tmpVec.y,r.z+this._tmpVec.z),this.camera.quaternion.copy(a),this.currentConfig.type==="multicopter"&&(this._camTiltQuat=this._camTiltQuat||new Gn().setFromAxisAngle(new C(1,0,0),22*Math.PI/180),this.camera.quaternion.multiply(this._camTiltQuat)),this.aircraftModel.visible=!1,this.cockpit.setVisible(!1)}else if(o==="Orbit"){this.aircraftModel.visible=!0,this.cockpit.setVisible(!1),this.orbitDrag||(this.orbitYaw+=t*.12);const d=this.currentConfig.cameraDist*1.25;this.camera.up.set(0,1,0),this.camera.position.set(r.x+Math.sin(this.orbitYaw)*Math.cos(this.orbitPitch)*d,r.y+Math.sin(this.orbitPitch)*d+2,r.z+Math.cos(this.orbitYaw)*Math.cos(this.orbitPitch)*d),this.camera.lookAt(r.x,r.y,r.z)}else{this.aircraftModel.visible=!0,this.cockpit.setVisible(!1);const d=this.currentConfig.cameraDist,u=this.currentConfig.cameraHeight;if(this.currentConfig.type==="multicopter"){const m=this.state.headingDeg*Math.PI/180,f=Math.sin(m),y=-Math.cos(m),p=Math.max(-1.2,Math.min(1.2,-(this.state.pitchDeg||0)*.015));this._camTargetPos.set(r.x-f*d,r.y+u+p,r.z-y*d);const g=this.origin.localToLatLon(this._camTargetPos.x,this._camTargetPos.z),v=this.terrain.getElevationAt(g.lat,g.lon);v.loaded&&this._camTargetPos.y<v.elevation+2&&(this._camTargetPos.y=v.elevation+2),this.camera.position.lerp(this._camTargetPos,Math.min(1,t*8.5)),this.camera.up.set(0,1,0),this._camLookPos.set(r.x+f*8,r.y+.35,r.z+y*8),this.camera.lookAt(this._camLookPos)}else{this._tmpVec.set(0,u,d).applyQuaternion(a),this._camTargetPos.set(r.x+this._tmpVec.x,r.y+this._tmpVec.y,r.z+this._tmpVec.z);const m=this.origin.localToLatLon(this._camTargetPos.x,this._camTargetPos.z),f=this.terrain.getElevationAt(m.lat,m.lon);f.loaded&&this._camTargetPos.y<f.elevation+3.5&&(this._camTargetPos.y=f.elevation+3.5),this.camera.position.lerp(this._camTargetPos,Math.min(1,t*7.5)),this.camera.up.set(0,1,0),this._camLookPos.set(0,.8,-14).applyQuaternion(a).add(new C(r.x,r.y,r.z)),this.camera.lookAt(this._camLookPos)}}const l=o==="FPV"?this.currentConfig.type==="multicopter"?92:76:o==="Cockpit"?this.currentConfig.type==="multicopter"?86:68:62,c=this.currentConfig.hasAfterburner?Math.min(18,this.state.mach*12):this.currentConfig.type==="multicopter"?Math.min(14,this.state.airspeedKts/9):Math.min(8,this.state.airspeedKts/35),h=l+c;Math.abs(this.camera.fov-h)>.1&&(this.camera.fov+=(h-this.camera.fov)*Math.min(1,t*4),this.camera.updateProjectionMatrix())}}window.aeroEarthApp=new ny;
