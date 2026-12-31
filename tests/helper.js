import { Game } from '../public/js/core/game.js';
import { defaultSave } from '../public/js/core/save.js';
import { fishById } from '../public/js/core/fish.js';
import { seeded } from '../public/js/core/rng.js';

export function newGame({ seed = 1, spot = 'ripple', upgrades = {} } = {}) {
  const save = defaultSave();
  Object.assign(save.upgrades, upgrades);
  const events = [];
  let persisted = 0;
  const game = new Game({ save, rng: seeded(seed), onEvent: (type, data) => events.push({ type, ...data }), persist: () => { persisted++; } });
  game.enter(spot);
  return { game, save, events, persistCount: () => persisted, seen: (type) => events.filter((e) => e.type === type) };
}

// 원하는 물고기를 건 릴링 상태. calm이면 물고기가 스스로 방향을 바꾸거나 폭주하지 않는다.
export function hooked({ fish = 'pebbling', calm = true, quality = 'good', ...opt } = {}) {
  const env = newGame(opt);
  const { game } = env;
  game.castWith(quality);
  game.nextFish = fishById(fish);
  game.startBite();
  game.hook();
  if (calm) { game.fish.runLeft = 999; game.frenzyIn = 999; }
  return env;
}

export const near = (a, b, eps = 1e-6) => Math.abs(a - b) <= eps;
