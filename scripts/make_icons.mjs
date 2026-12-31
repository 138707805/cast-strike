// 앱 아이콘 PNG 3종을 의존성 없이 그린다: node scripts/make_icons.mjs
// 찌가 떠 있는 바다를 거리 함수로 만들고 광선을 쏘아 렌더링한다.
import { deflateSync, crc32 } from 'node:zlib';
import { writeFileSync, mkdirSync } from 'node:fs';

const OUT = new URL('../public/icons/', import.meta.url);
const hex = (h) => [1, 3, 5].map((i) => (parseInt(h.slice(i, i + 2), 16) / 255) ** 2.2);
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const add = (a, b, k = 1) => a.map((v, i) => v + b[i] * k);
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const norm = (a) => { const l = Math.hypot(...a); return a.map((v) => v / l); };
const sat = (v) => Math.min(1, Math.max(0, v));
const step = (a, b, v) => { const t = sat((v - a) / (b - a)); return t * t * (3 - 2 * t); };

const SUN = norm([-0.36, 0.13, -0.9]);
const TILT = -0.3;
const [CT, ST] = [Math.cos(TILT), Math.sin(TILT)];
const local = ([x, y, z]) => { const dy = y - 0.3; return [x * CT + dy * ST, -x * ST + dy * CT, z]; };

function bobber(p) {
  const [x, y, z] = local(p);
  const r = Math.hypot(x / 0.92, y / 1.12, z / 0.92);
  const body = (r - 1) * 0.86;
  const h = Math.min(1.95, Math.max(1, y));
  const stem = Math.hypot(x, y - h, z) - (y > 1.1 && y < 1.24 ? 0.13 : 0.075);
  const tip = Math.hypot(x, y - 2.02, z) - 0.17;
  return Math.min(body, stem, tip);
}
const seaH = (x, z) => { const r = Math.hypot(x, z); return Math.sin(r * 7.5 - 1) * 0.06 * Math.exp(-r * 0.42) + Math.sin(x * 2.1 + z * 1.3) * 0.02 + Math.sin(x * 4.7 - z * 3.1) * 0.011; };

function sky(d) {
  const up = sat(d[1] * 1.6 + 0.04);
  let c = mix(hex('#ffd890'), hex('#3fc4f2'), step(0, 0.2, up)); c = mix(c, hex('#0a3f9e'), step(0.08, 0.5, up));
  const s = sat(dot(d, SUN)); c = add(c, [1, 0.86, 0.55], s ** 14 * 0.5 + s ** 90 * 0.9);
  return mix(c, [2.6, 2.3, 1.7], step(0.9925, 0.9945, s));
}

function hit(o, d) {
  let t = 0;
  for (let i = 0; i < 90 && t < 14; i++) { const k = bobber(add(o, d, t)); if (k < 0.0012) return t; t += k * 0.82; }
  return Infinity;
}
function toSea(o, d) {
  if (d[1] >= -0.001) return Infinity;
  let t = Math.max(0, (o[1] - 0.12) / -d[1]);
  for (let i = 0; i < 24; i++) { const p = add(o, d, t); const k = p[1] - seaH(p[0], p[2]); if (k < 0.0008) break; t += Math.max(0.0008, k / -d[1]) * 0.6; }
  return t;
}

function shadeBobber(p, d, bounce) {
  const e = 0.002; const n = norm([0, 1, 2].map((i) => { const q = [...p]; const r = [...p]; q[i] += e; r[i] -= e; return bobber(q) - bobber(r); }));
  const y = local(p)[1];
  const c = y > 1.86 ? hex('#ffcf4a') : y > 1.02 ? hex('#f4fbff') : y > 0.16 ? hex('#ff2f4b') : y > -0.06 ? hex('#ffcf4a') : hex('#f4fbff');
  const f = 0.04 + 0.96 * (1 - sat(-dot(n, d))) ** 5; const r = add(d, n, -2 * dot(d, n)); const half = norm(add(SUN, d, -1));
  const key = norm([-0.55, 0.75, 0.6]);
  let col = c.map((v, i) => v * (0.3 + 0.75 * sat(dot(n, key)) + 0.55 * sat(dot(n, SUN)) + [0.02, 0.1, 0.16][i] * (1.2 - n[1])));
  col = mix(col, bounce ? sky(r) : r[1] < 0 ? hex('#0e7fb0') : sky(r), f * 0.75);
  return add(col, [1, 1, 1], sat(dot(n, norm(add(key, d, -1)))) ** 160 * 1.6 + sat(dot(n, half)) ** 60 * 0.8);
}

