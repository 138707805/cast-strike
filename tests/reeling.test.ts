import { expect, test } from 'vitest';
import { tensionRate, distanceRate, RULES } from '../src/core/game';
import type { Dir } from '../src/core/game';
import { FISH } from '../src/core/fish';
import { hooked, near, playUntilDone } from './helper';

const T = { reel: true, held: false, resisting: false, running: false, frenzy: false, sweet: false, airborne: false, tension: 50, hpRatio: 1, pull: 1, sens: 1, center: 57.5 };
const D = { reel: true, resisting: false, running: false, frenzy: false, dashing: false, hpRatio: 1, speed: 1, reelSpeed: 1.1 };

// ── 텐션 ──
test('릴을 감으면 텐션이 오르고 손을 떼면 더 완만하게 내려간다', () => {
  expect(tensionRate(T)).toBeGreaterThan(0);
  const off = tensionRate({ ...T, reel: false });
  expect(off).toBeLessThan(0);
  expect(Math.abs(off)).toBeLessThan(tensionRate(T));
});
test('폭주 중에는 릴 텐션 상승이 정확히 2배다', () => { expect(tensionRate({ ...T, frenzy: true })).toBeCloseTo(tensionRate(T) * 2); });
test('어장 민감도와 물고기 힘이 텐션 상승에 비례한다', () => {
  expect(tensionRate({ ...T, sens: 1.25 })).toBeCloseTo(tensionRate(T) * 1.25);
  expect(tensionRate({ ...T, pull: 1.5 })).toBeCloseTo(tensionRate(T) * 1.5);
});
test('HP가 낮을수록 텐션이 덜 오른다', () => { expect(tensionRate({ ...T, hpRatio: 0.1 })).toBeLessThan(tensionRate(T) * 0.6); });
test('버티는 동안 텐션은 안전 구간 가운데로 모인다', () => {
  const c = { ...T, reel: false, running: true, resisting: true };
  expect(tensionRate({ ...c, tension: 90 })).toBeLessThan(0);
  expect(tensionRate({ ...c, tension: 20 })).toBeGreaterThan(0);
  expect(tensionRate({ ...c, tension: 57.5 })).toBe(0);
});
test('텐션이 100에 닿으면 줄이 끊어진다', () => {
  const { game, seen, save } = hooked();
  const gold = save.gold;
  game.tension = 99; game.input.reel = true;
  game.tick(0.5);
  expect([game.mode, game.failReason, save.gold]).toEqual(['failed', 'snap', gold]);
  expect(seen('fail')).toHaveLength(1);
});
test('텐션 15 미만이 1.2초 이어지면 이탈한다', () => {
  const { game } = hooked();
  game.tension = 8;
  game.tick(1.1);
  expect(game.mode).toBe('reeling');
  game.tick(0.2);
  expect(game.failReason).toBe('escape');
});
test('1.2초 안에 텐션을 되살리면 풀림 시간이 초기화된다', () => {
  const { game } = hooked();
  game.tension = 8; game.tick(1);
  expect(game.slackT).toBeGreaterThan(0.9);
  game.tension = 40; game.tick(1 / 60);
  expect([game.slackT, game.mode]).toEqual([0, 'reeling']);
});
test('릴만 꾹 누르고 있으면 줄이 끊어진다', () => {
  for (const f of FISH) {
    const { game } = hooked({ fish: f.id, spot: f.spotId, calm: false });
    game.input.reel = true;
    for (let i = 0; i < 1800 && game.mode === 'reeling'; i++) game.tick(1 / 60);
    expect(game.failReason, f.name).toBe('snap');
  }
});

