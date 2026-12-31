// 메인 씬: 물 위와 물속이 한 화면에 보이는 반수면 구도.
// 하늘·섬·해저는 어장마다 한 번 그려 캐시하고, 움직이는 것만 매 프레임 그린다.
import { seeded, clamp } from '../core/rng.js';
import { spotById } from '../core/spots.js';
import { ANGLERS } from '../core/anglers.js';
import { drawFish } from './fishart.js';

const TAU = Math.PI * 2;
const INK = '#0b1b33';
const MARGIN = 20; // 화면 흔들림 때 가장자리가 비지 않게 두는 여유
const MAX_PARTICLES = 420;
const lerp = (a, b, t) => a + (b - a) * t;

const canvasOf = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

function gradient(ctx, y0, y1, colors) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  colors.forEach((c, i) => g.addColorStop(i / (colors.length - 1), c));
  return g;
}

function rgba(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
}

// ── 배경 ────────────────────────────────────────
function paintSky(ctx, W, geo, spot) {
  const p = spot.palette;
  ctx.fillStyle = gradient(ctx, geo.top, geo.horizon, p.sky);
  ctx.fillRect(0, 0, W, geo.water);
  const sx = geo.x + geo.w * p.sunPos[0];
  const sy = lerp(geo.top, geo.horizon, p.sunPos[1]);
  const R = geo.u * 26;
  const halo = ctx.createRadialGradient(sx, sy, 0, sx, sy, R * 6);
  halo.addColorStop(0, rgba(p.sun, 0.9)); halo.addColorStop(0.18, rgba(p.sun, 0.42)); halo.addColorStop(1, rgba(p.sun, 0));
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, W, geo.water);
  ctx.fillStyle = p.sun;
  ctx.beginPath(); ctx.arc(sx, sy, R, 0, TAU); ctx.fill();
  if (spot.id === 'abyss') {
    ctx.fillStyle = rgba(p.sky[1], 0.25);
    for (const [dx, dy, r] of [[-0.3, -0.2, 0.22], [0.25, 0.3, 0.3], [0.35, -0.35, 0.14]]) {
      ctx.beginPath(); ctx.arc(sx + dx * R, sy + dy * R, r * R, 0, TAU); ctx.fill();
    }
  }
}

function paintIsles(ctx, W, geo, spot, rng) {
  const p = spot.palette;
  p.isle.forEach((color, layer) => {
    ctx.fillStyle = color;
    const count = 2 + layer;
    for (let i = 0; i < count; i++) {
      const x = geo.x + geo.w * ((i + rng() * 0.6) / count - 0.08);
      const w = geo.u * (90 + rng() * 90);
      const h = geo.u * (spot.id === 'coral' ? 34 : 24) * (0.7 + rng() * 0.8) * (1 - layer * 0.25);
      const y = geo.horizon + 1;
      ctx.beginPath();
      ctx.moveTo(x, y);
      if (spot.id === 'ripple') {
        ctx.bezierCurveTo(x + w * 0.2, y - h * 1.3, x + w * 0.5, y - h * 1.1, x + w * 0.62, y - h * 0.5);
        ctx.bezierCurveTo(x + w * 0.75, y - h * 0.7, x + w * 0.9, y - h * 0.2, x + w, y);
      } else if (spot.id === 'coral') {
        ctx.lineTo(x + w * 0.14, y - h * 0.8); ctx.lineTo(x + w * 0.24, y - h); ctx.lineTo(x + w * 0.46, y - h * 0.95);
        ctx.lineTo(x + w * 0.54, y - h * 0.5); ctx.lineTo(x + w * 0.8, y - h * 0.42); ctx.lineTo(x + w, y);
      } else {
        for (let k = 1; k <= 7; k++) ctx.lineTo(x + (w * k) / 8, y - h * (k % 2 ? 1.35 : 0.55) * Math.sin((k / 8) * Math.PI));
        ctx.lineTo(x + w, y);
      }
      ctx.closePath(); ctx.fill();
    }
  });
}

function paintPlant(ctx, spot, x, y, h, color, rng) {
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineCap = 'round';
  if (spot.id === 'ripple') {
    for (let i = 0; i < 4; i++) {
      const lean = (i - 1.5) * h * 0.16;
      ctx.lineWidth = h * 0.07;
      ctx.beginPath(); ctx.moveTo(x + i * 3, y);
      ctx.bezierCurveTo(x + lean - h * 0.12, y - h * 0.35, x + lean + h * 0.14, y - h * 0.65, x + lean * 1.4, y - h * (0.8 + rng() * 0.35));
      ctx.stroke();
    }
  } else if (spot.id === 'coral') {
    const kind = Math.floor(rng() * 3);
    if (kind === 0) {
      const branch = (bx, by, a, l, w) => {
        const ex = bx + Math.cos(a) * l; const ey = by + Math.sin(a) * l;
        ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(ex, ey); ctx.stroke();
        if (w > h * 0.045) { branch(ex, ey, a - 0.5, l * 0.72, w * 0.72); branch(ex, ey, a + 0.45, l * 0.68, w * 0.72); }
      };
      branch(x, y, -Math.PI / 2, h * 0.36, h * 0.13);
    } else if (kind === 1) {
      for (let i = 0; i < 5; i++) {
        const th = h * (0.45 + rng() * 0.5); const tx = x + (i - 2) * h * 0.16;
        ctx.beginPath(); ctx.roundRect(tx - h * 0.07, y - th, h * 0.14, th, h * 0.07); ctx.fill();
        ctx.save(); ctx.fillStyle = 'rgba(20,10,50,.35)'; ctx.beginPath(); ctx.ellipse(tx, y - th + h * 0.05, h * 0.045, h * 0.025, 0, 0, TAU); ctx.fill(); ctx.restore();
      }
    } else {
      ctx.beginPath(); ctx.ellipse(x, y, h * 0.42, h * 0.5, 0, Math.PI, TAU); ctx.fill();
      ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.28)'; ctx.lineWidth = h * 0.03;
      for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.ellipse(x, y, h * 0.42 * (i / 4), h * 0.5, 0, Math.PI, TAU); ctx.stroke(); }
      ctx.restore();
    }
  } else {
    const glow = ctx.createRadialGradient(x, y - h * 0.5, 0, x, y - h * 0.5, h * 0.8);
    glow.addColorStop(0, rgba(color, 0.4)); glow.addColorStop(1, rgba(color, 0));
    ctx.save(); ctx.fillStyle = glow; ctx.fillRect(x - h, y - h * 1.4, h * 2, h * 1.8); ctx.restore();
    ctx.lineWidth = h * 0.05;
    for (let i = -1; i <= 1; i++) {
      const tx = x + i * h * 0.22; const ty = y - h * (0.7 + (i ? 0 : 0.3));
      ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(tx * 0.6 + x * 0.4, y - h * 0.4, tx, ty); ctx.stroke();
      ctx.beginPath(); ctx.arc(tx, ty, h * 0.08, 0, TAU); ctx.fill();
    }
  }
}

