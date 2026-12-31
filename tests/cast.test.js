import test from 'node:test';
import assert from 'node:assert/strict';
import { judgeCast, gaugeAt, RULES } from '../public/js/core/game.js';
import { gearStats } from '../public/js/core/economy.js';
import { newGame, near } from './helper.js';

const HALF = gearStats().perfectHalf;

test('게이지는 1.1초마다 한 번 왕복한다', () => {
  assert.equal(RULES.gaugePeriod, 1.1);
  assert.equal(gaugeAt(0), 0);
  assert.ok(near(gaugeAt(0.55), 1));
  assert.ok(near(gaugeAt(1.1), 0));
  assert.ok(near(gaugeAt(0.275), 0.5));
});
test('가운데는 퍼펙트, 바깥은 좋음, 끝은 미스로 판정한다', () => {
  assert.equal(judgeCast(0.5, HALF), 'perfect');
  assert.equal(judgeCast(0.5 + HALF + 0.01, HALF), 'good');
  assert.equal(judgeCast(0.5 - HALF - 0.01, HALF), 'good');
  assert.equal(judgeCast(0.02, HALF), 'miss');
  assert.equal(judgeCast(0.98, HALF), 'miss');
});
test('퍼펙트 존의 경계값은 퍼펙트에 포함된다', () => assert.equal(judgeCast(0.5 + 0.0625, 0.0625), 'perfect'));
for (const [q, mul, mana] of [['perfect', 1, 15], ['good', 0.85, 8], ['miss', 0.6, 0]]) {
  test(`${q} 캐스팅은 거리 ${mul}배, 마나 +${mana}`, () => {
    const { game } = newGame();
    const before = game.mana;
    game.castWith(q);
    assert.ok(near(game.castDistance, 20 * mul));
    assert.ok(near(game.mana - before, mana));
    assert.equal(game.mode, 'waiting');
  });
}
test('기본 캐스팅 거리는 어느 어장에서든 12~30m다', () => {
  for (const spot of ['ripple', 'coral', 'abyss']) for (const q of ['perfect', 'good', 'miss']) {
    const { game } = newGame({ spot });
    game.castWith(q);
    assert.ok(game.castDistance >= 12 - 1e-9 && game.castDistance <= 30, `${spot} ${q}`);
  }
});
test('탭 두 번으로 캐스팅하고 멈춘 위치로 판정한다', () => {
  const { game } = newGame();
  assert.equal(game.startCast(), true);
  assert.equal(game.mode, 'casting');
  game.tick(0.275);
  assert.equal(game.stopCast(), 'perfect');
  assert.equal(game.mode, 'waiting');
});
test('캐스팅 중이 아니면 멈춤 탭은 무시된다', () => {
  const { game } = newGame();
  assert.equal(game.stopCast(), null);
  assert.equal(game.mode, 'idle');
});
test('착수 후 1.2~3.5초 사이에 입질이 온다', () => {
  for (let seed = 1; seed <= 60; seed++) {
    const { game } = newGame({ seed });
    game.castWith('good');
    game.tick(RULES.flyTime);
    let t = 0;
    while (game.mode === 'waiting') { game.tick(1 / 60); t += 1 / 60; }
    assert.equal(game.mode, 'bite');
    assert.ok(t >= 1.2 - 0.02 && t <= 3.5 + 0.04, `${t}`);
  }
});
test('착수 → 예고 → 입질 순서로 이벤트가 온다', () => {
  const { game, events } = newGame();
  game.castWith('good');
  while (game.mode === 'waiting') game.tick(1 / 60);
  assert.deepEqual(events.map((e) => e.type), ['cast', 'splash', 'nibble', 'bite']);
});
test('입질 순간에 챔질하면 릴링이 시작되고 마나 10을 얻는다', () => {
  const { game } = newGame();
  game.castWith('good');
  game.startBite();
  const mana = game.mana;
  assert.equal(game.hook(), true);
  assert.equal(game.mode, 'reeling');
  assert.equal(game.fish.stamina, 100);
  assert.ok(near(game.mana - mana, 10));
});
test('입질 전에 챔질하면 너무 이른 실패다', () => {
  const { game } = newGame();
  game.castWith('good');
  game.tick(RULES.flyTime + 0.1);
  assert.equal(game.hook(), false);
  assert.equal(game.mode, 'failed');
  assert.equal(game.failReason, 'early');
});
test('찌가 날아가는 동안의 연타는 실패로 치지 않는다', () => {
  const { game } = newGame();
  game.castWith('good');
  game.tick(0.2);
  assert.equal(game.hook(), false);
  assert.equal(game.mode, 'waiting');
});
test('입질 후 0.95초에는 챔질할 수 있다', () => {
  const { game } = newGame();
  game.castWith('good'); game.startBite(); game.tick(0.95);
  assert.equal(game.hook(), true);
});
test('입질 후 1초를 넘기면 늦은 실패다', () => {
  const { game } = newGame();
  game.castWith('good'); game.startBite(); game.tick(1.02);
  assert.equal(game.mode, 'failed');
  assert.equal(game.failReason, 'late');
});
test('실패 안내가 끝나면 같은 어장에서 캐스팅으로 돌아온다', () => {
  const { game, save } = newGame({ spot: 'coral' });
  game.castWith('good'); game.startBite(); game.tick(1.02);
  const gold = save.gold;
  game.tick(RULES.failTime + 0.05);
  assert.equal(game.mode, 'idle');
  assert.equal(game.spot.id, 'coral');
  assert.equal(save.gold, gold);
});
test('실패 안내 중에도 바로 다시 던질 수 있다', () => {
  const { game } = newGame();
  game.castWith('good'); game.startBite(); game.tick(1.02);
  assert.equal(game.startCast(), true);
});
test('캐스팅할 때마다 시도 수가 늘고 저장된다', () => {
  const { game, save, persistCount } = newGame();
  game.castWith('good'); game.toIdle(); game.castWith('miss');
  assert.equal(save.stats.attempts, 2);
  assert.ok(persistCount() >= 2);
});
