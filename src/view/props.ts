// 바위·산호·해초·나무판 같은 정적 소품을 정점 색으로 구워 한 메시로 합치는 도구
import { BufferAttribute, BufferGeometry, Color, DoubleSide, IcosahedronGeometry, Matrix4, ShaderMaterial, Vector3 } from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { seeded } from '../core/rng';
import type { Rng } from '../core/rng';
import { COMMON_GLSL, G } from './shared';

const hash = (x: number, y: number, z: number) => { const h = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return h - Math.floor(h); };

// 0~1 값 노이즈
export function noise3(x: number, y: number, z: number): number {
  const xi = Math.floor(x); const yi = Math.floor(y); const zi = Math.floor(z);
  const f = (t: number) => t * t * (3 - 2 * t);
  const u = f(x - xi); const v = f(y - yi); const w = f(z - zi);
  const m = (a: number, b: number, t: number) => a + (b - a) * t;
  const plane = (k: number) => m(m(hash(xi, yi, zi + k), hash(xi + 1, yi, zi + k), u), m(hash(xi, yi + 1, zi + k), hash(xi + 1, yi + 1, zi + k), u), v);
  return m(plane(0), plane(1), w);
}
export const fbm3 = (x: number, y: number, z: number) => noise3(x, y, z) * 0.55 + noise3(x * 2.1, y * 2.1, z * 2.1) * 0.29 + noise3(x * 4.3, y * 4.3, z * 4.3) * 0.16;

export type Paint = (p: Vector3, n: Vector3, out: Color) => void;
export type Fx = (t: number, p: Vector3) => [sway: number, glow: number, hollow: number];

export class PropBuilder {
  private pos: number[] = [];
  private nor: number[] = [];
  private col: number[] = [];
  private fx: number[] = [];
  private idx: number[] = [];
  private readonly c = new Color();

  get triangles() { return this.idx.length / 3; }

  private vert(p: Vector3, n: Vector3, c: Color, sway = 0, glow = 0, hollow = 0) {
    this.pos.push(p.x, p.y, p.z); this.nor.push(n.x, n.y, n.z); this.col.push(c.r, c.g, c.b); this.fx.push(sway, glow, hollow);
    return this.pos.length / 3 - 1;
  }

  add(g: BufferGeometry, m: Matrix4, paint: Paint, glow = 0) {
    const base = this.pos.length / 3;
    const P = g.getAttribute('position'); const N = g.getAttribute('normal');
    const p = new Vector3(); const n = new Vector3();
    for (let i = 0; i < P.count; i++) {
      p.fromBufferAttribute(P, i).applyMatrix4(m);
      n.fromBufferAttribute(N, i).transformDirection(m);
      paint(p, n, this.c);
      this.vert(p, n, this.c, 0, glow);
    }
    const I = g.getIndex();
    if (I) for (let i = 0; i < I.count; i++) this.idx.push(base + I.getX(i));
    else for (let i = 0; i < P.count; i++) this.idx.push(base + i);
  }

  // 점을 잇는 관. r은 각 점의 반지름, paint는 진행도 t(0~1)로 칠한다.
  tube(pts: Vector3[], r: number[], sides: number, paint: (t: number, out: Color) => void, fx: Fx = () => [0, 0, 0]) {
    const T = new Vector3(); const A = new Vector3(); const B = new Vector3(); const n = new Vector3(); const p = new Vector3();
    const base = this.pos.length / 3;
    A.set(0.31, 0.17, 0.93);
    pts.forEach((c, i) => {
      T.copy(pts[Math.min(i + 1, pts.length - 1)]!).sub(pts[Math.max(i - 1, 0)]!).normalize();
      A.addScaledVector(T, -A.dot(T)).normalize();
      B.crossVectors(T, A);
      const t = i / (pts.length - 1);
      paint(t, this.c);
      const f = fx(t, c);
      for (let s = 0; s < sides; s++) {
        const a = (s / sides) * Math.PI * 2;
        n.copy(A).multiplyScalar(Math.cos(a)).addScaledVector(B, Math.sin(a));
        this.vert(p.copy(c).addScaledVector(n, r[i]!), n, this.c, ...f);
      }
    });
    for (let i = 0; i < pts.length - 1; i++) for (let s = 0; s < sides; s++) {
      const a = base + i * sides + s; const b = base + i * sides + ((s + 1) % sides);
      this.idx.push(a, b, a + sides, b, b + sides, a + sides);
    }
  }

