// 절차 조립형 3D 물고기. 척추 마디 체인(CPU)을 정점 셰이더가 따라가며 몸통·지느러미·꼬리를 함께 휜다.
import { BufferAttribute, BufferGeometry, Color, DoubleSide, FrontSide, Group, Mesh, ShaderMaterial, Vector2, Vector3 } from 'three';
import type { Object3D } from 'three';
import { PATTERNS } from '../core/fish';
import type { DorsalKind, FishBody, Species, TailKind } from '../core/fish';
import { seeded, range, clamp, lerp } from '../core/rng';
import { COMMON_GLSL, G } from './shared';

export const JOINTS = 18;
const PART = { body: 0, fin: 1, eye: 2, mouth: 3, tooth: 4, horn: 5, spike: 6, glow: 7, shell: 8, hair: 9 } as const;

// 같은 간격으로 잰 윤곽 값을 매끈하게 잇는다(Catmull-Rom)
export function profile(v: readonly number[], s: number): number {
  const f = clamp(s, 0, 1) * (v.length - 1); const i = Math.min(v.length - 2, Math.floor(f)); const t = f - i;
  const p = (k: number) => v[clamp(k, 0, v.length - 1)]!;
  const [a, b, c, d] = [p(i - 1), p(i), p(i + 1), p(i + 2)];
  return Math.max(0.004, 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t));
}

interface V { s: number; y: number; z: number; n: [number, number, number]; u: number; v: number; part: number; jaw?: number; flap?: number; row?: number }

// 정점 위치는 (척추 위 위치 s, 위 y, 옆 z). 실제 좌표는 셰이더가 척추를 따라 계산한다.
class RigGeo {
  private a = { position: [] as number[], normal: [] as number[], aUv: [] as number[], aPart: [] as number[], aJaw: [] as number[], aFlap: [] as number[] };
  private idx: number[] = [];
  get count() { return this.a.aPart.length; }
  add(v: V) {
    this.a.position.push(v.s, v.y, v.z); this.a.normal.push(...v.n); this.a.aUv.push(v.u, v.v);
    this.a.aPart.push(v.part); this.a.aJaw.push(v.jaw ?? 0); this.a.aFlap.push(v.flap ?? 0, v.row ?? 0);
    return this.count - 1;
  }
  tri(a: number, b: number, c: number) { this.idx.push(a, b, c); }
  // nu×nv 격자를 만들고 이어 붙인다
  grid(nu: number, nv: number, f: (u: number, v: number) => V, flip = false) {
    const base = this.count;
    for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) this.add(f(i / nu, j / nv));
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
      const a = base + i * (nv + 1) + j; const b = a + nv + 1;
      if (flip) { this.tri(a, b, a + 1); this.tri(a + 1, b, b + 1); } else { this.tri(a, a + 1, b); this.tri(a + 1, b + 1, b); }
    }
  }
  // 길이 L로 나눈 단위의 점을 잇는 관. 뿔·수염·주둥이창·등불 줄기에 쓴다.
  tube(pts: [s: number, y: number, z: number][], r: number[], sides: number, part: number, opt: { jaw?: number; flap?: (t: number) => number; row?: number } = {}, len = 1) {
    const base = this.count; const T = new Vector3(); const A = new Vector3(0.2, 0.1, 0.97); const B = new Vector3();
    const P = pts.map(([s, y, z]) => new Vector3(-s * len, y, z));
    P.forEach((_, i) => {
      T.copy(P[Math.min(i + 1, P.length - 1)]!).sub(P[Math.max(0, i - 1)]!).normalize();
      A.addScaledVector(T, -A.dot(T)); if (A.lengthSq() < 1e-6) A.set(0, 1, 0).addScaledVector(T, -T.y); A.normalize();
      B.crossVectors(T, A);
      const t = i / (P.length - 1);
      for (let k = 0; k < sides; k++) {
        const a = (k / sides) * Math.PI * 2; const c = Math.cos(a); const d = Math.sin(a);
        const n: [number, number, number] = [A.x * c + B.x * d, A.y * c + B.y * d, A.z * c + B.z * d];
        this.add({ s: pts[i]![0] - (n[0] * r[i]!) / len, y: pts[i]![1] + n[1] * r[i]!, z: pts[i]![2] + n[2] * r[i]!, n, u: t, v: k / sides, part, jaw: opt.jaw, flap: opt.flap?.(t), row: opt.row });
      }
    });
    for (let i = 0; i < P.length - 1; i++) for (let k = 0; k < sides; k++) {
      const a = base + i * sides + k; const b = base + i * sides + ((k + 1) % sides);
      this.tri(a, b, a + sides); this.tri(b, b + sides, a + sides);
    }
  }
  ball(s: number, y: number, z: number, r: number, part: number, len: number, side = 0, flat = 1) {
    this.grid(10, 12, (u, v) => {
      const a = u * Math.PI; const b = v * Math.PI * 2;
      // 축을 옆(z)으로 두어 u가 곧 눈동자 중심에서 벌어진 각도가 된다
      const nz = Math.cos(a) * (side || 1); const nx = Math.sin(a) * Math.cos(b); const ny = Math.sin(a) * Math.sin(b);
      return { s: s - (nx * r) / len, y: y + ny * r, z: z + nz * r * flat, n: [nx, ny, nz], u, v, part };
    }, side >= 0);
  }
  build(): BufferGeometry {
    const g = new BufferGeometry();
    const sizes = { position: 3, normal: 3, aUv: 2, aPart: 1, aJaw: 1, aFlap: 2 } as const;
    for (const k of Object.keys(sizes) as (keyof typeof sizes)[]) g.setAttribute(k, new BufferAttribute(new Float32Array(this.a[k]), sizes[k]));
    g.setIndex(this.idx);
    return g;
  }
}

