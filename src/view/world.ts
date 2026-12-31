// 어장 3곳의 3D 환경. 어장마다 한 번만 만들어 두고, 수상·수중 묶음을 카메라 위치에 따라 켜고 끈다.
import {
  AdditiveBlending, BoxGeometry, BufferAttribute, BufferGeometry, Color, DoubleSide, Group, InstancedBufferAttribute, InstancedBufferGeometry,
  LineSegments, Mesh, NormalBlending, PlaneGeometry, Points, ShaderMaterial, SphereGeometry, Vector3,
} from 'three';
import { seeded, range, clamp, smooth } from '../core/rng';
import type { Rng } from '../core/rng';
import type { Spot, SpotId } from '../core/spots';
import { COMMON_GLSL, G } from './shared';
import { PropBuilder, anemone, at, branchCoral, fbm3, noise3, propMaterial, rockGeometry, tableCoral, tubeSponge } from './props';
import type { Paint } from './props';

const C = (h: string) => new Color(h);

// ── 해저 지형 ──
export function floorHeight(spot: Spot, x: number, z: number): number {
  const base = -spot.scene.floorDepth;
  const n = fbm3(x * 0.11 + 40, 3.7, z * 0.11 + 40) - 0.5;
  const side = Math.abs(x);
  const back = smooth(-26, -62, z);
  if (spot.scene.floor === 'canyon') {
    const bend = Math.sin(z * 0.09) * 3;
    const wall = smooth(7, 19, Math.abs(x - bend) + n * 7);
    return base - 5 * (1 - wall) + wall * (9 + n * 9) + n * 3 + back * 5;
  }
  if (spot.scene.floor === 'garden') return base + n * 4.2 + smooth(6, 26, side) * 4 + back * 3.5 + Math.sin(x * 0.4 + z * 0.23) * 0.35;
  return base + n * 2.4 + smooth(8, 30, side) * 4.5 + back * 3 + Math.sin(x * 0.9 + Math.sin(z * 0.35) * 1.8) * 0.12;
}

function seabed(spot: Spot): BufferGeometry {
  const w = 104; const g = new PlaneGeometry(130, 130, w, w).rotateX(-Math.PI / 2).translate(0, 0, -38);
  const P = g.getAttribute('position');
  for (let i = 0; i < P.count; i++) P.setY(i, floorHeight(spot, P.getX(i), P.getZ(i)));
  g.computeVertexNormals();
  const p = spot.palette; const sand = C(p.sand); const dark = C(p.sandDark); const rock = C(p.rock); const top = C(p.rockTop);
  const N = g.getAttribute('normal'); const col = new Float32Array(P.count * 3); const c = new Color(); const r = new Color();
  for (let i = 0; i < P.count; i++) {
    const x = P.getX(i); const z = P.getZ(i);
    const n = fbm3(x * 0.3, 9, z * 0.3);
    c.lerpColors(dark, sand, smooth(0.32, 0.62, n));
    r.lerpColors(rock, top, n);
    c.lerp(r, smooth(0.86, 0.6, N.getY(i)));
    c.toArray(col, i * 3);
  }
  g.deleteAttribute('uv');
  g.setAttribute('color', new BufferAttribute(col, 3));
  g.setAttribute('aFx', new BufferAttribute(new Float32Array(P.count * 3), 3));
  return g;
}

const rockPaint = (low: Color, high: Color, seed: number): Paint => (p, n, out) => {
  const k = clamp(n.y * 0.75 + 0.1 + (noise3(p.x * 1.4 + seed, p.y * 1.4, p.z * 1.4) - 0.5) * 0.9, 0, 1);
  out.lerpColors(low, high, k * k);
};

// 화면 앞을 가리지 않도록 물고기가 노는 복도를 비워 두고 자리를 고른다
function spread(rng: Rng, n: number, fn: (x: number, z: number, near: number) => void) {
  for (let i = 0; i < n; i++) {
    const z = -range(rng, 5, 52);
    const lane = 2.4 + Math.max(0, -z - 6) * 0.05;
    const x = (rng() < 0.5 ? -1 : 1) * (lane + rng() ** 1.4 * (4 + -z * 0.42));
    fn(x, z, 1 - clamp(-z / 52, 0, 1));
  }
}