function paintSea(ctx, W, H, geo, spot, rng) {
  const p = spot.palette;
  ctx.fillStyle = gradient(ctx, geo.horizon, geo.water, p.far);
  ctx.fillRect(0, geo.horizon, W, geo.water - geo.horizon + 2);
  ctx.fillStyle = gradient(ctx, geo.water, geo.floor + (geo.floor - geo.water) * 0.15, p.sea);
  ctx.fillRect(0, geo.water, W, H - geo.water);

  const depth = geo.floor - geo.water;
  // 먼 능선 두 겹 → 바닥
  for (let layer = 0; layer < 2; layer++) {
    ctx.fillStyle = rgba(p.floor[layer], 0.55 + layer * 0.25);
    ctx.beginPath();
    ctx.moveTo(0, H);
    const base = geo.floor - depth * (0.2 - layer * 0.1);
    const step = geo.u * (spot.id === 'abyss' ? 26 : 34);
    for (let x = 0; x <= W + step; x += step) {
      const n = rng();
      const y = base - geo.u * (spot.id === 'abyss' ? n * n * 90 : n * 34) * (1 - layer * 0.3);
      if (spot.id === 'abyss') ctx.lineTo(x, y); else ctx.quadraticCurveTo(x - step / 2, y, x, (y + base) / 2);
    }
    ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
  }
  const count = Math.ceil(W / (geo.u * 46));
  for (let i = 0; i < count; i++) {
    paintPlant(ctx, spot, (i + rng()) * (W / count), geo.floor + geo.u * 6, geo.u * (30 + rng() * 42), rgba(p.plant[i % 3], 0.95), rng);
  }
  ctx.fillStyle = gradient(ctx, geo.floor - geo.u * 6, geo.floor + geo.u * 90, [p.floor[2], p.floor[1]]);
  ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(0, geo.floor);
  for (let x = 0; x <= W + 40; x += 40) ctx.quadraticCurveTo(x + 20, geo.floor + (rng() - 0.6) * geo.u * 16, x + 40, geo.floor);
  ctx.lineTo(W + 40, H); ctx.closePath(); ctx.fill();
  for (let i = 0; i < count * 2; i++) {
    const r = geo.u * (4 + rng() * 11); const x = rng() * W; const y = geo.floor + geo.u * (2 + rng() * 24);
    ctx.fillStyle = p.rock[i % 2];
    ctx.beginPath(); ctx.ellipse(x, y, r * 1.4, r, 0, Math.PI, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.14)';
    ctx.beginPath(); ctx.ellipse(x - r * 0.3, y - r * 0.55, r * 0.5, r * 0.2, -0.3, 0, TAU); ctx.fill();
  }
}

// 앵글러가 서 있는 오른쪽 바위
function paintLedge(ctx, W, H, geo, spot) {
  const { u, ledgeX: x, ledgeY: y } = geo;
  const p = spot.palette;
  ctx.beginPath();
  ctx.moveTo(W, y - 6 * u);
  ctx.lineTo(x + 34 * u, y - 3 * u); ctx.lineTo(x + 8 * u, y); ctx.lineTo(x, y + 9 * u);
  ctx.lineTo(x + 9 * u, geo.water + 8 * u); ctx.lineTo(x + 2 * u, geo.water + 46 * u); ctx.lineTo(x + 22 * u, geo.water + 92 * u);
  ctx.lineTo(x + 14 * u, geo.water + 140 * u); ctx.lineTo(x + 34 * u, geo.floor + 8 * u); ctx.lineTo(x + 30 * u, H); ctx.lineTo(W, H);
  ctx.closePath();
  const g = ctx.createLinearGradient(0, y, 0, geo.floor);
  g.addColorStop(0, p.rock[0]); g.addColorStop(0.3, p.rock[1]); g.addColorStop(1, rgba(p.sea[2], 1));
  ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.5 * u; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,.2)';
  ctx.beginPath(); ctx.moveTo(x + 12 * u, y + 3 * u); ctx.lineTo(x + 36 * u, y); ctx.lineTo(W, y - 3 * u); ctx.lineTo(W, y + 3 * u); ctx.lineTo(x + 30 * u, y + 7 * u); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(5,12,34,.28)';
  ctx.beginPath(); ctx.moveTo(x + 30 * u, y + 16 * u); ctx.lineTo(x + 46 * u, geo.water + 10 * u); ctx.lineTo(x + 34 * u, geo.water + 60 * u); ctx.lineTo(x + 58 * u, geo.water + 20 * u); ctx.closePath(); ctx.fill();
}

function geometry(rect, waterAt) {
  const water = rect.y + rect.h * waterAt;
  const u = clamp(Math.min(rect.h / 330, rect.w / 370), 0.5, 1.7);
  return {
    x: rect.x, y: rect.y, w: rect.w, h: rect.h, u, water,
    top: Math.max(0, rect.y - 40 * u),
    horizon: water - clamp(rect.h * 0.12, 16, 70),
    floor: rect.y + rect.h * 0.95,
    ledgeX: rect.x + rect.w - 70 * u,
    ledgeY: water - 22 * u,
  };
}

// 어장 선택 카드용 축소 그림
export function paintSpotCard(canvas, spot) {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = canvas.clientWidth || 340;
  const h = canvas.clientHeight || 120;
  canvas.width = w * dpr; canvas.height = h * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  const geo = geometry({ x: 0, y: 0, w, h }, 0.48);
  const rng = seeded(spot.id.length * 97);
  paintSky(ctx, w, geo, spot);
  paintIsles(ctx, w, geo, spot, rng);
  paintSea(ctx, w, h, geo, spot, rng);
  ctx.strokeStyle = spot.palette.foam; ctx.lineWidth = 2; ctx.beginPath();
  for (let x = 0; x <= w; x += 6) ctx.lineTo(x, geo.water + Math.sin(x * 0.06) * 2);
  ctx.stroke();
}

