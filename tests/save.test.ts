import { expect, test } from 'vitest';
import { SAVE_KEY, OLD_SAVE_KEY, defaultSave, parseSave, loadSave, writeSave, recordCatch, dexProgress, biggestCatch } from '../src/core/save';
import { FISH } from '../src/core/fish';
import { hooked } from './helper';

const memory = (init: Record<string, string> = {}) => { const m = { ...init }; return { getItem: (k: string) => m[k] ?? null, setItem: (k: string, v: string) => { m[k] = v; }, m }; };
const V1 = JSON.stringify({ v: 1, gold: 4321, dex: { barley: { count: 3, maxCm: 41.2 }, oldrock: { count: 1, maxCm: 150 } }, upgrades: { rod: 2, line: 5, reel: 1 }, unlocked: ['ripple', 'coral'], muted: true, stats: { caught: 4, attempts: 11 } });

test('저장 키와 시작 골드가 기획과 같다', () => {
  expect(SAVE_KEY).toBe('cast-strike.save.v2');
  expect(defaultSave()).toMatchObject({ v: 2, gold: 50, unlocked: ['ripple'] });
});
test('저장했다 불러오면 그대로다', () => {
  const st = memory();
  const s = Object.assign(defaultSave(), { gold: 777, muted: true, stats: { caught: 4, attempts: 9 } });
  s.upgrades.line = 3; s.unlocked.push('coral');
  recordCatch(s, 'barley', 33.3);
  expect(writeSave(st, s)).toBe(true);
  expect(loadSave(st)).toEqual(s);
});
test('저장 내역이 없으면 기본값이다', () => { expect(loadSave(memory())).toEqual(defaultSave()); });
test.each([['깨진 JSON', '{"gold": 12'], ['빈 문자열', ''], ['null', 'null'], ['배열', '[1,2]'], ['숫자', '42'], ['모르는 버전', '{"v":99,"gold":9999}'], ['버전 없음', '{"gold":9999}']])('손상된 저장(%s)은 기본값으로 복구한다', (_, text) => {
  expect(parseSave(text)).toEqual(defaultSave());
  expect(loadSave(memory({ [SAVE_KEY]: text }))).toEqual(defaultSave());
});

test('v1 기록을 골드·도감·강화·해금·음소거·통계까지 손실 없이 이어받는다', () => {
  const st = memory({ [OLD_SAVE_KEY]: V1 });
  expect(loadSave(st)).toEqual({ ...JSON.parse(V1), v: 2 });
});
test('이어받은 기록은 v2 키에 바로 쓰고 v1 키는 그대로 둔다', () => {
  const st = memory({ [OLD_SAVE_KEY]: V1 });
  loadSave(st);
  expect(st.m[OLD_SAVE_KEY]).toBe(V1);
  expect(JSON.parse(st.m[SAVE_KEY]!)).toMatchObject({ v: 2, gold: 4321 });
});
test('v2 기록이 있으면 v1 기록은 다시 읽지 않는다(초기화한 뒤 되살아나지 않는다)', () => {
  const st = memory({ [OLD_SAVE_KEY]: V1 });
  writeSave(st, defaultSave());
  expect(loadSave(st)).toEqual(defaultSave());
});
test('v2가 깨졌으면 남아 있는 v1 기록으로 복구한다', () => {
  expect(loadSave(memory({ [SAVE_KEY]: '{oops', [OLD_SAVE_KEY]: V1 })).gold).toBe(4321);
});
test('v1 기록까지 깨졌으면 기본값이다', () => {
  expect(loadSave(memory({ [OLD_SAVE_KEY]: '{"v":1,' }))).toEqual(defaultSave());
});
test('잘못된 필드만 기본값으로 바꾸고 나머지는 살린다', () => {
  const s = parseSave(JSON.stringify({ v: 2, gold: -5, upgrades: { rod: 99, line: 'x', reel: 2 }, unlocked: ['abyss', '???'], dex: { barley: { count: 2, maxCm: 'big' }, ghost: { count: 1, maxCm: 1 } }, stats: { caught: 3 }, muted: 'yes' }));
  expect(s).toEqual({ v: 2, gold: 50, upgrades: { rod: 5, line: 0, reel: 2 }, unlocked: ['ripple', 'abyss'], dex: { barley: { count: 2, maxCm: 20 } }, stats: { caught: 3, attempts: 0 }, muted: false });
});
test('저장 공간이 막혀 있어도 예외 없이 계속된다', () => {
  const broken = { getItem(): string { throw new Error('denied'); }, setItem() { throw new Error('quota'); } };
  expect(loadSave(broken)).toEqual(defaultSave());
  expect(writeSave(broken, defaultSave())).toBe(false);
});
test('쓰기만 막혀 있으면 v1 기록은 읽어서 쓴다', () => {
  const st = { getItem: (k: string) => (k === OLD_SAVE_KEY ? V1 : null), setItem() { throw new Error('quota'); } };
  expect(loadSave(st).gold).toBe(4321);
});
test('기본값은 매번 새 객체라 초기화가 이전 기록에 물들지 않는다', () => {
  const a = defaultSave(); a.unlocked.push('coral'); a.dex.x = { count: 1, maxCm: 1 }; a.upgrades.rod = 5;
  expect(defaultSave()).toMatchObject({ unlocked: ['ripple'], dex: {}, upgrades: { rod: 0 } });
});
test('처음 잡으면 신규, 더 큰 개체면 기록 갱신, 작으면 둘 다 아니다', () => {
  const s = defaultSave();
  expect(recordCatch(s, 'barley', 30)).toEqual({ isNew: true, isRecord: false });
  expect(recordCatch(s, 'barley', 25)).toEqual({ isNew: false, isRecord: false });
  expect(recordCatch(s, 'barley', 30)).toEqual({ isNew: false, isRecord: false });
  expect(recordCatch(s, 'barley', 41.2)).toEqual({ isNew: false, isRecord: true });
  expect(s.dex.barley).toEqual({ count: 4, maxCm: 41.2 });
  expect(s.stats.caught).toBe(4);
});
test('낚으면 골드·도감·통계가 함께 저장된다', () => {
  const { game, save, persistCount } = hooked({ fish: 'barley', quality: 'perfect' });
  const n = persistCount();
  game.catchFish(45);
  expect(save.gold).toBe(50 + 99);
  expect(save.dex.barley!.maxCm).toBe(45);
  expect(save.stats.caught).toBe(1);
  expect(game.result).toMatchObject({ perfect: true, exhausted: false, isNew: true });
  expect(persistCount()).toBeGreaterThan(n);
});
test('다시 낚시를 고르면 결과가 비워지고 대기 상태가 된다', () => {
  const { game } = hooked();
  game.catchFish(20); game.toIdle();
  expect([game.mode, game.result, game.fish]).toEqual(['idle', null, null]);
});
test('도감 완성률은 어장별·전체로 계산된다', () => {
  const s = defaultSave();
  for (const f of FISH.filter((x) => x.spotId === 'ripple')) recordCatch(s, f.id, f.minCm);
  expect(dexProgress(s, 'ripple').pct).toBe(100);
  expect(dexProgress(s, 'coral').pct).toBe(0);
  expect(dexProgress(s).pct).toBe(33);
});
test('최대 크기 기록은 모든 어종 가운데 가장 큰 개체다', () => {
  const s = defaultSave();
  expect(biggestCatch(s)).toBeNull();
  recordCatch(s, 'barley', 40); recordCatch(s, 'duskribbon', 80);
  expect(biggestCatch(s)).toEqual({ name: '노을리본 장어', cm: 80 });
});
