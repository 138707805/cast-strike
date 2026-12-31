// 자동 실측용 디버그 API. 게임 규칙을 우회하는 유일한 통로이며 window.__castStrike로만 노출한다.
import { APP_VERSION } from './core/version.js';
import { ANGLERS } from './core/anglers.js';
import { spotById } from './core/spots.js';
import { fishById } from './core/fish.js';
import { clamp } from './core/rng.js';

export function installDebug({ game, nav, saveNow, resetAll, startFishing }) {
  const save = () => game.save;

  function getState() {
    const f = game.fish;
    return {
      screen: nav.screen(),
      modal: nav.modal(),
      mode: game.mode,
      spotId: game.spot.id,
      fish: f ? { id: f.id, name: f.name, grade: f.grade, stamina: f.stamina, dir: f.dir } : null,
      distance: game.distance,
      castDistance: game.castDistance,
      tension: game.tension,
      safe: [game.gear.safeLow, game.gear.safeHigh],
      mana: game.mana,
      skills: ANGLERS.map((a, i) => ({ id: a.id, cd: game.cds[i], cdMax: a.cd, ready: game.cds[i] === 0 && game.mana >= a.mana })),
      gold: save().gold,
      caughtTotal: save().stats.caught,
      timeScale: game.timeScale,
      freezeLeft: game.freezeLeft,
      stunLeft: game.stunLeft,
      frenzy: game.frenzy,
      frenzyWarn: game.warnLeft > 0,
      countering: game.countering,
      quality: game.quality,
      failReason: game.failReason,
      result: game.result && { id: game.result.fish.id, size: game.result.size, gold: game.result.gold, isNew: game.result.isNew, isRecord: game.result.isRecord },
      stats: { ...save().stats },
      upgrades: { ...save().upgrades },
      dex: structuredClone(save().dex),
      unlockedSpots: [...save().unlocked],
      muted: save().muted,
    };
  }

  // 각 헬퍼는 필요한 앞 단계를 스스로 채운다: start → cast → bite → hook
  const debug = {
    start(spotId = game.spot.id) { startFishing(spotById(spotId) ? spotId : game.spot.id); return getState(); },
    cast(quality = 'perfect') {
      if (nav.screen() !== 'fishing') debug.start();
      nav.closeModals();
      game.toIdle();
      game.castWith(quality);
      return getState();
    },
    bite() {
      if (nav.screen() !== 'fishing' || game.mode !== 'waiting') debug.cast('good');
      game.startBite();
      return getState();
    },
    hook() {
      if (game.mode === 'reeling') return getState();
      if (game.mode !== 'bite') debug.bite();
      game.hook();
      return getState();
    },
    setFish(id) {
      const def = fishById(id);
      if (!def) return getState();
      if (game.mode === 'waiting' || game.mode === 'bite') game.nextFish = def;
      else { debug.hook(); game.setFish(def); }
      return getState();
    },
    setDistance(m) { debug.hook(); game.distance = Math.max(0, m); game.castDistance = Math.max(game.castDistance, m); return getState(); },
    setTension(v) { debug.hook(); game.tension = clamp(v, 0, 100); return getState(); },
    setMana(v) { game.mana = clamp(v, 0, 100); return getState(); },
    setDir(dir) { debug.hook(); game.fish.dir = Math.sign(dir); game.fish.runLeft = 3; return getState(); },
    frenzy(on = true) { debug.hook(); if (on) game.startFrenzy(); else game.endFrenzy(); return getState(); },
    skill(iOrId) {
      debug.hook();
      const i = typeof iOrId === 'number' ? iOrId : ANGLERS.findIndex((a) => a.id === iOrId);
      game.useSkill(i, true);
      return getState();
    },
    tick(seconds = 1) { game.tick(seconds); return getState(); },
    catch(sizeCm) { debug.hook(); game.catchFish(sizeCm); return getState(); },
    fail(reason = 'snap') { debug.hook(); game.fail(reason); return getState(); },
    grantGold(n) { save().gold = Math.max(0, Math.floor(save().gold + n)); saveNow(); return getState(); },
    unlockSpot(spotId) {
      if (spotById(spotId) && !save().unlocked.includes(spotId)) { save().unlocked.push(spotId); saveNow(); }
      return getState();
    },
    reset() { resetAll(); return getState(); },
    open(screen) { nav.jump(screen === 'title' ? ['title'] : ['title', screen]); return getState(); },
  };

  window.__castStrike = { version: APP_VERSION, getState, debug };
}
