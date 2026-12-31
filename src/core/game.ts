import { range, clamp } from './rng';
import type { Rng } from './rng';
import { spotById, SPOTS } from './spots';
import type { Spot } from './spots';
import { fishById, pickFish, rollSize, rewardFor } from './fish';
import type { Species } from './fish';
import { ANGLERS } from './anglers';
import type { SkillId } from './anglers';
import { gearStats } from './economy';
import { recordCatch } from './save';
import type { SaveData } from './save';

export type Quality = 'perfect' | 'good' | 'miss';
export type Mode = 'idle' | 'casting' | 'waiting' | 'bite' | 'reeling' | 'failed' | 'result';
export type FailReason = 'snap' | 'escape' | 'early' | 'late';
export type Dir = -1 | 0 | 1;
export type ComboId = 'pull' | 'counter';

export const RULES = {
  gaugePeriod: 1.1, goodHalf: 0.24,
  castMul: { perfect: 1, good: 0.85, miss: 0.6 },
  castMana: { perfect: 15, good: 8, miss: 0 },
  hookMana: 10, manaRegen: 1.6, manaSafe: 1.4, manaStart: 50, comboMana: 10,
  flyTime: 1.1, waitMin: 1.2, waitMax: 3.5, nibbleTime: 0.7, biteWindow: 1, failTime: 1.8,
  tensionStart: 50, snapAt: 100, slackBelow: 15, slackTime: 1.2,
  rise: 19, fall: 12, resistPull: 0.35,
  sweetMid: 60, sweetHalf: 5, sweetFrenzyHalf: 2.5, sweetRise: 0.55, sweetDamage: 1.25,
  reelDamage: 4, resistDamage: 2,
  exhaustedReel: 2.4, exhaustedDrift: 1.2,
  frenzyWarn: 1.2, frenzyMin: 2, frenzyMax: 3, frenzyRise: 2,
  counterWindow: { common: 1.05, rare: 0.95, legendary: 0.85 },
  counterStun: 0.8, counterHp: 0.08, counterMana: 12, counterFailDist: 2, counterFailTension: 14,
  jumpTime: 1.7, jumpMin: 7, jumpMax: 12, jumpLandTension: 7,
  cutin: 0.6, slowmo: 0.4, slowScale: 0.25, comboShow: 2.4,
} as const;

export function judgeCast(pos: number, perfectHalf: number): Quality {
  const off = Math.abs(pos - 0.5);
  return off <= perfectHalf ? 'perfect' : off <= RULES.goodHalf ? 'good' : 'miss';
}

// 삼각파: 한 주기에 왼쪽 끝 → 오른쪽 끝 → 왼쪽 끝.
export function gaugeAt(t: number): number {
  const p = (t / RULES.gaugePeriod) % 1;
  return p < 0.5 ? p * 2 : 2 - p * 2;
}

// 남은 체력 비율(0~1)에 따른 기세. 지칠수록 도주·폭주·텐션이 모두 약해진다.
export const vigor = (hpRatio: number) => 0.4 + 0.6 * hpRatio;

export interface TensionInput {
  reel: boolean; held: boolean; resisting: boolean; running: boolean; frenzy: boolean; sweet: boolean; airborne: boolean;
  tension: number; hpRatio: number; pull: number; sens: number; center: number; t?: number;
}

// 초당 텐션 변화량. held = 빙결·기절로 묶인 상태.
export function tensionRate(s: TensionInput): number {
  if (s.hpRatio <= 0) return (s.center - s.tension) * 2;
  if (s.held) return s.reel ? 0 : -RULES.fall * 0.4;
  const power = s.pull * vigor(s.hpRatio);
  const rise = RULES.rise * power * s.sens * (s.frenzy ? RULES.frenzyRise : 1) * (s.sweet ? RULES.sweetRise : 1);
  if (s.resisting) return (s.center - s.tension) * 0.9 + (s.reel ? rise * 0.4 : 0);
  if (s.airborne) return (s.reel ? rise * 0.5 : -RULES.fall * 0.5) + 30 * Math.sin((s.t ?? 0) * 9);
  const tug = s.running ? 7 * power + 40 * Math.sin((s.t ?? 0) * 8) : 0;
  return (s.reel ? rise : -RULES.fall) + tug;
}

