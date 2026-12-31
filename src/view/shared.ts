// 모든 3D 셰이더가 함께 쓰는 유니폼·절차 텍스처·GLSL 조각. DOM을 쓰지 않아 Node에서도 불러올 수 있다.
import { Color, DataTexture, LinearFilter, LinearMipmapLinearFilter, RepeatWrapping, RGBAFormat, Vector2, Vector3, Vector4 } from 'three';
import type { IUniform } from 'three';
import { seeded } from '../core/rng';
import type { Spot } from '../core/spots';

const SIZE = 256;

// 가장자리가 이어지는 그라디언트 노이즈(-1~1)
function tileNoise(period: number, seed: number) {
  const rng = seeded(seed);
  const g = Array.from({ length: period * period }, () => { const a = rng() * Math.PI * 2; return [Math.cos(a), Math.sin(a)] as const; });
  const at = (x: number, y: number) => g[((y % period) + period) % period * period + ((x % period) + period) % period]!;
  const f = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
  return (u: number, v: number) => {
    const x = u * period; const y = v * period;
    const x0 = Math.floor(x); const y0 = Math.floor(y);
    const dx = x - x0; const dy = y - y0;
    const dot = (ix: number, iy: number) => { const [gx, gy] = at(x0 + ix, y0 + iy); return gx * (dx - ix) + gy * (dy - iy); };
    const sx = f(dx);
    const a = dot(0, 0) + (dot(1, 0) - dot(0, 0)) * sx;
    const b = dot(0, 1) + (dot(1, 1) - dot(0, 1)) * sx;
    return (a + (b - a) * f(dy)) * 1.5;
  };
}

function tileFbm(period: number, octaves: number, seed: number) {
  const ns = Array.from({ length: octaves }, (_, i) => tileNoise(period * 2 ** i, seed + i * 17));
  return (u: number, v: number) => ns.reduce((s, n, i) => s + n(u, v) * 0.5 ** i, 0) / (2 - 0.5 ** (octaves - 1));
}

// 이어지는 셀 노이즈. [가장 가까운 점까지, 둘째로 가까운 점까지] 거리
function tileCells(period: number, seed: number) {
  const rng = seeded(seed);
  const pts = Array.from({ length: period * period }, () => [rng(), rng()] as const);
  return (u: number, v: number): [number, number] => {
    const x = u * period; const y = v * period;
    const x0 = Math.floor(x); const y0 = Math.floor(y);
    let a = 9; let b = 9;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
      const p = pts[((y0 + j + period) % period) * period + ((x0 + i + period) % period)]!;
      const d = Math.hypot(x0 + i + p[0] - x, y0 + j + p[1] - y);
      if (d < a) { b = a; a = d; } else if (d < b) b = d;
    }
    return [a, b];
  };
}

function texture(fill: (u: number, v: number) => [number, number, number, number], stretch: boolean): DataTexture {
  const n = SIZE * SIZE;
  const raw = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) raw.set(fill((i % SIZE) / SIZE, Math.floor(i / SIZE) / SIZE), i * 4);
  const data = new Uint8Array(n * 4);
  for (let c = 0; c < 4; c++) {
    let lo = 0; let hi = 1;
    if (stretch) { lo = Infinity; hi = -Infinity; for (let i = c; i < n * 4; i += 4) { lo = Math.min(lo, raw[i]!); hi = Math.max(hi, raw[i]!); } }
    for (let i = c; i < n * 4; i += 4) data[i] = Math.max(0, Math.min(255, Math.round(((raw[i]! - lo) / (hi - lo)) * 255)));
  }
  const t = new DataTexture(data, SIZE, SIZE, RGBAFormat);
  t.wrapS = t.wrapT = RepeatWrapping;
  t.magFilter = LinearFilter;
  t.minFilter = LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}

function noiseTexture() {
  const a = tileFbm(4, 5, 11); const b = tileFbm(8, 4, 47); const c = tileCells(9, 5); const d = tileFbm(24, 3, 83);
  return texture((u, v) => [a(u, v), b(u, v), c(u, v)[0], d(u, v)], true);
}

// RG=잔물결 법선, B=거품 무늬, A=물결 그물(커스틱)
function rippleTexture() {
  const n = tileFbm(7, 5, 131); const foam = tileFbm(12, 4, 7); const net = tileCells(7, 77); const net2 = tileCells(12, 21);
  const wx = tileFbm(6, 3, 201); const wy = tileFbm(6, 3, 305); // 그물이 다각형으로 보이지 않게 흩뜨린다
  const e = 1 / SIZE;
  return texture((u, v) => {
    const h = n(u, v);
    const p = u + 1 + wx(u, v) * 0.075; const q = v + 1 + wy(u, v) * 0.075;
    const [a, b] = net(p % 1, q % 1); const [c, d] = net2(p % 1, q % 1);
    return [0.5 - (n(u + e, v) - h) * 9, 0.5 - (n(u, v + e) - h) * 9, 0.5 + foam(u, v) * 0.8, 1 - Math.min(1, (b - a) * 1.7 + 0.25 * (d - c))];
  }, false);
}

