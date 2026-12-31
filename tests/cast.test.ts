import { expect, test } from 'vitest';
import { judgeCast, gaugeAt, RULES } from '../src/core/game';
import type { Quality } from '../src/core/game';
import { gearStats } from '../src/core/economy';
import { newGame } from './helper';

const HALF = gearStats().perfectHalf;

test('게이지는 1.1초마다 한 번 왕복한다', () => {
  expect(RULES.gaugePeriod).toBe(1.1);
  expect(gaugeAt(0)).toBe(0);
  expect(gaugeAt(0.55)).toBeCloseTo(1);
  expect(gaugeAt(1.1)).toBeCloseTo(0);
  expect(gaugeAt(0.275)).toBeCloseTo(0.5);
});
test('가운데는 퍼펙트, 바깥은 좋음, 끝은 미스로 판정한다', () => {
  expect(judgeCast(0.5, HALF)).toBe('perfect');
  expect(judgeCast(0.5 + HALF + 0.01, HALF)).toBe('good');
  expect(judgeCast(0.5 - HALF - 0.01, HALF)).toBe('good');
  expect(judgeCast(0.02, HALF)).toBe('miss');
  expect(judgeCast(0.98, HALF)).toBe('miss');
});
test('퍼펙트 존의 경계값은 퍼펙트에 포함된다', () => { expect(judgeCast(0.5 + 0.0625, 0.0625)).toBe('perfect'); });
test.each<[Quality, number, number]>([['perfect', 1, 15], ['good', 0.85, 8], ['miss', 0.6, 0]])('%s 캐스팅은 거리 %d배, 마나 +%d', (q, mul, mana) => {
  const { game } = newGame();
  const before = game.mana;
  game.castWith(q);
  expect(game.castDistance).toBeCloseTo(20 * mul);
  expect(game.mana - before).toBeCloseTo(mana);
  expect(game.mode).toBe('waiting');
});
test('기본 캐스팅 거리는 어느 어장에서든 12~30m다', () => {
  for (const spot of ['ripple', 'coral', 'abyss']) for (const q of ['perfect', 'good', 'miss'] as const) {
    const { game } = newGame({ spot });
    game.castWith(q);
    expect(game.castDistance).toBeGreaterThanOrEqual(12 - 1e-9);
    expect(game.castDistance).toBeLessThanOrEqual(30);
  }
});
test('탭 두 번으로 캐스팅하고 멈춘 위치로 판정한다', () => {
  const { game } = newGame();
  expect(game.startCast()).toBe(true);
  expect(game.mode).toBe('casting');
  game.tick(0.275);
  expect(game.stopCast()).toBe('perfect');
  expect(game.mode).toBe('waiting');
});
test('캐스팅 중이 아니면 멈춤 탭은 무시된다', () => {
  const { game } = newGame();
  expect(game.stopCast()).toBeNull();
  expect(game.mode).toBe('idle');
});
test('착수 후 1.2~3.5초 사이에 입질이 온다', () => {
  for (let seed = 1; seed <= 60; seed++) {
    const { game } = newGame({ seed });
    game.castWith('good');
    game.tick(RULES.flyTime);
    let t = 0;
    while (game.mode === 'waiting') { game.tick(1 / 60); t += 1 / 60; }
    expect(game.mode).toBe('bite');
    expect(t).toBeGreaterThanOrEqual(1.2 - 0.02);
    expect(t).toBeLessThanOrEqual(3.5 + 0.04);
  }
});
test('착수 → 예고 → 입질 순서로 이벤트가 온다', () => {
  const { game, events } = newGame();
  game.castWith('good');
  while (game.mode === 'waiting') game.tick(1 / 60);
  expect(events.map((e) => e.type)).toEqual(['cast', 'splash', 'nibble', 'bite']);
});
test('입질 순간에 챔질하면 릴링이 시작되고 마나 10을 얻는다', () => {
  const { game } = newGame();
  game.castWith('good');
  game.startBite();
  const mana = game.mana;
  expect(game.hook()).toBe(true);
  expect(game.mode).toBe('reeling');
  expect(game.fish!.hp).toBe(game.fish!.maxHp);
  expect(game.mana - mana).toBeCloseTo(10);
});
test('입질 전에 챔질하면 너무 이른 실패다', () => {
  const { game } = newGame();
  game.castWith('good');
  game.tick(RULES.flyTime + 0.1);
  expect(game.hook()).toBe(false);
  expect([game.mode, game.failReason]).toEqual(['failed', 'early']);
});
test('찌가 날아가는 동안의 연타는 실패로 치지 않는다', () => {
  const { game } = newGame();
  game.castWith('good');
  game.tick(0.2);
  expect(game.hook()).toBe(false);
  expect(game.mode).toBe('waiting');
});
test('입질 후 0.95초에는 챔질할 수 있다', () => {
  const { game } = newGame();
  game.castWith('good'); game.startBite(); game.tick(0.95);
  expect(game.hook()).toBe(true);
});
test('입질 후 1초를 넘기면 늦은 실패다', () => {
  const { game } = newGame();
  game.castWith('good'); game.startBite(); game.tick(1.02);
  expect([game.mode, game.failReason]).toEqual(['failed', 'late']);
});
test('실패 안내가 끝나면 같은 어장에서 캐스팅으로 돌아온다', () => {
  const { game, save } = newGame({ spot: 'coral' });
  game.castWith('good'); game.startBite(); game.tick(1.02);
  const gold = save.gold;
  game.tick(RULES.failTime + 0.05);
  expect([game.mode, game.spot.id, save.gold]).toEqual(['idle', 'coral', gold]);
});
test('실패 안내 중에도 바로 다시 던질 수 있다', () => {
  const { game } = newGame();
  game.castWith('good'); game.startBite(); game.tick(1.02);
  expect(game.startCast()).toBe(true);
});
test('캐스팅할 때마다 시도 수가 늘고 저장된다', () => {
  const { game, save, persistCount } = newGame();
  game.castWith('good'); game.toIdle(); game.castWith('miss');
  expect(save.stats.attempts).toBe(2);
  expect(persistCount()).toBeGreaterThanOrEqual(2);
});
