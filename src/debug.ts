// 자동 실측용 디버그 API. 게임 규칙을 우회하는 유일한 통로이며 window.__castStrike로만 노출한다.
import { APP_VERSION } from './core/version';
import { ANGLERS } from './core/anglers';
import { spotById } from './core/spots';
import { fishById } from './core/fish';
import { clamp } from './core/rng';
import type { Dir, FailReason, Game, Quality } from './core/game';
import type { Modal, Screen, View } from './core/view';

export interface DebugHost {
  game: Game;
  screen: () => Screen; modal: () => Modal | null; view: () => View; webgl: () => { ok: boolean; renderer: string; [k: string]: unknown };
  saveNow: () => void; resetAll: () => void; startFishing: (spotId: string) => void; open: (screen: Screen) => void; closeModals: () => void;
  openResult: () => void; setView: (v: View) => void; tick: (seconds: number) => void;
}

export function installDebug(h: DebugHost) {
  const { game } = h; const { save } = game;

  function getState() {
    const f = game.fish; const { gear } = game; const r = game.result;
    return {
      screen: h.screen(), modal: h.modal(), mode: game.mode, spotId: game.spot.id, view: h.view(),
      fish: f ? { id: f.def.id, name: f.def.name, grade: f.def.grade, hp: f.hp, maxHp: f.maxHp, stamina: (f.hp / f.maxHp) * 100, dir: f.dir } : null,
      distance: game.distance, castDistance: game.castDistance, tension: game.tension, safe: [gear.safeLow, gear.safeHigh], sweet: game.sweet, mana: game.mana,
      skills: ANGLERS.map((a, i) => ({ id: a.id, cd: game.cds[i], cdMax: a.cd, ready: game.cds[i] === 0 && game.mana >= a.mana })),
      gold: save.gold, caughtTotal: save.stats.caught, timeScale: game.timeScale, freezeLeft: game.freezeLeft, stunLeft: game.stunLeft,
      frenzy: game.frenzy, frenzyWarn: game.warnLeft > 0, countering: game.counterLeft > 0, counterLeft: game.counterLeft, quality: game.quality, failReason: game.failReason, combo: game.combo,
      result: r && { id: r.fish.id, size: r.size, gold: r.gold, isNew: r.isNew, isRecord: r.isRecord },
      stats: { ...save.stats }, upgrades: { ...save.upgrades }, dex: structuredClone(save.dex), unlockedSpots: [...save.unlocked], muted: save.muted,
      jump: game.jumpT === null ? null : { active: true, t: game.jumpT }, webgl: h.webgl(),
    };
  }

  // 각 헬퍼는 필요한 앞 단계를 스스로 채운다: start → cast → bite → hook
  const debug = {
    start(spotId = game.spot.id) { h.startFishing(spotById(spotId) ? spotId : game.spot.id); return getState(); },
    cast(quality: Quality = 'perfect') { if (h.screen() !== 'fishing') debug.start(); h.closeModals(); game.toIdle(); game.castWith(quality); return getState(); },
    bite() { if (h.screen() !== 'fishing' || game.mode !== 'waiting') debug.cast('good'); game.startBite(); return getState(); },
    hook() { if (game.mode === 'reeling') return getState(); if (game.mode !== 'bite') debug.bite(); game.hook(); return getState(); },
    setFish(id: string) {
      const def = fishById(id); if (!def) return getState();
      if (game.mode === 'waiting' || game.mode === 'bite') game.nextFish = def; else { debug.hook(); game.setFish(def); }
      return getState();
    },
    setDistance(m: number) { debug.hook(); game.distance = Math.max(0, m); game.castDistance = Math.max(game.castDistance, m); return getState(); },
    setTension(v: number) { debug.hook(); game.tension = clamp(v, 0, 100); return getState(); },
    setMana(v: number) { game.mana = clamp(v, 0, 100); return getState(); },
    // 0이 아니면 그쪽으로 돌진을 시작한다(카운터 창이 열린다)
    setDir(dir: number) { debug.hook(); if (dir) game.startDash(Math.sign(dir) as Dir); else { game.fish!.dir = 0; game.counterLeft = 0; } return getState(); },
    setHp(v: number) { debug.hook(); const f = game.fish!; const hp = clamp(v, 0, f.maxHp); if (hp < f.hp) game.damage(f.hp - hp); else f.hp = hp; return getState(); },
    counter(how: 'good' | 'bad' = 'good') { debug.hook(); if (game.counterLeft <= 0) game.startDash(1); game.resolveCounter(how === 'good' ? 'good' : 'wrong'); return getState(); },
    jump() { debug.hook(); game.startJump(); return getState(); },
    frenzy(on = true) { debug.hook(); if (on) game.startFrenzy(); else game.endFrenzy(); return getState(); },
    skill(iOrId: number | string) { debug.hook(); game.useSkill(typeof iOrId === 'number' ? iOrId : ANGLERS.findIndex((a) => a.id === iOrId), true); return getState(); },
    tick(seconds = 1) { h.tick(seconds); return getState(); },
    // 어획 연출을 건너뛰고 곧바로 결과를 연다. 연출까지 보려면 setDistance(0.1) 뒤 릴을 감는다.
    catch(sizeCm?: number) { debug.hook(); game.catchFish(sizeCm); h.openResult(); return getState(); },
    fail(reason: FailReason = 'snap') { debug.hook(); game.fail(reason); return getState(); },
    grantGold(n: number) { save.gold = Math.max(0, Math.floor(save.gold + n)); h.saveNow(); return getState(); },
    unlockSpot(id: string) { const s = spotById(id); if (s && !save.unlocked.includes(s.id)) { save.unlocked.push(s.id); h.saveNow(); } return getState(); },
    reset() { h.resetAll(); return getState(); },
    open(screen: Screen) { h.open(screen); return getState(); },
    // 다음 화면·단계 전환 전까지 카메라 시점을 고정한다
    setView(v: View) { h.setView(v); return getState(); },
  };

  Object.assign(window, { __castStrike: { version: APP_VERSION, getState, debug } });
}
