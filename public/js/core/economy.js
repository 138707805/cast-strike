import { SPOTS, spotById } from './spots.js';

export const MAX_LEVEL = 5;

export const UPGRADES = [
  { id: 'rod', name: '낚싯대', desc: '멀리 던질수록 큰 녀석이 물어요.', costs: [200, 450, 900, 1700, 3000] },
  { id: 'line', name: '줄', desc: '초록 구간이 넓어지고 덜 끊어져요.', costs: [250, 500, 1000, 1900, 3200] },
  { id: 'reel', name: '릴', desc: '같은 시간에 더 많이 감아요.', costs: [300, 600, 1100, 2000, 3500] },
];

// 강화 레벨을 실전 수치로 바꾼다. game.js는 이 값만 본다.
export function gearStats({ rod = 0, line = 0, reel = 0 } = {}) {
  return {
    castMul: 1 + rod * 0.06,
    perfectHalf: 0.07 + rod * 0.01,
    safeLow: 35 - line * 2,
    safeHigh: 80 + line * 2,
    tensionMul: 1 - line * 0.04,
    reelSpeed: 1.1 * (1 + reel * 0.1),
  };
}

const pct = (v) => `${Math.round(v * 100)}%`;

export function describeUpgrade(id, level) {
  const g = gearStats({ [id]: level });
  if (id === 'rod') return `캐스팅 거리 ${pct(g.castMul)} · 퍼펙트 폭 ${pct(g.perfectHalf * 2)}`;
  if (id === 'line') return `안전 구간 ${g.safeLow}~${g.safeHigh} · 텐션 상승 ${pct(g.tensionMul)}`;
  return `감는 속도 ${g.reelSpeed.toFixed(2)}m/s`;
}

export function upgradeCost(id, level) {
  return UPGRADES.find((u) => u.id === id)?.costs[level] ?? null;
}

export function buyUpgrade(save, id) {
  const level = save.upgrades[id];
  if (level === undefined) return { ok: false, reason: 'unknown' };
  if (level >= MAX_LEVEL) return { ok: false, reason: 'max' };
  const cost = upgradeCost(id, level);
  if (save.gold < cost) return { ok: false, reason: 'gold', need: cost - save.gold };
  save.gold -= cost;
  save.upgrades[id] = level + 1;
  return { ok: true, level: level + 1, cost };
}

export function unlockSpot(save, spotId) {
  const spot = spotById(spotId);
  if (!spot) return { ok: false, reason: 'unknown' };
  if (save.unlocked.includes(spotId)) return { ok: false, reason: 'already' };
  const prev = SPOTS[SPOTS.indexOf(spot) - 1];
  if (prev && !save.unlocked.includes(prev.id)) return { ok: false, reason: 'order', prev: prev.name };
  if (save.gold < spot.unlock) return { ok: false, reason: 'gold', need: spot.unlock - save.gold };
  save.gold -= spot.unlock;
  save.unlocked.push(spotId);
  return { ok: true };
}
