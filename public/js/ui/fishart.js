// 어종별 절차 아트. 등뼈(spine) 위에 두께 프로필을 얹어 몸을 만들고 지느러미·무늬를 덧그린다.
const INK = '#0b1b33';
const TAU = Math.PI * 2;

// 등뼈 매개변수 s: 0 = 주둥이, 1 = 꼬리자루
const PROFILE = {
  std: (s) => (s < 0.36
    ? (1 - (1 - s / 0.36) ** 2) ** 0.6
    : 0.15 + 0.85 * ((1 + Math.cos(Math.PI * (s - 0.36) / 0.64)) / 2) ** 0.95),
  eel: (s) => (s < 0.08 ? Math.sqrt(s / 0.08) : 1 - 0.85 * ((s - 0.08) / 0.92) ** 1.8),
  dragon: (s) => (s < 0.1 ? 1.35 * Math.sqrt(s / 0.1) : 1.35 - 0.35 * Math.min(1, (s - 0.1) / 0.08) - 0.8 * ((s - 0.1) / 0.9) ** 2),
};

function spine(f, len, t) {
  const long = f.art.shape !== 'std';
  const x0 = 0.5 * len;
  const x1 = (long ? -0.46 : -0.33) * len;
  const amp = f.art.shape === 'dragon' ? 0.085 : long ? 0.06 : 0.018;
  const waves = f.art.shape === 'dragon' ? 8.5 : long ? 7 : 2.4;
  const ease = (s) => (long ? Math.min(1, s * 3) * 0.8 + s * 0.5 : s * s * 1.5);
  const y = (s) => amp * len * ease(s) * Math.sin(t * 5 - s * waves);
  const w = (s) => PROFILE[f.art.shape](s) * f.art.h * len * 0.5;
  return { x: (s) => x0 + (x1 - x0) * s, y, w, long };
}

function smooth(ctx, pts) {
  ctx.moveTo(pts[0], pts[1]);
  let i = 2;
  for (; i < pts.length - 2; i += 2) {
    ctx.quadraticCurveTo(pts[i], pts[i + 1], (pts[i] + pts[i + 2]) / 2, (pts[i + 1] + pts[i + 3]) / 2);
  }
  ctx.lineTo(pts[i], pts[i + 1]);
}

function bodyPath(ctx, sp) {
  const n = sp.long ? 26 : 16;
  const pts = [];
  for (let i = 0; i <= n; i++) { const s = i / n; pts.push(sp.x(s), sp.y(s) - sp.w(s) * 1.04); }
  for (let i = n; i >= 0; i--) { const s = i / n; pts.push(sp.x(s), sp.y(s) + sp.w(s) * 0.96); }
  ctx.beginPath();
  smooth(ctx, pts);
  ctx.closePath();
}

// 실루엣이면 단색, 아니면 채움+외곽선
function paint(ctx, k, fill) {
  ctx.fillStyle = k.sil || fill;
  ctx.fill();
  if (!k.sil) ctx.stroke();
}

// rays: [끝x, 끝y, 밑x, 밑y] 목록
function finRays(ctx, k, rays) {
  if (k.sil) return;
  ctx.save();
  ctx.globalAlpha *= 0.35;
  ctx.lineWidth = k.lw * 0.6;
  ctx.beginPath();
  for (const [x, y, bx, by] of rays) { ctx.moveTo(bx, by); ctx.lineTo(x, y); }
  ctx.stroke();
  ctx.restore();
}

