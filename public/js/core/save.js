import { FISH, fishById, fishInSpot } from './fish.js';
import { SPOTS } from './spots.js';
import { MAX_LEVEL } from './economy.js';

export const SAVE_KEY = 'cast-strike.save.v1';
const SAVE_VERSION = 1;

export function defaultSave() {
  return {
    v: SAVE_VERSION,
    gold: 50,
    dex: {},
    upgrades: { rod: 0, line: 0, reel: 0 },
    unlocked: [SPOTS[0].id],
    muted: false,
    stats: { caught: 0, attempts: 0 },
  };
}

const count = (v, fallback) => (Number.isFinite(v) && v >= 0 ? Math.floor(v) : fallback);

// localStorage는 사용자가 고칠 수 있는 외부 입력이라 필드마다 검사한다.
export function parseSave(text) {
  const out = defaultSave();
  let raw;
  try { raw = JSON.parse(text); } catch { return out; }
  if (!raw || typeof raw !== 'object' || raw.v !== SAVE_VERSION) return out;

  out.gold = count(raw.gold, out.gold);
  out.muted = raw.muted === true;
  for (const id of Object.keys(out.upgrades)) {
    out.upgrades[id] = Math.min(MAX_LEVEL, count(raw.upgrades?.[id], 0));
  }
  if (Array.isArray(raw.unlocked)) {
    out.unlocked = SPOTS.filter((s, i) => i === 0 || raw.unlocked.includes(s.id)).map((s) => s.id);
  }
  for (const f of FISH) {
    const e = raw.dex?.[f.id];
    if (e && count(e.count, 0) > 0) {
      out.dex[f.id] = { count: count(e.count, 1), maxCm: Number.isFinite(e.maxCm) && e.maxCm > 0 ? e.maxCm : f.minCm };
    }
  }
  out.stats.caught = count(raw.stats?.caught, 0);
  out.stats.attempts = count(raw.stats?.attempts, 0);
  return out;
}

export function loadSave(storage) {
  try { return parseSave(storage.getItem(SAVE_KEY)); } catch { return defaultSave(); }
}

// 저장 공간이 막힌 환경(시크릿 모드 등)에서도 게임은 계속 돌아가야 한다.
export function writeSave(storage, save) {
  try { storage.setItem(SAVE_KEY, JSON.stringify(save)); return true; } catch { return false; }
}

export function recordCatch(save, fishId, sizeCm) {
  const prev = save.dex[fishId];
  const isNew = !prev;
  const isRecord = !isNew && sizeCm > prev.maxCm;
  save.dex[fishId] = { count: (prev?.count ?? 0) + 1, maxCm: Math.max(prev?.maxCm ?? 0, sizeCm) };
  save.stats.caught += 1;
  return { isNew, isRecord };
}

export function dexProgress(save, spotId) {
  const list = spotId ? fishInSpot(spotId) : FISH;
  const found = list.filter((f) => save.dex[f.id]).length;
  return { found, total: list.length, pct: Math.round((found / list.length) * 100) };
}

export function biggestCatch(save) {
  let best = null;
  for (const [id, e] of Object.entries(save.dex)) {
    if (!best || e.maxCm > best.cm) best = { name: fishById(id).name, cm: e.maxCm };
  }
  return best;
}
