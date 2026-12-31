import { range, clamp } from './rng.js';
import { spotById, SPOTS } from './spots.js';
import { fishById, pickFish, rollSize, rewardFor } from './fish.js';
import { ANGLERS } from './anglers.js';
import { gearStats } from './economy.js';
import { recordCatch } from './save.js';

export const RULES = {
  gaugePeriod: 1.1, goodHalf: 0.24,
  castMul: { perfect: 1, good: 0.85, miss: 0.6 },
  castMana: { perfect: 15, good: 8, miss: 0 },
  hookMana: 10, manaRegen: 1.6, manaSafe: 1.4, manaStart: 50,
  flyTime: 0.8, waitMin: 1.2, waitMax: 3.5, nibbleTime: 0.7, biteWindow: 1, failTime: 1.8,
  tensionStart: 50, snapAt: 100, slackBelow: 15, slackTime: 1.2,
  rise: 19, fall: 12, counterPull: 0.35, exhaustedReel: 1.8,
  frenzyWarn: 1.2, frenzyMin: 2, frenzyMax: 3, frenzyRise: 2,
  cutin: 0.6, slowmo: 0.4, slowScale: 0.25,
};

export function judgeCast(pos, perfectHalf) {
  const off = Math.abs(pos - 0.5);
  return off <= perfectHalf ? 'perfect' : off <= RULES.goodHalf ? 'good' : 'miss';
}

// 삼각파: 한 주기에 왼쪽 끝 → 오른쪽 끝 → 왼쪽 끝.
export function gaugeAt(t) {
  const p = (t / RULES.gaugePeriod) % 1;
  return p < 0.5 ? p * 2 : 2 - p * 2;
}

const energy = (stamina) => 0.4 + 0.6 * (stamina / 100);

// 초당 텐션 변화량. held = 빙결·기절로 묶인 상태.
export function tensionRate({ reel, held, countering, running, frenzy, tension, stamina, pull, sens, center, t = 0 }) {
  if (held) return reel ? 0 : -RULES.fall * 0.4;
  const rise = RULES.rise * pull * sens * energy(stamina) * (frenzy ? RULES.frenzyRise : 1) * (stamina <= 0 ? 0.6 : 1);
  if (countering) return (center - tension) * 0.9 + (reel ? rise * 0.4 : 0);
  const tug = running ? 7 * pull * energy(stamina) + 40 * Math.sin(t * 8) : 0;
  return (reel ? rise : -RULES.fall) + tug;
}

// 초당 거리 변화량(음수 = 가까워짐).
export function distanceRate({ reel, countering, running, frenzy, stamina, speed, reelSpeed }) {
  let v = 0;
  if (reel) v -= reelSpeed * (stamina <= 0 ? RULES.exhaustedReel : running && !countering ? 0.7 : 1);
  if (running) v += countering ? -RULES.counterPull : speed * energy(stamina) * (frenzy ? 1.6 : 1);
  return v;
}

const dec = (v, dt) => (v - dt > 1e-6 ? v - dt : 0);

export class Game {
  constructor({ save, rng = Math.random, onEvent = () => {}, persist = () => {} }) {
    this.save = save;
    this.rng = rng;
    this.emit = onEvent;
    this.persist = persist;
    this.enter(SPOTS[0].id);
  }

  enter(spotId) {
    this.spot = spotById(spotId) ?? SPOTS[0];
    this.mode = 'idle';
    this.time = 0;
    this.gaugeT = 0;
    this.mana = RULES.manaStart;
    this.cds = ANGLERS.map(() => 0);
    this.slowLeft = 0;
    this.input = { reel: false, pull: 0 };
    this.result = null;
    this.failReason = null;
    this.clearFight();
  }

  clearFight() {
    this.fish = null;
    this.nextFish = null;
    this.quality = null;
    this.castDistance = 0;
    this.distance = 0;
    this.tension = 0;
    this.slackT = 0;
    this.freezeLeft = 0;
    this.stunLeft = 0;
    this.frenzyLeft = 0;
    this.warnLeft = 0;
    this.countering = false;
  }

  get gear() { return gearStats(this.save.upgrades); }
  get safeCenter() { const g = this.gear; return (g.safeLow + g.safeHigh) / 2; }
  get held() { return this.freezeLeft > 0 || this.stunLeft > 0; }
  get frenzy() { return this.frenzyLeft > 0; }
  get timeScale() { return this.slowLeft > 0 ? RULES.slowScale : 1; }
  get gaugePos() { return gaugeAt(this.gaugeT); }

  // ── 캐스팅 · 입질 ──────────────────────────────
  startCast() {
    if (this.mode === 'failed') this.toIdle();
    if (this.mode !== 'idle') return false;
    this.mode = 'casting';
    this.gaugeT = 0;
    this.emit('castStart');
    return true;
  }

  stopCast() {
    if (this.mode !== 'casting') return null;
    const quality = judgeCast(this.gaugePos, this.gear.perfectHalf);
    this.castWith(quality);
    return quality;
  }

