import test from 'node:test';
import assert from 'node:assert/strict';
import { FISH, GRADES, fishInSpot, pickFish, rollSize, rewardFor, PERFECT_BONUS, fishById } from '../public/js/core/fish.js';
import { SPOTS } from '../public/js/core/spots.js';
import { ANGLERS } from '../public/js/core/anglers.js';
import { seeded } from '../public/js/core/rng.js';

test('어종은 12종 이상이다', () => assert.ok(FISH.length >= 12));
test('어종 id와 이름은 겹치지 않는다', () => {
  assert.equal(new Set(FISH.map((f) => f.id)).size, FISH.length);
  assert.equal(new Set(FISH.map((f) => f.name)).size, FISH.length);
});
test('어장마다 4종 이상이 산다', () => { for (const s of SPOTS) assert.ok(fishInSpot(s.id).length >= 4, s.id); });
test('모든 어종은 실제 어장에 속한다', () => { for (const f of FISH) assert.ok(SPOTS.some((s) => s.id === f.spotId), f.id); });
test('어장마다 일반·희귀·전설이 모두 있다', () => {
  for (const s of SPOTS) assert.deepEqual(new Set(fishInSpot(s.id).map((f) => f.grade)), new Set(['common', 'rare', 'legendary']));
});
test('어종 데이터에 필수 필드가 있고 범위가 올바르다', () => {
  for (const f of FISH) {
    for (const k of ['minCm', 'maxCm', 'stamina', 'speed', 'pull', 'frenzyEvery']) assert.ok(f[k] > 0, `${f.id}.${k}`);
    assert.ok(f.minCm < f.maxCm, f.id);
    assert.ok(f.desc.length > 5 && f.colors.back && f.art.shape, f.id);
  }
});
test('어종 이름과 설명은 한국어다', () => { for (const f of FISH) assert.match(f.name + f.desc, /^[가-힣\s.,]+$/); });
test('보상은 등급별 밸런스 범위 안에 있다', () => {
  const band = { common: [40, 120], rare: [150, 350], legendary: [500, 1200] };
  for (const f of FISH) assert.ok(f.reward[0] >= band[f.grade][0] && f.reward[1] <= band[f.grade][1], f.id);
});
test('전설은 같은 어장의 일반 어종보다 크고 맷집이 세다', () => {
  for (const s of SPOTS) {
    const list = fishInSpot(s.id);
    const boss = list.find((f) => f.grade === 'legendary');
    for (const f of list.filter((x) => x.grade === 'common')) assert.ok(boss.maxCm > f.maxCm && boss.stamina > f.stamina && boss.pull > f.pull, f.id);
  }
});
test('등급 확률의 합은 1이고 전설은 4~6%다', () => {
  assert.ok(Math.abs(Object.values(GRADES).reduce((a, g) => a + g.weight, 0) - 1) < 1e-9);
  assert.ok(GRADES.legendary.weight >= 0.04 && GRADES.legendary.weight <= 0.06);
});
test('2만 번 뽑으면 등급 분포가 설정과 맞는다', () => {
  const rng = seeded(7);
  const n = { common: 0, rare: 0, legendary: 0 };
  for (let i = 0; i < 20000; i++) n[pickFish('coral', rng).grade]++;
  assert.ok(n.legendary / 20000 > 0.04 && n.legendary / 20000 < 0.06, `${n.legendary}`);
  assert.ok(Math.abs(n.rare / 20000 - 0.2) < 0.015);
});
test('뽑힌 물고기는 항상 그 어장 소속이고 모든 종이 나온다', () => {
  for (const s of SPOTS) {
    const rng = seeded(3);
    const got = new Set();
    for (let i = 0; i < 2000; i++) { const f = pickFish(s.id, rng); assert.equal(f.spotId, s.id); got.add(f.id); }
    assert.equal(got.size, fishInSpot(s.id).length);
  }
});
test('크기는 어종 범위 안에서 소수 첫째 자리까지 나온다', () => {
  const rng = seeded(5);
  for (const f of FISH) for (let i = 0; i < 100; i++) {
    const cm = rollSize(f, rng, 12 + i % 30);
    assert.ok(cm >= f.minCm && cm <= f.maxCm);
    assert.equal(Math.round(cm * 10) / 10, cm);
  }
});
test('멀리 던질수록 평균 크기가 커진다', () => {
  const avg = (d) => { const rng = seeded(9); let s = 0; for (let i = 0; i < 3000; i++) s += rollSize(fishById('barley'), rng, d); return s / 3000; };
  assert.ok(avg(30) > avg(12) + 1);
});
test('보상은 크기에 비례하고 퍼펙트면 10% 더 준다', () => {
  const f = fishById('barley');
  assert.equal(rewardFor(f, f.minCm), f.reward[0]);
  assert.equal(rewardFor(f, f.maxCm), f.reward[1]);
  assert.equal(rewardFor(f, f.maxCm, true), Math.round(f.reward[1] * PERFECT_BONUS));
});
test('범위를 벗어난 크기를 넣어도 보상은 상·하한을 넘지 않는다', () => {
  const f = fishById('barley');
  assert.equal(rewardFor(f, 9999), f.reward[1]);
  assert.equal(rewardFor(f, 0), f.reward[0]);
});
test('어장은 3곳이고 해금 비용은 0·1,500·5,000G다', () => assert.deepEqual(SPOTS.map((s) => s.unlock), [0, 1500, 5000]));
test('뒤 어장일수록 텐션과 폭주가 거칠고 더 멀리 던진다', () => {
  for (let i = 1; i < SPOTS.length; i++) for (const k of ['tensionMul', 'frenzyMul', 'castBase']) assert.ok(SPOTS[i][k] > SPOTS[i - 1][k], k);
});
test('어장 팔레트는 서로 다르다', () => assert.equal(new Set(SPOTS.map((s) => JSON.stringify(s.palette))).size, 3));
test('앵글러 3인의 이름·스킬·쿨타임·마나가 기획 수치와 같다', () => {
  assert.deepEqual(ANGLERS.map((a) => [a.name, a.role, a.skill, a.cd, a.mana]), [
    ['태풍의 강태공', '파워', '태풍 끌어올리기', 16, 30],
    ['빙결의 서하', '제어', '빙결 결계', 20, 35],
    ['번개의 하루', '연타·치명', '뇌전 쇼크', 18, 30],
  ]);
});