function underwaterProps(spot: Spot): BufferGeometry {
  const b = new PropBuilder(); const rng = seeded(spot.id.length * 991 + spot.scene.floorDepth);
  const p = spot.palette; const [p0, p1, p2] = p.plants.map(C) as [Color, Color, Color];
  const rock = C(p.rock); const top = C(p.rockTop); const glow = C(p.glow); const white = C('#fff4e4');
  const rocks = Array.from({ length: 5 }, (_, i) => rockGeometry(i * 7 + 3, 4));
  const ground = (x: number, z: number) => floorHeight(spot, x, z);
  const boulder = (x: number, z: number, s: number, tall = 1) => {
    const y = ground(x, z);
    b.add(rocks[Math.floor(rng() * 5)]!, at(x, y + s * tall * 0.32, z, s, s * tall, s * range(rng, 0.8, 1.2), rng() * 6), rockPaint(rock, top, rng() * 9));
    return y + s * tall * 0.95;
  };
  const v = (x: number, y: number, z: number) => new Vector3(x, y, z);
  const kelp = (x: number, z: number, h: number, col: Color, tip: Color, n = 5, g = 0) => {
    for (let i = 0; i < n; i++) { const dx = range(rng, -0.5, 0.5); const dz = range(rng, -0.5, 0.5); b.blade(v(x + dx, ground(x + dx, z + dz) - 0.1, z + dz), h * range(rng, 0.6, 1.1), range(rng, 0.16, 0.3), rng() * 6, range(rng, -0.12, 0.12), col, tip, 11, g); }
  };
  const grass = (x: number, z: number, h: number, col: Color, tip: Color, g = 0) => {
    for (let i = 0; i < 12; i++) { const dx = range(rng, -0.4, 0.4); const dz = range(rng, -0.4, 0.4); b.blade(v(x + dx, ground(x + dx, z + dz) - 0.04, z + dz), h * range(rng, 0.5, 1.1), 0.055, rng() * 6, range(rng, -0.4, 0.4), col, tip, 4, g); }
  };

  if (spot.scene.floor === 'reef') {
    spread(rng, 34, (x, z) => { const s = range(rng, 0.5, 1.9); const y = boulder(x, z, s, range(rng, 0.7, 1.3)); if (rng() < 0.4) branchCoral(b, rng, v(x, y - 0.15, z), range(rng, 0.7, 1.3), p1, white); });
    for (const [x, z, s, t] of [[-6.5, -17, 2.6, 1.9], [7.5, -23, 3.2, 1.8], [-11, -31, 4.4, 1.9], [4.5, -40, 4.2, 1.7], [13, -36, 5, 1.8], [-3, -52, 5.5, 1.6]] as const) boulder(x, z, s, t);
    spread(rng, 26, (x, z) => kelp(x, z, range(rng, 1.4, 4.2), C('#1f5e3c'), p0));
    spread(rng, 40, (x, z) => grass(x, z, range(rng, 0.4, 0.9), C('#2c6a40'), p2));
    spread(rng, 9, (x, z) => tubeSponge(b, rng, v(x, ground(x, z), z), range(rng, 0.8, 1.4), p1, white));
    spread(rng, 7, (x, z) => anemone(b, rng, v(x, ground(x, z), z), range(rng, 0.7, 1.1), p1, white));
  } else if (spot.scene.floor === 'garden') {
    spread(rng, 18, (x, z) => { boulder(x, z, range(rng, 0.7, 2), range(rng, 0.7, 1.2)); });
    for (const [x, z, s, t] of [[-7, -19, 2.8, 1.6], [8.5, -26, 3.4, 1.6], [-10, -36, 4.6, 1.5], [3.5, -46, 5, 1.3], [15, -40, 5, 1.6]] as const) boulder(x, z, s, t);
    const cols = [p0, p1, p2, C('#ff86b8'), C('#38d6c0')];
    const pickC = () => cols[Math.floor(rng() * cols.length)]!;
    spread(rng, 54, (x, z) => branchCoral(b, rng, v(x, ground(x, z) - 0.1, z), range(rng, 0.9, 2.4), pickC(), white));
    spread(rng, 26, (x, z) => branchCoral(b, rng, v(x, ground(x, z) - 0.1, z), range(rng, 1.6, 3.4), pickC(), white, { flat: true }));
    spread(rng, 20, (x, z) => tableCoral(b, rng, v(x, ground(x, z) - 0.1, z), range(rng, 1.2, 2.6), pickC(), white));
    spread(rng, 18, (x, z) => tubeSponge(b, rng, v(x, ground(x, z) - 0.1, z), range(rng, 1, 2.2), pickC(), white));
    spread(rng, 14, (x, z) => anemone(b, rng, v(x, ground(x, z), z), range(rng, 0.8, 1.5), pickC(), white, 0.25));
    spread(rng, 20, (x, z) => kelp(x, z, range(rng, 1.6, 4.4), C('#5a2f86'), p1, 4));
    spread(rng, 26, (x, z) => grass(x, z, range(rng, 0.4, 1), C('#7a3f94'), p0));
  } else {
    const spire = (x: number, z: number, s: number, h: number) => { const y = ground(x, z); b.add(rocks[Math.floor(rng() * 5)]!, at(x, y + h * 0.3, z, s, h, s, rng() * 6, range(rng, -0.12, 0.12), range(rng, -0.12, 0.12)), rockPaint(rock, top, rng() * 9)); };
    for (const [x, z, s, h] of [[-5.5, -15, 1.7, 6.5], [6.5, -20, 2, 8], [-8, -27, 2.8, 10], [9, -33, 3, 11], [-3.6, -41, 2.6, 9.5], [4.5, -50, 3.6, 12], [-12, -46, 4, 13]] as const) spire(x, z, s, h);
    spread(rng, 26, (x, z) => { boulder(x, z, range(rng, 0.6, 2.2), range(rng, 0.8, 1.9)); });
    const bulbs = (x: number, z: number, h: number, col: Color) => {
      const y = ground(x, z); const bend = range(rng, -0.4, 0.4);
      const pts = [0, 0.35, 0.7, 0.92, 1].map((t) => v(x + bend * t * t * h, y + h * t, z));
      b.tube(pts, [0.05, 0.035, 0.03, 0.03, 0.03], 5, (t, c) => c.lerpColors(rock, col, t), (t) => [t * t * h * 0.12, t * 0.5, 0]);
      const e = pts[4]!; const r = range(rng, 0.09, 0.2);
      b.tube([-1, -0.7, 0, 0.7, 1].map((k) => v(e.x, e.y + r * 0.9 + k * r, e.z)), [0.01, 0.7, 1, 0.7, 0.01].map((k) => r * k), 8, (_, c) => c.copy(col), () => [h * 0.12, 1.5, 0]);
    };
    spread(rng, 46, (x, z) => { const n = 2 + Math.floor(rng() * 4); const col = [p0, p1, p2][Math.floor(rng() * 3)]!; for (let i = 0; i < n; i++) bulbs(x + range(rng, -0.7, 0.7), z + range(rng, -0.7, 0.7), range(rng, 0.8, 3.2), col); });
    spread(rng, 26, (x, z) => kelp(x, z, range(rng, 2, 6), C('#0d2440'), glow, 4, 0.8));
    spread(rng, 14, (x, z) => anemone(b, rng, v(x, ground(x, z), z), range(rng, 0.8, 1.6), p1, glow, 1.1));
    spread(rng, 12, (x, z) => branchCoral(b, rng, v(x, ground(x, z), z), range(rng, 1.4, 2.8), C('#2a2f6a'), p2, { flat: true, glow: 0.9 }));
  }
  return b.build();
}