function shape(b: FishBody) {
  const L = b.len; const H = (b.height * L) / 2; const W = (b.width * L) / 2;
  const pinch = b.plan === 'ray' ? 2.1 : 1;
  // 주둥이 끝은 잘린 원통이 아니라 둥글게 오므라든다
  const nose = (s: number) => (s < 0.075 ? 0.42 + 0.58 * Math.sqrt(1 - (1 - Math.max(0, s) / 0.075) ** 2) : 1);
  const top = (s: number) => profile(b.top, s) * H * nose(s); const bottom = (s: number) => profile(b.bottom, s) * H * nose(s); const side = (s: number) => profile(b.side, s) * W * nose(s);
  // 단면 위의 점. a: 0=오른쪽, π/2=등, π=왼쪽, 3π/2=배
  const at = (s: number, a: number): [number, number] => {
    const c = Math.cos(a); const d = Math.sin(a);
    const y = (d > 0 ? top(s) : bottom(s)) * Math.sign(d) * Math.abs(d) ** pinch;
    return [y, side(s) * Math.sign(c) * Math.abs(c) ** (b.plan === 'dragon' ? 0.85 : 1)];
  };
  return { L, H, W, top, bottom, side, at };
}

const MOUTH_A = 0.24; // 입꼬리가 옆선에서 내려온 각도(rad)