function drawTail(ctx, f, sp, k) {
  const L = k.len;
  const swing = Math.sin(k.t * 5 - 2.6);
  ctx.save();
  ctx.translate(sp.x(1) + L * 0.015, sp.y(1));
  ctx.rotate(swing * 0.16);
  ctx.scale(0.86 + 0.14 * Math.cos(k.t * 5), 1);
  ctx.beginPath();
  const type = f.art.tail;
  const r = Math.max(sp.w(1), L * 0.012);
  if (type === 'fork') {
    ctx.moveTo(0, -r); ctx.quadraticCurveTo(-L * 0.08, -L * 0.05, -L * 0.17, -L * 0.13);
    ctx.quadraticCurveTo(-L * 0.12, 0, -L * 0.17, L * 0.13); ctx.quadraticCurveTo(-L * 0.08, L * 0.05, 0, r);
  } else if (type === 'moon') {
    ctx.moveTo(0, -r); ctx.quadraticCurveTo(-L * 0.03, -L * 0.1, -L * 0.15, -L * 0.19);
    ctx.quadraticCurveTo(-L * 0.055, 0, -L * 0.15, L * 0.19); ctx.quadraticCurveTo(-L * 0.03, L * 0.1, 0, r);
  } else if (type === 'shark') {
    ctx.moveTo(0, -r); ctx.quadraticCurveTo(-L * 0.05, -L * 0.1, -L * 0.17, -L * 0.23);
    ctx.quadraticCurveTo(-L * 0.08, -L * 0.03, -L * 0.12, L * 0.1); ctx.quadraticCurveTo(-L * 0.04, L * 0.06, 0, r);
  } else if (type === 'fan') {
    ctx.moveTo(0, -r); ctx.quadraticCurveTo(-L * 0.07, -L * 0.13, -L * 0.16, -L * 0.115);
    ctx.quadraticCurveTo(-L * 0.2, 0, -L * 0.16, L * 0.115); ctx.quadraticCurveTo(-L * 0.07, L * 0.13, 0, r);
  } else if (type === 'plume') {
    for (let i = -2; i <= 2; i++) {
      ctx.moveTo(0, -r);
      ctx.quadraticCurveTo(-L * 0.07, i * L * 0.05 - L * 0.02, -L * (0.15 - Math.abs(i) * 0.018), i * L * 0.052 + swing * L * 0.02);
      ctx.quadraticCurveTo(-L * 0.06, i * L * 0.03 + L * 0.015, 0, r);
    }
  } else {
    ctx.moveTo(0, -r); ctx.quadraticCurveTo(-L * 0.04, -r * 1.6, -L * 0.075, 0); ctx.quadraticCurveTo(-L * 0.04, r * 1.6, 0, r);
  }
  ctx.closePath();
  paint(ctx, k, f.colors.fin);
  if (type === 'fork' || type === 'fan' || type === 'moon') {
    finRays(ctx, k, [-0.075, -0.025, 0.025, 0.075].map((y) => [-L * 0.115, L * y, -L * 0.02, L * y * 0.25]));
  }
  ctx.restore();
}

function finAlong(ctx, sp, k, s0, s1, side, height, teeth, fill) {
  // side -1 = 등, 1 = 배. teeth가 있으면 가시형, 없으면 매끈한 돛형
  const n = teeth || (sp.long ? 16 : 8);
  const at = (s) => [sp.x(s), sp.y(s) + side * sp.w(s) * 0.85];
  ctx.beginPath();
  ctx.moveTo(...at(s0));
  const rays = [];
  for (let i = 1; i <= n; i++) {
    const p = i / n;
    const s = s0 + (s1 - s0) * p;
    const [x, y] = at(s);
    const h = height(p) * k.len * (1 + 0.06 * Math.sin(k.t * 6 + i));
    if (teeth) {
      const [mx, my] = at(s - ((s1 - s0) / n) * 0.45);
      ctx.lineTo(x - k.len * 0.006, y + side * h);
      rays.push([x - k.len * 0.006, y + side * h, x, y]);
      ctx.lineTo(mx - k.len * 0.022, my + side * h * 0.62);
    } else {
      ctx.lineTo(x - k.len * 0.02 * p, y + side * h);
      rays.push([x - k.len * 0.02 * p, y + side * h, x, y]);
    }
  }
  // 몸이 휘어도 지느러미 밑동이 몸에 붙어 있도록 등선을 따라 되돌아온다
  for (let i = n; i > 0; i--) ctx.lineTo(...at(s0 + ((s1 - s0) * i) / n));
  ctx.closePath();
  paint(ctx, k, fill);
  finRays(ctx, k, rays);
}