// ── 수면 위 ──
function island(b: PropBuilder, seed: number, x: number, z: number, w: number, h: number, low: Color, high: Color, sharp: number) {
  const n = 44; const g = new PlaneGeometry(2, 2, n, n).rotateX(-Math.PI / 2);
  const P = g.getAttribute('position');
  for (let i = 0; i < P.count; i++) {
    const px = P.getX(i); const pz = P.getZ(i); const d = Math.hypot(px, pz);
    const ridge = 1 - Math.abs(fbm3(px * 2.1 + seed, 1.5, pz * 2.1 + seed) * 2 - 1);
    const y = smooth(1, 0.12, d + (noise3(px * 3 + seed, 4, pz * 3) - 0.5) * 0.4) * (0.35 + ridge ** sharp * 0.95) - 0.04;
    P.setY(i, y);
  }
  g.computeVertexNormals();
  b.add(g, at(x, -0.4, z, w, h, w * 0.7), (p, nn, out) => out.lerpColors(low, high, clamp(smooth(0.35, 0.85, nn.y) * 0.8 + (noise3(p.x * 0.2, p.y * 0.4, p.z * 0.2) - 0.4) * 0.7, 0, 1)));
}

function surfaceProps(spot: Spot): BufferGeometry {
  const b = new PropBuilder(); const rng = seeded(spot.castBase * 31);
  const p = spot.palette; const low = C(p.isle); const high = C(p.isleTop); const rock = C(p.rock); const top = C(p.rockTop);
  const v = (x: number, y: number, z: number) => new Vector3(x, y, z);
  const paintC = (c: Color): Paint => (_p, _n, out) => out.copy(c);

  if (spot.scene.platform === 'rock') {
    island(b, 3, -46, -190, 62, 26, low, high, 1.4); island(b, 9, 88, -290, 95, 34, low, high, 1.2); island(b, 17, -170, -420, 150, 52, low, high, 1.1); island(b, 23, 24, -430, 90, 22, low, high, 1.3);
    // 등대
    const lx = -31; const lz = -172; const ly = 9.5;
    b.tube([v(lx, ly - 5, lz), v(lx, ly + 4, lz), v(lx, ly + 4.1, lz), v(lx, ly + 7, lz)], [1.7, 1.35, 1.35, 1.15], 14, (t, c) => c.set(t > 0.3 && t < 0.7 ? '#e4573d' : '#fbf6e8'));
    b.tube([v(lx, ly + 7, lz), v(lx, ly + 7.3, lz), v(lx, ly + 7.4, lz), v(lx, ly + 9, lz), v(lx, ly + 10.4, lz)], [1.7, 1.7, 0.9, 0.95, 0.05], 12, (t, c) => c.set(t > 0.6 ? '#c43c2a' : '#fff1b8'), (t) => [0, t > 0.4 && t < 0.7 ? 1.4 : 0, 0]);
    const wet = C('#2b3436');
    const stones = Array.from({ length: 5 }, (_, i) => rockGeometry(i * 13 + 5, 9, 14, 0.1));
    const place = (x: number, y: number, z: number, s: number, sy = 0.8) => {
      const paint = rockPaint(rock, top, s * 7);
      b.add(stones[Math.floor(rng() * 5)]!, at(x, y, z, s, s * sy, s, rng() * 6, range(rng, -0.2, 0.2)), (q, n, out) => { paint(q, n, out); out.lerp(wet, smooth(0.75, 0.15, q.y) * 0.75); });
    };
    for (const [x, y, z, s, sy] of [[0.4, 0.1, 5.4, 2.6, 0.62], [-2.5, 0.15, 3.4, 1.7, 0.9], [2.8, 0, 3.1, 1.6, 0.8], [-1.1, -0.1, 2.3, 1.05, 0.7], [1.35, -0.15, 1.7, 0.9, 0.7], [-3.9, 0.2, 0.6, 1.5, 0.9], [4.4, 0.1, 0.1, 1.7, 1], [-2.4, -0.2, -0.4, 0.7, 0.7], [-6.4, 0.1, -3.4, 1.6, 1.1], [7.2, 0.2, -5, 2.1, 1.2], [-9, 0, -11, 1.8, 1], [11, 0.3, -17, 2.6, 1.4]] as const) place(x, y, z, s, sy);
  } else if (spot.scene.platform === 'pier') {
    island(b, 5, -74, -240, 80, 30, low, high, 2); island(b, 12, 96, -300, 110, 46, low, high, 1.8); island(b, 31, -200, -430, 150, 58, low, high, 1.6);
    // 바다 위 돌 아치
    const ax = 34; const az = -150;
    const arch = Array.from({ length: 15 }, (_, i) => { const a = (i / 14) * Math.PI; return v(ax + Math.cos(a) * 15, Math.sin(a) * 17 - 1, az + Math.sin(i * 2.1) * 1.2); });
    b.tube(arch, arch.map((_, i) => 5.2 - 2.4 * Math.sin((i / 14) * Math.PI) + noise3(i * 0.9, 2, 7) * 2.4), 11, (t, c) => c.lerpColors(low, high, 0.2 + 0.6 * Math.sin(t * Math.PI)));
    island(b, 41, ax + 21, az - 3, 14, 11, low, high, 1.5); island(b, 47, ax - 21, az + 2, 11, 7, low, high, 1.5);
    const wood = [C('#8a5a3c'), C('#7a4d36'), C('#9c6a46')]; const dark = C('#4a2c26');
    const plank = new BoxGeometry(1, 1, 1, 3, 1, 1);
    for (let i = 0; i < 15; i++) b.add(plank, at(range(rng, -0.03, 0.03), 0.95 + range(rng, -0.012, 0.012), 6.8 - i * 0.44, 2.7, 0.09, 0.4, range(rng, -0.012, 0.012)), paintC(wood[i % 3]!));
    for (const x of [-1.2, 1.2]) b.add(plank, at(x, 0.8, 3.6, 0.16, 0.2, 7), paintC(dark));
    for (const z of [0.62, 3.4]) for (const x of [-1.38, 1.38]) {
      const h = z < 1 ? 2.15 : 1.7;
      b.tube([v(x, -3, z), v(x, h - 0.05, z), v(x, h, z), v(x, h, z)], [0.15, 0.13, 0.11, 0.01], 9, (t, c) => c.copy(dark).lerp(wood[2]!, t * 0.6));
    }
    for (const x of [-1.38, 1.38]) { const pts = Array.from({ length: 9 }, (_, i) => { const t = i / 8; return v(x, 1.72 - Math.sin(t * Math.PI) * 0.34 - t * 0.28 + 0.28 * t * t, 0.62 + t * 2.78); }); b.tube(pts, pts.map(() => 0.025), 5, (_, c) => c.set('#d8b98a')); }
    // 등불
    b.tube([v(-1.38, 2.15, 0.62), v(-1.38, 2.52, 0.62), v(-1.22, 2.62, 0.55), v(-1.06, 2.56, 0.5)], [0.025, 0.025, 0.022, 0.02], 5, (_, c) => c.copy(dark));
    b.tube([2.54, 2.5, 2.3, 2.26, 2.25].map((y) => v(-1.06, y, 0.5)), [0.02, 0.1, 0.12, 0.09, 0.01], 10, (t, c) => c.set(t < 0.15 ? '#4a2c26' : '#ffd27a'), (t) => [0, t > 0.1 && t < 0.9 ? 0.9 : 0, 0]);
  } else {
    for (let i = 0; i < 9; i++) { const x = range(rng, -130, 130); const z = -range(rng, 130, 300); island(b, i * 7 + 2, x, z, range(rng, 9, 24), range(rng, 16, 44), low, high, 2.6); }
    // 뱃머리
    const hull = C('#2e4a66'); const trim = C('#d8e4ee'); const deck = C('#6b5a4e');
    const rail = (s: number, y: number) => Array.from({ length: 13 }, (_, i) => { const t = i / 12; return v(s * 1.75 * Math.sqrt(1 - t ** 2.2), y + t * t * 0.42, 6.6 - t * 6.4); });
    for (const s of [-1, 1]) {
      const r0 = rail(s, 1.28);
      b.tube(r0, r0.map(() => 0.075), 8, (_, c) => c.copy(trim));
      for (let k = 0; k < 6; k++) { const r = rail(s, 1.16 - k * 0.2); r.forEach((q) => { q.x *= 1 - k * 0.07; q.z += k * 0.09; }); b.tube(r, r.map(() => 0.135), 6, (_, c) => c.copy(k === 1 ? C('#e2574c') : hull)); }
    }
    const boards = new BoxGeometry(1, 1, 1);
    for (let i = 0; i < 13; i++) { const z = 6.6 - i * 0.44; const t = (6.6 - z) / 6.4; b.add(boards, at(0, 0.78 + t * t * 0.3, z, 3.1 * Math.sqrt(Math.max(0.02, 1 - t ** 2.2)), 0.06, 0.41), paintC(deck.clone().multiplyScalar(0.85 + (i % 3) * 0.1))); }
    b.tube([v(0.9, 1.4, 1.75), v(0.9, 2.35, 1.75), v(0.9, 2.42, 1.75)], [0.03, 0.025, 0.02], 6, (_, c) => c.copy(trim));
    b.tube([2.74, 2.7, 2.46, 2.42].map((y) => v(0.9, y, 1.75)), [0.03, 0.12, 0.13, 0.05], 10, (t, c) => c.set(t < 0.2 ? '#c8d4de' : '#ffe9b0'), (t) => [0, t > 0.2 && t < 0.95 ? 1 : 0, 0]);
  }
  return b.build();
}