// ── 씬 ──────────────────────────────────────────
export class Scene {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false });
    this.calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.t = 0;
    this.parts = Array.from({ length: MAX_PARTICLES }, () => ({ life: 0 }));
    this.nextPart = 0;
    this.fx = [];
    this.shake = 0;
    this.flashA = 0;
    this.flashColor = '#ffffff';
    this.angler = 0;
    this.dim = 0;
    this.iceK = 0;
    this.iceOn = false;
    this.fish = { x: 0, y: 0, len: 100, face: 1, vx: 0 };
    this.cache = null;
  }

  // rect: HUD에 가려지지 않는 영역(CSS px)
  layout(rect, spotId, waterAt = 0.38) {
    const W = window.innerWidth;
    const H = window.innerHeight;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const key = [W, H, dpr, spotId, waterAt, ...[rect.x, rect.y, rect.w, rect.h].map(Math.round)].join();
    if (key === this.key) return;
    this.key = key;
    this.W = W; this.H = H; this.dpr = dpr;
    this.canvas.width = Math.round(W * dpr);
    this.canvas.height = Math.round(H * dpr);
    this.spot = spotById(spotId);
    this.geo = geometry(rect, waterAt);
    this.buildCache();
    this.fish.x = this.geo.x + this.geo.w * 0.4;
    this.fish.y = this.geo.water + 80 * this.geo.u;
  }

  buildCache() {
    const { W, H, dpr, geo, spot } = this;
    const cw = W + MARGIN * 2;
    const ch = H + MARGIN * 2;
    const layer = (paint) => {
      const c = canvasOf(Math.ceil(cw * dpr), Math.ceil(ch * dpr));
      const x = c.getContext('2d');
      x.scale(dpr, dpr);
      paint(x);
      return c;
    };
    const g = { ...geo, x: geo.x + MARGIN };
    for (const k of ['y', 'water', 'top', 'horizon', 'floor', 'ledgeX', 'ledgeY']) g[k] += MARGIN;
    const rng = seeded(spot.id.length * 97);
    const sky = layer((x) => paintSky(x, cw, g, spot));
    const land = layer((x) => {
      paintIsles(x, cw, g, spot, rng);
      paintSea(x, cw, ch, g, spot, rng);
      paintLedge(x, cw, ch, g, spot);
    });
    const p = spot.palette;
    const clouds = Array.from({ length: spot.id === 'abyss' ? 6 : 4 }, (_, i) => {
      const s = geo.u * (0.7 + rng() * 0.7);
      const c = canvasOf(Math.ceil(170 * s * dpr), Math.ceil(70 * s * dpr));
      const x = c.getContext('2d');
      x.scale(dpr * s, dpr * s);
      x.fillStyle = gradient(x, 8, 60, [p.cloud, rgba(p.cloud, 0.25)]);
      for (let k = 0; k < 6; k++) { x.beginPath(); x.ellipse(30 + k * 22, 44 - Math.sin((k / 5) * Math.PI) * 16 - rng() * 5, 24, 17 + rng() * 6, 0, 0, TAU); x.fill(); }
      return { c, w: 170 * s, h: 70 * s, x: rng() * (W + 200), y: lerp(geo.top + 10, geo.horizon - 60 * s, rng() * (spot.id === 'abyss' ? 0.8 : 0.9)), v: 3 + rng() * 5, a: 0.6 + 0.4 * rng(), i };
    });
    const ray = this.ctx.createLinearGradient(0, geo.water, 0, geo.floor);
    ray.addColorStop(0, rgba(p.ray, 0.3)); ray.addColorStop(1, rgba(p.ray, 0));
    const school = Array.from({ length: 9 }, () => ({ x: rng() * W, d: 0.25 + rng() * 0.6, v: (8 + rng() * 14) * (rng() < 0.5 ? -1 : 1), s: 9 + rng() * 15, p: rng() * 9 }));
    const motes = Array.from({ length: 26 }, () => ({ x: rng() * W, d: rng(), s: 0.8 + rng() * 2, p: rng() * 9 }));
    const glints = Array.from({ length: 30 }, () => ({ x: rng(), d: rng() ** 1.5, p: rng() * 9, w: 6 + rng() * 22 }));
    this.cache = { sky, land, clouds, ray, school, motes, glints, frost: this.buildFrost(rng) };
  }

  buildFrost(rng) {
    const { W, H } = this;
    const c = canvasOf(Math.ceil(W / 1.5), Math.ceil(H / 1.5));
    const x = c.getContext('2d');
    x.scale(1 / 1.5, 1 / 1.5);
    const g = x.createRadialGradient(W / 2, H * 0.42, Math.min(W, H) * 0.32, W / 2, H * 0.42, Math.max(W, H) * 0.62);
    g.addColorStop(0, 'rgba(210,242,255,0)'); g.addColorStop(1, 'rgba(210,242,255,.75)');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineCap = 'round';
    const branch = (bx, by, a, l, d) => {
      const ex = bx + Math.cos(a) * l; const ey = by + Math.sin(a) * l;
      x.lineWidth = d * 0.8; x.beginPath(); x.moveTo(bx, by); x.lineTo(ex, ey); x.stroke();
      if (d > 1) for (const s of [-0.9, 0, 0.9]) branch(ex, ey, a + s * (0.8 + rng() * 0.4), l * 0.62, d - 1);
    };
    for (let i = 0; i < 22; i++) {
      const side = i % 2 ? W : 0; const y = rng() * H;
      branch(side, y, side ? Math.PI + (rng() - 0.5) : rng() - 0.5, 14 + rng() * 20, 3);
    }
    return c;
  }

  // ── 효과 API ──
  addShake(v) { this.shake = Math.max(this.shake, this.calm.matches ? v * 0.15 : v); }
  flash(color, a) { this.flashColor = color; this.flashA = Math.max(this.flashA, this.calm.matches ? a * 0.35 : a); }

  emit(type, x, y, n, opt = {}) {
    const { speed = 160, up = 0, spread = TAU, dir = -Math.PI / 2, g = 420, life = 0.8, size = 3, colors = ['#ffffff'] } = opt;
    const u = this.geo.u;
    for (let i = 0; i < n; i++) {
      const p = this.parts[this.nextPart];
      this.nextPart = (this.nextPart + 1) % MAX_PARTICLES;
      const a = dir + (Math.random() - 0.5) * spread;
      const v = speed * u * (0.35 + Math.random() * 0.75);
      p.type = type; p.x = x + (Math.random() - 0.5) * 10 * u; p.y = y;
      p.vx = Math.cos(a) * v; p.vy = Math.sin(a) * v - up * u;
      p.g = g * u; p.max = p.life = life * (0.6 + Math.random() * 0.6);
      p.size = size * u * (0.6 + Math.random() * 0.9);
      p.rot = Math.random() * TAU; p.vr = (Math.random() - 0.5) * 12;
      p.color = colors[Math.floor(Math.random() * colors.length)];
    }
  }

  ring(x, y, r, color = '#ffffff', dur = 0.9) { this.fx.push({ type: 'ring', x, y, r, color, t: 0, dur }); }

  splash(x, power = 1) {
    const y = this.geo.water;
    this.emit('drop', x, y, Math.round(16 * power), { speed: 210 * Math.sqrt(power), spread: 1.5, life: 0.8, size: 3.2, colors: ['#ffffff', '#d8f6ff', this.spot.palette.far[0]] });
    this.ring(x, y, 46 * power);
    this.ring(x, y, 26 * power, '#ffffff', 0.6);
  }

  // 컷인이 걷히는 순간의 타격 연출
  impact(i, combo) {
    const { x, y } = this.fish;
    const water = this.geo.water;
    if (i === 0) {
      this.addShake(16); this.flash('#d6fff3', 0.6);
      this.fx.push({ type: 'spout', x, t: 0, dur: 1.5 }, { type: 'surge', t: 0, dur: 1.1 });
      this.emit('drop', x, water, 70, { speed: 420, spread: 1.7, life: 1.2, size: 4.4, colors: ['#ffffff', '#a8ffe6', '#3fe0c0'] });
      this.emit('star', x, y - 10, 6, { speed: 90, g: 0, life: 1.1, size: 7, colors: ['#ffe66b'] });
    } else if (i === 1) {
      this.addShake(10); this.flash('#e6f8ff', 0.7);
      this.iceOn = true;
      this.fx.push({ type: 'nova', x, y, t: 0, dur: 0.55, color: '#dff6ff' });
      this.emit('shard', x, y, 34, { speed: 330, g: 60, life: 1.1, size: 7, colors: ['#ffffff', '#bfeaff', '#7fd0ff'] });
      this.emit('shard', x, water, 26, { speed: 260, spread: 2.4, g: 320, life: 1, size: 6, colors: ['#ffffff', '#d9f4ff'] });
    } else {
      this.addShake(14); this.flash('#fff6c2', 0.5);
      this.dim = 0.62;
      for (let k = 0; k < 3; k++) this.fx.push({ type: 'bolt', x: x + (k - 1) * 26 * this.geo.u, y, t: -k * 0.13, dur: 0.24, seed: Math.random() * 1e6, hit: false });
    }
    if (combo) {
      this.addShake(20);
      this.fx.push({ type: 'nova', x, y, t: 0, dur: 0.7, color: '#ffd23f' });
      this.emit('star', x, y, 18, { speed: 280, g: 80, life: 1, size: 8, colors: ['#ffd23f', '#ffffff', ANGLERS[i].color] });
    }
  }

  leapFish(def, len) { this.leap = { def, t: 0, dur: 1.35, len, x: this.fish.x, big: def.grade === 'legendary' }; this.splash(this.fish.x, def.grade === 'legendary' ? 3 : 1.8); this.addShake(def.grade === 'legendary' ? 14 : 7); }
  fleeFish(def, snapped) {
    if (def) this.flee = { def, t: 0, x: this.fish.x, y: this.fish.y, len: this.fish.len, dir: this.fish.face >= 0 ? 1 : -1 };
    if (snapped) { this.whip = 0.5; this.addShake(9); this.emit('spark', this.tipX ?? 0, this.tipY ?? 0, 14, { speed: 200, life: 0.5, colors: ['#ffffff', '#ff4d3d'] }); }
  }

  clear() { this.fx.length = 0; this.leap = this.flee = null; this.whip = 0; this.dim = 0; this.iceOn = false; this.iceK = 0; this.shake = 0; this.flashA = 0; for (const p of this.parts) p.life = 0; }

  waveY(x) {
    const a = this.spot.id === 'abyss' ? 2 : 1;
    const t = this.t;
    return this.geo.water + a * (Math.sin(x * 0.021 + t * 1.5) * 2.6 + Math.sin(x * 0.047 - t * 2.2) * 1.5 + Math.sin(x * 0.009 + t * 0.7) * 2.2) * (1 - this.iceK);
  }

  // ── 프레임 ──
  // dt: 게임 배율이 곱해진 시간, realDt: 실제 시간
  draw(g, dt, realDt) {
    const { ctx, W, H, dpr, geo, cache } = this;
    if (!cache) return;
    this.t += dt;
    this.shake = Math.max(0, this.shake - realDt * (12 + this.shake * 3.4));
    this.flashA = Math.max(0, this.flashA - realDt * 2.6);
    const sx = this.shake ? (Math.random() - 0.5) * this.shake : 0;
    const sy = this.shake ? (Math.random() - 0.5) * this.shake : 0;
    ctx.setTransform(dpr, 0, 0, dpr, sx * dpr, sy * dpr);

    ctx.drawImage(cache.sky, -MARGIN, -MARGIN, W + MARGIN * 2, H + MARGIN * 2);
    for (const c of cache.clouds) {
      c.x += c.v * dt;
      if (c.x > W + 20) c.x = -c.w - 20;
      ctx.globalAlpha = c.a; ctx.drawImage(c.c, c.x, c.y, c.w, c.h);
    }
    ctx.globalAlpha = 1;
    if (this.spot.id === 'abyss') this.drawDistantStorm(ctx, realDt);
    ctx.drawImage(cache.land, -MARGIN, -MARGIN, W + MARGIN * 2, H + MARGIN * 2);
    this.drawGlints(ctx);
    this.drawUnderwater(ctx, dt);

    const reeling = !!g && g.mode === 'reeling' && !!g.fish;
    if (reeling) this.moveFish(g, dt);
    this.updateIce(g, realDt);
    if (this.flee) this.drawFlee(ctx, dt);
    if (reeling) this.drawHooked(ctx, g);
    this.drawSurface(ctx);
    if (g) this.drawTackle(ctx, g, dt);
    if (this.leap) this.drawLeap(ctx, realDt);
    if (this.dim > 0) {
      // 번개가 밝은 하늘에서도 또렷하도록 장면을 잠깐 어둡게 누른다
      this.dim = Math.max(0, this.dim - dt * 1.1);
      ctx.globalAlpha = this.dim; ctx.fillStyle = '#160a3a';
      ctx.fillRect(-MARGIN, -MARGIN, W + MARGIN * 2, H + MARGIN * 2); ctx.globalAlpha = 1;
    }
    this.drawFx(ctx, dt);
    this.drawParticles(ctx, dt);
    if (this.spot.id === 'abyss') this.drawRain(ctx);
    if (this.iceK > 0.01) { ctx.globalAlpha = this.iceK * 0.9; ctx.drawImage(cache.frost, 0, 0, W, H); ctx.globalAlpha = 1; }
    if (this.flashA > 0.01) {
      ctx.globalAlpha = Math.min(1, this.flashA); ctx.fillStyle = this.flashColor;
      ctx.fillRect(-MARGIN, -MARGIN, W + MARGIN * 2, H + MARGIN * 2); ctx.globalAlpha = 1;
    }
  }

  drawGlints(ctx) {
    const { geo, cache, spot, W } = this;
    const band = geo.water - geo.horizon;
    ctx.fillStyle = spot.palette.foam;
    for (const s of cache.glints) {
      const tw = Math.sin(this.t * 2.2 + s.p * 3);
      if (tw < 0) continue;
      ctx.globalAlpha = tw * 0.75;
      const y = geo.horizon + 3 + s.d * (band - 6);
      const w = s.w * geo.u * (0.35 + s.d);
      ctx.fillRect(s.x * W - w / 2 + Math.sin(this.t * 0.6 + s.p) * 5, y, w, 1 + s.d * 1.6);
    }
    ctx.globalAlpha = 1;
  }

  drawDistantStorm(ctx, dt) {
    this.stormIn = (this.stormIn ?? 3) - dt;
    if (this.stormIn < 0) {
      this.stormIn = 4 + Math.random() * 6;
      this.fx.push({ type: 'bolt', far: true, x: this.geo.x + Math.random() * this.geo.w * 0.7, y: this.geo.horizon, t: 0, dur: 0.3, seed: Math.random() * 1e6, hit: true });
      this.flash('#9fb8ff', 0.16);
    }
  }

  drawRain(ctx) {
    ctx.strokeStyle = 'rgba(200,225,255,.32)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    const h = this.geo.water;
    for (let i = 0; i < 46; i++) {
      const x = ((i * 97.3 + this.t * 260) % (this.W + 60)) - 30;
      const y = (i * 53.7 + this.t * 900) % h;
      ctx.moveTo(this.W - x, y); ctx.lineTo(this.W - x - 4, y + 15);
    }
    ctx.stroke();
  }

  drawUnderwater(ctx, dt) {
    const { geo, cache, spot, W } = this;
    const depth = geo.floor - geo.water;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = cache.ray;
    for (let i = 0; i < 6; i++) {
      const x = W * ((i + 0.4) / 6) + Math.sin(this.t * 0.35 + i * 1.7) * 22;
      const w = (16 + 15 * Math.sin(this.t * 0.5 + i * 2.1)) * geo.u + 18;
      ctx.globalAlpha = 0.55 + 0.35 * Math.sin(this.t * 0.7 + i * 1.3);
      ctx.beginPath();
      ctx.moveTo(x, geo.water); ctx.lineTo(x + w, geo.water);
      ctx.lineTo(x + w * 1.7 + depth * 0.32, geo.floor); ctx.lineTo(x + depth * 0.2, geo.floor);
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();
    ctx.fillStyle = rgba(spot.palette.sea[2], 0.42);
    for (const f of cache.school) {
      f.x += f.v * dt;
      if (f.x > W + 40) f.x = -40; else if (f.x < -40) f.x = W + 40;
      const y = geo.water + depth * f.d + Math.sin(this.t + f.p) * 5;
      const s = f.s * geo.u; const d = Math.sign(f.v);
      ctx.beginPath();
      ctx.ellipse(f.x, y, s, s * 0.36, 0, 0, TAU);
      ctx.moveTo(f.x - d * s * 0.8, y);
      ctx.lineTo(f.x - d * s * 1.5, y - s * 0.42); ctx.lineTo(f.x - d * s * 1.5, y + s * 0.42);
      ctx.fill();
    }
    ctx.fillStyle = spot.id === 'abyss' ? '#7dffe6' : '#ffffff';
    for (const m of cache.motes) {
      const y = geo.floor - ((m.d * depth + this.t * (5 + m.s * 4)) % depth);
      ctx.globalAlpha = 0.18 + 0.3 * Math.abs(Math.sin(this.t + m.p));
      ctx.beginPath(); ctx.arc(m.x + Math.sin(this.t * 0.8 + m.p) * 8, y, m.s * geo.u, 0, TAU); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  drawSurface(ctx) {
    const { geo, spot, W } = this;
    const p = spot.palette;
    const line = (off) => { for (let x = -MARGIN; x <= W + MARGIN; x += 12) ctx.lineTo(x, this.waveY(x) + off); };
    ctx.fillStyle = p.sea[0];
    ctx.beginPath(); line(0); ctx.lineTo(W + MARGIN, geo.water + 9); ctx.lineTo(-MARGIN, geo.water + 9); ctx.closePath(); ctx.fill();
    ctx.lineJoin = 'round';
    ctx.strokeStyle = p.foam; ctx.lineWidth = 2.6 * Math.max(1, geo.u); ctx.beginPath(); line(0); ctx.stroke();
    ctx.globalAlpha = 0.35; ctx.lineWidth = 1.4; ctx.beginPath(); line(7 * geo.u); ctx.stroke(); ctx.globalAlpha = 1;
    if (this.iceK > 0.01) this.drawIceSheet(ctx);
  }

  drawIceSheet(ctx) {
    const { geo, W } = this;
    const c = this.fish.x;
    const reach = this.iceK * W * 1.1;
    const x0 = Math.max(-MARGIN, c - reach); const x1 = Math.min(W + MARGIN, c + reach);
    const y = geo.water;
    ctx.save();
    ctx.globalAlpha = Math.min(1, this.iceK * 1.4);
    ctx.fillStyle = 'rgba(206,241,255,.92)';
    ctx.beginPath(); ctx.moveTo(x0, y - 3);
    for (let x = x0, i = 0; x < x1; x += 22, i++) ctx.lineTo(x + 11, y - 5 - (i * 37 % 7) * geo.u);
    ctx.lineTo(x1, y - 3);
    for (let x = x1, i = 0; x > x0; x -= 26, i++) { ctx.lineTo(x, y + 7); ctx.lineTo(x - 13, y + 7 + (8 + (i * 53 % 22)) * geo.u * this.iceK); }
    ctx.lineTo(x0, y + 7); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.stroke();
    ctx.restore();
  }

  updateIce(g, dt) {
    const on = this.iceOn && !!g && g.freezeLeft > 0;
    if (this.iceOn && !on) {
      this.iceOn = false;
      if (g?.mode === 'reeling') this.emit('shard', this.fish.x, this.fish.y, 26, { speed: 240, g: 240, life: 0.9, size: 6, colors: ['#ffffff', '#bfeaff'] });
    }
    this.iceK = clamp(this.iceK + (on ? dt * 4 : -dt * 3), 0, 1);
    if (on && Math.random() < dt * 14) this.emit('flake', Math.random() * this.W, this.geo.y, 1, { speed: 20, g: 26, life: 2.4, size: 4 });
  }

  // ── 물고기 ──
  fishLen(def, near) {
    const k = { common: 0.92, rare: 1.18, legendary: 1.5 }[def.grade] * (def.art.shape === 'puffer' ? 0.85 : 1);
    return lerp(80, 138, near) * k * this.geo.u;
  }

  moveFish(g, dt) {
    const { geo, fish } = this;
    const near = 1 - clamp(g.distance / Math.max(1, g.castDistance), 0, 1);
    const depth = geo.floor - geo.water;
    const reachX = geo.w * (g.frenzy ? 0.31 : 0.25) * (g.countering ? 0.55 : 1);
    // 큰 물고기도 몸통이 화면 밖으로 나가지 않게 안쪽으로 붙인다
    const half = Math.min(fish.len * 0.5, geo.w * 0.36);
    const tx = clamp(geo.x + geo.w * 0.42 + g.fish.dir * reachX + (g.held ? 0 : Math.sin(this.t * 1.3) * 8), geo.x + half, geo.x + geo.w - half);
    const ty = geo.water + depth * lerp(0.7, 0.3, near) + Math.sin(this.t * 2.1) * 6;
    if (!g.held || dt === 0) {
      const k = 1 - Math.exp(-dt * (g.frenzy ? 4.2 : 2.4));
      fish.vx = (tx - fish.x) * k / Math.max(dt, 1e-4);
      fish.x += (tx - fish.x) * k;
    } else fish.vx = 0;
    fish.y += (ty - fish.y) * (1 - Math.exp(-dt * 3));
    fish.len = this.fishLen(g.fish, near);
    const face = g.fish.dir || 1;
    fish.face += (face - fish.face) * (1 - Math.exp(-dt * 11));
    fish.near = near;
    if (g.fish.dir && Math.random() < dt * (g.frenzy ? 34 : 12)) {
      const ex = this.entryX ?? fish.x;
      this.emit('drop', ex, geo.water, g.frenzy ? 3 : 1, { speed: g.frenzy ? 210 : 130, spread: 1.3, life: 0.6, size: 2.6, colors: ['#ffffff', '#d8f6ff'] });
    }
    if (Math.random() < dt * 5) this.emit('bubble', fish.x + fish.face * fish.len * 0.45, fish.y, 1, { speed: 14, g: -60, life: 1.3, size: 3 });
    if (g.input.reel && Math.random() < dt * 7) this.ring(this.entryX ?? fish.x, geo.water, 20, '#ffffff', 0.55);
  }

  drawHooked(ctx, g) {
    const { fish, geo } = this;
    const frozen = this.iceK > 0.3 && g.freezeLeft > 0;
    const pace = frozen ? 0 : g.frenzy ? 2.2 : g.fish.dir ? 1.5 : g.stunLeft > 0 ? 0.3 : 0.9;
    fish.swim = (fish.swim ?? 0) + pace * 0.0166;
    ctx.save();
    ctx.translate(fish.x, fish.y);
    const thrash = g.countering ? Math.sin(this.t * 26) * 0.09 : 0;
    ctx.rotate((g.fish.dir ? 0.06 * g.fish.dir : -0.32) + thrash + (g.stunLeft > 0 && !frozen ? Math.sin(this.t * 5) * 0.2 : 0));
    ctx.scale(Math.abs(fish.face) < 0.18 ? 0.18 * (Math.sign(fish.face) || 1) : fish.face, 1);
    ctx.globalAlpha = 0.72 + 0.28 * (fish.near ?? 0);
    if (g.fish.grade !== 'common') {
      const glow = ctx.createRadialGradient(0, 0, fish.len * 0.1, 0, 0, fish.len * 0.75);
      const c = g.fish.grade === 'legendary' ? '#ffd23f' : '#6fd4ff';
      glow.addColorStop(0, rgba(c, 0.42)); glow.addColorStop(1, rgba(c, 0));
      ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(0, 0, fish.len * 0.75, 0, TAU); ctx.fill();
    }
    drawFish(ctx, g.fish, fish.len, fish.swim);
    ctx.restore();

    if (frozen) this.drawIceBlock(ctx, fish.x, fish.y, fish.len);
    else if (g.stunLeft > 0) {
      for (let i = 0; i < 4; i++) {
        const a = this.t * 5 + (i * TAU) / 4;
        this.star(ctx, fish.x + Math.cos(a) * fish.len * 0.34, fish.y - fish.len * 0.32 + Math.sin(a) * 7, 7 * geo.u, '#ffe14a', a);
      }
    }
  }

  drawIceBlock(ctx, x, y, len) {
    const r = len * 0.62;
    ctx.save();
    ctx.translate(x, y);
    ctx.beginPath();
    for (const [i, k] of [1, 0.72, 0.8, 0.98, 0.78, 0.74, 1.02, 0.76].entries()) {
      const a = (i / 8) * TAU + 0.12;
      ctx.lineTo(Math.cos(a) * r * k, Math.sin(a) * r * k * 0.74);
    }
    ctx.closePath();
    ctx.fillStyle = 'rgba(190,236,255,.42)'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineWidth = 2.6; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-r * 0.6, -r * 0.3); ctx.lineTo(-r * 0.2, 0); ctx.lineTo(-r * 0.45, r * 0.38); ctx.moveTo(-r * 0.2, 0); ctx.lineTo(r * 0.35, -r * 0.42); ctx.moveTo(r * 0.1, -r * 0.24); ctx.lineTo(r * 0.55, r * 0.3); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.5)';
    ctx.beginPath(); ctx.moveTo(-r * 0.7, -r * 0.18); ctx.lineTo(-r * 0.3, -r * 0.5); ctx.lineTo(-r * 0.18, -r * 0.42); ctx.lineTo(-r * 0.62, -r * 0.06); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  drawFlee(ctx, dt) {
    const f = this.flee;
    f.t += dt;
    if (f.t > 1.1) { this.flee = null; return; }
    f.x += f.dir * dt * 330 * (0.4 + f.t); f.y += dt * 70;
    ctx.save();
    ctx.globalAlpha = 1 - f.t / 1.1;
    ctx.translate(f.x, f.y); ctx.scale(f.dir, 1); ctx.rotate(0.16);
    drawFish(ctx, f.def, f.len, f.t * 3);
    ctx.restore();
  }

  drawLeap(ctx, dt) {
    const L = this.leap;
    const { geo } = this;
    L.t += dt;
    const p = Math.min(1, L.t / L.dur);
    const x = lerp(L.x, geo.x + geo.w * 0.44, p);
    const y = geo.water + 30 * geo.u - Math.sin(p * Math.PI) * geo.h * 0.36;
    if (p < 0.8 && Math.random() < dt * 60) this.emit('drop', x, y, 2, { speed: 60, g: 500, life: 0.7, size: 3, colors: ['#ffffff', '#d8f6ff'] });
    ctx.save();
    ctx.translate(x, y);
    const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, L.len);
    glow.addColorStop(0, 'rgba(255,248,205,.75)'); glow.addColorStop(1, 'rgba(255,248,205,0)');
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(0, 0, L.len, 0, TAU); ctx.fill();
    ctx.rotate(lerp(-1.15, 0.75, p));
    drawFish(ctx, L.def, L.len, L.t * 3);
    ctx.restore();
    if (p >= 1) { this.splash(x, L.big ? 2.6 : 1.6); this.leap = null; }
  }

  // ── 낚싯대 · 줄 · 찌 · 앵글러 ──
  drawTackle(ctx, g, dt) {
    const { geo, fish } = this;
    const u = geo.u;
    const reeling = g.mode === 'reeling';
    const feetX = geo.ledgeX + 38 * u;
    const feetY = geo.ledgeY + 1 * u;
    // 캐스팅 준비 때는 뒤로 젖히고, 던지는 순간 앞으로 휘두른다
    const fly = g.mode === 'waiting' && g.flyLeft > 0 ? 1 - g.flyLeft / 0.8 : null;
    const target = g.mode === 'casting' ? 0.95 : fly !== null && fly < 0.4 ? -0.4 : reeling && g.input.pull ? g.input.pull * 0.24 : 0;
    this.swing = (this.swing ?? 0) + (target - (this.swing ?? 0)) * (1 - Math.exp(-dt * (g.mode === 'casting' ? 9 : 16)));
    const hand = { x: feetX - 17 * u, y: feetY - 40 * u };
    const ang = -2.42 + this.swing;
    const L = 112 * u;
    let tx = hand.x + Math.cos(ang) * L;
    let ty = hand.y + Math.sin(ang) * L;
    const load = reeling ? 0.25 + g.tension / 100 : g.mode === 'bite' ? 0.5 : 0.08;
    this.load = (this.load ?? 0) + (load - (this.load ?? 0)) * (1 - Math.exp(-dt * 10));
    const mx = hand.x + Math.cos(ang) * L * 0.62;
    const my = hand.y + Math.sin(ang) * L * 0.62;

    const land = geo.x + geo.w * lerp(0.56, 0.2, clamp(g.castDistance / 40, 0, 1));
    const aim = reeling ? fish : { x: land, y: geo.water };
    const d = Math.hypot(aim.x - tx, aim.y - ty) || 1;
    const jitter = reeling && g.tension > g.gear.safeHigh ? Math.sin(this.t * 90) * 2 * u : 0;
    tx += ((aim.x - tx) / d) * this.load * 30 * u + jitter;
    ty += ((aim.y - ty) / d) * this.load * 44 * u;
    this.tipX = tx; this.tipY = ty;

    this.drawAngler(ctx, feetX, feetY, u, hand);
    // 낚싯대: 그립 → 휘는 블랭크
    ctx.lineCap = 'round';
    const back = { x: hand.x - Math.cos(ang) * 18 * u, y: hand.y - Math.sin(ang) * 18 * u };
    ctx.strokeStyle = INK; ctx.lineWidth = 7.5 * u; ctx.beginPath(); ctx.moveTo(back.x, back.y); ctx.lineTo(hand.x, hand.y); ctx.stroke();
    for (const [w, c] of [[5.4, INK], [2.8, ANGLERS[this.angler].color]]) {
      ctx.strokeStyle = c; ctx.lineWidth = w * u;
      ctx.beginPath(); ctx.moveTo(hand.x, hand.y); ctx.quadraticCurveTo(mx, my, tx, ty); ctx.stroke();
    }
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(hand.x + 5 * u, hand.y + 6 * u, 6 * u, 0, TAU); ctx.fill();
    ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.arc(hand.x + 5 * u, hand.y + 6 * u, 3.4 * u, 0, TAU); ctx.fill();
    if (reeling && g.input.reel) {
      const a = this.t * 22; ctx.strokeStyle = INK; ctx.lineWidth = 2.4 * u;
      ctx.beginPath(); ctx.moveTo(hand.x + 5 * u, hand.y + 6 * u); ctx.lineTo(hand.x + 5 * u + Math.cos(a) * 10 * u, hand.y + 6 * u + Math.sin(a) * 10 * u); ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(255,255,255,.92)';
    ctx.lineWidth = 1.5;
    if (reeling) {
      const mxF = fish.x + fish.face * fish.len * 0.46;
      const myF = fish.y - (g.fish.dir ? 0 : fish.len * 0.13);
      const sag = clamp((38 - g.tension) / 38, 0, 1) * 46 * u;
      if (g.tension > g.gear.safeHigh) { ctx.strokeStyle = '#ff6a55'; ctx.lineWidth = 2.2; }
      const vib = g.tension > 70 ? Math.sin(this.t * 80) * (g.tension - 70) * 0.07 : 0;
      ctx.beginPath(); ctx.moveTo(tx, ty); ctx.quadraticCurveTo((tx + mxF) / 2 + vib, (ty + myF) / 2 + sag, mxF, myF); ctx.stroke();
      const k = clamp((geo.water - ty) / Math.max(1, myF - ty), 0, 1);
      this.entryX = lerp(tx, mxF, k);
      this.bobber(ctx, this.entryX, geo.water + 2, 0.4 + (mxF < tx ? 0.35 : -0.35), u * 0.85);
    } else if (this.whip > 0) {
      this.whip -= dt;
      const w = this.whip * 2;
      ctx.beginPath(); ctx.moveTo(tx, ty);
      for (let i = 1; i <= 8; i++) ctx.lineTo(tx - i * 10 * u * w, ty + Math.sin(i * 1.5 + this.t * 40) * 14 * u * w + i * 5 * u);
      ctx.stroke();
    } else if (g.mode === 'waiting' || g.mode === 'bite') {
      let bx = land; let by = this.waveY(land); let tilt = Math.sin(this.t * 1.7) * 0.1;
      if (fly !== null) {
        bx = lerp(tx, land, fly); by = lerp(ty, geo.water, fly) - Math.sin(fly * Math.PI) * geo.h * 0.16; tilt = fly * 9;
        ctx.beginPath(); ctx.moveTo(tx, ty); ctx.quadraticCurveTo((tx + bx) / 2, Math.min(ty, by) - 10 * u, bx, by); ctx.stroke();
      } else {
        if (g.nibbling && g.mode === 'waiting') { by += Math.abs(Math.sin(this.t * 13)) * 5 * u; tilt = Math.sin(this.t * 17) * 0.3; if (Math.random() < dt * 9) this.ring(land, geo.water, 18, '#ffffff', 0.6); }
        if (g.mode === 'bite') { by += (17 + Math.sin(this.t * 24) * 4) * u; tilt = 0.35; if (Math.random() < dt * 16) this.ring(land, geo.water, 40, '#ffffff', 0.6); }
        ctx.beginPath(); ctx.moveTo(tx, ty); ctx.quadraticCurveTo((tx + bx) / 2, Math.max(ty, by) - (g.mode === 'bite' ? 60 : 18) * u, bx, by - 8 * u); ctx.stroke();
      }
      this.bobber(ctx, bx, by, tilt, u * 1.25);
    } else if (g.mode !== 'result') {
      const sw = Math.sin(this.t * 2.2) * 6 * u + this.swing * 14 * u;
      const by = ty + 34 * u;
      ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx + sw, by - 8 * u); ctx.stroke();
      this.bobber(ctx, tx + sw, by, sw * 0.02, u);
    }
  }

  // 방추형 찌: 빨간 머리, 노란 띠, 흰 몸통
  bobber(ctx, x, y, tilt, s) {
    ctx.save();
    ctx.translate(x, y); ctx.rotate(tilt); ctx.scale(s, s);
    ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(0, -12); ctx.lineTo(0, -24); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -14);
    ctx.bezierCurveTo(12, -13, 9, 6, 0, 14); ctx.bezierCurveTo(-9, 6, -12, -13, 0, -14); ctx.closePath();
    ctx.fillStyle = '#ffffff'; ctx.fill();
    ctx.save(); ctx.clip();
    ctx.fillStyle = '#ff4d3d'; ctx.fillRect(-12, -16, 24, 13);
    ctx.fillStyle = '#ffd23f'; ctx.fillRect(-12, -3, 24, 3.4);
    ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.beginPath(); ctx.ellipse(-3.6, -8, 1.5, 3.4, 0.2, 0, TAU); ctx.fill();
    ctx.restore();
    ctx.stroke();
    ctx.fillStyle = '#ff4d3d'; ctx.beginPath(); ctx.arc(0, -24, 2.4, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  // 바위 위의 꼬마 앵글러. 마지막으로 스킬을 쓴 캐릭터로 바뀐다.
  drawAngler(ctx, x, y, u, hand) {
    const a = ANGLERS[this.angler];
    const bob = Math.sin(this.t * 2) * 0.8;
    ctx.save();
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.translate(x, y); ctx.scale(u, u);
    ctx.strokeStyle = INK; ctx.lineWidth = 2.6;
    ctx.fillStyle = '#22304d';
    ctx.beginPath(); ctx.roundRect(-10, -16, 8, 17, 3); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(2, -16, 8, 17, 3); ctx.fill(); ctx.stroke();
    ctx.translate(0, bob);
    ctx.fillStyle = a.deep;
    ctx.beginPath(); ctx.moveTo(-12, -14); ctx.lineTo(-10, -42); ctx.quadraticCurveTo(0, -47, 10, -42); ctx.lineTo(13, -14); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = a.color;
    ctx.beginPath(); ctx.moveTo(-11, -40); ctx.quadraticCurveTo(0, -34, 11, -40); ctx.lineTo(10, -46); ctx.quadraticCurveTo(0, -48, -10, -46); ctx.closePath(); ctx.fill(); ctx.stroke();
    if (this.angler === 0) { ctx.beginPath(); ctx.moveTo(9, -44); ctx.quadraticCurveTo(24, -46 + bob * 4, 30, -36 + Math.sin(this.t * 5) * 4); ctx.lineTo(24, -32); ctx.quadraticCurveTo(18, -40, 9, -38); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    // 머리
    const skin = ['#efbd8f', '#ffe9df', '#f9c596'][this.angler];
    const hair = ['#eef3f5', '#b9e2ff', '#ffc21f'][this.angler];
    if (this.angler === 1) { ctx.fillStyle = hair; ctx.beginPath(); ctx.moveTo(-10, -66); ctx.quadraticCurveTo(18, -76, 16, -34); ctx.lineTo(4, -38); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(0, -58, 12.5, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK; ctx.beginPath(); ctx.ellipse(-6.5, -57, 1.7, 2.8, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = hair;
    if (this.angler === 0) {
      ctx.beginPath(); ctx.moveTo(-9, -50); ctx.quadraticCurveTo(-13, -40, -7, -35); ctx.quadraticCurveTo(0, -40, 2, -49); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#e7b75c'; ctx.beginPath(); ctx.moveTo(0, -84); ctx.lineTo(-23, -62); ctx.quadraticCurveTo(0, -57, 23, -62); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = a.color; ctx.lineWidth = 3.4; ctx.beginPath(); ctx.moveTo(-15, -67); ctx.quadraticCurveTo(0, -63, 15, -67); ctx.stroke();
    } else if (this.angler === 1) {
      ctx.beginPath(); ctx.moveTo(-12, -58); ctx.quadraticCurveTo(-13, -74, 2, -72); ctx.quadraticCurveTo(15, -72, 13, -52); ctx.lineTo(6, -62); ctx.lineTo(-3, -65); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#f6fbff'; ctx.beginPath(); ctx.roundRect(-13, -47, 26, 8, 4); ctx.fill(); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.moveTo(-13, -60); ctx.lineTo(-17, -72); ctx.lineTo(-8, -71); ctx.lineTo(-6, -83); ctx.lineTo(4, -75); ctx.lineTo(17, -82); ctx.lineTo(13, -70); ctx.lineTo(22, -64); ctx.lineTo(12, -52); ctx.lineTo(8, -62); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#34d8ff'; ctx.beginPath(); ctx.roundRect(-13, -69, 17, 7, 3); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
    // 팔
    ctx.lineCap = 'round';
    const sx = x - 5 * u; const sy = y + (-38 + bob) * u;
    for (const [w, c] of [[9.5, INK], [5.4, a.deep]]) { ctx.strokeStyle = c; ctx.lineWidth = w * u; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(hand.x, hand.y); ctx.stroke(); }
    ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(hand.x, hand.y, 4 * u, 0, TAU); ctx.fill();
  }

  // ── 효과 그리기 ──
  drawFx(ctx, dt) {
    const { geo } = this;
    for (let i = this.fx.length - 1; i >= 0; i--) {
      const e = this.fx[i];
      e.t += dt;
      if (e.t >= e.dur) { this.fx.splice(i, 1); continue; }
      if (e.t < 0) continue;
      const p = e.t / e.dur;
      if (e.type === 'ring') {
        ctx.globalAlpha = (1 - p) * 0.9; ctx.strokeStyle = e.color; ctx.lineWidth = 2.4 * (1 - p) + 0.6;
        ctx.beginPath(); ctx.ellipse(e.x, e.y, e.r * p * geo.u + 3, (e.r * p * geo.u + 3) * 0.26, 0, 0, TAU); ctx.stroke(); ctx.globalAlpha = 1;
      } else if (e.type === 'nova') {
        ctx.globalAlpha = 1 - p; ctx.strokeStyle = e.color; ctx.lineWidth = 16 * (1 - p) * geo.u;
        ctx.beginPath(); ctx.arc(e.x, e.y, (1 - (1 - p) ** 3) * 190 * geo.u, 0, TAU); ctx.stroke(); ctx.globalAlpha = 1;
      } else if (e.type === 'spout') this.drawSpout(ctx, e, p);
      else if (e.type === 'surge') this.drawSurge(ctx, p);
      else if (e.type === 'bolt') this.drawBolt(ctx, e, p);
    }
  }

  drawSpout(ctx, e, p) {
    const { geo } = this;
    const x0 = this.fish.x;
    const grow = clamp(p * 5, 0, 1); const fade = clamp((1 - p) * 3, 0, 1);
    const top = geo.top - 20; const n = 20;
    ctx.save();
    ctx.lineCap = 'round';
    for (let i = 0; i < n; i++) {
      const k = i / (n - 1);
      if (k > grow) break;
      const y = lerp(this.fish.y, top, k);
      const r = (16 + k * k * 96 + 10 * Math.sin(this.t * 9 + i)) * geo.u;
      const x = x0 + Math.sin(this.t * 5 + k * 5) * 17 * geo.u * k;
      const a = this.t * 13 - i * 0.55;
      ctx.globalAlpha = fade * 0.3; ctx.fillStyle = '#8ff5dc';
      ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.26, 0, 0, TAU); ctx.fill();
      ctx.globalAlpha = fade * 0.95; ctx.strokeStyle = i % 3 ? '#ffffff' : '#14c8a8'; ctx.lineWidth = (3 + 4 * k) * geo.u;
      ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.26, 0, a, a + 2.4); ctx.stroke();
      ctx.lineWidth *= 0.5; ctx.beginPath(); ctx.ellipse(x, y, r * 0.8, r * 0.2, 0, a + 3.2, a + 4.6); ctx.stroke();
    }
    ctx.restore();
    if (fade > 0.6 && Math.random() < 0.6) this.emit('drop', x0, geo.water, 3, { speed: 330, spread: 2.2, life: 0.9, size: 3.6, colors: ['#ffffff', '#a8ffe6'] });
  }

  drawSurge(ctx, p) {
    const { geo, W } = this;
    const h = Math.sin(p * Math.PI) * 74 * geo.u;
    const cx = lerp(-W * 0.2, W * 1.15, p);
    ctx.save();
    for (const [k, c, a] of [[1, '#0fa58c', 0.55], [0.72, '#35e6c4', 0.7], [0.42, '#eafffa', 0.85]]) {
      ctx.globalAlpha = a; ctx.fillStyle = c;
      ctx.beginPath(); ctx.moveTo(cx - 240 * geo.u, geo.water + 6);
      ctx.bezierCurveTo(cx - 90 * geo.u, geo.water, cx - 30 * geo.u, geo.water - h * k * 1.25, cx + 36 * geo.u, geo.water - h * k);
      ctx.bezierCurveTo(cx + 74 * geo.u, geo.water - h * k * 0.75, cx + 60 * geo.u, geo.water - h * k * 0.3, cx + 34 * geo.u, geo.water - h * k * 0.38);
      ctx.bezierCurveTo(cx + 40 * geo.u, geo.water - h * 0.1, cx + 74 * geo.u, geo.water, cx + 130 * geo.u, geo.water + 6);
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }

  drawBolt(ctx, e, p) {
    const { geo } = this;
    if (!e.hit) {
      e.hit = true;
      this.addShake(12);
      this.ring(e.x, geo.water, 80, '#fff3b0', 0.6);
      this.emit('spark', e.x, e.y, 16, { speed: 380, g: 120, life: 0.55, size: 3, colors: ['#ffffff', '#ffe14a', '#b388ff'] });
    }
    const rng = seeded(e.seed + Math.floor(p * 3));
    const y0 = -10; const n = 11;
    const pts = [];
    for (let i = 0; i <= n; i++) {
      const k = i / n;
      pts.push(e.x + (i === n ? 0 : (rng() - 0.5) * (e.far ? 26 : 62) * geo.u), lerp(y0, e.y, k));
    }
    ctx.save();
    ctx.lineJoin = 'miter'; ctx.lineCap = 'round';
    ctx.globalAlpha = Math.min(1, (1 - p) * 1.8) * (e.far ? 0.6 : 1);
    for (const [w, c] of e.far ? [[4, '#6f86ff'], [1.4, '#fff']] : [[30, 'rgba(140,60,255,.28)'], [15, '#8c35e8'], [9.5, '#ffd23f'], [4, '#ffffff']]) {
      ctx.strokeStyle = c; ctx.lineWidth = w * geo.u;
      ctx.beginPath();
      for (let i = 0; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
      ctx.stroke();
      if (e.far) continue;
      ctx.lineWidth = w * 0.55 * geo.u;
      ctx.beginPath();
      for (const b of [3, 6, 8]) {
        const s = b % 2 ? 1 : -1; const [bx, by] = [pts[b * 2], pts[b * 2 + 1]];
        ctx.moveTo(bx, by); ctx.lineTo(bx + s * 26 * geo.u, by + 14 * geo.u); ctx.lineTo(bx + s * 34 * geo.u, by + 38 * geo.u); ctx.lineTo(bx + s * 62 * geo.u, by + 52 * geo.u);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  star(ctx, x, y, r, color, rot = 0) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    ctx.beginPath();
    for (let i = 0; i < 10; i++) { const a = (i * TAU) / 10; const k = i % 2 ? 0.45 : 1; ctx.lineTo(Math.cos(a) * r * k, Math.sin(a) * r * k); }
    ctx.closePath(); ctx.fillStyle = color; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.restore();
  }

  drawParticles(ctx, dt) {
    for (const p of this.parts) {
      if (p.life <= 0) continue;
      p.life -= dt;
      p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
      const k = Math.max(0, p.life / p.max);
      ctx.globalAlpha = Math.min(1, k * 1.8);
      ctx.fillStyle = p.color;
      if (p.type === 'drop') { ctx.beginPath(); ctx.arc(p.x, p.y, p.size * (0.5 + k * 0.5), 0, TAU); ctx.fill(); }
      else if (p.type === 'bubble') { ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(p.x + Math.sin(p.life * 9) * 3, p.y, p.size, 0, TAU); ctx.stroke(); }
      else if (p.type === 'spark') { ctx.strokeStyle = p.color; ctx.lineWidth = p.size * 0.8; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * 0.05, p.y - p.vy * 0.05); ctx.stroke(); }
      else if (p.type === 'star') this.star(ctx, p.x, p.y, p.size, p.color, p.rot);
      else if (p.type === 'flake') { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot * 0.3); ctx.fillRect(-p.size, -0.7, p.size * 2, 1.4); ctx.rotate(1.05); ctx.fillRect(-p.size, -0.7, p.size * 2, 1.4); ctx.rotate(1.05); ctx.fillRect(-p.size, -0.7, p.size * 2, 1.4); ctx.restore(); }
      else if (p.type === 'coin') {
        ctx.beginPath(); ctx.ellipse(p.x, p.y, Math.max(1, p.size * Math.abs(Math.cos(p.rot))), p.size, 0, 0, TAU);
        ctx.fill(); ctx.strokeStyle = '#a86a08'; ctx.lineWidth = 1.5; ctx.stroke();
      } else { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.beginPath(); ctx.moveTo(p.size, 0); ctx.lineTo(-p.size * 0.5, p.size * 0.5); ctx.lineTo(-p.size * 0.8, -p.size * 0.4); ctx.closePath(); ctx.fill(); ctx.restore(); }
    }
    ctx.globalAlpha = 1;
  }
}