function drawDorsal(ctx, f, sp, k) {
  const hump = (p) => Math.sin(Math.PI * Math.min(1, p * 0.92 + 0.08)) ** 0.7;
  const c = f.colors.fin;
  switch (f.art.dorsal) {
    case 'spiky':
      finAlong(ctx, sp, k, 0.24, 0.84, -1, (p) => 0.04 + 0.075 * hump(p), 8, c);
      finAlong(ctx, sp, k, 0.6, 0.86, 1, (p) => 0.02 + 0.06 * hump(p), 4, c);
      break;
    case 'soft':
      finAlong(ctx, sp, k, 0.36, 0.72, -1, (p) => 0.075 * hump(p), 0, c);
      finAlong(ctx, sp, k, 0.62, 0.82, 1, (p) => 0.05 * hump(p), 0, c);
      break;
    case 'sail':
      finAlong(ctx, sp, k, 0.24, 0.9, -1, (p) => 0.03 + 0.19 * p * hump(p * 0.8), 0, c);
      finAlong(ctx, sp, k, 0.45, 0.9, 1, (p) => 0.03 + 0.17 * p * hump(p * 0.8), 0, c);
      break;
    case 'greatsail':
      finAlong(ctx, sp, k, 0.16, 0.8, -1, (p) => 0.08 + 0.2 * hump(p) * (1 - p * 0.35), 9, c);
      finAlong(ctx, sp, k, 0.62, 0.8, 1, (p) => 0.06 * hump(p), 0, c);
      break;
    case 'plume':
      for (let i = 0; i < 4; i++) {
        const s = 0.24 + i * 0.09;
        const [x, y] = [sp.x(s), sp.y(s) - sp.w(s) * 0.8];
        const wave = Math.sin(k.t * 4 - i * 0.7) * k.len * 0.02;
        const l = k.len * (0.24 - i * 0.02);
        ctx.beginPath();
        ctx.moveTo(x + k.len * 0.02, y);
        ctx.quadraticCurveTo(x - l * 0.25, y - l * 0.85, x - l * 0.95, y - l * 0.7 + wave);
        ctx.quadraticCurveTo(x - l * 0.45, y - l * 0.45, x - k.len * 0.03, y);
        ctx.closePath();
        paint(ctx, k, i % 2 ? f.colors.mark : c);
      }
      finAlong(ctx, sp, k, 0.6, 0.84, 1, (p) => 0.06 * hump(p), 0, c);
      break;
    case 'shark':
      ctx.beginPath();
      ctx.moveTo(sp.x(0.34), sp.y(0.34) - sp.w(0.34) * 0.85);
      ctx.quadraticCurveTo(sp.x(0.46), -k.len * 0.2, sp.x(0.56), -k.len * 0.235);
      ctx.quadraticCurveTo(sp.x(0.53), -k.len * 0.14, sp.x(0.6), sp.y(0.6) - sp.w(0.6) * 0.8);
      ctx.closePath();
      paint(ctx, k, c);
      break;
    case 'ribbon':
      finAlong(ctx, sp, k, 0.12, 0.99, -1, (p) => 0.045 + 0.014 * Math.sin(p * 20 - k.t * 5), 0, c);
      finAlong(ctx, sp, k, 0.35, 0.99, 1, (p) => 0.025 + 0.01 * Math.sin(p * 20 - k.t * 5), 0, c);
      break;
    case 'mane':
      finAlong(ctx, sp, k, 0.1, 0.97, -1, (p) => (0.075 - 0.045 * p), 18, c);
      break;
    default:
  }
}