  castWith(quality) {
    this.clearFight();
    this.quality = quality;
    this.castDistance = this.spot.castBase * this.gear.castMul * RULES.castMul[quality];
    this.distance = this.castDistance;
    this.addMana(RULES.castMana[quality]);
    this.nextFish = pickFish(this.spot.id, this.rng);
    this.mode = 'waiting';
    this.flyLeft = RULES.flyTime;
    this.biteIn = range(this.rng, RULES.waitMin, RULES.waitMax);
    this.nibbling = false;
    this.save.stats.attempts += 1;
    this.persist();
    this.emit('cast', { quality });
  }

  startBite() {
    this.mode = 'bite';
    this.flyLeft = 0;
    this.biteLeft = RULES.biteWindow;
    this.emit('bite');
  }

  hook() {
    if (this.mode === 'waiting') {
      // 찌가 날아가는 동안의 탭은 캐스팅 연타로 보고 무시한다.
      if (this.flyLeft <= 0) this.fail('early');
      return false;
    }
    if (this.mode !== 'bite') return false;
    this.mode = 'reeling';
    this.setFish(this.nextFish);
    this.tension = RULES.tensionStart;
    this.addMana(RULES.hookMana);
    this.emit('hook', { fish: this.fish });
    return true;
  }

  setFish(def) {
    this.fish = { ...def, stamina: 100, toughness: def.stamina, dir: 0, runLeft: 0.6 };
    this.frenzyIn = this.frenzyGap() * 0.6;
  }

  frenzyGap() { return this.fish.frenzyEvery / this.spot.frenzyMul; }

  // ── 스킬 ──────────────────────────────────────
  useSkill(i, force = false) {
    const a = ANGLERS[i];
    if (!a) return { ok: false, reason: 'unknown' };
    if (this.mode !== 'reeling') return { ok: false, reason: 'mode' };
    if (!force) {
      if (this.cds[i] > 0) return { ok: false, reason: 'cooldown', left: this.cds[i] };
      if (this.mana < a.mana) return { ok: false, reason: 'mana', need: a.mana - this.mana };
      this.mana -= a.mana;
    }
    this.cds[i] = a.cd;
    this.slowLeft = RULES.cutin + RULES.slowmo;

    let combo = null;
    if (a.id === 'typhoon') {
      if (this.held) combo = 'pull';
      this.distance = Math.max(0, this.distance * (1 - a.pull - (combo ? a.comboPull : 0)));
      this.tension += (this.safeCenter - this.tension) * 0.6;
      this.stunLeft = Math.max(this.stunLeft, a.stun);
      this.endFrenzy();
    } else if (a.id === 'frost') {
      if (this.frenzy || this.warnLeft > 0) {
        combo = 'counter';
        this.addMana(a.counterMana);
        this.tension = this.safeCenter;
      }
      this.freezeLeft = a.freeze;
      this.endFrenzy();
    } else {
      this.fish.stamina = Math.max(0, this.fish.stamina - a.damage);
      this.tension = this.safeCenter;
      this.stunLeft = Math.max(this.stunLeft, a.stun);
    }
    this.fish.dir = 0;
    this.slackT = 0;
    this.emit('skill', { i, id: a.id, combo });
    return { ok: true, combo };
  }

  addMana(v) { this.mana = clamp(this.mana + v, 0, 100); }

  // ── 폭주 ──────────────────────────────────────
  startFrenzy() {
    this.warnLeft = 0;
    this.frenzyLeft = range(this.rng, RULES.frenzyMin, RULES.frenzyMax);
    this.fish.runLeft = 0;
    this.emit('frenzyStart');
  }

  // 폭주(또는 예고)를 끝내고 다음 폭주까지의 간격을 새로 잰다.
  endFrenzy() {
    if (!this.frenzy && this.warnLeft <= 0) return;
    this.frenzyLeft = 0;
    this.warnLeft = 0;
    this.frenzyIn = this.frenzyGap();
    this.emit('frenzyEnd');
  }

  stepFrenzy(dt) {
    if (this.fish.stamina <= 0) return this.endFrenzy();
    if (this.frenzy) {
      if (this.frenzyLeft <= dt) this.endFrenzy();
      else this.frenzyLeft -= dt;
    } else if (this.warnLeft > 0) {
      if (this.warnLeft <= dt) this.startFrenzy();
      else this.warnLeft -= dt;
    } else {
      this.frenzyIn -= dt * energy(this.fish.stamina);
      if (this.frenzyIn <= 0) {
        this.warnLeft = RULES.frenzyWarn;
        this.emit('frenzyWarn');
      }
    }
  }