function bodyGeometry(sp: Species): BufferGeometry {
  const b = sp.body; const S = shape(b); const { L } = S; const g = new RigGeo(); const rng = seeded(sp.hp * 7 + sp.id.length);
  const long = b.plan === 'eel' || b.plan === 'dragon';
  const rings = long ? 84 : 46;
  const sAt = (u: number) => (long ? u ** 1.25 : u ** 1.15); // 머리 쪽을 촘촘하게
  const normal = (s: number, a: number): [number, number, number] => {
    const e = 1e-3; const [y0, z0] = S.at(s, a - e); const [y1, z1] = S.at(s, a + e);
    const sa = Math.max(0, s - 0.006); const sb = Math.min(1, s + 0.006); const [ya, za] = S.at(sa, a); const [yb, zb] = S.at(sb, a);
    const t = new Vector3(0, y1 - y0, z1 - z0); const d = new Vector3(-(sb - sa) * L, yb - ya, zb - za);
    const n = new Vector3().crossVectors(t, d).normalize(); const [y, z] = S.at(s, a);
    if (n.y * y + n.z * z < 0) n.negate();
    if (s < 0.004) n.lerp(new Vector3(1, n.y * 0.4, 0), 0.75).normalize();
    return [n.x, n.y, n.z];
  };
  const jawAt = (s: number) => (s < b.mouth ? (1 - s / b.mouth) ** 1.1 * b.mouth * L : 0);
  const v = (s: number, a: number, lower: boolean): V => { const [y, z] = S.at(s, a); return { s, y, z, n: normal(s, a), u: s, v: Math.sin(a), part: PART.body, jaw: lower ? jawAt(s) : 0 }; };
  const a0 = -MOUTH_A; const a1 = Math.PI + MOUTH_A;
  g.grid(rings, 18, (u, k) => v(sAt(u), lerp(a0, a1, k), false));
  g.grid(rings, 14, (u, k) => v(sAt(u), lerp(a1, Math.PI * 2 + a0, k), true));

  // 벌어진 입속: 윗입술선과 아랫입술선 사이를 잇는 어두운 면
  const lip = (s: number, a: number, low: number): V => { const [y, z] = S.at(s, a); return { s: s + 0.002, y, z: z * 0.97, n: [0.3, 0, Math.sign(z)], u: s, v: low, part: PART.mouth, jaw: low * jawAt(s) }; };
  g.grid(8, 1, (u, k) => lip(u * b.mouth, a0, k), true);
  g.grid(8, 1, (u, k) => lip(u * b.mouth, a1, k));
  // 코끝을 막는 뚜껑(윗턱·아랫턱)과 그 사이 목구멍
  const [ly] = S.at(0, a0); const lz = S.at(0, a0)[1];
  const cap = (from: number, to: number, low: number) => {
    const c = g.add({ s: -0.004, y: ly * 0.9 + (low ? -0.1 : 0.25) * S.H * 0.2, z: 0, n: [1, 0, 0], u: 0, v: low ? -0.5 : 0.3, part: PART.body, jaw: low * jawAt(0) });
    const r: number[] = [];
    for (let i = 0; i <= 12; i++) r.push(g.add({ ...v(0, lerp(from, to, i / 12), low === 1) }));
    for (let i = 0; i < 12; i++) g.tri(c, r[i]!, r[i + 1]!);
  };
  cap(a0, a1, 0); cap(a1, Math.PI * 2 + a0, 1);
  g.grid(1, 1, (u, k) => ({ s: 0.004, y: ly, z: lerp(lz, -lz, u), n: [1, 0, 0], u: 0, v: k, part: PART.mouth, jaw: k * jawAt(0) }));

  // 눈
  const er = b.eye.size * L; const ea = Math.asin(clamp(b.eye.y, -1, 1));
  for (const side of [1, -1]) {
    const [y, z] = S.at(b.eye.s, side > 0 ? ea : Math.PI - ea);
    if (b.plan === 'ray') g.ball(b.eye.s, S.top(b.eye.s) * 0.95, side * S.W * 0.13, er, PART.eye, L, side);
    else g.ball(b.eye.s, y, z - side * er * 0.42, er, PART.eye, L, side);
  }

  const has = (e: string) => b.extras.includes(e as never);
  if (has('teeth')) {
    const n = b.plan === 'dragon' ? 9 : 11; const h = b.mouth * L * (long ? 0.13 : 0.12);
    for (const side of [1, -1]) for (let i = 0; i < n; i++) for (const low of [0, 1]) {
      const s = b.mouth * (0.03 + (0.8 * (i + low * 0.5)) / n); const a = side > 0 ? a0 : a1; const [y, z] = S.at(s, a);
      const k = h * (i % 3 === 0 ? 1.35 : 0.85) * (1 - (i / n) * 0.45); const dy = low ? k : -k;
      g.tube([[s, y - dy * 0.15, z * 0.95], [s, y + dy * 0.45, z * 1.0], [s, y + dy, z * 0.93]], [k * 0.26, k * 0.17, 0.0005], 5, PART.tooth, { jaw: low * jawAt(s) }, L);
    }
  }
  if (has('spikes')) {
    for (let i = 0; i < 150; i++) {
      const s = 0.1 + 0.72 * ((i + 0.5) / 150); const a = i * 2.39996; const [y, z] = S.at(s, a); const n = normal(s, a); const h = 0.075 * L;
      if (Math.abs(s - b.eye.s) < 0.07 && Math.sin(a) > 0.1) continue;
      g.tube([[s, y, z], [s - (n[0] * h) / L, y + n[1] * h, z + n[2] * h]], [h * 0.16, 0.001], 4, PART.spike, {}, L);
    }
  }
  if (has('bill')) g.tube([[0.05, S.top(0) * 0.6, 0], [-0.02, S.top(0) * 0.35, 0], [-0.16, 0.004 * L, 0], [-0.34, -0.002 * L, 0]], [0.02, 0.0155, 0.0075, 0.001].map((r) => r * L), 9, PART.horn, {}, L);
  if (has('lamp')) {
    const y = S.top(0.12);
    g.tube([[0.15, y * 0.94, 0], [0.09, y * 1.5, 0], [-0.04, y * 1.92, 0], [-0.17, y * 1.8, 0], [-0.23, y * 1.42, 0]], [0.016, 0.011, 0.009, 0.007, 0.007].map((r) => r * L), 7, PART.hair, { flap: (t) => t * t * 0.12 * L, row: 0.3 }, L);
    g.grid(8, 10, (u, k) => { const a = u * Math.PI; const c = k * Math.PI * 2; const r = 0.058 * L; const n: [number, number, number] = [Math.sin(a) * Math.cos(c), Math.cos(a), Math.sin(a) * Math.sin(c)]; return { s: -0.23 - (n[0] * r) / L, y: y * 1.24 + n[1] * r, z: n[2] * r, n, u, v: k, part: PART.glow, flap: 0.12 * L, row: 0.3 }; }, true);
  }
  if (has('beard')) {
    const dragon = b.plan === 'dragon'; const n = dragon ? 9 : 9;
    for (let i = 0; i < n; i++) {
      const s = b.mouth * (dragon ? 0.5 : 0.35) + (i / n) * b.mouth * 0.8; const zz = (i % 3 - 1) * S.side(s) * 0.45; const y = -S.bottom(s) * 0.93; const h = L * (dragon ? 0.045 : 0.1) * (0.7 + rng() * 0.6);
      g.tube([[s, y, zz], [s + 0.012, y - h * 0.4, zz * 1.1], [s + 0.03, y - h * 0.8, zz * 1.1], [s + 0.05, y - h, zz * 1.1]], [0.09, 0.075, 0.045, 0.004].map((r) => r * h), 5, PART.hair, { jaw: jawAt(s), flap: (t) => t * t * h * 0.6, row: i }, L);
    }
  }
  if (has('barnacles')) {
    for (let i = 0; i < 34; i++) {
      const s = range(rng, 0.14, 0.72); const a = Math.PI / 2 + range(rng, -1.05, 1.05); const [y, z] = S.at(s, a); const n = normal(s, a); const r = L * range(rng, 0.008, 0.02); const h = r * 1.1;
      g.tube([[s, y, z], [s - (n[0] * h) / L, y + n[1] * h, z + n[2] * h], [s - (n[0] * h * 0.6) / L, y + n[1] * h * 0.6, z + n[2] * h * 0.6]], [r, r * 0.55, r * 0.2], 7, PART.shell, {}, L);
    }
  }
  if (has('horns')) for (const side of [1, -1]) {
    const y = S.top(0.09); const z = S.side(0.09) * 0.45 * side;
    g.tube([[0.092, y * 0.85, z], [0.115, y * 1.5, z * 1.5], [0.15, y * 1.9, z * 2], [0.19, y * 1.95, z * 2.2], [0.215, y * 2.3, z * 2.2]], [0.0105, 0.0088, 0.0066, 0.004, 0.0005].map((r) => r * L), 8, PART.horn, {}, L);
    g.tube([[0.135, y * 1.75, z * 1.8], [0.142, y * 2.15, z * 2.4], [0.15, y * 2.5, z * 2.6]], [0.005, 0.0035, 0.0004].map((r) => r * L), 6, PART.horn, {}, L);
    // 귀 지느러미처럼 펼쳐진 볏
    for (let i = 0; i < 4; i++) { const yy = y * (0.55 - i * 0.42); g.tube([[0.1, yy, z * 1.9], [0.125, yy * 1.4, z * 3.2], [0.155 - i * 0.004, yy * 1.9, z * 3.7]], [0.006, 0.0038, 0.0004].map((r) => r * L), 5, PART.horn, {}, L); }
  }
  if (has('whiskers')) for (const side of [1, -1]) {
    const z = S.side(0.02) * 0.8 * side; const y = S.top(0.02) * 0.15;
    g.tube(Array.from({ length: 12 }, (_, i) => { const t = i / 11; return [0.012 - 0.03 * Math.sin(t * 2.4) + t * t * 0.2, y + Math.sin(t * Math.PI) * 0.02 * L - t * 0.012 * L, z + side * L * 0.05 * Math.sin(t * 2.2)] as [number, number, number]; }),
      Array.from({ length: 12 }, (_, i) => L * 0.0042 * (1 - i / 11.6)), 6, PART.hair, { flap: (t) => t * t * L * 0.05, row: side }, L);
  }
  return g.build();
}

