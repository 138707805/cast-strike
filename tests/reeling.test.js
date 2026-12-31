import test from 'node:test';
import assert from 'node:assert/strict';
import { tensionRate, distanceRate, RULES } from '../public/js/core/game.js';
import { FISH } from '../public/js/core/fish.js';
import { hooked, near } from './helper.js';

const T = { reel: true, held: false, countering: false, running: false, frenzy: false, tension: 50, stamina: 100, pull: 1, sens: 1, center: 57.5 };
const D = { reel: true, countering: false, running: false, frenzy: false, stamina: 100, speed: 1, reelSpeed: 1.1 };

test('릴을 감으면 텐션이 오르고 손을 떼면 내려간다', () => {
  assert.ok(tensionRate(T) > 0);
  assert.ok(tensionRate({ ...T, reel: false }) < 0);
});
test('손을 뗐을 때의 하강은 감을 때의 상승보다 완만하다', () => {
  assert.ok(Math.abs(tensionRate({ ...T, reel: false })) < tensionRate(T));
});
test('폭주 중에는 릴 텐션 상승이 정확히 2배다', () => {
  assert.ok(near(tensionRate({ ...T, frenzy: true }), tensionRate(T) * 2));
});
test('어장 민감도와 물고기 힘이 텐션 상승에 비례한다', () => {
  assert.ok(near(tensionRate({ ...T, sens: 1.25 }), tensionRate(T) * 1.25));
  assert.ok(tensionRate({ ...T, pull: 1.5 }) > tensionRate(T));
});
test('지친 물고기일수록 텐션이 덜 오른다', () => assert.ok(tensionRate({ ...T, stamina: 10 }) < tensionRate(T) * 0.6));
test('버티는 동안 텐션은 안전 구간 가운데로 모인다', () => {
  const c = { ...T, reel: false, running: true, countering: true };
  assert.ok(tensionRate({ ...c, tension: 90 }) < 0);
  assert.ok(tensionRate({ ...c, tension: 20 }) > 0);
  assert.equal(tensionRate({ ...c, tension: 57.5 }), 0);
});
test('기본 릴 속도는 초당 1.1m다', () => assert.ok(near(distanceRate(D), -1.1)));
test('도주를 막지 못하면 거리가 벌어진다', () => assert.ok(distanceRate({ ...D, reel: false, running: true }) > 0));
test('같은 방향으로 당기면 도주가 멈추고 조금 끌려온다', () => {
  assert.ok(near(distanceRate({ ...D, reel: false, running: true, countering: true }), -RULES.counterPull));
});
test('폭주 중 도주는 평소보다 거리를 더 벌린다', () => {
  const run = { ...D, reel: false, running: true };
  assert.ok(distanceRate({ ...run, frenzy: true }) > distanceRate(run));
});
test('탈진한 물고기는 더 빠르게 감긴다', () => assert.ok(distanceRate({ ...D, stamina: 0 }) < distanceRate(D) * 1.5));

