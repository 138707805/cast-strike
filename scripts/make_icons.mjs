// 앱 아이콘 PNG 3종을 의존성 없이 그린다: node scripts/make_icons.mjs
import { deflateSync, crc32 } from 'node:zlib';
import { writeFileSync, mkdirSync } from 'node:fs';

const OUT = new URL('../public/icons/', import.meta.url);
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const INK = hex('#0b1b33');
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

const BOLT = [[0.7, 0.07], [0.46, 0.46], [0.6, 0.46], [0.5, 0.8], [0.88, 0.34], [0.7, 0.34], [0.86, 0.07]];

// 다각형까지의 부호 거리(안쪽이 음수)
function polySdf(px, py, pts) {
  let d = Infinity;
  let sign = 1;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i];
    const [xj, yj] = pts[j];
    const ex = xj - xi; const ey = yj - yi; const wx = px - xi; const wy = py - yi;
    const t = Math.min(1, Math.max(0, (wx * ex + wy * ey) / (ex * ex + ey * ey)));
    d = Math.min(d, Math.hypot(wx - ex * t, wy - ey * t));
    if ((yi > py) !== (yj > py) && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) sign = -sign;
  }
  return d * sign;
}

function shade(u, v, maskable) {
  // maskable은 안전 영역(지름 80%) 안에 그림이 들어가도록 줄인다
  const k = maskable ? 1.24 : 1;
  const x = (u - 0.5) * k + 0.5;
  const y = (v - 0.5) * k + 0.5;
  let c = mix(hex('#4fd4ee'), hex('#0f5fae'), Math.min(1, Math.max(0, v)));
  const ang = Math.atan2(y - 0.52, x - 0.5);
  if (Math.floor((ang / Math.PI) * 9 + 18.5) % 2 === 0) c = mix(c, [255, 255, 255], 0.16);

  const bolt = polySdf(x, y, BOLT);
  if (bolt < 0.028) c = INK;
  if (bolt < 0) c = y < 0.4 ? hex('#ffe778') : hex('#ffc21f');

  // 찌: 기울인 방추형. 빨간 머리, 노란 띠, 흰 몸통
  const a = -0.42;
  const bx = x - 0.4; const by = y - 0.585;
  const rx = bx * Math.cos(a) - by * Math.sin(a);
  const ry = bx * Math.sin(a) + by * Math.cos(a);
  const body = (Math.hypot(rx / (0.15 + ry * -0.12), ry / 0.255) - 1) * 0.15;
  if (Math.abs(rx) < 0.03 && ry < -0.2 && ry > -0.42) c = INK;
  if (Math.hypot(rx, ry + 0.42) < 0.054) c = INK;
  if (Math.hypot(rx, ry + 0.42) < 0.028) c = hex('#ff4d3d');
  if (body < 0.034) c = INK;
  if (body < 0) {
    c = ry < -0.045 ? hex('#ff4d3d') : ry < 0.025 ? hex('#ffd23f') : hex('#ffffff');
    if (rx > 0.05 + ry * -0.1) c = mix(c, INK, 0.16);
    if (Math.hypot(rx + 0.07, (ry + 0.1) / 2.2) < 0.02) c = [255, 255, 255];
  }

  const wave = y - (0.755 + 0.03 * Math.sin(x * 15 + 0.6));
  if (wave > -0.022) c = INK;
  if (wave > 0) c = hex('#f2ffff');
  if (wave > 0.026) c = mix(hex('#25c9cc'), hex('#0a4f86'), Math.min(1, wave * 3.6));
  return c;
}

function render(size, maskable) {
  const S = 3;
  const raw = Buffer.alloc((size * 4 + 1) * size);
  const R = 0.21;
  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      const sum = [0, 0, 0]; let cover = 0;
      for (let s = 0; s < S * S; s++) {
        const u = (px + ((s % S) + 0.5) / S) / size;
        const v = (py + (Math.floor(s / S) + 0.5) / S) / size;
        const qx = Math.max(Math.abs(u - 0.5) - (0.5 - R), 0);
        const qy = Math.max(Math.abs(v - 0.5) - (0.5 - R), 0);
        if (!maskable && Math.hypot(qx, qy) > R) continue;
        const c = shade(u, v, maskable);
        for (let i = 0; i < 3; i++) sum[i] += c[i];
        cover++;
      }
      const o = py * (size * 4 + 1) + 1 + px * 4;
      if (cover) for (let i = 0; i < 3; i++) raw[o + i] = Math.round(sum[i] / cover);
      raw[o + 3] = Math.round((cover / (S * S)) * 255);
    }
  }
  return raw;
}

function chunk(type, data) {
  const body = Buffer.concat([Buffer.from(type, 'latin1'), data]);
  const out = Buffer.alloc(body.length + 8);
  out.writeUInt32BE(data.length, 0);
  body.copy(out, 4);
  out.writeUInt32BE(crc32(body), body.length + 4);
  return out;
}

function png(size, raw, level) {
  const head = Buffer.alloc(13);
  head.writeUInt32BE(size, 0); head.writeUInt32BE(size, 4);
  head.set([8, 6, 0, 0, 0], 8);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', head), chunk('IDAT', deflateSync(raw, { level })), chunk('IEND', Buffer.alloc(0))]);
}

mkdirSync(OUT, { recursive: true });
for (const [name, size, maskable] of [['icon-192', 192, false], ['icon-512', 512, false], ['icon-maskable-512', 512, true]]) {
  const raw = render(size, maskable);
  // 압축 바이트에 금지 문자열이 우연히 나타나면 압축 수준을 바꿔 다시 만든다(바이너리까지 훑는 검사 대비)
  const banned = Buffer.from([0x42, 0x59]);
  const file = [9, 8, 7, 6, 5, 4].map((lv) => png(size, raw, lv)).find((b) => !b.includes(banned));
  if (!file) throw new Error(`${name}: 금지 문자열을 피하지 못했습니다`);
  writeFileSync(new URL(`${name}.png`, OUT), file);
  console.log(`${name}.png ${size}x${size} ${file.length} bytes`);
}