export interface DistanceInput {
  reel: boolean; resisting: boolean; running: boolean; frenzy: boolean; dashing: boolean; hpRatio: number; speed: number; reelSpeed: number;
}

// 초당 거리 변화량(음수 = 가까워짐).
export function distanceRate(s: DistanceInput): number {
  if (s.hpRatio <= 0) return -s.reelSpeed * (s.reel ? RULES.exhaustedReel : RULES.exhaustedDrift);
  let v = 0;
  if (s.reel) v -= s.reelSpeed * (s.running && !s.resisting ? 0.7 : 1);
  if (s.running) v += s.resisting ? -RULES.resistPull : s.speed * vigor(s.hpRatio) * (s.frenzy ? 1.6 : s.dashing ? 1.4 : 1);
  return v;
}

const dec = (v: number, dt: number) => (v - dt > 1e-6 ? v - dt : 0);

export interface HookedFish { def: Species; hp: number; maxHp: number; dir: Dir; runLeft: number }
export interface CatchResult { fish: Species; size: number; gold: number; perfect: boolean; exhausted: boolean; isNew: boolean; isRecord: boolean }

export interface GameEvents {
  castStart: undefined;
  cast: { quality: Quality };
  splash: undefined;
  nibble: undefined;
  bite: undefined;
  hook: { fish: HookedFish };
  dash: { dir: Dir };
  counter: { good: boolean; why: 'good' | 'wrong' | 'miss'; dir: Dir };
  frenzyWarn: undefined;
  frenzyStart: undefined;
  frenzyEnd: undefined;
  exhausted: undefined;
  jump: undefined;
  jumpLand: undefined;
  skill: { i: number; id: SkillId; combo: ComboId | null; label: string };
  fail: { reason: FailReason; fish: HookedFish | null };
  catch: CatchResult;
}
export type Emit = <K extends keyof GameEvents>(type: K, ...data: GameEvents[K] extends undefined ? [] : [GameEvents[K]]) => void;

export type SkillResult =
  | { ok: true; combo: ComboId | null }
  | { ok: false; reason: 'unknown' | 'mode' }
  | { ok: false; reason: 'cooldown'; left: number }
  | { ok: false; reason: 'mana'; need: number };

export interface GameOptions { save: SaveData; rng?: Rng; onEvent?: Emit; persist?: () => void }

export class Game {
  readonly save: SaveData;
  private readonly rng: Rng;
  private readonly emit: Emit;
  private readonly persist: () => void;

  spot: Spot = SPOTS[0]!;
  mode: Mode = 'idle';
  under = false; // 카메라가 물속에 있어야 하는가(챔질 성공 ~ 결과·실패 안내)
  time = 0;
  gaugeT = 0;
  mana: number = RULES.manaStart;
  cds: number[] = ANGLERS.map(() => 0);
  slowLeft = 0;
  input: { reel: boolean; pull: Dir } = { reel: false, pull: 0 };
  result: CatchResult | null = null;
  failReason: FailReason | null = null;
  private failLeft = 0;

  fish: HookedFish | null = null;
  nextFish: Species | null = null;
  quality: Quality | null = null;
  castDistance = 0;
  distance = 0;
  tension = 0;
  slackT = 0;
  freezeLeft = 0;
  stunLeft = 0;
  stunBy: SkillId | 'counter' | null = null;
  frenzyLeft = 0;
  warnLeft = 0;
  frenzyIn = 0;
  counterLeft = 0;
  jumpT: number | null = null; // 도약 진행도 0~1
  jumpIn = 0;
  combo: ComboId | null = null;
  comboLabel = '';
  private comboLeft = 0;
  flyLeft = 0;
  biteIn = 0;
  biteLeft = 0;
  nibbling = false;

