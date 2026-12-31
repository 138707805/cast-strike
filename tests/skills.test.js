import test from 'node:test';
import assert from 'node:assert/strict';
import { RULES } from '../public/js/core/game.js';
import { ANGLERS } from '../public/js/core/anglers.js';
import { hooked, newGame, near } from './helper.js';

const [TYPHOON, FROST, THUNDER] = [0, 1, 2];
const ready = (opt) => { const env = hooked(opt); env.game.mana = 100; return env; };

test('태풍은 거리를 즉시 25% 줄인다', () => {
  const { game } = ready();
  game.distance = 20;
  assert.equal(game.useSkill(TYPHOON).ok, true);
  assert.ok(near(game.distance, 15));
});
test('태풍은 1.5초 기절시키고 그동안 도주·텐션 상승을 막는다', () => {
  const { game } = ready();
  game.fish.dir = 1;
  game.useSkill(TYPHOON);
  assert.equal(game.stunLeft, 1.5);
  assert.equal(game.fish.dir, 0);
  const t = game.tension; const d = game.distance;
  game.input.reel = true;
  game.tick(1.4);
  assert.ok(game.tension <= t);
  assert.ok(game.distance < d);
  assert.equal(game.fish.dir, 0);
  game.tick(0.2);
  assert.equal(game.stunLeft, 0);
});
test('태풍은 텐션을 안전 구간 가운데 쪽으로 당긴다', () => {
  for (const t0 of [95, 20]) {
    const { game } = ready();
    game.tension = t0;
    game.useSkill(TYPHOON);
    assert.ok(Math.abs(game.tension - game.safeCenter) < Math.abs(t0 - game.safeCenter) * 0.5);
  }
});
test('태풍은 폭주를 끊는다', () => {
  const { game } = ready();
  game.startFrenzy(); game.useSkill(TYPHOON);
  assert.equal(game.frenzy, false);
});
test('빙결은 5초 동안 도주·거리 증가·텐션 상승을 멈춘다', () => {
  const { game } = ready();
  game.fish.dir = 1;
  game.useSkill(FROST);
  assert.equal(game.freezeLeft, 5);
  const d = game.distance; const t = game.tension;
  game.tick(4.9);
  assert.equal(game.distance, d);
  assert.ok(game.tension <= t);
  assert.ok(game.freezeLeft > 0);
  game.tick(0.2);
  assert.equal(game.freezeLeft, 0);
});
test('빙결 중에도 릴은 제 속도로 감기고 텐션은 오르지 않는다', () => {
  const { game } = ready();
  game.useSkill(FROST);
  const d = game.distance; const t = game.tension;
  game.input.reel = true; game.tick(2);
  assert.ok(near(d - game.distance, 2.2, 0.02));
  assert.equal(game.tension, t);
});
test('빙결 중에는 텐션이 낮아도 바늘이 빠지지 않는다', () => {
  const { game } = ready();
  game.useSkill(FROST); game.tension = 3;
  game.tick(3);
  assert.equal(game.mode, 'reeling');
});
test('빙결 중에는 폭주 시계도 멈춘다', () => {
  const { game, seen } = ready();
  game.useSkill(FROST); game.frenzyIn = 1;
  game.tick(4);
  assert.equal(game.frenzyIn, 1);
  assert.equal(seen('frenzyWarn').length, 0);
});
test('뇌전은 스태미나를 40 깎고 텐션을 안전 구간 가운데로 맞춘다', () => {
  const { game } = ready();
  game.tension = 97;
  game.useSkill(THUNDER);
  assert.equal(game.fish.stamina, 60);
  assert.equal(game.tension, game.safeCenter);
  assert.equal(game.tension, 57.5);
});
test('뇌전은 0.5초 경직을 준다', () => {
  const { game } = ready();
  game.useSkill(THUNDER);
  assert.equal(game.stunLeft, 0.5);
});
test('뇌전으로 스태미나가 0 아래로 내려가지 않고 탈진한다', () => {
  const { game } = ready();
  game.fish.stamina = 25;
  game.useSkill(THUNDER);
  assert.equal(game.fish.stamina, 0);
  game.tick(1); 
  assert.equal(game.fish.dir, 0);
});
for (const [i, a] of ANGLERS.entries()) {
  test(`${a.skill}: 마나 ${a.mana}을 쓰고 ${a.cd}초 동안 다시 쓸 수 없다`, () => {
    const { game } = ready();
    game.useSkill(i);
    assert.equal(game.mana, 100 - a.mana);
    assert.equal(game.cds[i], a.cd);
    game.mana = 100;
    const denied = game.useSkill(i);
    assert.deepEqual([denied.ok, denied.reason, denied.left], [false, 'cooldown', a.cd]);
    for (let t = 0; t < a.cd + 0.1; t += 0.1) { game.tension = 57; game.distance = 15; game.fish.stamina = 100; game.frenzyIn = 99; game.tick(0.1); }
    assert.equal(game.cds[i], 0);
    game.mana = 100;
    assert.equal(game.useSkill(i).ok, true);
  });
  test(`${a.skill}: 마나가 모자라면 발동하지 않고 부족분을 알려 준다`, () => {
    const { game } = ready();
    game.mana = a.mana - 4;
    const before = [game.distance, game.tension, game.fish.stamina, game.mana];
    const r = game.useSkill(i);
    assert.deepEqual([r.ok, r.reason, r.need], [false, 'mana', 4]);
    assert.deepEqual([game.distance, game.tension, game.fish.stamina, game.mana], before);
    assert.equal(game.cds[i], 0);
  });
}
test('물고기를 걸기 전에는 스킬이 나가지 않는다', () => {
  const { game } = newGame();
  assert.equal(game.useSkill(TYPHOON).reason, 'mode');
  assert.equal(game.mana, RULES.manaStart);
});
test('쿨타임은 앵글러마다 따로 돈다', () => {
  const { game } = ready();
  game.useSkill(TYPHOON);
  assert.equal(game.useSkill(FROST).ok, true);
});
test('강제 발동은 쿨타임과 마나를 무시한다', () => {
  const { game } = ready();
  game.useSkill(FROST); game.mana = 0;
  assert.equal(game.useSkill(FROST, true).ok, true);
  assert.equal(game.mana, 0);
});
test('콤보: 빙결 중 태풍은 거리를 35% 줄인다', () => {
  const { game, seen } = ready();
  game.useSkill(FROST); game.distance = 20;
  assert.equal(game.useSkill(TYPHOON).combo, 'pull');
  assert.ok(near(game.distance, 13));
  assert.equal(seen('skill').at(-1).combo, 'pull');
});
test('콤보: 뇌전 경직 중 태풍도 거리를 35% 줄인다', () => {
  const { game } = ready();
  game.useSkill(THUNDER); game.distance = 20; game.useSkill(TYPHOON);
  assert.ok(near(game.distance, 13));
});
test('경직이 풀린 뒤의 태풍에는 콤보가 붙지 않는다', () => {
  const { game } = ready();
  game.useSkill(THUNDER); game.tick(0.6);
  assert.equal(game.useSkill(TYPHOON).combo, null);
});
test('카운터: 폭주 중 빙결은 마나 20을 돌려주고 텐션을 가운데로 맞춘다', () => {
  const { game } = ready();
  game.startFrenzy(); game.tension = 96; game.mana = 50;
  assert.equal(game.useSkill(FROST).combo, 'counter');
  assert.equal(game.mana, 50 - 35 + 20);
  assert.equal(game.tension, game.safeCenter);
  assert.equal(game.frenzy, false);
});
test('카운터: 폭주 예고 중에 써도 성립한다', () => {
  const { game } = ready();
  game.warnLeft = 0.8;
  assert.equal(game.useSkill(FROST).combo, 'counter');
  assert.equal(game.warnLeft, 0);
});
test('발동 직후 게임 시간은 0.25배로 흐르고 1초 뒤 돌아온다', () => {
  const { game } = ready();
  game.useSkill(FROST);
  assert.equal(game.timeScale, 0.25);
  for (let i = 0; i < 60; i++) game.update(1 / 60);
  assert.equal(game.timeScale, 1);
  assert.ok(near(5 - game.freezeLeft, 0.25, 0.02));
});
test('컷인은 0.6초, 이어지는 슬로모션은 0.4~0.6초다', () => {
  assert.equal(RULES.cutin, 0.6);
  assert.ok(RULES.slowmo >= 0.4 && RULES.slowmo <= 0.6);
});
