import { expect, test } from 'vitest';
import { RULES } from '../src/core/game';
import { hooked, near } from './helper';

test('돌진하면 어종 등급에 맞는 카운터 시간이 열린다', () => {
  for (const [fish, spot, sec] of [['pebbling', 'ripple', 1.05], ['duskribbon', 'ripple', 0.95], ['oldrock', 'ripple', 0.85]] as const) {
    const { game, f, seen } = hooked({ fish, spot });
    game.startDash(1);
    expect([f.dir, game.counterLeft]).toEqual([1, sec]);
    expect(seen('dash')[0]!.data).toEqual({ dir: 1 });
  }
});
test('반대로 당기면 카운터: 기절 0.8초, HP −8%, 마나 +12', () => {
  const { game, f, seen } = hooked();
  game.mana = 40;
  game.startDash(1);
  game.pull(-1);
  expect(game.stunLeft).toBe(0.8);
  expect(f.hp).toBeCloseTo(f.maxHp * 0.92);
  expect(game.mana).toBe(52);
  expect([game.counterLeft, f.dir]).toEqual([0, 0]);
  expect(seen('counter')[0]!.data).toEqual({ good: true, why: 'good', dir: 1 });
});
test('왼쪽 돌진도 오른쪽으로 당겨 받아친다', () => {
  const { game } = hooked();
  game.startDash(-1);
  game.pull(1);
  expect(game.stunBy).toBe('counter');
});
test('같은 방향으로 당기면 실패: 거리가 늘고 텐션이 튄다', () => {
  const { game, f, seen } = hooked();
  game.distance = 10;
  const t = game.tension;
  game.startDash(1);
  game.pull(1);
  expect(game.distance).toBe(12);
  expect(game.tension).toBe(t + 14);
  expect(f.hp).toBe(f.maxHp);
  expect(seen('counter')[0]!.data.why).toBe('wrong');
});
test('시간 안에 당기지 않으면 놓침으로 처리한다', () => {
  const { game, seen } = hooked();
  game.distance = 10;
  game.startDash(1);
  game.tick(RULES.counterWindow.common + 0.05);
  expect(seen('counter').map((e) => e.data.why)).toEqual(['miss']);
  expect(game.distance).toBeGreaterThan(12);
});
test('미리 반대로 버티고 있었다면 카운터는 아니지만 벌도 없다', () => {
  const { game, seen } = hooked();
  game.pull(-1);
  game.startDash(1);
  const d = game.distance;
  game.tick(RULES.counterWindow.common + 0.05);
  expect(seen('counter')).toHaveLength(0);
  expect(game.distance).toBeLessThanOrEqual(d);
});
test('떼었다가 다시 당기면 카운터로 인정한다', () => {
  const { game, seen } = hooked();
  game.pull(-1);
  game.startDash(1);
  game.pull(0); game.pull(-1);
  expect(seen('counter')[0]!.data.good).toBe(true);
});
test('돌진이 없을 때 당겨도 카운터가 나오지 않는다', () => {
  const { game, f, seen } = hooked();
  f.dir = 1;
  game.pull(-1);
  expect(seen('counter')).toHaveLength(0);
});
test('실패 벌점으로 줄이 바로 끊어지지는 않는다', () => {
  const { game } = hooked();
  game.tension = 95;
  game.startDash(1);
  game.pull(1);
  expect(game.tension).toBe(97);
});
test('카운터로 HP가 0이 되면 탈진한다', () => {
  const { game, f } = hooked();
  f.hp = f.maxHp * 0.05;
  game.startDash(1); game.pull(-1);
  expect(game.exhausted).toBe(true);
});
test('카운터 기절 중 태풍을 쓰면 콤보가 된다', () => {
  const { game } = hooked();
  game.mana = 100;
  game.startDash(1); game.pull(-1);
  expect(game.useSkill(0)).toEqual({ ok: true, combo: 'pull' });
  expect(game.comboLabel).toBe('카운터 → 태풍 콤보!');
});

// ── 도약 ──
test('도약은 진행도 0→1로 흐르고 물 밖 구간이 있다', () => {
  const { game, seen } = hooked();
  game.startJump();
  expect(game.jumpT).toBe(0);
  let out = 0;
  while (game.jumpT !== null) { game.tension = 50; game.tick(1 / 60); out += Number(game.airborne); }
  expect(near(out / 60, RULES.jumpTime * 0.6, 0.06)).toBe(true);
  expect(seen('jump')).toHaveLength(1);
  expect(seen('jumpLand')).toHaveLength(1);
});
test('착수하면 텐션이 튀지만 그것만으로 끊어지지는 않는다', () => {
  const { game } = hooked();
  game.startJump();
  while (game.jumpT! < 0.79) { game.tension = 95; game.tick(1 / 120); }
  game.tension = 95; game.tick(0.03);
  expect(game.mode).toBe('reeling');
  expect(game.tension).toBeGreaterThan(95);
});
test('도약하는 동안에는 돌진·이탈 판정이 멈춘다', () => {
  const { game, f } = hooked();
  game.startDash(1);
  game.startJump();
  game.tension = 5;
  game.tick(1.3);
  expect([game.counterLeft, f.dir, game.mode]).toEqual([0, 0, 'reeling']);
});
test('릴링이 이어지면 물고기가 스스로 도약한다', () => {
  const { game, seen } = hooked();
  game.jumpIn = 2;
  for (let i = 0; i < 60 * 4; i++) { game.tension = 50; game.tick(1 / 60); }
  expect(seen('jump').length).toBeGreaterThanOrEqual(1);
});
test('탈진하거나 묶인 물고기는 도약하지 않는다', () => {
  const a = hooked(); a.game.jumpIn = 0.1; a.game.freezeLeft = 3; a.game.tick(1);
  const b = hooked(); b.game.jumpIn = 0.1; b.game.damage(9999); b.game.tick(1);
  expect([a.seen('jump').length, b.seen('jump').length]).toEqual([0, 0]);
});