  constructor({ save, rng = Math.random, onEvent = () => {}, persist = () => {} }: GameOptions) {
    this.save = save;
    this.rng = rng;
    this.emit = onEvent;
    this.persist = persist;
    this.enter(SPOTS[0]!.id);
  }

  enter(spotId: string) {
    this.spot = spotById(spotId) ?? SPOTS[0]!;
    this.time = 0;
    this.gaugeT = 0;
    this.mana = RULES.manaStart;
    this.cds = ANGLERS.map(() => 0);
    this.slowLeft = 0;
    this.input = { reel: false, pull: 0 };
    this.toIdle();
  }

  private clearFight() {
    this.fish = null;
    this.nextFish = null;
    this.quality = null;
    this.castDistance = this.distance = this.tension = this.slackT = 0;
    this.freezeLeft = this.stunLeft = this.frenzyLeft = this.warnLeft = this.counterLeft = 0;
    this.stunBy = null;
    this.jumpT = null;
    this.combo = null;
  }

  get gear() { return gearStats(this.save.upgrades); }
  get safeCenter() { const g = this.gear; return (g.safeLow + g.safeHigh) / 2; }
  get sweet(): [number, number] {
    const half = this.frenzy ? RULES.sweetFrenzyHalf : RULES.sweetHalf;
    return [RULES.sweetMid - half, RULES.sweetMid + half];
  }
  get inSweet() { const [lo, hi] = this.sweet; return this.mode === 'reeling' && this.input.reel && this.tension >= lo && this.tension <= hi; }
  get held() { return this.freezeLeft > 0 || this.stunLeft > 0; }
  get frenzy() { return this.frenzyLeft > 0; }
  get exhausted() { return this.fish !== null && this.fish.hp <= 0; }
  get hpRatio() { return this.fish ? this.fish.hp / this.fish.maxHp : 1; }
  // 도약 가운데 실제로 물 밖에 떠 있는 구간
  get airborne() { return this.jumpT !== null && this.jumpT > 0.2 && this.jumpT < 0.8; }
  get resisting() { return this.fish !== null && this.fish.dir !== 0 && this.input.pull === -this.fish.dir; }
  get timeScale() { return this.slowLeft > 0 ? RULES.slowScale : 1; }
  get gaugePos() { return gaugeAt(this.gaugeT); }

  // ── 캐스팅 · 입질 ──────────────────────────────
  startCast(): boolean {
    if (this.mode === 'failed') this.toIdle();
    if (this.mode !== 'idle') return false;
    this.mode = 'casting';
    this.gaugeT = 0;
    this.emit('castStart');
    return true;
  }

  stopCast(): Quality | null {
    if (this.mode !== 'casting') return null;
    const quality = judgeCast(this.gaugePos, this.gear.perfectHalf);
    this.castWith(quality);
    return quality;
  }