let textures: { noise: DataTexture; ripple: DataTexture } | null = null;
const tex = () => (textures ??= { noise: noiseTexture(), ripple: rippleTexture() });

const u = <T>(value: T): IUniform<T> => ({ value });
const col = () => u(new Color());

// 셰이더끼리 공유하는 값. 재질은 {...G}로 참조를 가져가므로 여기만 바꾸면 장면 전체가 따라 바뀐다.
export const G = {
  uTime: u(0),
  uNoise: u<DataTexture | null>(null), uRipple: u<DataTexture | null>(null),
  uSunDir: u(new Vector3(0, 1, 0)), uSunW: u(new Vector3(0, 1, 0)), uSunCol: col(),
  uSkyTop: col(), uSkyMid: col(), uSkyLow: col(), uCloudC: col(), uCloudD: col(),
  uSky: u(new Vector4()), // 구름양, 태양 크기, 번개 섬광, 폭풍 여부
  uBoltDir: u(new Vector3(0, 0.2, -1)),
  uSeaDeep: col(), uSeaShallow: col(), uSeaGlow: col(), uFoamC: col(),
  uWTop: col(), uWMid: col(), uWDeep: col(), uAmbUp: col(), uAmbDown: col(), uRayC: col(),
  uDens: u(new Vector2()), // 수면 위 안개, 수중 안개
  uAmp: u(1),
  uLight: u(new Vector4(0, 0, 0, 0)), uLightCol: u(new Color()), // 스킬이 터질 때의 점광원
};

export function initShared() {
  G.uNoise.value = tex().noise;
  G.uRipple.value = tex().ripple;
}

export function applySpot(spot: Spot) {
  const p = spot.palette; const s = spot.scene;
  G.uSunDir.value.set(...s.sunDir).normalize();
  // 물속에서는 굴절 때문에 해가 더 머리 위로 보인다
  G.uSunW.value.set(G.uSunDir.value.x / 1.33, 0, G.uSunDir.value.z / 1.33);
  G.uSunW.value.y = Math.sqrt(Math.max(0.2, 1 - G.uSunW.value.lengthSq()));
  G.uSunW.value.normalize();
  G.uSunCol.value.set(p.sun).multiplyScalar(s.sunPower);
  for (const [k, v] of [['uSkyTop', p.skyTop], ['uSkyMid', p.skyMid], ['uSkyLow', p.skyLow], ['uCloudC', p.cloud], ['uCloudD', p.cloudDark],
    ['uSeaDeep', p.seaDeep], ['uSeaShallow', p.seaShallow], ['uSeaGlow', p.seaGlow], ['uFoamC', p.foam],
    ['uWTop', p.waterTop], ['uWMid', p.waterMid], ['uWDeep', p.waterDeep], ['uAmbUp', p.ambUp], ['uAmbDown', p.ambDown], ['uRayC', p.ray]] as const) G[k].value.set(v);
  G.uSky.value.set(s.cloudAmount, s.sunSize, 0, s.storm ? 1 : 0);
  G.uDens.value.set(s.haze, s.fog);
  G.uAmp.value = s.waveAmp;
}

// ── 파도: CPU(찌 높이)와 GPU(수면)가 같은 표를 쓴다 ──
const WAVES: readonly [dx: number, dz: number, length: number, amp: number][] = [
  [0.24, 0.97, 17, 0.17], [-0.62, 0.78, 9.5, 0.1], [0.9, 0.43, 6.1, 0.062], [-0.3, -0.95, 3.7, 0.034], [0.72, -0.69, 2.3, 0.018],
];
const STEEP = 0.75;

export function waveHeight(x: number, z: number, t = G.uTime.value): number {
  let y = 0;
  for (const [dx, dz, len, a] of WAVES) {
    const k = (Math.PI * 2) / len;
    y += a * G.uAmp.value * Math.sin(k * (dx * x + dz * z - Math.sqrt(9.8 / k) * t));
  }
  return y;
}