// ── 신광 ──
function godRays(spot: Spot): Mesh {
  const rng = seeded(71); const n = 26;
  const g = new InstancedBufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array([-1, 0, 0, 1, 0, 0, -1, 1, 0, 1, 1, 0]), 3));
  g.setIndex([0, 1, 2, 1, 3, 2]);
  const a = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) a.set([range(rng, -15, 15), -range(rng, 3, 38), range(rng, 0.35, 1.7), rng()], i * 4);
  g.setAttribute('aRay', new InstancedBufferAttribute(a, 4));
  g.instanceCount = n;
  const m = new Mesh(g, new ShaderMaterial({
    uniforms: { ...G, uPower: { value: spot.scene.rays } },
    transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide,
    vertexShader: `attribute vec4 aRay; varying vec2 vUv; varying float vA, vS; uniform vec3 uSunW; uniform float uTime;
    void main(){
      vec3 top = vec3(aRay.x + sin(uTime*.12 + aRay.w*20.)*1.2, .2, aRay.y) + modelMatrix[3].xyz;
      vec3 dir = -normalize(uSunW + vec3(0., .3, 0.)); vec3 p = top + dir*position.y*15.;
      vec3 side = normalize(cross(dir, cameraPosition - p));
      p += side*position.x*aRay.z*(.55 + position.y*1.25);
      vUv = position.xy; vS = aRay.w; float d = length(p - cameraPosition);
      vA = smoothstep(1.5, 6., d)*exp(-d*.024);
      gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.);
    }`,
    fragmentShader: `varying vec2 vUv; varying float vA, vS; uniform float uTime, uPower; uniform sampler2D uNoise; uniform vec3 uRayC; uniform vec4 uSky;
    void main(){
      float x = abs(vUv.x);
      float streak = texture2D(uNoise, vec2(vUv.x*.11 + vS*3., uTime*.018 + vS)).r;
      float a = smoothstep(1., .1, x)*smoothstep(1., .25, vUv.y)*smoothstep(0., .05, vUv.y)*smoothstep(.28, .85, streak);
      a *= .6 + .4*sin(uTime*(.35 + vS*.5) + vS*40.);
      gl_FragColor = vec4((uRayC + uSky.z*vec3(.6,.7,1.))*a*vA*uPower*.42, 1.);
    }`,
  }));
  m.frustumCulled = false;
  m.renderOrder = 5;
  return m;
}

