import { expect, test } from 'vitest';
import { FISH, GRADES, PATTERNS, fishInSpot, pickFish, rollSize, rewardFor, PERFECT_BONUS, EXHAUST_BONUS, fishById } from '../src/core/fish';
import { SPOTS } from '../src/core/spots';
import { ANGLERS } from '../src/core/anglers';
import { seeded } from '../src/core/rng';

test('어종 15종의 id와 이름이 v1과 같다', () => {
  expect(FISH.map((f) => `${f.id} ${f.name}`)).toEqual([
    'pebbling 은비늘 조약이', 'sunnap 볕쬐기 뭉툭이', 'barley 청보리돔', 'duskribbon 노을리본 장어', 'oldrock 갯바위 터줏영감',
    'candybar 사탕줄 나비돔', 'puffbell 볼빵빵 방울복', 'plumechat 산호깃 재롱치', 'glasswing 유리날개 가오리', 'rubysail 홍옥돛 임금치',
    'lampkin 등불이 초롱치', 'sawmoray 톱니턱 심연곰치', 'ironscale 무쇠비늘 볼치', 'boltshark 벼락무늬 상어', 'stormwyrm 해룡 너울마루',
  ]);
  expect(new Set(FISH.map((f) => f.id)).size).toBe(15);
});
test('어장마다 5종이 살고 일반·희귀·전설이 모두 있다', () => {
  for (const s of SPOTS) {
    expect(fishInSpot(s.id)).toHaveLength(5);
    expect(new Set(fishInSpot(s.id).map((f) => f.grade))).toEqual(new Set(['common', 'rare', 'legendary']));
  }
});
test('어종 수치가 모두 양수이고 크기 범위가 올바르다', () => {
  for (const f of FISH) {
    for (const k of ['minCm', 'maxCm', 'hp', 'stamina', 'speed', 'pull', 'frenzyEvery'] as const) expect(f[k], `${f.id}.${k}`).toBeGreaterThan(0);
    expect(f.minCm).toBeLessThan(f.maxCm);
    expect(f.desc.length).toBeGreaterThan(5);
  }
});
test('어종 HP는 100~420이고 등급이 높을수록 크다', () => {
  expect(Math.min(...FISH.map((f) => f.hp))).toBe(100);
  expect(Math.max(...FISH.map((f) => f.hp))).toBe(420);
  for (const s of SPOTS) {
    const by = (g: string) => fishInSpot(s.id).filter((f) => f.grade === g).map((f) => f.hp);
    expect(Math.max(...by('common'))).toBeLessThan(Math.min(...by('rare')));
    expect(Math.max(...by('rare'))).toBeLessThan(Math.min(...by('legendary')));
  }
});
test('15종의 3D 체형 파라미터가 유효하다', () => {
  for (const { id, body: b } of FISH) {
    for (const [name, p] of Object.entries({ top: b.top, bottom: b.bottom, side: b.side })) {
      expect(p, `${id}.${name}`).toHaveLength(9);
      expect(Math.max(...p), `${id}.${name}`).toBe(1);
      expect(Math.min(...p), `${id}.${name}`).toBeGreaterThan(0);
    }
    expect(b.len, id).toBeGreaterThan(1);
    expect(b.height, id).toBeGreaterThan(0.05);
    expect(b.width, id).toBeGreaterThan(0.04);
    expect(b.tail.size, id).toBeGreaterThan(0);
    expect(PATTERNS, id).toContain(b.pattern);
    expect(b.eye.s, id).toBeLessThan(0.25);
    if (b.dorsal.kind !== 'none') { expect(b.dorsal.from, id).toBeLessThan(b.dorsal.to); expect(b.dorsal.h, id).toBeGreaterThan(0); }
    expect(b.swim.freq * b.swim.waves, id).toBeGreaterThan(0);
  }
});
test('15종의 체형은 서로 모두 다르다', () => { expect(new Set(FISH.map((f) => JSON.stringify(f.body))).size).toBe(15); });
test('특징 있는 어종은 체형 계획부터 다르다', () => {
  const plan = (id: string) => fishById(id)!.body.plan;
  expect([plan('duskribbon'), plan('sawmoray'), plan('glasswing'), plan('puffbell'), plan('stormwyrm')]).toEqual(['eel', 'eel', 'ray', 'puffer', 'dragon']);
  expect(fishById('glasswing')!.body.width).toBeGreaterThan(1);
  expect(fishById('boltshark')!.body.dorsal.kind).toBe('shark');
  expect(Math.max(...FISH.map((f) => f.body.len))).toBe(fishById('stormwyrm')!.body.len);
});
test('어종 이름과 설명은 한국어다', () => { for (const f of FISH) expect(f.name + f.desc).toMatch(/^[가-힣\s.,]+$/); });
test('보상은 등급별 밸런스 범위 안에 있다', () => {
  const band = { common: [40, 120], rare: [150, 350], legendary: [500, 1200] } as const;
  for (const f of FISH) {
    expect(f.reward[0], f.id).toBeGreaterThanOrEqual(band[f.grade][0]);
    expect(f.reward[1], f.id).toBeLessThanOrEqual(band[f.grade][1]);
  }
});
test('등급 확률의 합은 1이고 전설은 5%다', () => {
  expect(Object.values(GRADES).reduce((a, g) => a + g.weight, 0)).toBeCloseTo(1);
  expect(GRADES.legendary.weight).toBe(0.05);
});
test('2만 번 뽑으면 등급 분포가 설정과 맞는다', () => {
  const rng = seeded(7);
  const n = { common: 0, rare: 0, legendary: 0 };
  for (let i = 0; i < 20000; i++) n[pickFish('coral', rng).grade]++;
  expect(Math.abs(n.legendary / 20000 - 0.05)).toBeLessThan(0.01);
  expect(Math.abs(n.rare / 20000 - 0.2)).toBeLessThan(0.015);
});
test('뽑힌 물고기는 항상 그 어장 소속이고 모든 종이 나온다', () => {
  for (const s of SPOTS) {
    const rng = seeded(3);
    const got = new Set<string>();
    for (let i = 0; i < 2000; i++) { const f = pickFish(s.id, rng); expect(f.spotId).toBe(s.id); got.add(f.id); }
    expect(got.size).toBe(5);
  }
});
test('크기는 어종 범위 안에서 소수 첫째 자리까지 나온다', () => {
  const rng = seeded(5);
  for (const f of FISH) for (let i = 0; i < 100; i++) {
    const cm = rollSize(f, rng, 12 + (i % 30));
    expect(cm >= f.minCm && cm <= f.maxCm).toBe(true);
    expect(Math.round(cm * 10) / 10).toBe(cm);
  }
});
test('멀리 던질수록 평균 크기가 커진다', () => {
  const avg = (d: number) => { const rng = seeded(9); let s = 0; for (let i = 0; i < 3000; i++) s += rollSize(fishById('barley')!, rng, d); return s / 3000; };
  expect(avg(30)).toBeGreaterThan(avg(12) + 1);
});
test('보상은 크기에 비례하고 퍼펙트·완전 제압이면 각각 10% 더 준다', () => {
  const f = fishById('barley')!;
  expect(rewardFor(f, f.minCm)).toBe(f.reward[0]);
  expect(rewardFor(f, f.maxCm)).toBe(f.reward[1]);
  expect(rewardFor(f, f.maxCm, true)).toBe(Math.round(f.reward[1] * PERFECT_BONUS));
  expect(rewardFor(f, f.maxCm, false, true)).toBe(Math.round(f.reward[1] * EXHAUST_BONUS));
  expect(rewardFor(f, f.maxCm, true, true)).toBe(Math.round(f.reward[1] * PERFECT_BONUS * EXHAUST_BONUS));
});
test('범위를 벗어난 크기를 넣어도 보상은 상·하한을 넘지 않는다', () => {
  const f = fishById('barley')!;
  expect(rewardFor(f, 9999)).toBe(f.reward[1]);
  expect(rewardFor(f, 0)).toBe(f.reward[0]);
});
test('어장 3곳의 해금 비용과 난이도 배수가 v1과 같다', () => {
  expect(SPOTS.map((s) => [s.id, s.name, s.unlock, s.castBase, s.tensionMul, s.frenzyMul])).toEqual([
    ['ripple', '잔물결 갯바위', 0, 20, 1, 1],
    ['coral', '산호빛 해협', 1500, 25, 1.12, 1.15],
    ['abyss', '폭풍의 심해구', 5000, 30, 1.25, 1.35],
  ]);
});
test('앵글러 3인의 이름·스킬·쿨타임·마나가 기획 수치와 같다', () => {
  expect(ANGLERS.map((a) => [a.id, a.name, a.role, a.skill, a.cd, a.mana])).toEqual([
    ['typhoon', '태풍의 강태공', '파워', '태풍 끌어올리기', 16, 30],
    ['frost', '빙결의 서하', '제어', '빙결 결계', 20, 35],
    ['thunder', '번개의 하루', '연타·치명', '뇌전 쇼크', 18, 30],
  ]);
});
