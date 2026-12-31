import test from 'node:test';
import assert from 'node:assert/strict';
import { SAVE_KEY, defaultSave, parseSave, loadSave, writeSave, recordCatch, dexProgress, biggestCatch } from '../public/js/core/save.js';
import { FISH } from '../public/js/core/fish.js';
import { hooked } from './helper.js';

const memory = (init = {}) => { const m = { ...init }; return { getItem: (k) => m[k] ?? null, setItem: (k, v) => { m[k] = v; }, m }; };

test('저장 키와 시작 골드가 기획과 같다', () => {
  assert.equal(SAVE_KEY, 'cast-strike.save.v1');
  assert.equal(defaultSave().gold, 50);
  assert.deepEqual(defaultSave().unlocked, ['ripple']);
});
test('저장했다 불러오면 그대로다', () => {
  const st = memory();
  const s = Object.assign(defaultSave(), { gold: 777, muted: true });
  s.upgrades.line = 3; s.unlocked.push('coral'); s.stats = { caught: 4, attempts: 9 };
  recordCatch(s, 'barley', 33.3);
  assert.equal(writeSave(st, s), true);
  assert.deepEqual(loadSave(st), s);
});
test('저장 내역이 없으면 기본값이다', () => assert.deepEqual(loadSave(memory()), defaultSave()));
for (const [name, text] of [['깨진 JSON', '{"gold": 12'], ['빈 문자열', ''], ['null', 'null'], ['배열', '[1,2]'], ['숫자', '42'], ['구버전', '{"v":0,"gold":9999}'], ['버전 없음', '{"gold":9999}']]) {
  test(`손상된 저장(${name})은 기본값으로 복구한다`, () => assert.deepEqual(parseSave(text), defaultSave()));
}
test('잘못된 필드만 기본값으로 바꾸고 나머지는 살린다', () => {
  const s = parseSave(JSON.stringify({ v: 1, gold: -5, upgrades: { rod: 99, line: 'x', reel: 2 }, unlocked: ['abyss', '???'], dex: { barley: { count: 2, maxCm: 'big' }, ghost: { count: 1, maxCm: 1 } }, stats: { caught: 3 }, muted: 'yes' }));
  assert.equal(s.gold, 50);
  assert.deepEqual(s.upgrades, { rod: 5, line: 0, reel: 2 });
  assert.deepEqual(s.unlocked, ['ripple', 'abyss']);
  assert.deepEqual(s.dex, { barley: { count: 2, maxCm: 20 } });
  assert.deepEqual(s.stats, { caught: 3, attempts: 0 });
  assert.equal(s.muted, false);
});
test('저장 공간이 막혀 있어도 예외 없이 계속된다', () => {
  const broken = { getItem() { throw new Error('denied'); }, setItem() { throw new Error('quota'); } };
  assert.deepEqual(loadSave(broken), defaultSave());
  assert.equal(writeSave(broken, defaultSave()), false);
});
test('기본값은 매번 새 객체라 초기화가 이전 기록에 물들지 않는다', () => {
  const a = defaultSave(); a.unlocked.push('coral'); a.dex.x = 1; a.upgrades.rod = 5;
  assert.deepEqual(defaultSave().unlocked, ['ripple']);
  assert.deepEqual(defaultSave().dex, {});
  assert.equal(defaultSave().upgrades.rod, 0);
});
test('처음 잡으면 신규, 더 큰 개체면 기록 갱신, 작으면 둘 다 아니다', () => {
  const s = defaultSave();
  assert.deepEqual(recordCatch(s, 'barley', 30), { isNew: true, isRecord: false });
  assert.deepEqual(recordCatch(s, 'barley', 25), { isNew: false, isRecord: false });
  assert.deepEqual(recordCatch(s, 'barley', 30), { isNew: false, isRecord: false });
  assert.deepEqual(recordCatch(s, 'barley', 41.2), { isNew: false, isRecord: true });
  assert.deepEqual(s.dex.barley, { count: 4, maxCm: 41.2 });
  assert.equal(s.stats.caught, 4);
});
test('낚으면 골드·도감·통계가 함께 저장된다', () => {
  const { game, save, persistCount } = hooked({ fish: 'barley', quality: 'perfect' });
  const n = persistCount();
  game.catchFish(45);
  assert.equal(save.gold, 50 + 99);
  assert.equal(save.dex.barley.maxCm, 45);
  assert.equal(save.stats.caught, 1);
  assert.equal(game.result.perfect, true);
  assert.ok(persistCount() > n);
});
test('다시 낚시를 고르면 결과가 비워지고 대기 상태가 된다', () => {
  const { game } = hooked();
  game.catchFish(20); game.toIdle();
  assert.deepEqual([game.mode, game.result, game.fish], ['idle', null, null]);
});
test('도감 완성률은 어장별·전체로 계산된다', () => {
  const s = defaultSave();
  for (const f of FISH.filter((x) => x.spotId === 'ripple')) recordCatch(s, f.id, f.minCm);
  assert.equal(dexProgress(s, 'ripple').pct, 100);
  assert.equal(dexProgress(s, 'coral').pct, 0);
  assert.equal(dexProgress(s).pct, Math.round((5 / 15) * 100));
});
test('최대 크기 기록은 모든 어종 가운데 가장 큰 개체다', () => {
  const s = defaultSave();
  assert.equal(biggestCatch(s), null);
  recordCatch(s, 'barley', 40); recordCatch(s, 'duskribbon', 80);
  assert.deepEqual(biggestCatch(s), { name: '노을리본 장어', cm: 80 });
});