// ── 부유물(마린 스노우) · 거품 기둥 ──
function drift(spot: Spot): Group {
  const rng = seeded(5); const grp = new Group(); const N = 280;
  const p = new Float32Array(N * 3); const s = new Float32Array(N);
  for (let i = 0; i < N; i++) { p.set([rng() * 24, rng() * 14, rng() * 24], i * 3); s[i] = rng(); }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(p, 3)); g.setAttribute('aS', new BufferAttribute(s, 1));
  const snow = new Points(g, new ShaderMaterial({
    uniforms: { ...G, uPx: PIXEL, uGlow: { value: spot.scene.storm ? 1 : 0 }, uGlowC: { value: C(spot.palette.glow) } },
    transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: `attribute float aS; varying float vA, vG; uniform float uTime, uPx, uGlow;
    void main(){
      vec3 box = vec3(24., 14., 24.);
      vec3 q = position + vec3(sin(uTime*.2 + aS*30.)*.6 + uTime*.12, -uTime*(.06 + aS*.08), cos(uTime*.17 + aS*20.)*.5);
      vec3 w = mod(q - cameraPosition, box) - box*.5 + cameraPosition;
      vec4 mv = viewMatrix*vec4(w, 1.); float d = -mv.z;
      vG = uGlow*step(.72, aS);
      vA = smoothstep(.4, 2., d)*exp(-d*.09)*step(w.y, -.05)*(.35 + .65*fract(aS*7.));
      gl_PointSize = uPx*(.011 + .03*fract(aS*13.) + vG*.05)/max(d, .3); gl_Position = projectionMatrix*mv;
    }`,
    fragmentShader: `varying float vA, vG; uniform vec3 uAmbUp, uGlowC;
    void main(){ float r = length(gl_PointCoord - .5)*2.; float a = smoothstep(1., .1, r); gl_FragColor = vec4(mix(uAmbUp*.55, uGlowC*(1.2*a*a + .2), vG)*a*vA, 1.); }`,
  }));
  const B = 110; const bp = new Float32Array(B * 3); const bs = new Float32Array(B * 2);
  const vents = [[-2.6, -8], [3.4, -13], [-5, -20], [5.5, -27], [0.8, -34], [-1.8, -5]] as const;
  for (let i = 0; i < B; i++) { const [x, z] = vents[i % vents.length]!; bp.set([x + range(rng, -0.35, 0.35), floorHeight(spot, x, z), z + range(rng, -0.35, 0.35)], i * 3); bs.set([rng(), rng()], i * 2); }
  const bg = new BufferGeometry(); bg.setAttribute('position', new BufferAttribute(bp, 3)); bg.setAttribute('aS', new BufferAttribute(bs, 2));
  const bubbles = new Points(bg, new ShaderMaterial({
    uniforms: { ...G, uPx: PIXEL },
    transparent: true, depthWrite: false, blending: NormalBlending,
    vertexShader: `attribute vec2 aS; varying float vA; varying vec3 vW; uniform float uTime, uPx;
    void main(){
      float h = -position.y; float k = fract(uTime*(.05 + aS.y*.05)*9./h + aS.x);
      vec3 w = position + vec3(sin(uTime*2.4 + aS.x*50.)*.1*(1. + k*3.), k*h, cos(uTime*2. + aS.y*50.)*.1*(1. + k*3.)) + modelMatrix[3].xyz;
      vW = w; vec4 mv = viewMatrix*vec4(w, 1.); float d = -mv.z; vA = smoothstep(.3, 1.2, d)*smoothstep(0., .06, k)*smoothstep(1., .96, k);
      gl_PointSize = uPx*(.035 + aS.y*aS.y*.11)*(.6 + k*.7)/max(d, .3); gl_Position = projectionMatrix*mv;
    }`,
    fragmentShader: `varying float vA; varying vec3 vW; ${COMMON_GLSL}
    void main(){
      vec2 q = gl_PointCoord*2. - 1.; float r = length(q); if (r > 1.) discard;
      float rim = smoothstep(.55, .95, r)*smoothstep(1., .93, r); float hi = smoothstep(.34, .0, length(q - vec2(-.35, -.42)));
      vec3 c = atmos(uWTop*1.1 + uSunCol*.25, vW);
      gl_FragColor = vec4(c + hi*uSunCol*.9, (rim*.75 + hi*.9 + .07)*vA*exp(-length(vW - cameraPosition)*.03));
    }`,
  }));
  snow.frustumCulled = bubbles.frustumCulled = false;
  snow.renderOrder = bubbles.renderOrder = 6;
  grp.add(snow, bubbles);
  return grp;
}