  castWith(quality: Quality) {
    this.clearFight();
    this.under = false;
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

  hook(): boolean {
    if (this.mode === 'waiting') {
      // 찌가 날아가는 동안의 탭은 캐스팅 연타로 보고 무시한다.
      if (this.flyLeft <= 0) this.fail('early');
      return false;
    }
    if (this.mode !== 'bite' || !this.nextFish) return false;
    this.mode = 'reeling';
    this.under = true;
    const fish = this.setFish(this.nextFish);
    this.tension = RULES.tensionStart;
    this.addMana(RULES.hookMana);
    this.emit('hook', { fish });
    return true;
  }

  setFish(def: Species): HookedFish {
    this.fish = { def, hp: def.hp, maxHp: def.hp, dir: 0, runLeft: 1.1 };
    this.counterLeft = 0;
    this.jumpT = null;
    this.frenzyIn = this.frenzyGap() * 0.6;
    this.jumpIn = range(this.rng, RULES.jumpMin, RULES.jumpMax) * 0.6;
    return this.fish;
  }

  frenzyGap() { return (this.fish?.def.frenzyEvery ?? 10) / this.spot.frenzyMul; }

  addMana(v: number) { this.mana = clamp(this.mana + v, 0, 100); }
  private center(k: number) { this.tension += (this.safeCenter - this.tension) * k; }

  damage(hp: number) {
    const f = this.fish;
    if (!f || f.hp <= 0) return;
    f.hp = Math.max(0, f.hp - hp);
    if (f.hp > 0) return;
    f.dir = 0;
    this.counterLeft = 0;
    this.endFrenzy();
    this.emit('exhausted');
  }

  // ── 방향 카운터 ────────────────────────────────
  // 방향 입력이 바뀔 때마다 부른다. 돌진 중에 반대로 새로 당기면 카운터.
  pull(dir: Dir) {
    if (dir === this.input.pull) return;
    this.input.pull = dir;
    if (dir !== 0 && this.counterLeft > 0 && this.fish) this.resolveCounter(dir === -this.fish.dir ? 'good' : 'wrong');
  }

  startDash(dir: Dir) {
    const f = this.fish;
    if (!f || dir === 0) return;
    f.dir = dir;
    this.counterLeft = RULES.counterWindow[f.def.grade];
    f.runLeft = this.counterLeft + 0.6;
    this.emit('dash', { dir });
  }

  resolveCounter(why: 'good' | 'wrong' | 'miss') {
    const f = this.fish;
    if (!f) return;
    const dir = f.dir;
    this.counterLeft = 0;
    if (why === 'good') {
      this.stunLeft = Math.max(this.stunLeft, RULES.counterStun);
      this.stunBy = 'counter';
      f.dir = 0;
      this.addMana(RULES.counterMana);
      this.center(0.5);
      this.damage(f.maxHp * RULES.counterHp);
    } else {
      this.distance = this.capDistance(this.distance + RULES.counterFailDist);
      // 실수 한 번에 바로 끊어지지는 않게 97에서 멈춘다
      this.tension = Math.max(this.tension, Math.min(97, this.tension + RULES.counterFailTension));
      f.runLeft = 1.2;
    }
    this.emit('counter', { good: why === 'good', why, dir });
  }

  private capDistance(d: number) { return clamp(d, 0, this.castDistance + 12); }

  // ── 도약 ──────────────────────────────────────
  startJump() {
    if (!this.fish || this.jumpT !== null) return;
    this.jumpT = 0;
    this.counterLeft = 0;
    this.fish.dir = 0;
    this.emit('jump');
  }

  private stepJump(dt: number) {
    const f = this.fish!;
    if (this.jumpT !== null) {
      const before = this.jumpT;
      this.jumpT += dt / RULES.jumpTime;
      if (before < 0.8 && this.jumpT >= 0.8) {
        if (!this.held && f.hp > 0) this.tension = Math.min(97, this.tension + RULES.jumpLandTension);
        this.emit('jumpLand');
      }
      if (this.jumpT >= 1) {
        this.jumpT = null;
        this.jumpIn = range(this.rng, RULES.jumpMin, RULES.jumpMax);
        f.runLeft = 0.7;
      }
      return;
    }
    if (this.held || f.hp <= 0) return;
    this.jumpIn -= dt * vigor(this.hpRatio);
    if (this.jumpIn <= 0 && this.counterLeft <= 0 && this.distance > 3) this.startJump();
  }

  // ── 스킬 ──────────────────────────────────────
  useSkill(i: number, force = false): SkillResult {
    const a = ANGLERS[i];
    if (!a) return { ok: false, reason: 'unknown' };
    const f = this.fish;
    if (this.mode !== 'reeling' || !f) return { ok: false, reason: 'mode' };
    if (!force) {
      if (this.cds[i]! > 0) return { ok: false, reason: 'cooldown', left: this.cds[i]! };
      if (this.mana < a.mana) return { ok: false, reason: 'mana', need: a.mana - this.mana };
      this.mana -= a.mana;
    }
    this.cds[i] = a.cd;
    this.slowLeft = RULES.cutin + RULES.slowmo;

    let combo: ComboId | null = null;
    let label = '';
    if (a.id === 'typhoon') {
      if (this.held) {
        combo = 'pull';
        label = `${this.freezeLeft > 0 ? '빙결' : this.stunBy === 'thunder' ? '번개' : this.stunBy === 'counter' ? '카운터' : '기절'} → 태풍 콤보!`;
        this.addMana(RULES.comboMana);
      }
      this.distance = Math.max(0, this.distance * (1 - a.pull! - (combo ? a.comboPull! : 0)));
      this.center(0.75);
      this.stun(a.stun!, a.id);
      this.endFrenzy();
      this.damage(f.maxHp * a.hpCut!);
    } else if (a.id === 'frost') {
      if (this.frenzy || this.warnLeft > 0) {
        combo = 'counter';
        label = '폭주 → 빙결 카운터!';
        this.addMana(a.counterMana!);
        this.center(1);
      }
      this.freezeLeft = a.freeze!;
      this.endFrenzy();
    } else {
      this.center(1);
      this.stun(a.stun!, a.id);
      this.damage(a.damage!);
    }
    f.dir = 0;
    this.counterLeft = 0;
    this.slackT = 0;
    if (combo) { this.combo = combo; this.comboLabel = label; this.comboLeft = RULES.comboShow; }
    this.emit('skill', { i, id: a.id, combo, label });
    return { ok: true, combo };
  }

  private stun(sec: number, by: SkillId) {
    if (sec >= this.stunLeft) { this.stunLeft = sec; this.stunBy = by; }
  }

  // ── 폭주 ──────────────────────────────────────
  startFrenzy() {
    if (!this.fish) return;
    this.warnLeft = 0;
    this.frenzyLeft = range(this.rng, RULES.frenzyMin, RULES.frenzyMax);
    this.fish.runLeft = 0;
    this.counterLeft = 0;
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

  private stepFrenzy(dt: number) {
    if (this.exhausted) return this.endFrenzy();
    if (this.frenzy) {
      if (this.frenzyLeft <= dt) {
        this.endFrenzy();
        // 날뛰던 기세 그대로 물 위로 솟구칠 때가 많다
        if (this.jumpT === null && this.distance > 3 && this.rng() < 0.6) this.startJump();
      } else this.frenzyLeft -= dt;
    } else if (this.warnLeft > 0) {
      if (this.warnLeft <= dt) this.startFrenzy();
      else this.warnLeft -= dt;
    } else if (this.jumpT === null) {
      this.frenzyIn -= dt * vigor(this.hpRatio);
      if (this.frenzyIn <= 0) {
        this.warnLeft = RULES.frenzyWarn;
        this.emit('frenzyWarn');
      }
    }
  }

  private stepDir(dt: number) {
    const f = this.fish!;
    if (this.held || f.hp <= 0 || this.jumpT !== null) { f.dir = 0; f.runLeft = 0.4; return; }
    if (this.counterLeft > 0) {
      this.counterLeft = dec(this.counterLeft, dt);
      // 시간이 다 되도록 새로 당기지 않았으면 놓침. 미리 반대로 버티고 있었다면 벌은 없다.
      if (this.counterLeft === 0 && this.input.pull !== -f.dir) this.resolveCounter('miss');
    }
    f.runLeft -= dt;
    if (f.runLeft > 0) return;
    if (this.frenzy) {
      f.dir = f.dir ? (-f.dir as Dir) : this.rng() < 0.5 ? -1 : 1;
      f.runLeft = range(this.rng, 0.6, 1);
    } else if (f.dir) {
      f.dir = 0;
      f.runLeft = range(this.rng, 0.6, 1.5);
    } else {
      const dir: Dir = this.rng() < 0.5 ? -1 : 1;
      if (this.warnLeft <= 0 && this.rng() < 0.6) return this.startDash(dir);
      f.dir = dir;
      f.runLeft = range(this.rng, 1.2, 2.3);
    }
  }

  private stepReeling(dt: number) {
    const f = this.fish!;
    const g = this.gear;
    const held = this.held;
    if (!held) this.stepFrenzy(dt);
    this.stepDir(dt);
    this.stepJump(dt);

    const reel = this.input.reel;
    const running = f.dir !== 0;
    const frenzy = this.frenzy && !held;
    const resisting = this.resisting;
    const sweet = this.inSweet;
    const hpRatio = this.hpRatio;
    this.distance = this.capDistance(this.distance + distanceRate({
      reel, resisting, running, frenzy, dashing: this.counterLeft > 0, hpRatio, speed: f.def.speed, reelSpeed: g.reelSpeed,
    }) * dt);
    this.tension = clamp(this.tension + tensionRate({
      reel, held, resisting, running, frenzy, sweet, airborne: this.airborne, hpRatio, pull: f.def.pull,
      sens: this.spot.tensionMul * g.tensionMul, tension: this.tension, center: this.safeCenter, t: this.time,
    }) * dt, 0, 100);

    const drain = (reel ? RULES.reelDamage * (sweet ? RULES.sweetDamage : 1) : 0) + (resisting ? RULES.resistDamage : 0);
    if (drain > 0) this.damage((drain * f.maxHp / f.def.stamina) * dt);

    this.freezeLeft = dec(this.freezeLeft, dt);
    this.stunLeft = dec(this.stunLeft, dt);
    if (this.stunLeft === 0) this.stunBy = null;
    if (this.tension >= g.safeLow && this.tension <= g.safeHigh) this.addMana(RULES.manaSafe * dt);

    if (this.distance <= 0) return this.catchFish();
    if (this.tension >= RULES.snapAt) return this.fail('snap');
    this.slackT = this.tension < RULES.slackBelow && !held && f.hp > 0 && this.jumpT === null ? this.slackT + dt : 0;
    if (this.slackT >= RULES.slackTime) this.fail('escape');
  }

  // ── 결말 ──────────────────────────────────────
  fail(reason: FailReason) {
    const fish = this.fish;
    this.clearFight();
    this.mode = 'failed';
    this.failReason = reason;
    this.failLeft = RULES.failTime;
    this.emit('fail', { reason, fish });
  }

  catchFish(sizeCm?: number) {
    if (!this.fish) return;
    const def = fishById(this.fish.def.id)!;
    const size = sizeCm ?? rollSize(def, this.rng, this.castDistance);
    const perfect = this.quality === 'perfect';
    const exhausted = this.exhausted;
    const gold = rewardFor(def, size, perfect, exhausted);
    this.save.gold += gold;
    this.result = { fish: def, size, gold, perfect, exhausted, ...recordCatch(this.save, def.id, size) };
    this.distance = 0;
    this.fish.dir = 0;
    this.freezeLeft = this.stunLeft = this.frenzyLeft = this.warnLeft = this.counterLeft = 0;
    this.jumpT = null;
    this.mode = 'result';
    this.persist();
    this.emit('catch', this.result);
  }

  toIdle() {
    this.clearFight();
    this.under = false;
    this.result = null;
    this.failReason = null;
    this.mode = 'idle';
  }

  // ── 시간 ──────────────────────────────────────
  // 실제 경과 시간. 슬로모션 배율은 여기서만 게임 시간에 곱한다.
  update(realDt: number) {
    const scale = this.timeScale;
    this.slowLeft = dec(this.slowLeft, realDt);
    this.step(realDt * scale);
  }

  // 게임 시간을 seconds만큼 배율 없이 진행한다(테스트·디버그용).
  tick(seconds: number) {
    const step = 1 / 60;
    for (let left = seconds; left > 1e-9; left -= step) this.step(Math.min(step, left));
    this.slowLeft = dec(this.slowLeft, seconds);
  }

  private step(dt: number) {
    this.time += dt;
    this.addMana(RULES.manaRegen * dt);
    for (let i = 0; i < this.cds.length; i++) this.cds[i] = dec(this.cds[i]!, dt);
    if (this.combo && (this.comboLeft = dec(this.comboLeft, dt)) === 0) this.combo = null;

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

  private stepWaiting(dt: number) {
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