// ── 스윗스팟 ──
test('스윗스팟은 55~65이고 폭주 중엔 절반으로 좁아진다', () => {
  const { game } = hooked();
  expect(game.sweet).toEqual([55, 65]);
  game.startFrenzy();
  expect(game.sweet).toEqual([57.5, 62.5]);
});
test('스윗스팟은 어떤 줄 단계에서도 안전 구간 안에 있다', () => {
  for (let line = 0; line <= 5; line++) {
    const { game } = hooked({ upgrades: { line } });
    expect(game.sweet[0]).toBeGreaterThan(game.gear.safeLow);
    expect(game.sweet[1]).toBeLessThan(game.gear.safeHigh);
  }
});
test('스윗스팟에서 감으면 텐션 상승이 완만해진다', () => {
  expect(tensionRate({ ...T, sweet: true })).toBeCloseTo(tensionRate(T) * RULES.sweetRise);
  expect(RULES.sweetRise).toBeLessThan(1);
});
test('스윗스팟에서 감으면 HP 피해가 1.25배다', () => {
  const hurt = (tension: number) => { const { game, f } = hooked(); game.tension = tension; game.input.reel = true; game.tick(1 / 60); return f.maxHp - f.hp; };
  expect(hurt(60) / hurt(45)).toBeCloseTo(1.25);
});
test('릴에서 손을 떼면 스윗스팟이 적용되지 않는다', () => {
  const { game, f } = hooked();
  game.tension = 60;
  expect(game.inSweet).toBe(false);
  game.tick(0.2);
  expect(f.hp).toBe(f.maxHp);
});

// ── 거리 · HP ──
test('기본 릴 속도는 초당 1.1m다', () => { expect(distanceRate(D)).toBeCloseTo(-1.1); });
test('도주를 막지 못하면 거리가 벌어지고 폭주·돌진이면 더 벌어진다', () => {
  const run = { ...D, reel: false, running: true };
  expect(distanceRate(run)).toBeGreaterThan(0);
  expect(distanceRate({ ...run, frenzy: true })).toBeGreaterThan(distanceRate(run));
  expect(distanceRate({ ...run, dashing: true })).toBeGreaterThan(distanceRate(run));
});
test('HP가 낮을수록 도주가 약해진다', () => {
  const run = { ...D, reel: false, running: true };
  expect(distanceRate({ ...run, hpRatio: 0.2 })).toBeLessThan(distanceRate(run) * 0.6);
});
test('릴을 홀드하면 거리와 HP가 함께 줄어든다', () => {
  const { game, f } = hooked();
  const d = game.distance;
  game.input.reel = true;
  game.tick(1);
  expect(d - game.distance).toBeCloseTo(1.1, 1);
  expect(f.hp).toBeLessThan(f.maxHp);
  expect(f.hp).toBeGreaterThan(f.maxHp * 0.85);
});
test('달리는 반대쪽으로 당겨야 버티기가 된다', () => {
  const { game, f } = hooked();
  f.dir = -1;
  game.pull(-1); expect(game.resisting).toBe(false);
  game.pull(1); expect(game.resisting).toBe(true);
});
test('버티면 거리가 줄고, 놓치면 늘어난다', () => {
  const a = hooked(); const b = hooked();
  a.f.dir = b.f.dir = 1;
  a.game.pull(-1);
  const d = a.game.distance;
  a.game.tick(1); b.game.tick(1);
  expect(a.game.distance).toBeLessThan(d);
  expect(b.game.distance).toBeGreaterThan(d);
});
test('맷집이 센 어종은 같은 시간 감아도 HP 비율이 덜 깎인다', () => {
  const run = (fish: string) => { const { game } = hooked({ fish }); game.input.reel = true; game.tick(0.5); return game.hpRatio; };
  expect(run('oldrock')).toBeGreaterThan(run('pebbling'));
});
test('HP가 0이면 탈진해 도주·폭주·돌진이 멈추고 알림이 한 번 온다', () => {
  const { game, f, seen } = hooked();
  game.startFrenzy(); game.startDash(1);
  game.damage(9999); game.damage(10);
  expect([f.hp, f.dir, game.frenzy, game.counterLeft, game.exhausted]).toEqual([0, 0, false, 0, true]);
  expect(seen('exhausted')).toHaveLength(1);
});
test('탈진하면 손을 떼도 끌려오고, 감으면 평소의 2.4배로 회수된다', () => {
  expect(distanceRate({ ...D, reel: false, hpRatio: 0 })).toBeLessThan(0);
  expect(distanceRate({ ...D, hpRatio: 0 })).toBeCloseTo(-1.1 * 2.4);
});
test('탈진한 물고기는 줄을 끊거나 이탈하지 못하고 반드시 낚인다', () => {
  for (const tension of [2, 99]) for (const reel of [true, false]) {
    const { game } = hooked();
    game.damage(9999); game.tension = tension; game.input.reel = reel;
    game.tick(20);
    expect(game.mode).toBe('result');
    expect(game.result!.exhausted).toBe(true);
  }
});
test('안전 구간에서는 마나가 더 빨리 찬다', () => {
  const a = hooked().game; const b = hooked().game;
  a.mana = b.mana = 10;
  a.tension = 50; b.tension = 95;
  a.tick(0.5); b.tick(0.5);
  expect(near(a.mana - b.mana, RULES.manaSafe * 0.5, 0.01)).toBe(true);
});
test('마나는 0~100을 벗어나지 않는다', () => {
  const { game } = hooked();
  game.mana = 99.9; game.tick(3);
  expect(game.mana).toBe(100);
});
test('거리 0m가 되면 낚는다', () => {
  const { game, seen } = hooked();
  game.distance = 0.5; game.input.reel = true;
  game.tick(0.6);
  expect([game.mode, game.distance]).toEqual(['result', 0]);
  expect(seen('catch')).toHaveLength(1);
});
test('물고기가 아무리 달아나도 거리는 캐스팅 거리+12m에서 멈춘다', () => {
  const { game, f } = hooked({ fish: 'oldrock' });
  for (let i = 0; i < 40; i++) { game.tension = 55; f.dir = 1; f.runLeft = 9; game.tick(1); }
  expect(game.distance).toBeCloseTo(game.castDistance + 12);
});