// 화면 세로 픽셀 × 투영 배율. 점 스프라이트 크기를 월드 단위로 맞춘다.
export const PIXEL = { value: 800 };

// ── 멀리서 맴도는 작은 물고기 떼 ──
function school(spot: Spot): Mesh {
  const g = new InstancedBufferGeometry(); const s = new SphereGeometry(1, 8, 6);
  const P = s.getAttribute('position'); const pos: number[] = [];
  for (let i = 0; i < P.count; i++) { const x = P.getX(i); pos.push(x * 0.5, P.getY(i) * 0.17 * (1 - x * 0.12), P.getZ(i) * 0.07); }
  const base = P.count; pos.push(-0.44, 0, 0, -0.78, 0.2, 0, -0.66, 0, 0, -0.78, -0.2, 0);
  g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
  g.setIndex([...Array.from(s.getIndex()!.array), base, base + 1, base + 2, base, base + 2, base + 3]);
  const rng = seeded(19); const n = 54; const a = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) a.set([rng() * 0.9 + (i % 3) * 2.1, range(rng, -1.1, 1.1), range(rng, -1.3, 1.3), i % 3], i * 4);
  g.setAttribute('aOff', new InstancedBufferAttribute(a, 4));
  g.instanceCount = n;
  const [c0, c1] = spot.palette.plants;
  const m = new Mesh(g, new ShaderMaterial({
    uniforms: { ...G, uA: { value: C(spot.scene.storm ? '#5a78c8' : c1) }, uB: { value: C(spot.scene.storm ? '#2bf0d0' : spot.id === 'coral' ? c0 : '#e8f6ff') } },
    side: DoubleSide,
    vertexShader: `attribute vec4 aOff; varying vec3 vW, vN; varying float vK; uniform float uTime;
    vec3 path(float t, float k){ float r = 7. + k*3.; return vec3(cos(t)*r*1.3, -4.6 - k*.7 + sin(t*2.)*.7, -19. - k*5. + sin(t)*r*.55); }
    void main(){
      float t = uTime*(.16 - aOff.w*.02) + aOff.x*.62; vec3 c = path(t, aOff.w); vec3 f = normalize(path(t + .02, aOff.w) - c);
      vec3 sd = normalize(cross(vec3(0.,1.,0.), f));
      vec3 p = position; p.z += sin(uTime*11. + aOff.x*30. + p.x*5.)*.06*(.5 - p.x);
      vW = c + sd*aOff.z + vec3(0., aOff.y + sin(uTime + aOff.x*9.)*.15, 0.) + (f*p.x + vec3(0.,1.,0.)*p.y + sd*p.z)*.62 + modelMatrix[3].xyz;
      vN = normalize(sd*sign(p.z + 1e-4) + vec3(0., p.y*3., 0.)); vK = p.y;
      gl_Position = projectionMatrix*viewMatrix*vec4(vW, 1.);
    }`,
    fragmentShader: `varying vec3 vW, vN; varying float vK; uniform vec3 uA, uB; ${COMMON_GLSL}
    void main(){ gl_FragColor = vec4(atmos(lit(mix(uB, uA, smoothstep(-.06, .1, vK)), normalize(vN), vW, .6), vW), 1.); }`,
  }));
  m.frustumCulled = false;
  return m;
}