// 등지느러미 높이(0~1)
function dorsalHeight(kind: DorsalKind, u: number): number {
  const bump = Math.sin(Math.PI * clamp(u, 0, 1));
  switch (kind) {
    case 'soft': return Math.sin(Math.PI * u ** 0.62) ** 0.8 * (1 - u * 0.35);
    case 'spiky': return (u < 0.62 ? Math.sin(Math.PI * Math.min(1, 0.12 + u * 1.15)) ** 0.6 : 0.62 + 0.3 * Math.sin((u - 0.62) * 8.3)) * (1 - 0.25 * Math.abs(Math.sin(u * Math.PI * 11)) * (u < 0.62 ? 1 : 0.2)) * Math.min(1, u * 9, (1 - u) * 6);
    case 'ribbon': return Math.min(1, u * 7, (1 - u) * 5) * (0.86 + 0.14 * Math.sin(u * 60));
    case 'sail': return Math.min(1, u * 1.25) ** 1.4 * Math.min(1, (1 - u) * 5) * (1 + 0.4 * bump);
    case 'greatsail': return (Math.sin(Math.PI * u ** 0.55) ** 0.45) * (1 - 0.34 * u) * (1 - 0.1 * Math.abs(Math.sin(u * Math.PI * 17)));
    case 'shark': return Math.min(1, u * 2.1) * Math.min(1, (1 - u) * 3 + 0.1);
    case 'mane': return (0.42 + 0.58 * Math.abs(Math.sin(u * Math.PI * 21)) ** 1.6) * Math.min(1, u * 10 + 0.45) * (1 - u * 0.45);
    case 'plume': return (0.24 + 0.76 * Math.abs(Math.sin(u * Math.PI * 5)) ** 0.7) * (1.1 - u * 0.6) * Math.min(1, u * 14 + 0.2);
    case 'none': return 0;
  }
}

// 꼬리 갈래의 길이(0~1). a: -1(아래)~1(위)
function tailLength(kind: TailKind, a: number): number {
  const k = Math.abs(a);
  switch (kind) {
    case 'fork': return 0.42 + 0.62 * k ** 1.5;
    case 'fan': return 0.86 + 0.12 * Math.cos(k * 3) - 0.05 * Math.abs(Math.sin(a * 14));
    case 'moon': return 0.26 + 0.9 * k ** 2.1;
    case 'shark': return a > 0 ? 0.3 + 1.05 * k ** 1.7 : 0.3 + 0.5 * k ** 1.5;
    case 'point': return 1 - 0.35 * k;
    case 'plume': return 0.6 + 0.5 * Math.abs(Math.cos(a * Math.PI * 2.5));
  }
}
const TAIL_SPREAD: Record<TailKind, number> = { fork: 0.78, fan: 0.92, moon: 1.12, shark: 1.02, point: 0.34, plume: 0.95 };

function finGeometry(sp: Species): BufferGeometry {
  const b = sp.body; const S = shape(b); const { L } = S; const g = new RigGeo();
  const D = b.dorsal; const long = b.plan === 'eel' || b.plan === 'dragon';
  if (D.kind !== 'none') {
    const lean = { soft: 0.5, spiky: 0.35, ribbon: 0.25, sail: 0.75, greatsail: 0.42, shark: 0.95, mane: 0.9, plume: 1.15, none: 0 }[D.kind];
    const flap = { soft: 0.28, spiky: 0.14, ribbon: 0.5, sail: 0.3, greatsail: 0.22, shark: 0.04, mane: 0.45, plume: 0.6, none: 0 }[D.kind];
    g.grid(long ? 130 : D.kind === 'greatsail' ? 72 : 48, 6, (u, v) => {
      const s = lerp(D.from, D.to, u); const h = dorsalHeight(D.kind, u) * D.h * L;
      return { s: s + (v * h * lean) / L, y: S.top(Math.min(1, s)) * 0.9 + v * h, z: 0, n: [0, 0.15, 1], u: u * (long ? 5 : 1), v, part: PART.fin, flap: flap * v * v * h, row: u * 6 };
    });
    // 뒤쪽 작은 등지느러미
    if (b.plan === 'fish' && (D.kind === 'shark' || D.kind === 'greatsail')) g.grid(8, 3, (u, v) => { const h = 0.045 * L * Math.sin(Math.PI * Math.min(1, u * 0.8 + 0.2)); const s = 0.84 + u * 0.05; return { s: s + (v * h) / L, y: S.top(s) * 0.9 + v * h, z: 0, n: [0, 0, 1], u, v, part: PART.fin, flap: 0.1 * v * h }; });
  }
  // 꼬리
  const T = b.tail; const spread = TAIL_SPREAD[T.kind]; const root = (S.top(1) + S.bottom(1)) / 2;
  g.grid(30, 9, (u, v) => {
    const a = u * 2 - 1; const len = tailLength(T.kind, a) * T.size * L * v; const ang = a * spread;
    return { s: 0.985 + (Math.cos(ang) * len) / L, y: a * root * (1 - v) + Math.sin(ang) * len, z: 0, n: [0, 0, 1], u, v, part: PART.fin, flap: 0.22 * v * v * T.size * L, row: a * 1.2 };
  });
  // 뒷지느러미
  if (b.plan === 'fish') g.grid(16, 5, (u, v) => {
    const h = dorsalHeight(D.kind === 'sail' ? 'sail' : 'soft', u) * (D.kind === 'sail' ? D.h * 0.9 : Math.min(0.11, b.height * 0.42)) * L; const s = lerp(0.62, D.kind === 'sail' ? 0.9 : 0.82, u);
    return { s: s + (v * h * 0.7) / L, y: -S.bottom(s) * 0.9 - v * h, z: 0, n: [0, -0.15, 1], u, v, part: PART.fin, flap: 0.24 * v * v * h, row: 3 + u * 3 };
  });
  if (b.plan === 'eel') g.grid(90, 4, (u, v) => { const s = lerp(0.42, 1, u); const h = dorsalHeight('ribbon', u) * D.h * 0.7 * L; return { s: s + (v * h * 0.25) / L, y: -S.bottom(s) * 0.9 - v * h, z: 0, n: [0, -0.15, 1], u: u * 4, v, part: PART.fin, flap: 0.5 * v * v * h, row: 2 + u * 6 }; });
  // 가슴·배지느러미. 노처럼 젓는다.
  const paddle = (s0: number, y0: number, size: number, chord: number, out: number, down: number, sweep: number) => {
    for (const side of [1, -1]) {
      const [y, z] = S.at(s0, side > 0 ? y0 : Math.PI - y0);
      g.grid(10, 7, (u, v) => {
        const len = size * L * v * (0.62 + 0.42 * Math.sin(Math.PI * Math.min(1, u * 0.8 + 0.28)));
        const sp2 = (u - 0.35) * 0.95;
        return {
          s: s0 + (u - 0.5) * chord * (1 - v * 0.2) + (len * (sweep + sp2 * 0.45)) / L, y: y - len * (down + sp2 * 0.5), z: z * 0.92 + side * len * out,
          n: [0.2, out, side * down + side * 0.3], u, v, part: PART.fin, flap: -1, row: v * v * size * L * 0.34, // flap -1 = 노젓는 지느러미
        };
      }, side < 0);
    }
  };
  if (b.pectoral > 0) {
    const shark = D.kind === 'shark';
    const s0 = b.plan === 'dragon' ? 0.17 : b.plan === 'eel' ? 0.09 : b.plan === 'puffer' ? 0.4 : 0.29;
    paddle(s0, shark ? -0.62 : -0.24, b.pectoral, shark ? 0.12 : long ? 0.035 : 0.095, shark ? 0.86 : 0.62, shark ? 0.36 : 0.3, shark ? 0.62 : 0.66);
    if (b.plan === 'fish') paddle(0.44, -0.95, b.pectoral * 0.66, 0.075, 0.3, 0.72, 0.62);
    if (b.plan === 'dragon') paddle(0.56, -0.4, b.pectoral * 0.7, 0.03, 0.62, 0.4, 0.66);
  }
  if (b.extras.includes('streamers')) {
    const tip = tailLength(T.kind, 1) * T.size * L; const a = spread; const r = 0.007 * L;
    for (const s of [1, -1]) g.tube(Array.from({ length: 8 }, (_, i) => { const t = i / 7; return [0.985 + (Math.cos(a) * tip * 0.97) / L + t * 0.34, s * (Math.sin(a) * tip * 0.97 * (1 - t * 0.25)), 0] as [number, number, number]; }), Array.from({ length: 8 }, (_, i) => r * (1.2 - i / 7)), 5, PART.hair, { flap: (t) => 0.22 * T.size * L * (1 + t * 0.6), row: s * 1.2 }, L);
  }
  return g.build();
}