function drawPattern(ctx, f, sp, k) {
  const L = k.len;
  const { mark, back, belly } = f.colors;
  ctx.fillStyle = mark;
  ctx.strokeStyle = mark;
  ctx.lineCap = 'round';
  const band = (s, width, wob = 0) => {
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(sp.x(s), sp.y(s) - L * 0.4);
    ctx.quadraticCurveTo(sp.x(s) - wob, sp.y(s), sp.x(s), sp.y(s) + L * 0.4);
    ctx.stroke();
  };
  switch (f.art.pattern) {
    case 'dots':
      for (let i = 0; i < 9; i++) {
        const s = 0.26 + (i % 5) * 0.12 + (i > 4 ? 0.06 : 0);
        ctx.beginPath();
        ctx.arc(sp.x(s), sp.y(s) - sp.w(s) * (i > 4 ? 0.12 : 0.55), L * 0.014, 0, TAU);
        ctx.fill();
      }
      break;
    case 'blotch':
      ctx.globalAlpha *= 0.55;
      for (let i = 0; i < 6; i++) {
        const s = 0.22 + i * 0.13;
        ctx.beginPath();
        ctx.ellipse(sp.x(s), sp.y(s) - sp.w(s) * (0.45 + 0.25 * Math.sin(i * 2)), L * 0.045, L * 0.035, i, 0, TAU);
        ctx.fill();
      }
      break;
    case 'bars':
      ctx.globalAlpha *= 0.6;
      for (let i = 0; i < 5; i++) band(0.3 + i * 0.13, L * (0.04 - i * 0.004), L * 0.03);
      break;
    case 'candy':
      for (let i = 0; i < 5; i++) band(0.22 + i * 0.17, L * 0.052, -L * 0.07);
      break;
    case 'rings':
      ctx.globalAlpha *= 0.8;
      for (let i = 0; i < 12; i++) band(0.14 + i * 0.07, L * 0.014, L * 0.01);
      break;
    case 'spots':
      for (let i = 0; i < 16; i++) {
        const s = 0.14 + i * 0.053;
        ctx.beginPath();
        ctx.arc(sp.x(s), sp.y(s) + sp.w(s) * 0.45 * Math.sin(i * 2.4), L * (0.009 + 0.004 * (i % 3)), 0, TAU);
        ctx.fill();
      }
      break;
    case 'line':
      for (const [off, w, color] of [[-0.12, 0.03, mark], [0.18, 0.012, belly]]) {
        ctx.strokeStyle = color;
        ctx.lineWidth = L * w;
        ctx.beginPath();
        for (let i = 0; i <= 10; i++) { const s = 0.24 + i * 0.08; ctx.lineTo(sp.x(s), sp.y(s) + sp.w(s) * off); }
        ctx.stroke();
      }
      break;
    case 'plates':
      ctx.strokeStyle = back;
      ctx.globalAlpha *= 0.75;
      ctx.lineWidth = k.lw * 1.2;
      for (let r = -1; r <= 1; r++) {
        for (let i = 0; i < (sp.long ? 22 : 9); i++) {
          const s = (sp.long ? 0.14 : 0.3) + (i + (r & 1 ? 0.5 : 0)) * (sp.long ? 0.038 : 0.072);
          if (s > 0.98) break;
          ctx.beginPath();
          ctx.arc(sp.x(s), sp.y(s) + r * sp.w(s) * 0.55, Math.max(sp.w(s) * 0.36, L * 0.008), -1.2, 1.2);
          ctx.stroke();
        }
      }
      ctx.fillStyle = mark;
      for (let i = 0; i < (sp.long ? 12 : 4); i++) {
        const s = (sp.long ? 0.16 : 0.36) + i * (sp.long ? 0.066 : 0.13);
        ctx.beginPath(); ctx.arc(sp.x(s), sp.y(s), L * 0.011, 0, TAU); ctx.fill();
      }
      break;
    case 'moss':
      ctx.fillStyle = '#5f9a5b';
      for (let i = 0; i < 9; i++) {
        const s = 0.2 + i * 0.08;
        ctx.beginPath(); ctx.ellipse(sp.x(s), sp.y(s) - sp.w(s) * 0.92, L * 0.05, L * (0.03 + 0.012 * (i % 3)), 0, 0, TAU); ctx.fill();
      }
      ctx.fillStyle = '#e9e2cf';
      for (let i = 0; i < 6; i++) {
        const s = 0.34 + i * 0.085;
        const [x, y, r] = [sp.x(s), sp.y(s) - sp.w(s) * (0.35 + 0.25 * (i % 2)), L * (0.018 + 0.006 * (i % 3))];
        ctx.fillStyle = '#e9e2cf'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
        ctx.fillStyle = '#7d7462'; ctx.beginPath(); ctx.arc(x, y, r * 0.4, 0, TAU); ctx.fill();
      }
      break;
    case 'bolt':
      ctx.lineJoin = 'miter';
      ctx.lineCap = 'butt';
      ctx.lineWidth = L * 0.022;
      ctx.beginPath();
      for (let i = 0; i <= 8; i++) { const s = 0.3 + i * 0.08; ctx.lineTo(sp.x(s), sp.y(s) + sp.w(s) * (i % 2 ? 0.28 : -0.42)); }
      ctx.stroke();
      break;
    default:
  }
}