test('릴을 홀드하면 거리가 줄고 스태미나가 조금 깎인다', () => {
  const { game } = hooked();
  const d = game.distance;
  game.input.reel = true;
  game.tick(1);
  assert.ok(near(d - game.distance, 1.1, 0.02));
  assert.ok(game.fish.stamina < 100 && game.fish.stamina > 85);
});
test('물고기와 반대로 당기면 버팀이 되지 않는다', () => {
  const { game } = hooked();
  game.fish.dir = -1;
  game.input.pull = 1; game.tick(1 / 60);
  assert.equal(game.countering, false);
  game.input.pull = -1; game.tick(1 / 60);
  assert.equal(game.countering, true);
});
test('버티면 거리가 줄고, 놓치면 늘어난다', () => {
  const a = hooked().game; const b = hooked().game;
  for (const g of [a, b]) g.fish.dir = 1;
  a.input.pull = 1;
  const d = a.distance;
  a.tick(1); b.tick(1);
  assert.ok(a.distance < d && b.distance > d);
});
test('텐션이 100에 닿으면 줄이 끊어진다', () => {
  const { game, seen, save } = hooked();
  const gold = save.gold;
  game.tension = 99; game.input.reel = true;
  game.tick(0.5);
  assert.equal(game.mode, 'failed');
  assert.equal(game.failReason, 'snap');
  assert.equal(seen('fail').length, 1);
  assert.equal(save.gold, gold);
});
test('텐션 15 미만이 1.2초 이어지면 바늘이 빠진다', () => {
  const { game } = hooked();
  game.tension = 8;
  game.tick(1.1);
  assert.equal(game.mode, 'reeling');
  game.tick(0.2);
  assert.equal(game.failReason, 'escape');
});
test('1.2초 안에 텐션을 되살리면 풀림 시간이 초기화된다', () => {
  const { game } = hooked();
  game.tension = 8; game.tick(1);
  assert.ok(game.slackT > 0.9);
  game.tension = 40; game.tick(1 / 60);
  assert.equal(game.slackT, 0);
  assert.equal(game.mode, 'reeling');
});
test('안전 구간에서는 마나가 더 빨리 찬다', () => {
  const a = hooked().game; const b = hooked().game;
  for (const g of [a, b]) g.mana = 10;
  a.tension = 60; b.tension = 90;
  a.tick(0.5); b.tick(0.5);
  assert.ok(near(a.mana - b.mana, RULES.manaSafe * 0.5, 0.01));
});
test('마나는 0~100을 벗어나지 않는다', () => {
  const { game } = hooked();
  game.mana = 99.9; game.tick(3);
  assert.equal(game.mana, 100);
});
test('거리 0m가 되면 낚는다', () => {
  const { game, seen } = hooked();
  game.distance = 0.5; game.input.reel = true;
  game.tick(0.6);
  assert.equal(game.mode, 'result');
  assert.equal(game.distance, 0);
  assert.equal(seen('catch').length, 1);
});
test('폭주는 1.2초 예고 뒤 2~3초 이어진다', () => {
  for (let seed = 1; seed <= 20; seed++) {
    const { game, seen } = hooked({ seed, fish: 'barley' });
    game.frenzyIn = 0.001;
    let warn = 0; let on = 0;
    const step = () => { game.tension = 55; game.tick(1 / 60); };
    step();
    assert.equal(seen('frenzyWarn').length, 1);
    while (!game.frenzy) { step(); warn += 1 / 60; }
    while (game.frenzy) { step(); on += 1 / 60; }
    assert.ok(near(warn, 1.2, 0.04), `예고 ${warn}`);
    assert.ok(on >= 1.95 && on <= 3.05, `폭주 ${on}`);
  }
});
test('폭주 중 물고기는 쉬지 않고 좌우로 달린다', () => {
  const { game } = hooked();
  game.startFrenzy();
  const dirs = new Set();
  for (let i = 0; i < 110; i++) { game.tension = 55; game.tick(1 / 60); dirs.add(game.fish.dir); }
  assert.deepEqual([...dirs].sort(), [-1, 1]);
});
test('어장이 거칠수록 폭주 간격이 짧다', () => {
  const gap = (spot) => { const { game } = hooked({ spot }); return game.frenzyGap(); };
  assert.ok(gap('abyss') < gap('coral') && gap('coral') < gap('ripple'));
});
test('스태미나가 0이면 도주와 폭주가 멈춘다', () => {
  const { game } = hooked();
  game.startFrenzy(); game.fish.dir = 1; game.fish.stamina = 0;
  game.tick(0.05);
  assert.equal(game.frenzy, false);
  assert.equal(game.fish.dir, 0);
});
test('맷집이 센 어종은 같은 시간 감아도 덜 지친다', () => {
  const run = (fish) => { const { game } = hooked({ fish }); game.input.reel = true; game.tick(1); return game.fish.stamina; };
  assert.ok(run('oldrock') > run('pebbling'));
});
test('물고기가 아무리 달아나도 거리는 캐스팅 거리+12m에서 멈춘다', () => {
  const { game } = hooked({ fish: 'oldrock' });
  for (let i = 0; i < 40; i++) { game.tension = 55; game.fish.dir = 1; game.fish.runLeft = 9; game.tick(1); }
  assert.ok(near(game.distance, game.castDistance + 12));
});
test('방향에 맞춰 당기며 텐션을 지키면 어떤 어종이든 90초 안에 낚는다', () => {
  for (const f of FISH) {
    let ok = 0;
    for (let seed = 1; seed <= 6; seed++) {
      const { game } = hooked({ fish: f.id, spot: f.spotId, calm: false, seed });
      for (let t = 0; t < 90 && game.mode === 'reeling'; t += 1 / 60) {
        game.input.pull = game.fish.dir;
        game.input.reel = game.tension < 68;
        game.update(1 / 60);
      }
      ok += game.mode === 'result';
    }
    assert.ok(ok >= 5, `${f.name} ${ok}/6`);
  }
});
test('릴만 꾹 누르고 있으면 줄이 끊어진다', () => {
  for (const f of FISH) {
    const { game } = hooked({ fish: f.id, spot: f.spotId, calm: false });
    game.input.reel = true;
    for (let i = 0; i < 1200 && game.mode === 'reeling'; i++) game.tick(1 / 60);
    assert.equal(game.failReason, 'snap', f.name);
  }
});