// ── 폭주 ──
test('폭주는 1.2초 예고 뒤 2~3초 이어진다', () => {
  for (let seed = 1; seed <= 20; seed++) {
    const { game, seen } = hooked({ seed, fish: 'barley' });
    game.frenzyIn = 0.001;
    let warn = 0; let on = 0;
    const step = () => { game.tension = 55; game.tick(1 / 60); };
    step();
    expect(seen('frenzyWarn')).toHaveLength(1);
    while (!game.frenzy) { step(); warn += 1 / 60; }
    while (game.frenzy) { step(); on += 1 / 60; }
    expect(near(warn, 1.2, 0.04), `예고 ${warn}`).toBe(true);
    expect(on >= 1.95 && on <= 3.05, `폭주 ${on}`).toBe(true);
  }
});
test('폭주 중 물고기는 쉬지 않고 좌우로 달린다', () => {
  const { game, f } = hooked();
  game.startFrenzy();
  const dirs = new Set<Dir>();
  for (let i = 0; i < 110; i++) { game.tension = 55; game.tick(1 / 60); dirs.add(f.dir); }
  expect([...dirs].sort()).toEqual([-1, 1]);
});
test('어장이 거칠수록 폭주 간격이 짧다', () => {
  const gap = (spot: string) => hooked({ spot }).game.frenzyGap();
  expect(gap('abyss')).toBeLessThan(gap('coral'));
  expect(gap('coral')).toBeLessThan(gap('ripple'));
});
test('HP가 낮으면 다음 폭주까지 더 오래 걸린다', () => {
  const left = (ratio: number) => { const { game, f } = hooked(); game.frenzyIn = 5; f.hp = f.maxHp * ratio; game.tick(1); return game.frenzyIn; };
  expect(left(0.1)).toBeGreaterThan(left(1));
});

// ── 전체 흐름 ──
test('돌진에 맞춰 당기고 텐션을 지키면 어떤 어종이든 90초 안에 낚는다', () => {
  for (const f of FISH) {
    let ok = 0;
    for (let seed = 1; seed <= 6; seed++) {
      const { game } = hooked({ fish: f.id, spot: f.spotId, calm: false, seed });
      playUntilDone(game, 90);
      ok += Number(game.mode === 'result');
    }
    expect(ok, `${f.name} ${ok}/6`).toBeGreaterThanOrEqual(5);
  }
});
test('한 판은 너무 짧지 않다: 스킬 없이 잡는 데 평균 7초를 넘긴다', () => {
  for (const f of FISH) {
    let sum = 0;
    for (let seed = 1; seed <= 6; seed++) { const { game } = hooked({ fish: f.id, spot: f.spotId, calm: false, seed }); sum += playUntilDone(game, 90); }
    expect(sum / 6, f.name).toBeGreaterThan(7);
  }
});
