import { Game } from '../src/core/game';
import type { Dir, GameEvents, Quality } from '../src/core/game';
import { defaultSave } from '../src/core/save';
import { fishById } from '../src/core/fish';
import { seeded } from '../src/core/rng';
import type { Upgrades } from '../src/core/economy';

export interface NewOptions { seed?: number; spot?: string; upgrades?: Partial<Upgrades> }

export function newGame({ seed = 1, spot = 'ripple', upgrades = {} }: NewOptions = {}) {
  const save = defaultSave();
  Object.assign(save.upgrades, upgrades);
  const events: { type: string; data: any }[] = [];
  let persisted = 0;
  const game = new Game({
    save, rng: seeded(seed), persist: () => { persisted++; },
    onEvent: (type, ...data) => { events.push({ type, data: data[0] }); },
  });
  game.enter(spot);
  return { game, save, events, persistCount: () => persisted, seen: (type: keyof GameEvents) => events.filter((e) => e.type === type) };
}

// 원하는 물고기를 건 릴링 상태. calm이면 물고기가 스스로 방향을 바꾸거나 폭주·도약하지 않는다.
export function hooked({ fish = 'pebbling', calm = true, quality = 'good' as Quality, ...opt }: NewOptions & { fish?: string; calm?: boolean; quality?: Quality } = {}) {
  const env = newGame(opt);
  const { game } = env;
  game.castWith(quality);
  game.nextFish = fishById(fish)!;
  game.startBite();
  game.hook();
  const f = game.fish!;
  if (calm) { f.runLeft = 999; game.frenzyIn = 999; game.jumpIn = 999; }
  return { ...env, f };
}

// 돌진엔 반대로 새로 당기고, 달리면 버티고, 텐션 68 아래에서만 감는 평범한 플레이어
export function playUntilDone(game: Game, limit = 120): number {
  let t = 0;
  for (; t < limit && game.mode === 'reeling'; t += 1 / 60) {
    const want = (-game.fish!.dir || 0) as Dir;
    game.pull(want);
    game.input.reel = game.tension < 68;
    game.update(1 / 60);
  }
  return t;
}

export const near = (a: number, b: number, eps = 1e-6) => Math.abs(a - b) <= eps;
