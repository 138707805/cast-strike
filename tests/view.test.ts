import { expect, test } from 'vitest';
import { viewOf } from '../src/core/view';
import { SPOTS } from '../src/core/spots';
import { hooked, newGame } from './helper';

test('카메라 시점은 surface → underwater → showcase → title 순서로 이어진다', () => {
  const { game } = newGame();
  const seen = [viewOf('fishing', null, game.under)];
  game.castWith('good'); game.startBite();
  seen.push(viewOf('fishing', null, game.under));
  game.hook();
  seen.push(viewOf('fishing', null, game.under));
  game.catchFish(20);
  seen.push(viewOf('fishing', null, game.under), viewOf('fishing', 'result', game.under));
  game.toIdle();
  seen.push(viewOf('title', null, game.under));
  expect(seen).toEqual(['surface', 'surface', 'underwater', 'underwater', 'showcase', 'title']);
});
test('줄이 끊기면 안내가 끝난 뒤 수상으로 돌아온다', () => {
  const { game } = hooked();
  game.fail('snap');
  expect(viewOf('fishing', null, game.under)).toBe('underwater');
  game.tick(2);
  expect(viewOf('fishing', null, game.under)).toBe('surface');
});
test('챔질 전 실패는 물속으로 들어가지 않는다', () => {
  const { game } = newGame();
  game.castWith('good'); game.tick(1.2); game.hook();
  expect([game.failReason, viewOf('fishing', null, game.under)]).toEqual(['early', 'surface']);
});
test('도감 상세는 어느 화면 위에서든 쇼케이스 시점이다', () => {
  expect(viewOf('dex', 'dexfish', false)).toBe('showcase');
  expect(viewOf('dex', null, false)).toBe('title');
  expect(viewOf('title', 'reset', false)).toBe('title');
});
test('어장 3곳의 3D 팔레트는 같은 키를 갖고 색은 모두 다르다', () => {
  const keys = Object.keys(SPOTS[0]!.palette).sort();
  for (const s of SPOTS) {
    expect(Object.keys(s.palette).sort()).toEqual(keys);
    for (const v of Object.values(s.palette).flat()) expect(v).toMatch(/^#[0-9a-f]{6}$/);
  }
  for (const k of ['skyTop', 'skyLow', 'seaDeep', 'waterMid', 'waterDeep', 'ray', 'sand', 'rock'] as const) expect(new Set(SPOTS.map((s) => s.palette[k])).size, k).toBe(3);
});
test('어장마다 발판·해저·날씨가 다르다', () => {
  expect(SPOTS.map((s) => s.scene.platform)).toEqual(['rock', 'pier', 'boat']);
  expect(SPOTS.map((s) => s.scene.floor)).toEqual(['reef', 'garden', 'canyon']);
  expect(SPOTS.map((s) => s.scene.storm)).toEqual([false, false, true]);
  const abyss = SPOTS[2]!.scene;
  for (const s of SPOTS.slice(0, 2)) { expect(abyss.fog).toBeGreaterThan(s.scene.fog); expect(abyss.waveAmp).toBeGreaterThan(s.scene.waveAmp); expect(abyss.rays).toBeLessThan(s.scene.rays); }
});