function eye(ctx, x, y, r, k, { angry = false, glow = null } = {}) {
  if (k.sil) return;
  ctx.fillStyle = glow || '#ffffff';
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = k.lw; ctx.stroke();
  ctx.fillStyle = INK;
  ctx.beginPath(); ctx.arc(x + r * 0.22, y + r * 0.05, r * 0.6, 0, TAU); ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.arc(x + r * 0.4, y - r * 0.25, r * 0.24, 0, TAU); ctx.fill();
  if (angry) {
    ctx.lineWidth = k.lw * 1.8;
    ctx.beginPath(); ctx.moveTo(x - r * 1.1, y - r * 1.25); ctx.lineTo(x + r * 1.15, y - r * 0.6); ctx.stroke();
  }
}

function drawRay(ctx, f, k) {
  const L = k.len;
  const flap = Math.sin(k.t * 3.2);
  const { back, belly, fin, mark } = f.colors;
  ctx.lineWidth = L * 0.018;
  ctx.strokeStyle = k.sil || INK;
  ctx.beginPath();
  ctx.moveTo(-L * 0.16, 0);
  ctx.bezierCurveTo(-L * 0.3, L * 0.05 * flap, -L * 0.4, -L * 0.07, -L * 0.52, L * 0.04 * flap);
  ctx.stroke();
  ctx.lineWidth = k.lw;
  for (const side of [1, -1]) {
    const tip = side * (0.3 + 0.05 * flap * side) - 0.05 * flap;
    ctx.beginPath();
    ctx.moveTo(L * 0.4, 0);
    ctx.bezierCurveTo(L * 0.28, side * L * 0.12, L * 0.12, L * tip * 0.8, -L * 0.06, L * tip);
    ctx.bezierCurveTo(-L * 0.05, L * tip * 0.6, -L * 0.12, L * tip * 0.3, -L * 0.2, 0);
    ctx.closePath();
    const g = ctx.createLinearGradient(0, 0, 0, L * tip);
    g.addColorStop(0, back); g.addColorStop(1, fin);
    if (!k.sil) ctx.globalAlpha *= 0.86;
    paint(ctx, k, g);
    if (!k.sil) {
      ctx.globalAlpha /= 0.86;
      ctx.save();
      ctx.strokeStyle = belly; ctx.globalAlpha *= 0.6; ctx.lineWidth = k.lw * 0.8;
      ctx.beginPath();
      for (let i = 0; i < 4; i++) { ctx.moveTo(L * (0.22 - i * 0.07), 0); ctx.quadraticCurveTo(L * (0.12 - i * 0.05), L * tip * 0.3, L * (0.04 - i * 0.022), L * tip * (0.5 + i * 0.07)); }
      ctx.stroke();
      ctx.restore();
    }
  }
  ctx.beginPath();
  ctx.ellipse(L * 0.1, 0, L * 0.29, L * 0.085, 0, 0, TAU);
  paint(ctx, k, back);
  if (k.sil) return;
  ctx.fillStyle = mark;
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(L * (0.16 - i * 0.08), 0, L * (0.02 - i * 0.003), 0, TAU); ctx.fill(); }
  eye(ctx, L * 0.27, -L * 0.055, L * 0.028, k);
  eye(ctx, L * 0.27, L * 0.055, L * 0.028, k);
}