function trace(o, d) {
  const tb = hit(o, d); const ts = toSea(o, d);
  if (tb < ts) return shadeBobber(add(o, d, tb), d, false);
  if (ts === Infinity) return sky(d);
  const p = add(o, d, ts); const near = Math.hypot(p[0], p[2]); const calm = 1 / (1 + near * 0.16); // 먼 물결은 눌러 자글거림을 없앤다
  const e = 0.01; const n = norm([(seaH(p[0] - e, p[2]) - seaH(p[0] + e, p[2])) * calm, 2 * e, (seaH(p[0], p[2] - e) - seaH(p[0], p[2] + e)) * calm]);
  const r = add(d, n, -2 * dot(d, n)); r[1] = Math.abs(r[1]); const f = 0.03 + 0.97 * (1 - sat(-dot(n, d))) ** 5; const q = add(p, n, 0.01); const tr = hit(q, r);
    let deep = mix(hex('#16cfd0'), hex('#064a9c'), step(0.8, 4.4, near)); deep = deep.map((v) => v * (0.62 + 0.38 * step(0.7, 1.9, near))); // 찌 둘레의 어두운 테
  const col = mix(deep, tr < Infinity ? shadeBobber(add(q, r, tr), r, true) : sky(r), sat(f * 1.5 + 0.06));
  return add(col, [1, 0.95, 0.8], sat(dot(n, norm(add(SUN, d, -1)))) ** 500 * 1.5);
}

const tone = (v) => { const x = v * 1.06; return sat((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14)) ** (1 / 2.2); };

function render(size, maskable) {
  const S = 2; const R = 0.215;
  const k = maskable ? 0.68 : 0.57; // maskable은 안전 영역(지름 80%) 안에 찌가 들어가도록 물러선다
  const eye = [0, 1.75, 5.4]; const fw = norm(add([0.12, 0.74, 0], eye, -1)); const rt = norm([-fw[2], 0, fw[0]]); const up = [rt[1] * fw[2] - rt[2] * fw[1], rt[2] * fw[0] - rt[0] * fw[2], rt[0] * fw[1] - rt[1] * fw[0]];
  const raw = Buffer.alloc((size * 4 + 1) * size);
  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      const sum = [0, 0, 0]; let cover = 0;
      for (let s = 0; s < S * S; s++) {
        const u = (px + ((s % S) + 0.5) / S) / size - 0.5; const v = 0.5 - (py + (Math.floor(s / S) + 0.5) / S) / size;
        if (!maskable && Math.hypot(Math.max(Math.abs(u) - 0.5 + R, 0), Math.max(Math.abs(v) - 0.5 + R, 0)) > R) continue;
        const c = trace(eye, norm(fw.map((f, i) => f + (rt[i] * u + up[i] * v) * 1.32 * k * 2 * 0.53))); const vig = 1 - (u * u + v * v) * 0.55;
        for (let i = 0; i < 3; i++) sum[i] += tone(c[i] * vig) * 255;
        cover++;
      }
      const o = py * (size * 4 + 1) + 1 + px * 4;
      if (cover) for (let i = 0; i < 3; i++) raw[o + i] = Math.round(sum[i] / cover);
      raw[o + 3] = Math.round((cover / (S * S)) * 255);
    }
  }
  return raw;
}

// 줄마다 위 줄과의 차이만 남겨(Up 필터) 부드러운 그러데이션을 작게 압축한다
function filterUp(raw, size) {
  const row = size * 4 + 1; const out = Buffer.from(raw);
  for (let y = 0; y < size; y++) { out[y * row] = 2; if (y) for (let i = 1; i < row; i++) out[y * row + i] = raw[y * row + i] - raw[(y - 1) * row + i]; }
  return out;
}

function chunk(type, data) {
  const body = Buffer.concat([Buffer.from(type, 'latin1'), data]); const out = Buffer.alloc(body.length + 8);
  out.writeUInt32BE(data.length, 0); body.copy(out, 4); out.writeUInt32BE(crc32(body), body.length + 4);
  return out;
}

// 압축 바이트에 금지 문자열이 우연히 나타나면 그 사이에서 IDAT 청크를 나눈다(바이너리까지 훑는 검사 대비)
const BANNED = Buffer.from([0x42, 0x59]);
function idat(data) {
  const parts = []; let from = 0;
  for (let at = data.indexOf(BANNED); at >= 0; at = data.indexOf(BANNED, from)) { parts.push(chunk('IDAT', data.subarray(from, at + 1))); from = at + 1; }
  return [...parts, chunk('IDAT', data.subarray(from))];
}

function png(size, raw, level) {
  const head = Buffer.alloc(13); head.writeUInt32BE(size, 0); head.writeUInt32BE(size, 4); head.set([8, 6, 0, 0, 0], 8);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', head), ...idat(deflateSync(filterUp(raw, size), { level })), chunk('IEND', Buffer.alloc(0))]);
}

mkdirSync(OUT, { recursive: true });
for (const [name, size, maskable] of [['icon-192', 192, false], ['icon-512', 512, false], ['icon-maskable-512', 512, true]]) {
  const raw = render(size, maskable);
  const file = [9, 8, 7, 6].map((lv) => png(size, raw, lv)).find((b) => !b.includes(BANNED));
  if (!file) throw new Error(`${name}: 금지 문자열을 피하지 못했습니다`);
  writeFileSync(new URL(`${name}.png`, OUT), file);
  console.log(`${name}.png ${size}x${size} ${file.length} bytes`);
}
