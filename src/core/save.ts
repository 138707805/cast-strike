import { FISH, fishById, fishInSpot } from './fish';
import { SPOTS } from './spots';
import type { SpotId } from './spots';
import { MAX_LEVEL } from './economy';
import type { UpgradeId, Upgrades } from './economy';

export const SAVE_KEY = 'cast-strike.save.v2';
export const OLD_SAVE_KEY = 'cast-strike.save.v1';
const SAVE_VERSION = 2;
const OLD_VERSION = 1;

export interface DexEntry { count: number; maxCm: number }
export interface SaveData {
  v: number;
  gold: number;
  dex: Record<string, DexEntry>;
  upgrades: Upgrades;
  unlocked: SpotId[];
  muted: boolean;
  stats: { caught: number; attempts: number };
}
export type SaveStorage = Pick<Storage, 'getItem' | 'setItem'>;

export function defaultSave(): SaveData {
  return {
    v: SAVE_VERSION,
    gold: 50,
    dex: {},
    upgrades: { rod: 0, line: 0, reel: 0 },
    unlocked: [SPOTS[0]!.id],
    muted: false,
    stats: { caught: 0, attempts: 0 },
  };
}

const count = (v: unknown, fallback: number) => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? Math.floor(v) : fallback);
type Loose = Record<string, any>; // 검사 전의 외부 입력

// localStorage는 사용자가 고칠 수 있는 외부 입력이라 필드마다 검사한다. 읽을 수 없으면 null.
// v1과 v2는 필드 구성이 같아서 버전 숫자만 다르게 받는다.
export function readSave(text: string | null, version = SAVE_VERSION): SaveData | null {
  let raw: Loose | null;
  try { raw = JSON.parse(text ?? ''); } catch { return null; }
  if (!raw || typeof raw !== 'object' || raw.v !== version) return null;

  const out = defaultSave();
  out.gold = count(raw.gold, out.gold);
  out.muted = raw.muted === true;
  for (const id of Object.keys(out.upgrades) as UpgradeId[]) {
    out.upgrades[id] = Math.min(MAX_LEVEL, count(raw.upgrades?.[id], 0));
  }
  if (Array.isArray(raw.unlocked)) {
    const open: unknown[] = raw.unlocked;
    out.unlocked = SPOTS.filter((s, i) => i === 0 || open.includes(s.id)).map((s) => s.id);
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

export const parseSave = (text: string | null) => readSave(text) ?? defaultSave();

// v2 → (없거나 깨졌으면) v1 이어받기 → 기본값. v1 기록은 지우지 않고 그대로 둔다.
export function loadSave(storage: SaveStorage): SaveData {
  try {
    const now = readSave(storage.getItem(SAVE_KEY));
    if (now) return now;
    const old = readSave(storage.getItem(OLD_SAVE_KEY), OLD_VERSION);
    if (old) writeSave(storage, old);
    return old ?? defaultSave();
  } catch { return defaultSave(); }
}

// 저장 공간이 막힌 환경(시크릿 모드 등)에서도 게임은 계속 돌아가야 한다.
export function writeSave(storage: SaveStorage, save: SaveData): boolean {
  try { storage.setItem(SAVE_KEY, JSON.stringify(save)); return true; } catch { return false; }
}

export function recordCatch(save: SaveData, fishId: string, sizeCm: number) {
  const prev = save.dex[fishId];
  const isNew = !prev;
  const isRecord = !!prev && sizeCm > prev.maxCm;
  save.dex[fishId] = { count: (prev?.count ?? 0) + 1, maxCm: Math.max(prev?.maxCm ?? 0, sizeCm) };
  save.stats.caught += 1;
  return { isNew, isRecord };
}

export function dexProgress(save: SaveData, spotId?: SpotId) {
  const list = spotId ? fishInSpot(spotId) : FISH;
  const found = list.filter((f) => save.dex[f.id]).length;
  return { found, total: list.length, pct: Math.round((found / list.length) * 100) };
}

export function biggestCatch(save: SaveData) {
  let best: { name: string; cm: number } | null = null;
  for (const [id, e] of Object.entries(save.dex)) {
    if (!best || e.maxCm > best.cm) best = { name: fishById(id)?.name ?? id, cm: e.maxCm };
  }
  return best;
}