function drawPuffer(ctx, f, k) {
  const L = k.len;
  const r = L * f.art.h * 0.5 * (1 + 0.03 * Math.sin(k.t * 3));
  const { back, belly, fin, mark } = f.colors;
  const swing = Math.sin(k.t * 7);
  ctx.save();
  ctx.translate(-r * 0.95, 0); ctx.rotate(swing * 0.25);
  ctx.beginPath(); ctx.moveTo(r * 0.15, -r * 0.16); ctx.quadraticCurveTo(-r * 0.25, -r * 0.45, -r * 0.5, -r * 0.3);
  ctx.quadraticCurveTo(-r * 0.6, 0, -r * 0.5, r * 0.3); ctx.quadraticCurveTo(-r * 0.25, r * 0.45, r * 0.15, r * 0.16); ctx.closePath();
  paint(ctx, k, fin);
  ctx.restore();
  ctx.beginPath();
  for (let i = 0; i < 18; i++) {
    const a = 0.62 + (i / 17) * (TAU - 1.24);
    ctx.moveTo(Math.cos(a - 0.07) * r, Math.sin(a - 0.07) * r);
    ctx.lineTo(Math.cos(a) * r * 1.2, Math.sin(a) * r * 1.2);
    ctx.lineTo(Math.cos(a + 0.07) * r, Math.sin(a + 0.07) * r);
  }
  paint(ctx, k, belly);
  ctx.beginPath();
  ctx.ellipse(0, 0, r * 1.06, r, 0, 0, TAU);
  const g = ctx.createLinearGradient(0, -r, 0, r);
  g.addColorStop(0, back); g.addColorStop(0.5, back); g.addColorStop(0.62, belly); g.addColorStop(1, belly);
  paint(ctx, k, g);
  if (k.sil) return;
  ctx.fillStyle = mark;
  for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.arc(-r * 0.6 + i * r * 0.17, -r * (0.42 + 0.2 * (i % 2)), r * 0.06, 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgba(255,120,110,.55)';
  ctx.beginPath(); ctx.ellipse(r * 0.48, r * 0.22, r * 0.17, r * 0.11, 0, 0, TAU); ctx.fill();
  ctx.save();
  ctx.translate(-r * 0.12, r * 0.12); ctx.rotate(0.5 + swing * 0.35);
  ctx.beginPath(); ctx.ellipse(-r * 0.14, 0, r * 0.26, r * 0.15, 0, 0, TAU); paint(ctx, k, fin);
  ctx.restore();
  eye(ctx, r * 0.56, -r * 0.2, r * 0.2, k);
  ctx.strokeStyle = INK; ctx.lineWidth = k.lw * 1.2;
  ctx.beginPath(); ctx.ellipse(r * 1.02, r * 0.16, r * 0.09, r * 0.12, 0, 0, TAU);
  ctx.fillStyle = '#ff8f7a'; ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,.55)';
  ctx.beginPath(); ctx.ellipse(-r * 0.05, -r * 0.72, r * 0.42, r * 0.09, -0.12, 0, TAU); ctx.fill();
}

/**
 * 원점 = 몸 중심, +x = 머리 방향.
 * @param {string|null} sil 단색 실루엣 색(도감 미발견용)
 */