const cache = new Map<string, { body: BufferGeometry; fin: BufferGeometry }>();
export function fishGeometry(sp: Species) {
  let g = cache.get(sp.id);
  if (!g) { g = { body: bodyGeometry(sp), fin: finGeometry(sp) }; cache.set(sp.id, g); }
  return g;
}

const SPINE_GLSL = `
uniform vec3 uJ[${JOINTS}]; uniform float uLen, uPhase, uJaw, uPuff, uWing, uInflate, uHalf;
attribute vec2 aUv, aFlap; attribute float aPart, aJaw;
void spine(float s, out vec3 C, out vec3 T){
  float k = clamp(s, 0., 1.); float f = k*${(JOINTS - 1).toFixed(1)}; int i = int(min(floor(f), ${(JOINTS - 2).toFixed(1)})); float t = f - float(i);
  vec3 a = uJ[max(i - 1, 0)], b = uJ[i], c = uJ[i + 1], d = uJ[min(i + 2, ${JOINTS - 1})];
  if (i == 0) a = b*2. - c; if (i == ${JOINTS - 2}) d = c*2. - b;
  C = .5*(2.*b + (c - a)*t + (2.*a - 5.*b + 4.*c - d)*t*t + (3.*b - a - 3.*c + d)*t*t*t);
  T = -normalize(.5*((c - a) + 2.*(2.*a - 5.*b + 4.*c - d)*t + 3.*(3.*b - a - 3.*c + d)*t*t));
  C -= T*(s - k)*uLen;
}
vec3 rig(out vec3 N){
  float s = position.x; vec3 C, T; spine(s, C, T);
  vec3 S = normalize(cross(T, vec3(0., 1., 0.))); vec3 U = cross(S, T);
  vec3 q = vec3(0., position.yz);
  if (aPart < 6.5 && aPart != 1.) q.yz *= 1. + uPuff*.34*smoothstep(.06, .3, s)*smoothstep(.95, .6, s);
  if (aPart == 6.) q.yz *= 1. + uPuff*.06;
  // 턱: 경첩에서 멀수록 크게 내려간다
  q.y -= aJaw*uJaw*.62; q.x -= aJaw*uJaw*.1;
  // 지느러미 펄럭임과 노젓기
  if (aFlap.x < 0.) { q.y += aFlap.y*sin(uPhase*.62)*.9; q.x += aFlap.y*cos(uPhase*.62)*.45; }
  else q.z += aFlap.x*sin(uPhase*1.15 - s*11. - aFlap.y*1.7);
  if (uWing > 0.) { float w = abs(position.z)/uHalf; float b = w*w*uHalf*uWing; q.y += b*sin(uPhase - w*1.5 - s*3.2)*.85 + b*.22; }
  N = normalize(T*normal.x + U*normal.y + S*normal.z);
  return C + T*q.x + U*q.y + S*q.z + N*uInflate;
}`;

