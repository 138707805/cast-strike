import test from 'node:test';
import assert from 'node:assert/strict';
import { UPGRADES, MAX_LEVEL, gearStats, buyUpgrade, unlockSpot, upgradeCost, describeUpgrade } from '../public/js/core/economy.js';
import { defaultSave } from '../public/js/core/save.js';
import { hooked, newGame, near } from './helper.js';

const rich = () => Object.assign(defaultSave(), { gold: 100000 });

test('강화는 낚싯대·줄·릴 3종이고 각각 5단계다', () => {
  assert.deepEqual(UPGRADES.map((u) => u.id), ['rod', 'line', 'reel']);
  for (const u of UPGRADES) assert.equal(u.costs.length, MAX_LEVEL);
});
test('강화 비용은 단계마다 오른다', () => { for (const u of UPGRADES) for (let i = 1; i < u.costs.length; i++) assert.ok(u.costs[i] > u.costs[i - 1]); });
test('강화하면 골드가 줄고 레벨이 오른다', () => {
  const s = Object.assign(defaultSave(), { gold: 250 });
  assert.deepEqual(buyUpgrade(s, 'rod'), { ok: true, level: 1, cost: 200 });
  assert.equal(s.gold, 50);
  assert.equal(s.upgrades.rod, 1);
});
test('골드가 모자라면 강화되지 않고 부족분을 알려 준다', () => {
  const s = Object.assign(defaultSave(), { gold: 120 });
  assert.deepEqual(buyUpgrade(s, 'rod'), { ok: false, reason: 'gold', need: 80 });
  assert.deepEqual([s.gold, s.upgrades.rod], [120, 0]);
});
test('Lv.5가 되면 더 살 수 없다', () => {
  const s = rich();
  for (let i = 0; i < MAX_LEVEL; i++) assert.equal(buyUpgrade(s, 'reel').ok, true);
  const gold = s.gold;
  assert.equal(buyUpgrade(s, 'reel').reason, 'max');
  assert.equal(s.gold, gold);
  assert.equal(upgradeCost('reel', MAX_LEVEL), null);
});
test('없는 장비는 강화할 수 없다', () => assert.equal(buyUpgrade(rich(), 'boat').reason, 'unknown'));
test('낚싯대는 실제 캐스팅 거리와 퍼펙트 폭을 늘린다', () => {
  const { game } = newGame({ upgrades: { rod: 5 } });
  game.castWith('perfect');
  assert.ok(near(game.castDistance, 26));
  assert.ok(gearStats({ rod: 5 }).perfectHalf > gearStats().perfectHalf);
  game.toIdle(); game.startCast(); game.gaugeT = 0.55 * (0.5 + 0.11);
  assert.equal(game.stopCast(), 'perfect');
});
test('줄은 안전 구간을 넓히고 텐션 상승을 줄인다', () => {
  const g = gearStats({ line: 5 });
  assert.deepEqual([g.safeLow, g.safeHigh], [25, 90]);
  const rise = (line) => { const { game } = hooked({ upgrades: { line } }); game.input.reel = true; const t = game.tension; game.tick(0.5); return game.tension - t; };
  assert.ok(near(rise(5) / rise(0), 0.8, 0.01));
});
test('릴은 실제 감는 속도를 올린다', () => {
  const pulled = (reel) => { const { game } = hooked({ upgrades: { reel } }); game.input.reel = true; const d = game.distance; game.tick(1); return d - game.distance; };
  assert.ok(near(pulled(5) / pulled(0), 1.5, 0.01));
});
test('현재·다음 단계 설명이 서로 다르다', () => {
  for (const u of UPGRADES) for (let i = 0; i < MAX_LEVEL; i++) assert.notEqual(describeUpgrade(u.id, i), describeUpgrade(u.id, i + 1));
});
test('산호빛 해협은 1,500G를 내고 연다', () => {
  const s = Object.assign(defaultSave(), { gold: 1600 });
  assert.equal(unlockSpot(s, 'coral').ok, true);
  assert.deepEqual([s.gold, s.unlocked], [100, ['ripple', 'coral']]);
});
test('골드가 모자라면 어장이 열리지 않는다', () => {
  const s = Object.assign(defaultSave(), { gold: 1499 });
  assert.deepEqual(unlockSpot(s, 'coral'), { ok: false, reason: 'gold', need: 1 });
  assert.deepEqual(s.unlocked, ['ripple']);
});
test('어장은 순서대로만 열 수 있다', () => {
  const s = rich();
  assert.equal(unlockSpot(s, 'abyss').reason, 'order');
  unlockSpot(s, 'coral');
  assert.equal(unlockSpot(s, 'abyss').ok, true);
});
test('이미 연 어장에는 골드를 다시 받지 않는다', () => {
  const s = rich(); unlockSpot(s, 'coral');
  const gold = s.gold;
  assert.equal(unlockSpot(s, 'coral').reason, 'already');
  assert.equal(s.gold, gold);
});
