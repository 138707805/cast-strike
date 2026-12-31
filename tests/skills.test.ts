import { expect, test } from 'vitest';
import { RULES } from '../src/core/game';
import { ANGLERS } from '../src/core/anglers';
import { hooked, newGame } from './helper';

const [TYPHOON, FROST, THUNDER] = [0, 1, 2] as const;
const ready = (opt: Parameters<typeof hooked>[0] = {}) => { const env = hooked({ fish: 'barley', ...opt }); env.game.mana = 100; return env; };

test('태풍은 거리를 즉시 28% 줄이고 HP를 10% 깎는다', () => {
  const { game, f } = ready();
  game.distance = 20;
  expect(game.useSkill(TYPHOON).ok).toBe(true);
  expect(game.distance).toBeCloseTo(14.4);
  expect(f.hp).toBeCloseTo(f.maxHp * 0.9);
});
test('태풍은 1.5초 기절시키고 그동안 도주·텐션 상승을 막는다', () => {
  const { game, f } = ready();
  f.dir = 1;
  game.useSkill(TYPHOON);
  expect([game.stunLeft, f.dir]).toEqual([1.5, 0]);
  const t = game.tension; const d = game.distance;
  game.input.reel = true;
  game.tick(1.4);
  expect(game.tension).toBeLessThanOrEqual(t);
  expect(game.distance).toBeLessThan(d);
  game.tick(0.2);
  expect(game.stunLeft).toBe(0);
});
test('태풍은 텐션을 안전 구간으로 되돌린다', () => {
  for (const t0 of [99, 80, 20, 0]) {
    const { game } = ready();
    game.tension = t0;
    game.useSkill(TYPHOON);
    expect(game.tension).toBeGreaterThanOrEqual(game.gear.safeLow);
    expect(game.tension).toBeLessThanOrEqual(game.gear.safeHigh);
  }
});
test('태풍은 폭주를 끊는다', () => {
  const { game } = ready();
  game.startFrenzy(); game.useSkill(TYPHOON);
  expect(game.frenzy).toBe(false);
});
test('빙결은 5초 동안 도주·거리 증가·텐션 상승을 멈춘다', () => {
  const { game, f } = ready();
  f.dir = 1;
  game.useSkill(FROST);
  expect(game.freezeLeft).toBe(5);
  const d = game.distance; const t = game.tension;
  game.tick(4.9);
  expect(game.distance).toBe(d);
  expect(game.tension).toBeLessThanOrEqual(t);
  expect(game.freezeLeft).toBeGreaterThan(0);
  game.tick(0.2);
  expect(game.freezeLeft).toBe(0);
});
test('빙결 중에도 릴은 제 속도로 감기고 텐션은 오르지 않는다', () => {
  const { game } = ready();
  game.useSkill(FROST);
  const d = game.distance; const t = game.tension;
  game.input.reel = true; game.tick(2);
  expect(d - game.distance).toBeCloseTo(2.2, 1);
  expect(game.tension).toBe(t);
});
test('빙결 중에는 텐션이 낮아도 이탈하지 않는다', () => {
  const { game } = ready();
  game.useSkill(FROST); game.tension = 3;
  game.tick(3);
  expect(game.mode).toBe('reeling');
});
test('빙결 중에는 폭주·도약 시계도 멈춘다', () => {
  const { game, seen } = ready();
  game.useSkill(FROST); game.frenzyIn = 1; game.jumpIn = 1;
  game.tick(4);
  expect([game.frenzyIn, game.jumpIn]).toEqual([1, 1]);
  expect(seen('frenzyWarn')).toHaveLength(0);
});
test('뇌전은 HP를 90 깎고 텐션을 안전 구간 가운데로 맞춘다', () => {
  const { game, f } = ready();
  game.tension = 97;
  game.useSkill(THUNDER);
  expect(f.hp).toBe(f.maxHp - 90);
  expect(game.tension).toBe(57.5);
});
test('뇌전은 0.5초 경직을 준다', () => {
  const { game } = ready();
  game.useSkill(THUNDER);
  expect(game.stunLeft).toBe(0.5);
});
test('뇌전으로 HP가 0 아래로 내려가지 않고 탈진한다', () => {
  const { game, f } = ready();
  f.hp = 60;
  game.useSkill(THUNDER);
  expect([f.hp, game.exhausted]).toEqual([0, true]);
});
test.each(ANGLERS.map((a, i) => [a.skill, a, i] as const))('%s: 마나를 쓰고 쿨타임 동안 다시 쓸 수 없다', (_, a, i) => {
  const { game, f } = ready();
  game.useSkill(i);
  expect([game.mana, game.cds[i]]).toEqual([100 - a.mana, a.cd]);
  game.mana = 100;
  expect(game.useSkill(i)).toEqual({ ok: false, reason: 'cooldown', left: a.cd });
  for (let t = 0; t < a.cd + 0.1; t += 0.1) { game.tension = 57; game.distance = 15; f.hp = f.maxHp; f.runLeft = game.frenzyIn = game.jumpIn = 99; game.tick(0.1); }
  expect(game.cds[i]).toBe(0);
  game.mana = 100;
  expect(game.useSkill(i).ok).toBe(true);
});
test.each(ANGLERS.map((a, i) => [a.skill, a, i] as const))('%s: 마나가 모자라면 발동하지 않고 부족분을 알려 준다', (_, a, i) => {
  const { game, f } = ready();
  game.mana = a.mana - 4;
  const before = [game.distance, game.tension, f.hp, game.mana];
  expect(game.useSkill(i)).toEqual({ ok: false, reason: 'mana', need: 4 });
  expect([game.distance, game.tension, f.hp, game.mana]).toEqual(before);
  expect(game.cds[i]).toBe(0);
});
test('물고기를 걸기 전에는 스킬이 나가지 않는다', () => {
  const { game } = newGame();
  expect(game.useSkill(TYPHOON)).toEqual({ ok: false, reason: 'mode' });
  expect(game.mana).toBe(RULES.manaStart);
});
test('쿨타임은 앵글러마다 따로 돈다', () => {
  const { game } = ready();
  game.useSkill(TYPHOON);
  expect(game.useSkill(FROST).ok).toBe(true);
});
test('강제 발동은 쿨타임과 마나를 무시한다', () => {
  const { game } = ready();
  game.useSkill(FROST); game.mana = 0;
  expect(game.useSkill(FROST, true).ok).toBe(true);
  expect(game.mana).toBe(0);
});
test('콤보: 빙결 중 태풍은 거리를 38% 줄이고 마나를 돌려준다', () => {
  const { game, seen } = ready();
  game.useSkill(FROST); game.distance = 20; game.mana = 50;
  expect(game.useSkill(TYPHOON)).toEqual({ ok: true, combo: 'pull' });
  expect(game.distance).toBeCloseTo(12.4);
  expect(game.mana).toBe(50 - 30 + RULES.comboMana);
  expect(seen('skill').at(-1)!.data).toMatchObject({ combo: 'pull', label: '빙결 → 태풍 콤보!' });
});
test('콤보: 뇌전 경직 중 태풍도 거리를 38% 줄인다', () => {
  const { game } = ready({ fish: 'oldrock' });
  game.useSkill(THUNDER); game.distance = 20; game.useSkill(TYPHOON);
  expect(game.distance).toBeCloseTo(12.4);
  expect(game.comboLabel).toBe('번개 → 태풍 콤보!');
});
test('경직이 풀린 뒤의 태풍에는 콤보가 붙지 않는다', () => {
  const { game } = ready({ fish: 'oldrock' });
  game.useSkill(THUNDER); game.tick(0.6);
  expect(game.useSkill(TYPHOON)).toEqual({ ok: true, combo: null });
});
test('콤보: 폭주 중 빙결은 마나 20을 돌려주고 텐션을 가운데로 맞춘다', () => {
  const { game } = ready();
  game.startFrenzy(); game.tension = 96; game.mana = 50;
  expect(game.useSkill(FROST)).toEqual({ ok: true, combo: 'counter' });
  expect([game.mana, game.tension, game.frenzy]).toEqual([50 - 35 + 20, 57.5, false]);
});
test('콤보: 폭주 예고 중에 빙결을 써도 성립한다', () => {
  const { game } = ready();
  game.warnLeft = 0.8;
  expect(game.useSkill(FROST)).toEqual({ ok: true, combo: 'counter' });
  expect(game.warnLeft).toBe(0);
});
test('콤보 표시는 잠시 뒤 꺼진다', () => {
  const { game } = ready();
  game.useSkill(FROST); game.useSkill(TYPHOON);
  expect(game.combo).toBe('pull');
  game.tick(RULES.comboShow + 0.1);
  expect(game.combo).toBeNull();
});
test('발동 직후 게임 시간은 0.25배로 흐르고 1초 뒤 돌아온다', () => {
  const { game } = ready();
  game.useSkill(FROST);
  expect(game.timeScale).toBe(0.25);
  for (let i = 0; i < 60; i++) game.update(1 / 60);
  expect(game.timeScale).toBe(1);
  expect(5 - game.freezeLeft).toBeCloseTo(0.25, 1);
});
test('컷인은 0.6초, 슬로모션은 모두 0.5~1초다', () => {
  expect(RULES.cutin).toBe(0.6);
  expect(RULES.cutin + RULES.slowmo).toBeLessThanOrEqual(1);
  expect(RULES.cutin + RULES.slowmo).toBeGreaterThanOrEqual(0.5);
});
test('스킬마다 서로 다른 3D 연출이 정의돼 있다', () => {
  expect(ANGLERS.map((a) => a.fx.kind)).toEqual(['vortex', 'crystal', 'bolt']);
  for (const a of ANGLERS) {
    expect(a.fx.duration).toBeGreaterThan(1);
    expect(a.fx.shake).toBeGreaterThan(0);
    expect(a.fx.zoom).toBeGreaterThan(0);
  }
});