const VERT = `varying vec2 vUv; varying vec3 vN, vW, vL; varying float vPart, vT; ${SPINE_GLSL}
void main(){
  vec3 n; vec3 p = rig(n); vUv = aUv; vPart = aPart; vL = position; vT = position.z/uHalf;
  vec4 w = modelMatrix*vec4(p, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix)*n);
  gl_Position = projectionMatrix*viewMatrix*w;
}`;

const FRAG = `varying vec2 vUv; varying vec3 vN, vW, vL; varying float vPart, vT;
uniform vec3 uBack, uBelly, uFin, uMark; uniform vec2 uScales; uniform float uGloss, uFreeze, uFrenzy, uHit, uSil, uGlass, uEmit, uDead, uShow; uniform int uPat; uniform vec3 uEye;
${COMMON_GLSL}
float band(float x, float w){ float f = abs(fract(x) - .5)*2.; return smoothstep(w, w - .16, f); }
void main(){
  int part = int(vPart + .5); vec3 N = normalize(vN); if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(cameraPosition - vW); float s = vUv.x, y = vUv.y;
  vec3 c; float gloss = uGloss, alpha = 1.; vec3 glow = vec3(0.);
  if (part == 0) {
    float n = texture2D(uNoise, vec2(s*1.6, y*.35)).r; float n2 = texture2D(uNoise, vec2(s*5., y*1.1)).g;
    float cs = smoothstep(-.42, .3, y + (n - .5)*.3);
    c = mix(uBelly, uBack, cs); c *= mix(1.05, .66, smoothstep(.45, 1., y));
    c = mix(c, mix(uBack, uMark, .3), .28*smoothstep(.12, .0, abs(y - .06))*smoothstep(.2, .3, s)); // 옆줄
    if (uPat == 1) { vec2 q = vec2(s*16., y*5.); q.x += .5*floor(mod(q.y, 2.)); float d = length((fract(q) - .5)*vec2(1., 1.)); c = mix(c, uMark, smoothstep(.27, .2, d)*smoothstep(-.1, .25, y)*.85); }
    else if (uPat == 2) c = mix(c, uMark, smoothstep(.54, .68, n + n2*.16)*smoothstep(-.5, .1, y)*.8);
    else if (uPat == 3) c = mix(c, uMark, band(s*5.5 + sin(y*2.)*.09 + (n2 - .5)*.2, .46)*smoothstep(-.6, .2, y)*smoothstep(.15, .28, s)*.82);
    else if (uPat == 4) { c = mix(c, uMark, band(s*13. + (n2 - .5)*.25, .42)*.88); c = mix(c, uFin, smoothstep(.16, .05, abs(band(s*13., .62) - .5))*.5); }
    else if (uPat == 5) { c = mix(c, vec3(.2,.34,.17), smoothstep(.42, .7, n2*.6 + n*.4 + y*.22)*.85); c = mix(c, uMark, smoothstep(.72, .78, texture2D(uNoise, vec2(s*7., y*2.)).a)*.55*smoothstep(-.4, 0., y)); }
    else if (uPat == 6) c = mix(uBack, uMark, band(s*6. + y*.42, .48)*smoothstep(.12, .2, s));
    else if (uPat == 7) { float w = .1 + .05*sin(s*24.); c = mix(c, uMark, smoothstep(w, w - .06, abs(y - .22 - .1*sin(s*8.)))*smoothstep(.12, .24, s)); glow += uMark*uEmit*smoothstep(.06, .0, abs(y - .22 - .1*sin(s*8.)))*.5; }
    else if (uPat == 8) { float r = length(vec2((s - .3)*1.5, vT)); float vein = smoothstep(.055, .0, abs(fract(atan(vT, s - .02)*7. + n*.25) - .5))*smoothstep(.05, .22, r); c = mix(c, uMark, vein*.8); c = mix(c, uFin, smoothstep(.3, 1., abs(vT))*.6); glow += uMark*vein*.22; }
    else if (uPat == 9) { float d = texture2D(uNoise, vec2(s*2.2, y*.42 + .3)).b; c = mix(c, uMark, smoothstep(.34, .22, d)*.9*smoothstep(-.75, -.2, y)); glow += uMark*uEmit*smoothstep(.2, .1, d)*.35; }
    else if (uPat == 10) { vec2 q = vec2(s*uScales.x*.36, asin(clamp(y, -1., 1.))*uScales.y*.36); q.x += .5*mod(floor(q.y), 2.); vec2 f = fract(q) - .5; float e = max(abs(f.x)*1.05, abs(f.y)); float seam = smoothstep(.38, .5, e);
      c *= 1. - seam*.62; c = mix(c, uMark, seam*.3*uEmit); glow += uMark*seam*uEmit*.42*(.6 + .4*sin(uTime*2. - s*18.)); N = normalize(N + vec3(f.x, f.y, 0.)*.32*(1. - uSil)); }
    else if (uPat == 11) { float z = abs(fract(s*7.) - .5)*2.; float line = y - .3 + (z - .5)*.52; float w = smoothstep(.11, .06, abs(line))*smoothstep(.2, .28, s)*smoothstep(.9, .8, s); c = mix(c, uMark, w); glow += uMark*w*uEmit*(.8 + .5*sin(uTime*9. + s*20.)); }
    if (uPat != 10) { // 비늘
      vec2 q = vec2(s*uScales.x, asin(clamp(y, -1., 1.))*uScales.y); q.x += .5*mod(floor(q.y), 2.); vec2 f = fract(q) - vec2(.5, .5); float d = length(f - vec2(.18, 0.));
      float fade = (1. - smoothstep(.25, .7, fwidth(q.x) + fwidth(q.y)))*smoothstep(.17, .3, s)*uGloss; float edge = smoothstep(.42, .62, d);
      c *= 1. - edge*.42*fade; c += (1. - edge)*.05*fade; N = normalize(N + (vec3(f.x, f.y, 0.)*.55)*fade);
    }
    // 아가미
    float gx = uEye.x + uEye.z*1.9 + .035; float gill = smoothstep(.013, .0, abs(s - gx - .045*(1. - y*y)))*smoothstep(.78, .6, abs(y + .1)); c *= 1. - gill*.6*step(vL.x, .5);
    c = mix(c, c*.72, smoothstep(gx + .05, gx - .02, s)*.25);
    float nv = 1. - max(dot(N, V), 0.); vec3 irid = .5 + .5*cos(6.283*(nv*1.1 + s*1.4 + y*.3 + vec3(0., .33, .67)));
    c += irid*uGloss*.16*(.3 + nv);
    if (uGlass > .5) { float w = abs(vT); alpha = mix(.94, .46, smoothstep(.12, .85, w)); glow += uFin*.16*smoothstep(.75, 1., w); }
  } else if (part == 1) {
    float ray = abs(fract(vUv.x*14. + .02*sin(vUv.y*9.)) - .5)*2.; ray = smoothstep(.68, .96, ray);
    c = mix(mix(uBack, uFin, .62), uFin, smoothstep(0., .5, y)); c = mix(c, uMark, smoothstep(.72, 1., y)*.42); c *= 1. - ray*.34; c += .12*ray*y;
    alpha = mix(1., .74, smoothstep(.1, .8, y)*(1. - ray*.7)); gloss = .35;
    float thru = max(dot(-N, vW.y < 0. ? uSunW : uSunDir), 0.); glow += c*uSunCol*thru*.32 + uFin*uEmit*smoothstep(.55, 1., y)*.35;
    if (vUv.y > .985) alpha *= .85;
  } else if (part == 2) {
    float r = vUv.x*3.1416; float pupil = smoothstep(.6, .54, r);
    c = mix(mix(uMark, vec3(1.,.92,.7), .35), vec3(.015), pupil); c = mix(c, vec3(.03), smoothstep(1.02, 1.16, r)*.86); c *= mix(.6, 1.1, smoothstep(.5, .95, r)); gloss = 2.6;
    glow += uMark*uEmit*(1. - pupil)*smoothstep(1.1, .8, r)*.8; glow += smoothstep(.2, .1, length(vec2(cos(vUv.y*6.283), sin(vUv.y*6.283))*r - vec2(.24, .34)))*vec3(1.2);
  } else if (part == 3) { c = mix(vec3(.34,.05,.07), vec3(.06,.008,.015), smoothstep(0., .5, .5 - abs(vUv.y - .5))); gloss = .15; }
  else if (part == 4) { c = vec3(.95,.93,.82); gloss = .8; }
  else if (part == 5) { c = mix(uMark, uBack, smoothstep(.1, 0., vUv.x)*.6)*(1. - .22*smoothstep(.6, 1., sin(vUv.x*60.))); gloss = .9; }
  else if (part == 6) { c = mix(uBack*.8, uBelly, vUv.x); gloss = .4; }
  else if (part == 7) { c = uMark; float pulse = .75 + .25*sin(uTime*3.); glow += uMark*2.8*pulse; }
  else if (part == 8) { c = vUv.x > .75 ? vec3(.08,.07,.06) : mix(vec3(.5,.47,.42), vec3(.88,.85,.76), vUv.x); gloss = .15; }
  else { c = mix(uBack, uFin, vUv.x); gloss = .3; glow += uFin*uEmit*vUv.x*.4; }

  if (uSil > .5) { float e = pow(1. - max(dot(N, V), 0.), 2.); gl_FragColor = vec4(vec3(.012,.03,.06) + vec3(.1,.34,.5)*e*.55, 1.); return; }
  c = mix(c, vec3(dot(c, vec3(.3,.5,.2)))*.85, uDead*.35);
  float ice = uFreeze*(.62 + .38*texture2D(uNoise, vL.xy*.6 + vL.z*.4).b); c = mix(c, vec3(.55,.82,1.)*(.35 + dot(c, vec3(.33))*.9), ice*.78); gloss += uFreeze*.8;
  vec3 o = lit(c, N, vW, gloss*.85);
  float rim = pow(1. - max(dot(N, V), 0.), 3.); float up = N.y*.5 + .5;
  o += rim*up*mix(uWTop, uSunCol, .35)*(.34 + uShow*.3);
  o += uShow*c*(.26 + .3*max(dot(N, V), 0.));
  o += glow*(1. - uFreeze*.7);
  float beat = .7 + .3*sin(uTime*18.); o += uFrenzy*vec3(2.1,.08,.04)*(pow(1. - max(dot(N, V), 0.), 2.)*1.3 + .12)*beat;
  o += uFreeze*vec3(.4,.75,1.)*rim*.8; o += uHit*vec3(1.1)*(.35 + rim);
  gl_FragColor = vec4(atmos(o, vW), alpha);
}`;