export const WAVE_GLSL = `
vec3 waveAt(vec2 p, float fade, out vec3 n){
  vec3 o = vec3(p.x, 0., p.y); n = vec3(0., 1., 0.);
  ${WAVES.map(([dx, dz, len, a]) => {
    const k = (Math.PI * 2) / len;
    return `{ vec2 d = vec2(${dx.toFixed(3)}, ${dz.toFixed(3)}); float a = ${a.toFixed(4)}*uAmp*fade; float f = ${k.toFixed(5)}*(dot(d,p) - ${Math.sqrt(9.8 / k).toFixed(5)}*uTime);
      float c = cos(f), s = sin(f); o.xz += d*${STEEP.toFixed(2)}*a*c; o.y += a*s; n.xz -= d*${k.toFixed(5)}*a*c; n.y -= ${(STEEP * k).toFixed(5)}*a*s; }`;
  }).join('\n  ')}
  n = normalize(n); return o;
}`;

export const COMMON_GLSL = `
uniform float uTime, uAmp; uniform sampler2D uNoise, uRipple;
uniform vec3 uSunDir, uSunW, uSunCol, uSkyTop, uSkyMid, uSkyLow, uCloudC, uCloudD, uBoltDir;
uniform vec4 uSky, uLight; uniform vec3 uLightCol;
uniform vec3 uSeaDeep, uSeaShallow, uSeaGlow, uFoamC, uWTop, uWMid, uWDeep, uAmbUp, uAmbDown, uRayC;
uniform vec2 uDens;

vec3 skyColor(vec3 d){
  float h = max(d.y, 0.);
  vec3 c = mix(uSkyLow, uSkyMid, smoothstep(0., .26, h));
  c = mix(c, uSkyTop, smoothstep(.12, .8, h));
  float s = max(dot(d, uSunDir), 0.);
  c += uSunCol*(pow(s, 6.)*.14 + pow(s, 40.)*.3 + pow(s, 3.)*exp(-h*7.)*.22);
  float b = max(dot(d, uBoltDir), 0.);
  c += vec3(.62,.7,1.)*uSky.z*(.25 + pow(b, 8.)*1.6);
  return c;
}
// 물속에서 어느 방향을 보느냐에 따른 물빛
vec3 waterColor(vec3 d){
  float k = d.y*.5 + .5;
  vec3 c = mix(uWDeep, uWMid, smoothstep(.12, .56, k));
  c = mix(c, uWTop, smoothstep(.55, .98, k)*.85);
  c += uSunCol*pow(max(dot(d, uSunW), 0.), 5.)*.35 + vec3(.5,.6,1.)*uSky.z*.18*k;
  return c;
}
float caustic(vec2 p){
  float a = texture2D(uRipple, p*.085 + uTime*vec2(.013,.018)).a;
  float b = texture2D(uRipple, p*.112 - uTime*vec2(.017,.012) + .37).a;
  return pow(min(a, b), 3.2);
}
// 거리와 물에 따른 색 감쇠. 카메라가 물속이면 물안개, 물 밖이면 하늘빛 안개를 입힌다.
vec3 atmos(vec3 c, vec3 wp){
  vec3 v = wp - cameraPosition; float dist = length(v); v /= max(dist, 1e-4);
  if (cameraPosition.y < 0.) {
    c *= mix(vec3(1.), exp(-dist*vec3(.05,.014,.01)), .8);
    return mix(c, waterColor(v), 1. - exp(-pow(dist*uDens.y, 1.35)));
  }
  if (wp.y < -.05) c = mix(c, uSeaDeep, 1. - exp(wp.y*.55));
  return mix(c, skyColor(vec3(v.x, .015, v.z)), 1. - exp(-dist*uDens.x));
}
vec3 lit(vec3 alb, vec3 N, vec3 wp, float gloss){
  vec3 V = normalize(cameraPosition - wp);
  bool under = wp.y < 0.;
  vec3 L = under ? uSunW : uSunDir;
  float att = under ? exp(wp.y*.045) : 1.;
  float nl = dot(N, L);
  float dif = clamp(nl*.75 + .25, 0., 1.);
  vec3 c = alb*(mix(uAmbDown, uAmbUp, N.y*.5 + .5)*.62 + uSunCol*dif*att*.95);
  if (under) c += alb*uSunCol*caustic(wp.xz + wp.y*L.xz*.9)*max(N.y*.65 + .35, 0.)*att*1.9;
  vec3 H = normalize(L + V);
  float nh = max(dot(N, H), 0.);
  c += uSunCol*att*gloss*(pow(nh, 22.)*.22 + pow(nh, 110.)*.8)*step(0., nl);
  vec3 l = uLight.xyz - wp; float d2 = dot(l, l);
  c += (alb + gloss*.25)*uLightCol*uLight.w*(max(dot(N, normalize(l)), 0.)*.8 + .2)/(1. + d2*.12);
  c += alb*vec3(.55,.65,1.)*uSky.z*(under ? .25 : .8)*(N.y*.5 + .5);
  return c;
}`;
