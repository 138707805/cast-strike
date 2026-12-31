import { expect, test } from 'vitest';
import { UPGRADES, MAX_LEVEL, gearStats, buyUpgrade, unlockSpot, upgradeCost, describeUpgrade } from '../src/core/economy';
import { defaultSave } from '../src/core/save';
import { hooked, newGame } from './helper';

const withGold = (gold: number) => Object.assign(defaultSave(), { gold });

test('강화는 낚싯대·줄·릴 3종이고 비용이 v1과 같다', () => {
  expect(UPGRADES.map((u) => [u.id, ...u.costs])).toEqual([
    ['rod', 200, 450, 900, 1700, 3000], ['line', 250, 500, 1000, 1900, 3200], ['reel', 300, 600, 1100, 2000, 3500],
  ]);
  expect(MAX_LEVEL).toBe(5);
});
test('강화하면 골드가 줄고 레벨이 오른다', () => {
  const s = withGold(250);
  expect(buyUpgrade(s, 'rod')).toEqual({ ok: true, level: 1, cost: 200 });
  expect([s.gold, s.upgrades.rod]).toEqual([50, 1]);
});
test('골드가 모자라면 강화되지 않고 부족분을 알려 준다', () => {
  const s = withGold(120);
  expect(buyUpgrade(s, 'rod')).toEqual({ ok: false, reason: 'gold', need: 80 });
  expect([s.gold, s.upgrades.rod]).toEqual([120, 0]);
});
test('Lv.5가 되면 더 살 수 없다', () => {
  const s = withGold(100000);
  for (let i = 0; i < MAX_LEVEL; i++) expect(buyUpgrade(s, 'reel').ok).toBe(true);
  const gold = s.gold;
  expect(buyUpgrade(s, 'reel')).toEqual({ ok: false, reason: 'max' });
  expect(s.gold).toBe(gold);
  expect(upgradeCost('reel', MAX_LEVEL)).toBeNull();
});
test('없는 장비는 강화할 수 없다', () => { expect(buyUpgrade(withGold(9999), 'boat' as never)).toEqual({ ok: false, reason: 'unknown' }); });
test('낚싯대는 실제 캐스팅 거리와 퍼펙트 폭을 늘린다', () => {
  const { game } = newGame({ upgrades: { rod: 5 } });
  game.castWith('perfect');
  expect(game.castDistance).toBeCloseTo(26);
  expect(gearStats({ rod: 5 }).perfectHalf).toBeGreaterThan(gearStats().perfectHalf);
  game.toIdle(); game.startCast(); game.gaugeT = 0.55 * (0.5 + 0.11);
  expect(game.stopCast()).toBe('perfect');
});
test('줄은 안전 구간을 넓히고 텐션 상승을 줄인다', () => {
  const g = gearStats({ line: 5 });
  expect([g.safeLow, g.safeHigh]).toEqual([25, 90]);
  const rise = (line: number) => { const { game } = hooked({ upgrades: { line } }); game.input.reel = true; const t = game.tension; game.tick(0.2); return game.tension - t; };
  expect(rise(5) / rise(0)).toBeCloseTo(0.8, 2);
});
test('릴은 실제 감는 속도를 올린다', () => {
  const pulled = (reel: number) => { const { game } = hooked({ upgrades: { reel } }); game.input.reel = true; const d = game.distance; game.tick(1); return d - game.distance; };
  expect(pulled(5) / pulled(0)).toBeCloseTo(1.5, 2);
});
test('현재·다음 단계 설명이 서로 다르다', () => {
  for (const u of UPGRADES) for (let i = 0; i < MAX_LEVEL; i++) expect(describeUpgrade(u.id, i)).not.toBe(describeUpgrade(u.id, i + 1));
});
test('산호빛 해협은 1,500G를 내고 연다', () => {
  const s = withGold(1600);
  expect(unlockSpot(s, 'coral')).toEqual({ ok: true });
  expect([s.gold, s.unlocked]).toEqual([100, ['ripple', 'coral']]);
});
test('골드가 모자라면 어장이 열리지 않는다', () => {
  const s = withGold(1499);
  expect(unlockSpot(s, 'coral')).toEqual({ ok: false, reason: 'gold', need: 1 });
  expect(s.unlocked).toEqual(['ripple']);
});
test('어장은 순서대로만 열 수 있다', () => {
  const s = withGold(100000);
  expect(unlockSpot(s, 'abyss')).toEqual({ ok: false, reason: 'order', prev: '산호빛 해협' });
  unlockSpot(s, 'coral');
  expect(unlockSpot(s, 'abyss').ok).toBe(true);
});
test('이미 연 어장에는 골드를 다시 받지 않는다', () => {
  const s = withGold(100000); unlockSpot(s, 'coral');
  const gold = s.gold;
  expect(unlockSpot(s, 'coral')).toEqual({ ok: false, reason: 'already' });
  expect(s.gold).toBe(gold);
});