const ICE_FRAG = `varying vec2 vUv; varying vec3 vN, vW, vL; varying float vPart, vT; uniform float uFreeze; ${COMMON_GLSL}
void main(){
  vec3 V = normalize(cameraPosition - vW); float n = texture2D(uNoise, vL.xy*.42 + vL.z*.3).b; float n2 = texture2D(uNoise, vL.xy*1.3 - vL.z*.7).b;
  vec3 N = normalize(vN + vec3(n - .4, n2 - .4, .4 - n)*1.05); float f = pow(1. - abs(dot(N, V)), 2.);
  float n3 = texture2D(uNoise, vL.xy*.8 + vec2(vL.z, -vL.z)*.5 + n*.3).a; float crack = smoothstep(.035, .0, abs(n3 - .5))*.9 + smoothstep(.05, .0, abs(n2 - .3))*.4;
  vec3 c = mix(vec3(.3,.62,.95), vec3(.92,.99,1.), f) + crack*.35; c += uSunCol*pow(max(dot(reflect(-V, N), uSunW), 0.), 24.)*2.;
  gl_FragColor = vec4(atmos(c*(uAmbUp*.6 + .55), vW), uFreeze*clamp(.2 + f*.72 + crack*.3, 0., .92));
}`;

export interface SwimState { freq?: number; amp?: number; turn?: number; stiff?: number }