  // 아래가 고정되고 위로 갈수록 흔들리는 잎
  blade(base: Vector3, height: number, width: number, yaw: number, lean: number, color: Color, tip: Color, segs = 8, glow = 0) {
    const side = new Vector3(Math.cos(yaw), 0, Math.sin(yaw)); const n = new Vector3(-side.z, 0.25, side.x).normalize();
    const p = new Vector3(); const start = this.pos.length / 3;
    for (let i = 0; i <= segs; i++) {
      const t = i / segs; const w = width * Math.sin(Math.PI * Math.min(1, 0.18 + t * 0.82)) ** 0.7 * (1 + 0.25 * Math.sin(t * 21 + yaw * 9));
      this.c.lerpColors(color, tip, t * t);
      for (const s of [-1, 1]) {
        p.copy(base).addScaledVector(side, s * w * 0.5 + lean * t * t * height).addScaledVector(n, Math.sin(t * 5 + yaw * 3) * height * 0.05);
        p.y = base.y + height * t;
        this.vert(p, n, this.c, t * t * height * 0.16, glow * t);
      }
    }
    for (let i = 0; i < segs; i++) { const a = start + i * 2; this.idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  }

  build(): BufferGeometry {
    const g = new BufferGeometry();
    for (const [name, data] of [['position', this.pos], ['normal', this.nor], ['color', this.col], ['aFx', this.fx]] as const) g.setAttribute(name, new BufferAttribute(new Float32Array(data), 3));
    g.setIndex(this.idx);
    return g;
  }
}

// 무작위 평면으로 깎아 낸 바위
export function rockGeometry(seed: number, detail = 5, cuts = 11, rough = 0.12): BufferGeometry {
  const rng = seeded(seed);
  const planes = Array.from({ length: cuts }, () => new Vector3(rng() * 2 - 1, rng() * 1.6 - 0.6, rng() * 2 - 1).normalize());
  const depth = planes.map(() => 0.62 + rng() * 0.34);
  const g = new IcosahedronGeometry(1, detail);
  g.deleteAttribute('uv'); g.deleteAttribute('normal');
  const m = mergeVertices(g, 1e-4);
  const P = m.getAttribute('position'); const d = new Vector3();
  for (let i = 0; i < P.count; i++) {
    d.fromBufferAttribute(P, i).normalize();
    let r = 1;
    planes.forEach((n, k) => { const c = d.dot(n); if (c > 0.05) r = Math.min(r, depth[k]! / c); });
    r += (fbm3(d.x * 2.6 + seed, d.y * 2.6, d.z * 2.6) - 0.5) * rough * 2;
    P.setXYZ(i, d.x * r, d.y * r, d.z * r);
  }
  m.computeVertexNormals();
  return m;
}

export const at = (x: number, y: number, z: number, sx = 1, sy = sx, sz = sx, ry = 0, rx = 0, rz = 0) => {
  const m = new Matrix4().makeRotationY(ry);
  if (rx) m.multiply(new Matrix4().makeRotationX(rx));
  if (rz) m.multiply(new Matrix4().makeRotationZ(rz));
  return m.scale(new Vector3(sx, sy, sz)).setPosition(x, y, z);
};

// 가지를 치며 자라는 산호. flat이면 한 평면에만 퍼져 부채산호가 된다.
export function branchCoral(b: PropBuilder, rng: Rng, base: Vector3, size: number, color: Color, tip: Color, opt: { flat?: boolean; depth?: number; thick?: number; glow?: number } = {}) {
  const { flat = false, depth = flat ? 5 : 4, thick = flat ? 0.045 : 0.085, glow = 0 } = opt;
  const face = rng() * Math.PI; const px = new Vector3(Math.cos(face), 0, Math.sin(face));
  const grow = (from: Vector3, dir: Vector3, len: number, r: number, left: number) => {
    const mid = from.clone().addScaledVector(dir, len * 0.5).add(new Vector3((rng() - 0.5) * len * 0.12, 0, (rng() - 0.5) * len * 0.12));
    const end = from.clone().addScaledVector(dir, len);
    const k0 = 1 - left / depth; const k1 = 1 - (left - 1) / depth;
    const last = left <= 1;
    b.tube(last ? [from, mid, end, end.clone().addScaledVector(dir, r * 0.7)] : [from, mid, end], last ? [r, r * 0.92, r * 0.8, r * 0.15] : [r, r * 0.86, r * 0.76], flat ? 4 : 6,
      (t, c) => c.lerpColors(color, tip, (k0 + (k1 - k0) * t) ** 2), (t) => [0, glow * (k0 + (k1 - k0) * t) ** 2, 0]);
    if (last) return;
    const kids = flat ? 2 : rng() < 0.55 ? 3 : 2;
    for (let i = 0; i < kids; i++) {
      const d = dir.clone();
      if (flat) d.addScaledVector(px, (i ? 1 : -1) * (0.28 + rng() * 0.35)).normalize();
      else { const a = (i / kids) * Math.PI * 2 + rng() * 1.4; d.add(new Vector3(Math.cos(a), 0.25, Math.sin(a)).multiplyScalar(0.45 + rng() * 0.4)).normalize(); }
      grow(end, d, len * (0.68 + rng() * 0.22), r * 0.74, left - 1);
    }
  };
  grow(base, new Vector3((rng() - 0.5) * 0.3, 1, (rng() - 0.5) * 0.3).normalize(), size * (flat ? 0.3 : 0.36), size * thick, depth);
}

export function tubeSponge(b: PropBuilder, rng: Rng, base: Vector3, size: number, color: Color, tip: Color, glow = 0) {
  const n = 3 + Math.floor(rng() * 4);
  for (let i = 0; i < n; i++) {
    const a = rng() * Math.PI * 2; const h = size * (0.5 + rng() * 0.6); const r = size * (0.09 + rng() * 0.05);
    const foot = base.clone().add(new Vector3(Math.cos(a) * size * 0.16, 0, Math.sin(a) * size * 0.16));
    const top = foot.clone().add(new Vector3(Math.cos(a) * size * 0.22, h, Math.sin(a) * size * 0.22));
    const mid = foot.clone().lerp(top, 0.5).add(new Vector3(0, h * 0.06, 0));
    b.tube([foot, mid, foot.clone().lerp(top, 0.85), top, top.clone().add(new Vector3(0, -r * 0.25, 0)), foot.clone().lerp(top, 0.7)], [r * 0.7, r, r * 1.12, r * 1.3, r * 0.95, r * 0.7], 9,
      (t, c) => { c.lerpColors(color, tip, Math.min(1, t * 1.5)); if (t > 0.7) c.multiplyScalar(0.25); }, (t) => [0, t > 0.5 && t < 0.7 ? glow : 0, 0]);
  }
}

export function anemone(b: PropBuilder, rng: Rng, base: Vector3, size: number, color: Color, tip: Color, glow = 0.15) {
  for (let i = 0; i < 26; i++) {
    const a = i * 2.4; const k = Math.sqrt(i / 26); const out = new Vector3(Math.cos(a), 0, Math.sin(a));
    const foot = base.clone().addScaledVector(out, size * 0.28 * k); const h = size * (0.5 + rng() * 0.2);
    const pts = [0, 0.4, 0.75, 1].map((t) => foot.clone().addScaledVector(out, size * 0.5 * k * t * t).add(new Vector3(0, h * (t - 0.18 * k * t * t), 0)));
    const r = size * 0.042;
    b.tube(pts, [r * 1.2, r, r * 0.85, r * 1.1], 5, (t, c) => c.lerpColors(color, tip, t * t), (t) => [t * t * size * 0.14, glow * t * t * t, 0]);
  }
}

// 접시처럼 퍼지는 탁상산호
export function tableCoral(b: PropBuilder, rng: Rng, base: Vector3, size: number, color: Color, tip: Color) {
  const h = size * (0.3 + rng() * 0.25); const seed = rng() * 99;
  b.tube([base, base.clone().add(new Vector3(0, h, 0))], [size * 0.1, size * 0.16], 8, (_, c) => c.copy(color).multiplyScalar(0.6));
  const rings = [0.12, 0.45, 0.8, 1, 0.97, 0.6, 0.14];
  const pts = rings.map((_, i) => base.clone().add(new Vector3(0, h + size * [0.03, 0.05, 0.085, 0.12, 0.09, 0.03, -0.04][i]!, 0)));
  const start = pts.map((p) => p);
  b.tube(start, rings.map((r, i) => size * 0.62 * r * (0.9 + noise3(seed + i, 0, 0) * 0.2)), 18, (t, c) => c.lerpColors(color, tip, Math.max(0, 1 - Math.abs(t - 0.5) * 3)).multiplyScalar(t > 0.6 ? 0.45 : 1));
}

export function propMaterial(): ShaderMaterial {
  return new ShaderMaterial({
    uniforms: { ...G, uGloss: { value: 0.12 } },
    side: DoubleSide,
    vertexShader: `attribute vec3 color, aFx; varying vec3 vC, vN, vW, vF; uniform float uTime;
    void main(){
      vec3 p = (modelMatrix*vec4(position, 1.)).xyz;
      float ph = p.x*.6 + p.z*.45;
      p.xz += aFx.x*vec2(sin(uTime*1.1 + ph) + .45*sin(uTime*2.3 + ph*2.1 + p.y), cos(uTime*.85 + ph*1.3)*.7);
      vC = color; vF = aFx; vN = normalize(mat3(modelMatrix)*normal); vW = p;
      gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.);
    }`,
    fragmentShader: `varying vec3 vC, vN, vW, vF; uniform float uGloss; ${COMMON_GLSL}
    void main(){
      vec3 N = normalize(vN); if (!gl_FrontFacing) N = -N;
      vec3 w = abs(N); float scale = .16;
      vec4 t = texture2D(uNoise, vW.xz*scale)*w.y + texture2D(uNoise, vW.xy*scale)*w.z + texture2D(uNoise, vW.zy*scale)*w.x;
      float grain = t.r*.5 + t.a*.5;
      vec3 a = vC*mix(.62, 1.32, grain)*mix(.78, 1.06, smoothstep(.05, .5, t.b));
      N = normalize(N + (vec3(t.a, t.g, t.r) - .5)*.55*(1. - min(vF.x*4., 1.)));
      vec3 c = lit(a, N, vW, uGloss);
      c += vC*vF.y*(1.7 + .5*sin(uTime*1.7 + vW.x*1.3 + vW.z));
      gl_FragColor = vec4(atmos(c, vW), 1.);
    }`,
  });
}