export function drawFish(ctx, f, len, t = 0, sil = null) {
  const k = { len, t, sil, lw: Math.max(1, len * 0.011) };
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.lineWidth = k.lw;
  ctx.strokeStyle = INK;
  if (f.art.shape === 'ray') { drawRay(ctx, f, k); ctx.restore(); return; }
  if (f.art.shape === 'puffer') { drawPuffer(ctx, f, k); ctx.restore(); return; }

  const L = len;
  const sp = spine(f, len, t);
  const { back, belly, fin, mark } = f.colors;
  const hw = f.art.h * L * 0.5;

  if (f.art.bill) {
    ctx.beginPath();
    ctx.moveTo(sp.x(0.06), -hw * 0.4); ctx.lineTo(L * 0.72, hw * 0.06); ctx.lineTo(sp.x(0.05), hw * 0.42); ctx.closePath();
    paint(ctx, k, back);
  }
  drawTail(ctx, f, sp, k);
  drawDorsal(ctx, f, sp, k);

  bodyPath(ctx, sp);
  const g = ctx.createLinearGradient(0, -hw, 0, hw);
  g.addColorStop(0, back); g.addColorStop(0.42, back); g.addColorStop(0.78, belly); g.addColorStop(1, belly);
  ctx.fillStyle = sil || g;
  ctx.fill();
  if (!sil) {
    ctx.save();
    ctx.clip();
    ctx.save();
    drawPattern(ctx, f, sp, k);
    ctx.restore();
    // 등 쪽 하이라이트와 배 쪽 그늘
    ctx.globalAlpha = ctx.globalAlpha * 0.4;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = hw * 0.16;
    ctx.beginPath();
    for (let i = 0; i <= 10; i++) { const s = 0.08 + i * (sp.long ? 0.09 : 0.06); ctx.lineTo(sp.x(s), sp.y(s) - sp.w(s) * 0.7); }
    ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = INK;
    ctx.lineWidth = k.lw * 1.15;
    bodyPath(ctx, sp);
    ctx.stroke();
  }

  if (!sil) {
    const std = f.art.shape === 'std';
    const es = std ? 0.15 : f.art.shape === 'dragon' ? 0.075 : 0.05;
    const er = std ? Math.min(L * 0.042, hw * 0.24) : hw * 0.32;
    if (std) {
      ctx.lineWidth = k.lw;
      ctx.strokeStyle = INK;
      ctx.globalAlpha *= 0.55;
      ctx.beginPath(); ctx.arc(sp.x(0.18), sp.y(0.2), sp.w(0.25) * 0.75, Math.PI * 0.72, Math.PI * 1.3); ctx.stroke();
      ctx.globalAlpha /= 0.55;
      // 가슴지느러미
      ctx.save();
      ctx.translate(sp.x(0.34), sp.y(0.34) + sp.w(0.34) * 0.3);
      ctx.rotate(0.35 + Math.sin(t * 4) * 0.25);
      ctx.beginPath(); ctx.moveTo(L * 0.02, -L * 0.015);
      const pf = f.art.dorsal === 'shark' ? 0.2 : 0.13;
      ctx.quadraticCurveTo(-L * pf * 0.6, -L * 0.03, -L * pf, L * 0.035);
      ctx.quadraticCurveTo(-L * pf * 0.5, L * 0.06, L * 0.01, L * 0.025); ctx.closePath();
      paint(ctx, k, fin);
      ctx.restore();
    }
    const mx = sp.x(0.012);
    ctx.strokeStyle = INK;
    if (f.art.teeth) {
      const m = std ? { w: hw * 0.55, y: hw * 0.24 } : { w: hw * 1.5, y: hw * 0.3 };
      const jaw = f.art.dorsal === 'shark' ? 0.09 : 0.05;
      const jx = sp.x(jaw);
      ctx.fillStyle = '#5a1230';
      ctx.beginPath(); ctx.moveTo(jx + m.w * 0.25, m.y * 0.6); ctx.quadraticCurveTo(jx - m.w * 0.5, m.y * 0.9, jx - m.w * 0.9, m.y * 0.7);
      ctx.quadraticCurveTo(jx - m.w * 0.5, m.y * 2.1, jx + m.w * 0.12, m.y * 1.5); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffffff';
      for (let i = 0; i < 5; i++) {
        const x = jx + m.w * (0.1 - i * 0.19);
        ctx.beginPath(); ctx.moveTo(x, m.y * 0.78); ctx.lineTo(x - m.w * 0.17, m.y * 0.8); ctx.lineTo(x - m.w * 0.08, m.y * 1.3); ctx.closePath(); ctx.fill();
      }
    } else {
      ctx.lineWidth = k.lw * 1.3;
      ctx.beginPath(); ctx.moveTo(mx, hw * 0.2); ctx.quadraticCurveTo(sp.x(0.05), hw * 0.34, sp.x(0.075), hw * 0.18); ctx.stroke();
    }
    if (f.art.beard) {
      ctx.strokeStyle = f.art.shape === 'dragon' ? mark : '#efe8d2';
      ctx.lineWidth = k.lw * 1.6;
      ctx.beginPath();
      for (let i = 0; i < 3; i++) {
        const bx = sp.x(0.03 + i * 0.022);
        const sway = Math.sin(t * 3 + i) * L * 0.02;
        ctx.moveTo(bx, hw * 0.35);
        ctx.quadraticCurveTo(bx, hw * 0.35 + L * 0.06, bx - L * 0.05 + sway, hw * 0.35 + L * (0.09 + i * 0.015));
      }
      ctx.stroke();
      ctx.strokeStyle = INK;
    }
    if (f.art.shape === 'dragon') {
      ctx.fillStyle = mark; ctx.lineWidth = k.lw;
      for (const o of [0, 0.035]) {
        const hx = sp.x(0.1 + o);
        ctx.beginPath(); ctx.moveTo(hx + L * 0.012, -hw * 1.0); ctx.quadraticCurveTo(hx - L * 0.01, -hw * 2.1, hx - L * 0.075, -hw * 2.5);
        ctx.quadraticCurveTo(hx - L * 0.03, -hw * 1.7, hx - L * 0.018, -hw * 1.0); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
    }
    const angry = f.grade !== 'common' || !!f.art.teeth;
    eye(ctx, sp.x(es), sp.y(es) - (std ? sp.w(es) * 0.22 : hw * 0.42), er, k, { angry, glow: f.spotId === 'abyss' && f.grade !== 'common' ? mark : null });
  }

  if (f.art.lamp) {
    const lx = L * 0.56;
    const ly = -hw * 1.15 + Math.sin(t * 3) * L * 0.02;
    ctx.strokeStyle = sil || INK;
    ctx.lineWidth = k.lw * 1.6;
    ctx.beginPath(); ctx.moveTo(sp.x(0.18), -sp.w(0.18) * 0.9); ctx.quadraticCurveTo(L * 0.36, -hw * 1.9, lx, ly); ctx.stroke();
    if (!sil) {
      const lg = ctx.createRadialGradient(lx, ly, 0, lx, ly, L * 0.16);
      lg.addColorStop(0, 'rgba(255,240,150,.95)'); lg.addColorStop(0.3, 'rgba(255,220,90,.45)'); lg.addColorStop(1, 'rgba(255,220,90,0)');
      ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(lx, ly, L * 0.16, 0, TAU); ctx.fill();
    }
    ctx.beginPath(); ctx.arc(lx, ly, L * 0.032, 0, TAU);
    paint(ctx, k, mark);
  }
  ctx.restore();
}

// 카드·도감용 정지 그림. canvas의 CSS 크기에 맞춰 그린다.
export function paintFishCanvas(canvas, f, { sil = null, t = 0.6 } = {}) {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = canvas.clientWidth || Number(canvas.dataset.w) || 120;
  const h = canvas.clientHeight || Number(canvas.dataset.h) || 80;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, w / 2, h / 2);
  const tall = { std: f.art.h + 0.28, eel: 0.34, dragon: 0.45, ray: 0.75, puffer: 0.95 }[f.art.shape];
  const long = f.art.bill ? 1.3 : 1.12;
  const len = Math.min(w / long, h / tall) * 0.94;
  ctx.translate(f.art.bill ? -len * 0.1 : 0, f.art.dorsal === 'greatsail' ? len * 0.06 : 0);
  drawFish(ctx, f, len, t, sil);
}