export class FishRig {
  readonly group = new Group();
  readonly joints = Array.from({ length: JOINTS }, () => new Vector3());
  private readonly lag = new Float32Array(JOINTS);
  private readonly ice: Mesh;
  private phase = 0;
  readonly uniforms;

  constructor(readonly species: Species) {
    const b = species.body; const L = b.len; const c = species.colors; const long = b.plan === 'eel' || b.plan === 'dragon';
    // 비늘이 정사각형에 가깝도록 몸 둘레와 길이에 맞춰 칸 수를 정한다
    const nx = long ? 78 : b.plan === 'ray' ? 60 : b.pattern === 'plates' ? 30 : 34;
    this.uniforms = {
      ...G,
      uJ: { value: this.joints }, uLen: { value: L }, uPhase: { value: 0 }, uJaw: { value: 0 }, uPuff: { value: 0 }, uWing: { value: b.plan === 'ray' ? 0.62 : 0 }, uInflate: { value: 0 }, uHalf: { value: (b.width * L) / 2 },
      uBack: { value: new Color(c.back) }, uBelly: { value: new Color(c.belly) }, uFin: { value: new Color(c.fin) }, uMark: { value: new Color(c.mark) },
      uScales: { value: new Vector2(nx, (nx * (b.height + b.width) * 0.5) / 1.35) }, uGloss: { value: b.gloss }, uPat: { value: PATTERNS.indexOf(b.pattern) }, uEye: { value: new Vector3(b.eye.s, b.eye.y, b.eye.size) },
      uFreeze: { value: 0 }, uFrenzy: { value: 0 }, uHit: { value: 0 }, uSil: { value: 0 }, uDead: { value: 0 }, uShow: { value: 0 },
      uGlass: { value: b.plan === 'ray' ? 1 : 0 }, uEmit: { value: species.spotId === 'abyss' ? 0.75 : 0 },
    };
    const geo = fishGeometry(species); const glass = b.plan === 'ray';
    const mat = (o: object) => new ShaderMaterial({ uniforms: this.uniforms, vertexShader: VERT, fragmentShader: FRAG, ...o });
    const body = new Mesh(geo.body, mat({ side: DoubleSide, transparent: glass }));
    const fin = new Mesh(geo.fin, mat({ side: DoubleSide, transparent: true }));
    this.ice = new Mesh(geo.body, new ShaderMaterial({ uniforms: { ...this.uniforms, uInflate: { value: 0.028 * L ** 0.5 } }, vertexShader: VERT, fragmentShader: ICE_FRAG, transparent: true, depthWrite: false, side: FrontSide }));
    body.renderOrder = 1; fin.renderOrder = 2; this.ice.renderOrder = 3;
    for (const m of [body, fin, this.ice]) { m.frustumCulled = false; this.group.add(m); }
    this.ice.visible = false;
    this.swim(0);
  }

  // 머리 마디의 각도가 뒤로 갈수록 늦게 전달되고, 그 위에 이동파를 얹어 S자로 헤엄친다.
  swim(dt: number, { freq = 1, amp = 1, turn = 0, stiff = 1 }: SwimState = {}) {
    const { plan, len, swim } = this.species.body;
    this.phase += swim.freq * freq * dt;
    this.uniforms.uPhase.value = this.phase;
    this.ice.visible = this.uniforms.uFreeze.value > 0.01;
    const seg = len / (JOINTS - 1); const long = plan === 'eel' || plan === 'dragon';
    this.lag[0] = turn;
    const follow = Math.min(1, dt * (long ? 9 : 14));
    for (let i = 1; i < JOINTS; i++) this.lag[i]! += (this.lag[i - 1]! - this.lag[i]!) * follow;
    const p = this.joints[0]!.set(len * (long ? 0.36 : 0.42), 0, 0);
    let x = p.x; let y = 0; let z = 0; let mz = 0; let my = 0;
    for (let i = 1; i < JOINTS; i++) {
      const u = i / (JOINTS - 1);
      const env = long ? 0.3 + 0.7 * u : 0.1 + 0.9 * u ** 1.6;
      const wave = this.phase - u * swim.waves * Math.PI * 2;
      const yaw = this.lag[i]! * stiff + env * swim.amp * amp * Math.sin(wave);
      const pitch = plan === 'dragon' ? env * 0.46 * amp * Math.sin(wave * 0.7 + 1) : plan === 'eel' ? env * 0.16 * amp * Math.sin(wave * 0.6) : 0;
      x -= Math.cos(yaw) * Math.cos(pitch) * seg; z -= Math.sin(yaw) * Math.cos(pitch) * seg; y += Math.sin(pitch) * seg;
      this.joints[i]!.set(x, y, z); mz += z; my += y;
    }
    // 흔들림이 무게중심을 옮기지 않게 되돌린다
    mz /= JOINTS; my /= JOINTS;
    for (const j of this.joints) { j.z -= mz; j.y -= my; }
  }

  // 꼬리지느러미와 주둥이창까지 넣은 몸 가운데의 x(원점은 가슴께에 있다)
  get middle() { return (this.joints[0]!.x + this.joints[JOINTS - 1]!.x) / 2 - this.species.body.len * (this.species.body.extras.includes('bill') ? -0.07 : 0.05); }

  mouth(out: Vector3): Vector3 {
    const a = this.joints[0]!; const b = this.joints[1]!;
    const bill = this.species.body.extras.includes('bill') ? 0.02 : 0;
    out.set(a.x + (a.x - b.x) * bill, a.y - this.species.body.height * this.species.body.len * 0.04, a.z);
    return (this.group as Object3D).localToWorld(out);
  }

  dispose() { this.group.traverse((o) => { if (o instanceof Mesh) (o.material as ShaderMaterial).dispose(); }); }
}