  stepDir(dt) {
    const f = this.fish;
    if (this.held || f.stamina <= 0) { f.dir = 0; f.runLeft = 0.4; return; }
    f.runLeft -= dt;
    if (f.runLeft > 0) return;
    if (this.frenzy) {
      f.dir = f.dir ? -f.dir : this.rng() < 0.5 ? -1 : 1;
      f.runLeft = range(this.rng, 0.6, 1);
    } else if (f.dir) {
      f.dir = 0;
      f.runLeft = range(this.rng, 0.5, 1.4);
    } else {
      f.dir = this.rng() < 0.5 ? -1 : 1;
      f.runLeft = range(this.rng, 1.3, 2.6);
    }
    if (f.dir) this.emit('dir', { dir: f.dir });
  }

  stepReeling(dt) {
    const f = this.fish;
    const g = this.gear;
    const held = this.held;
    if (!held) this.stepFrenzy(dt);
    this.stepDir(dt);

    const reel = this.input.reel;
    const running = f.dir !== 0;
    const frenzy = this.frenzy && !held;
    this.countering = running && this.input.pull === f.dir;
    const now = {
      reel, held, running, frenzy, countering: this.countering, stamina: f.stamina,
      speed: f.speed, pull: f.pull, reelSpeed: g.reelSpeed,
      sens: this.spot.tensionMul * g.tensionMul, tension: this.tension, center: this.safeCenter, t: this.time,
    };
    this.distance = clamp(this.distance + distanceRate(now) * dt, 0, this.castDistance + 12);
    this.tension = clamp(this.tension + tensionRate(now) * dt, 0, 100);

    const drain = (reel ? 2.4 : 0) + (this.countering ? (frenzy ? 4 : 2.2) : 0);
    f.stamina = Math.max(0, f.stamina - (drain * 100 / f.toughness) * dt);

    this.freezeLeft = dec(this.freezeLeft, dt);
    this.stunLeft = dec(this.stunLeft, dt);
    if (this.tension >= g.safeLow && this.tension <= g.safeHigh) this.addMana(RULES.manaSafe * dt);

    if (this.tension >= RULES.snapAt) return this.fail('snap');
    this.slackT = this.tension < RULES.slackBelow && !held ? this.slackT + dt : 0;
    if (this.slackT >= RULES.slackTime) return this.fail('escape');
    if (this.distance <= 0) this.catchFish();
  }

  // ── 결말 ──────────────────────────────────────
  fail(reason) {
    const fish = this.fish;
    this.clearFight();
    this.mode = 'failed';
    this.failReason = reason;
    this.failLeft = RULES.failTime;
    this.emit('fail', { reason, fish });
  }

  catchFish(sizeCm) {
    const def = fishById(this.fish.id);
    const size = sizeCm ?? rollSize(def, this.rng, this.castDistance);
    const perfect = this.quality === 'perfect';
    const gold = rewardFor(def, size, perfect);
    this.save.gold += gold;
    this.result = { fish: def, size, gold, perfect, ...recordCatch(this.save, def.id, size) };
    this.distance = 0;
    this.fish.dir = 0;
    this.freezeLeft = this.stunLeft = this.frenzyLeft = this.warnLeft = 0;
    this.mode = 'result';
    this.persist();
    this.emit('catch', this.result);
  }

  toIdle() {
    this.clearFight();
    this.result = null;
    this.failReason = null;
    this.mode = 'idle';
  }

  // ── 시간 ──────────────────────────────────────
  // 실제 경과 시간. 슬로모션 배율은 여기서만 게임 시간에 곱한다.
  update(realDt) {
    const scale = this.timeScale;
    this.slowLeft = dec(this.slowLeft, realDt);
    this.step(realDt * scale);
  }

  // 게임 시간을 seconds만큼 배율 없이 진행한다(테스트·디버그용).
  tick(seconds) {
    const step = 1 / 60;
    for (let left = seconds; left > 1e-9; left -= step) this.step(Math.min(step, left));
    this.slowLeft = dec(this.slowLeft, seconds);
  }

  step(dt) {
    this.time += dt;
    this.addMana(RULES.manaRegen * dt);
    for (let i = 0; i < this.cds.length; i++) this.cds[i] = dec(this.cds[i], dt);

    if (this.mode === 'casting') this.gaugeT += dt;
    else if (this.mode === 'waiting') this.stepWaiting(dt);
    else if (this.mode === 'bite') {
      this.biteLeft = dec(this.biteLeft, dt);
      if (this.biteLeft === 0) this.fail('late');
    } else if (this.mode === 'reeling') this.stepReeling(dt);
    else if (this.mode === 'failed') {
      this.failLeft = dec(this.failLeft, dt);
      if (this.failLeft === 0) this.toIdle();
    }
  }

  stepWaiting(dt) {
    if (this.flyLeft > 0) {
      this.flyLeft = dec(this.flyLeft, dt);
      if (this.flyLeft === 0) this.emit('splash');
      return;
    }
    this.biteIn = dec(this.biteIn, dt);
    if (!this.nibbling && this.biteIn <= RULES.nibbleTime) {
      this.nibbling = true;
      this.emit('nibble');
    }
    if (this.biteIn === 0) this.startBite();
  }
}