function rain(): LineSegments {
  const rng = seeded(3); const n = 420; const p = new Float32Array(n * 6); const e = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) { const q = [rng() * 22, rng() * 14, rng() * 26]; p.set([...q, ...q], i * 6); e.set([0, 1], i * 2); }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(p, 3)); g.setAttribute('aE', new BufferAttribute(e, 1));
  const m = new LineSegments(g, new ShaderMaterial({
    uniforms: { ...G }, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: `attribute float aE; varying float vA; uniform float uTime;
    void main(){
      vec3 box = vec3(22., 14., 26.); vec3 q = position + vec3(-uTime*3., -uTime*19., 0.);
      vec3 w = mod(q - cameraPosition, box) - box*.5 + cameraPosition; w += vec3(.09, .55, 0.)*aE;
      vA = step(0., w.y)*(1. - aE)*smoothstep(.6, 3., length(w - cameraPosition));
      gl_Position = projectionMatrix*viewMatrix*vec4(w, 1.);
    }`,
    fragmentShader: `varying float vA; uniform vec4 uSky; void main(){ gl_FragColor = vec4(vec3(.32,.42,.6)*vA*(.55 + uSky.z), 1.); }`,
  }));
  m.frustumCulled = false;
  return m;
}

function gulls(): Mesh {
  const g = new InstancedBufferGeometry();
  // 몸통에서 두 번 꺾이는 날개
  const pos = [0, 0, 0.16, 0, 0, -0.26]; const idx: number[] = [];
  for (const s of [-1, 1]) { const b = pos.length / 3; pos.push(s * 0.45, 0, 0.13, s * 0.45, 0, -0.1, s * 1, 0, -0.12); idx.push(0, b, 1, 1, b, b + 1, b, b + 2, b + 1); }
  g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); g.setIndex(idx);
  const rng = seeded(8); const n = 7; const a = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) a.set([rng() * 6.28, range(rng, 9, 20), range(rng, 14, 40), range(rng, 0.7, 1.2)], i * 4);
  g.setAttribute('aG', new InstancedBufferAttribute(a, 4)); g.instanceCount = n;
  const m = new Mesh(g, new ShaderMaterial({
    uniforms: { ...G }, side: DoubleSide,
    vertexShader: `attribute vec4 aG; varying vec3 vW; uniform float uTime;
    void main(){
      float t = uTime*.12*aG.w + aG.x; float fl = sin(uTime*4.*aG.w + aG.x*9.)*(.35 + .65*step(0., sin(uTime*.5 + aG.x*4.)));
      vec3 p = position*1.25; p.y += abs(p.x)*(.22 + fl*.42);
      float cs = cos(-t), sn = sin(-t); p.xz = vec2(p.x*cs - p.z*sn, p.x*sn + p.z*cs);
      vW = vec3(cos(t)*aG.z, aG.y, -58. + sin(t)*aG.z*.6) + p; gl_Position = projectionMatrix*viewMatrix*vec4(vW, 1.);
    }`,
    fragmentShader: `varying vec3 vW; ${COMMON_GLSL} void main(){ gl_FragColor = vec4(atmos(uAmbUp*.55 + uSunCol*.35, vW), 1.); }`,
  }));
  m.frustumCulled = false;
  return m;
}

interface Built { above: Group; below: Group }

export class World {
  readonly group = new Group();
  private readonly mat = propMaterial();
  private readonly built = new Map<SpotId, Built>();
  private current: Built | null = null;

  setSpot(spot: Spot) {
    let w = this.built.get(spot.id);
    if (!w) {
      w = { above: new Group(), below: new Group() };
      w.above.add(new Mesh(surfaceProps(spot), this.mat), spot.scene.storm ? rain() : gulls());
      w.below.add(new Mesh(seabed(spot), this.mat), new Mesh(underwaterProps(spot), this.mat), godRays(spot), drift(spot), school(spot));
      this.built.set(spot.id, w);
      this.group.add(w.above, w.below);
    }
    for (const o of this.built.values()) o.above.visible = o.below.visible = false;
    this.current = w;
  }

  // 수중 배경은 잠수한 자리를 따라 앞뒤로 옮겨진다
  anchor(z: number) { for (const w of this.built.values()) w.below.position.z = z; }

  update(cameraY: number) {
    if (!this.current) return;
    this.current.above.visible = cameraY > -0.4;
    this.current.below.visible = cameraY < 0.4;
  }
}

