// 3D 무대 총괄. 게임 상태를 읽어 낚싯대·찌·물고기·카메라·이펙트를 매 프레임 움직인다. 게임 규칙은 바꾸지 않는다.
import { NoToneMapping, Scene, Vector3, WebGLRenderer } from 'three';
import type { PerspectiveCamera } from 'three';
import { ANGLERS } from '../core/anglers';
import type { SkillFx } from '../core/anglers';
import { FISH } from '../core/fish';
import type { Species } from '../core/fish';
import type { Game, GameEvents } from '../core/game';
import { clamp, lerp, seeded, smooth } from '../core/rng';
import { spotById } from '../core/spots';
import type { Spot } from '../core/spots';
import type { View } from '../core/view';
import { CameraDirector, damp, ease } from './camera-director';
import { FishRig } from './fish-rig';
import { Ocean } from './ocean';
import { Post } from './post';
import { G, applySpot, initShared, waveHeight } from './shared';
import { Showcase, TANK_Y, Thumbs } from './showcase';
import { Bobber, Line, Rod } from './tackle';
import { Vfx } from './vfx';
import { PIXEL, World } from './world';

export const LAND_TIME = 1.7; // 끌어올리는 연출 길이
const DEPTH = -3.4;
const TIERS = [2, 1.5, 1.15, 0.85, 0.6];
const V = (x = 0, y = 0, z = 0) => new Vector3(x, y, z);

export interface FrameInput { view: View; rect: { x: number; y: number; w: number; h: number } | null }
export interface StageHooks { thunder: () => void; strike: (n: number) => void; splash: (power: number) => void; surface: (above: boolean) => void }

export class Stage {
  readonly renderer: string;
  private readonly soft: boolean; // GPU 가속 없이 CPU로 그리는 환경
  readonly showcase = new Showcase();
  private readonly scene = new Scene(); private readonly director = new CameraDirector();
  private readonly ocean = new Ocean(); private readonly world = new World(); private readonly post: Post; private readonly thumbs: Thumbs;
  private readonly rod = new Rod(); private readonly bobber = new Bobber(); private readonly line = new Line(); private readonly vfx: Vfx;
  private readonly rigs = new Map<string, FishRig>(); private rig: FishRig | null = null; private leaper: FishRig | null = null;
  private spot!: Spot; private w = 1; private h = 1; private tier = 0; private slow = 0; private frames = 0; private readonly rng = seeded(7);

  // 물고기 자세
  private readonly pos = V(); private aim = 1; private yaw = 0; private pitch = 0; private roll = 0; private depth = 6; private anchor = 0;
  private readonly jumpFrom = V(); private jumping = false; private jumpDir = 1; private hit = 0; private hp = 0; private freeze = 0; private fury = 0;
  // 캐스팅
  private swingT = 9; private wind = 0; private readonly land = V(0, 0, -9); private readonly launch = V(); private readonly bob = V(); private dip = 0; private ringIn = 0;
  // 연출
  private view: View = 'title'; private pending: { fx: SkillFx; id: string; t: number } | null = null; private breached = false;
  landT: number | null = null; private readonly landFrom = V(); private landed = false; private boltIn = 4; private boltT = 9; private leapT = -3; private readonly leapAt = V(); private above = true; private flee = 0;
  private readonly mouth = V(); private readonly tip = V(); private readonly tmp = V();

  static create(canvas: HTMLCanvasElement, hooks: StageHooks): Stage | null {
    const opt = { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance' } as const;
    const ctx = canvas.getContext('webgl2', opt) as WebGL2RenderingContext | null;
    return ctx && !ctx.isContextLost() ? new Stage(new WebGLRenderer({ canvas, context: ctx, ...opt }), hooks) : null;
  }

  private constructor(private readonly gl: WebGLRenderer, private readonly hooks: StageHooks) {
    gl.toneMapping = NoToneMapping;
    const ctx = gl.getContext(); const info = ctx.getExtension('WEBGL_debug_renderer_info');
    this.renderer = String(ctx.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : ctx.RENDERER));
    initShared();
    this.post = new Post(gl); this.thumbs = new Thumbs(gl);
    this.vfx = new Vfx({ shake: (v) => this.director.shake(v), flash: (c, v) => this.flash(c, v), strike: hooks.strike });
    const cam = this.director.camera; cam.add(this.rod.group);
    this.scene.add(cam, this.ocean.group, this.world.group, this.bobber.group, this.line.ribbon.mesh, this.vfx.group, this.showcase.group);
    while (TIERS[this.tier]! > window.devicePixelRatio && this.tier < 2) this.tier++;
    this.soft = /swiftshader|llvmpipe|software/i.test(this.renderer); if (this.soft) this.tier = TIERS.length - 1;
    this.setSpot(spotById('ripple')!); this.fishRig(FISH[0]!); this.resize(); this.pose(0, null); this.director.move(0);
  }

  get camera(): PerspectiveCamera { return this.director.camera; }
  get stats() { return { ...this.post.stats, tier: this.tier, textures: this.gl.info.memory.textures, geometries: this.gl.info.memory.geometries }; }

  resize() {
    this.w = Math.max(1, window.innerWidth); this.h = Math.max(1, window.innerHeight);
    const ratio = this.soft ? clamp(Math.sqrt(140000 / (this.w * this.h)), 0.45, 0.8) : Math.min(TIERS[this.tier]!, Math.max(window.devicePixelRatio, 1)); this.gl.setPixelRatio(ratio); this.gl.setSize(this.w, this.h, false);
    const c = this.gl.domElement; this.post.resize(c.width, c.height, ratio < 1.6 ? 4 : 0); this.post.bloom = this.tier < 4;
    this.line.ribbon.uniforms.uRes.value.set(c.width, c.height); this.line.ribbon.uniforms.uMin.value = 1.1 * ratio; this.vfx.resize(c.width, c.height);
  }

  // shortcut: 느리면 해상도를 낮추기만 하고 다시 올리지 않는다, 발열이 풀린 뒤에도 흐리다는 의견이 오면 되돌림을 넣는다
  private watch(dt: number) {
    if (this.soft || dt > 0.2) return;
    this.slow += dt; this.frames += 1;
    if (this.frames < 45) return;
    if (this.slow / this.frames > 1 / 40 && this.tier < TIERS.length - 1) { this.tier++; this.resize(); }
    this.slow = this.frames = 0;
  }

  setSpot(spot: Spot) {
    this.spot = spot; applySpot(spot); this.world.setSpot(spot); this.world.anchor(this.anchor);
    this.ocean.uniforms.uShoreCol.value.set(spot.palette.sand); this.ocean.uniforms.uShore.value.w = spot.scene.platform === 'rock' ? 1 : 0;
  }

  thumb(species: Species, known: boolean, out: HTMLCanvasElement) { this.thumbs.draw(species, known, out); applySpot(this.spot); }

  // 어장 카드 그림: 그 어장을 실제로 만들어 한 장 찍는다
  spotThumb(spot: Spot, out: HTMLCanvasElement) {
    const keep = this.spot; const { cam } = this.thumbs; const x = { ripple: -15, coral: 11, abyss: -17 }[spot.id];
    this.setSpot(spot); cam.position.set(1.4, 2.6, 0.4); cam.lookAt(x, -4.5, -60); cam.fov = 44; cam.updateMatrixWorld(true);
    const hide = [this.rod.group, this.bobber.group, this.line.ribbon.mesh, this.showcase.group, this.vfx.group, ...(this.rig ? [this.rig.group] : []), ...(this.leaper ? [this.leaper.group] : [])]; const was = hide.map((o) => o.visible); hide.forEach((o) => { o.visible = false; });
    this.ocean.update(cam.position); this.world.update(cam.position.y); this.thumbs.shoot(this.scene, false, out);
    hide.forEach((o, i) => { o.visible = was[i]!; }); this.setSpot(keep);
  }

  flash(color: string, v: number) { this.post.fx.uFlashC.value.set(color); this.post.fx.uFlash.value = Math.max(this.post.fx.uFlash.value, v); }

  // 월드 좌표를 화면 픽셀로. 카메라 뒤면 null.
  project(p: Vector3): { x: number; y: number } | null {
    this.tmp.copy(p).project(this.camera); return this.tmp.z > 1 ? null : { x: (this.tmp.x * 0.5 + 0.5) * this.w, y: (0.5 - this.tmp.y * 0.5) * this.h };
  }
  bobberOnScreen() { return this.project(V(this.bob.x, this.bob.y + 0.85, this.bob.z)); }
  fishOnScreen() { return this.rig?.group.visible ? this.project(this.rig.group.position) : null; }

  private fishRig(def: Species) {
    let r = this.rigs.get(def.id);
    if (!r) { r = new FishRig(def); this.rigs.set(def.id, r); this.scene.add(r.group); r.group.visible = false; }
    return r;
  }
  private setRig(def: Species) {
    if (this.rig?.species === def) return;
    if (this.rig) this.rig.group.visible = false;
    this.rig = this.fishRig(def); this.rig.group.visible = true;
  }

  // ── 게임 이벤트 ──
  on<K extends keyof GameEvents>(type: K, data: GameEvents[K], game: Game) {
    const at = this.pos.clone().setZ(this.pos.z + this.anchor);
    switch (type) {
      case 'cast': this.swingT = 0; this.land.set(lerp(-0.7, 0.7, this.rng()), 0, -(5 + game.castDistance * 0.36)); this.dip = 0; break;
      case 'splash': this.splashAt(this.land.x, this.land.z, 0.8); break;
      case 'nibble': this.ocean.ring(this.bob.x, this.bob.z, 0.45); break;
      case 'bite': this.splashAt(this.bob.x, this.bob.z, 0.55); this.ringIn = 0.2; break;
      case 'hook': {
        // 카메라가 아직 찌까지 날아가지 못했다면 그 자리로 옮겨 놓고 잠수한다(발판 바위 속으로 들어가지 않게)
        const near = this.land.z + 6.4; const late = this.camera.position.z - near > 2; if (late) { const g = this.director.goal; g.pos.set(this.land.x * 0.5, 2.05, near); g.look.set(this.land.x, 0.35, this.land.z); this.director.move(0); this.bob.copy(this.land); }
        this.anchor = (late ? near : this.camera.position.z) - 1.2; this.world.anchor(this.anchor); this.breached = false; this.landT = null; this.setRig(game.fish!.def);
        this.depth = 9; this.pos.set(0.6, DEPTH - 0.4, -8); this.aim = -1; this.yaw = -2.6; this.hp = game.fish!.hp; this.fury = this.freeze = 0; this.director.move(0.68); this.splashAt(this.bob.x, this.bob.z, 1.2); break;
      }
      case 'dash': this.director.punch(-0.35); this.vfx.puff({ kind: 'bubble', n: 34, at, color: '#e6fbff', size: [0.05, 0.2], life: [0.5, 1.4], speed: [0.6, 3], spread: 0.7, gravity: -2.4, drag: 2 }); break;
      case 'counter': {
        const good = (data as GameEvents['counter']).good;
        if (good) { this.director.punch(1); this.director.shake(0.7); this.flash('#c8fff4', 0.32); this.vfx.glow(at, '#5cffe0', 9, 5); this.vfx.shock(at, 5, 0.55, '#5cffe0'); this.vfx.shock(at, 3, 0.4, '#ffffff', false, 0.06); this.vfx.puff({ kind: 'spark', n: 46, at, color: '#8dffe8', size: [0.08, 0.28], life: [0.3, 0.9], speed: [2, 8], spread: 0.3, drag: 3 }); } else { this.director.shake(0.5); this.flash('#ff5a6e', 0.14); }
        break;
      }
      case 'frenzyWarn': this.director.shake(0.3); break;
      case 'frenzyStart': this.director.shake(0.8); this.vfx.shock(at, 4.5, 0.6, '#ff3a3a'); this.vfx.glow(at, '#ff4040', 6, 2); break;
      case 'exhausted': this.flash('#fff3c2', 0.3); this.vfx.shock(at, 5.5, 0.8, '#ffd76a'); break;
      case 'jumpLand': { const p = 2.6 + Math.min(1.3, this.rig!.species.body.len * 0.16); this.splashAt(at.x, at.z, p); this.director.shake(0.85); this.post.fx.uDrops.value = 1; break; }
      case 'skill': { const a = ANGLERS[(data as GameEvents['skill']).i]!; this.pending = { fx: a.fx, id: a.id, t: 0.42 }; break; }
      case 'fail': if ((data as GameEvents['fail']).fish) { this.flee = 0.01; this.director.shake(0.5); } break; // 챔질 전 실패에는 달아날 물고기가 없다
      case 'catch': this.startLanding(game); break;
      default:
    }
  }

  private splashAt(x: number, z: number, power: number) {
    this.vfx.splash(x, z, power); this.ocean.ring(x, z, Math.min(2.4, power)); if (power > 0.7) this.ocean.ring(x, z, power * 0.6); this.hooks.splash(power);
  }

  startLanding(game: Game) { this.setRig(game.result!.fish); this.landT = 0; this.landed = false; this.landFrom.copy(this.pos); this.pending = null; }

  // ── 프레임 ──
  frame(realDt: number, game: Game, input: FrameInput) {
    this.watch(realDt);
    const dt = realDt * game.timeScale; const fxDt = realDt * (game.timeScale < 1 ? 0.5 : 1); const { view } = input;
    G.uTime.value += dt;
    if (view !== this.view) this.enter(view, game);
    this.storm(realDt);
    if (this.pending && (this.pending.t -= realDt) <= 0) { this.vfx.start(this.pending.fx); this.flash(this.pending.fx.flash, 0.42); this.hit = 1; this.pending = null; }

    const showing = view === 'showcase';
    const fighting = !showing && view === 'underwater' && this.rig !== null && (game.fish !== null || this.landT !== null || this.flee > 0);
    if (this.landT !== null) this.landing(realDt);
    else if (game.fish && this.rig) { this.setRig(game.fish.def); this.fight(dt, game); }
    else if (this.flee > 0) this.escape(dt);
    if (this.rig) this.rig.group.visible = fighting && (this.landT === null || this.landT < LAND_TIME);
    this.leap(dt, view === 'title');

    const cut = this.pose(dt, input, game);
    let fx = 0.5; let fy = this.h > this.w ? (view === 'title' ? 0.5 : 0.355) : view === 'title' ? 0.5 : 0.45;
    if (showing && input.rect) { fx = (input.rect.x + input.rect.w / 2) / this.w; fy = (input.rect.y + input.rect.h / 2) / this.h; }
    const jumpy = game.jumpT !== null || this.landT !== null;
    this.director.update(cut ? 0 : realDt * (game.timeScale < 1 ? 0.6 : 1), jumpy ? 8 : view === 'underwater' ? 4.2 : 2.6, this.w, this.h, fx, fy, showing || cut);
    const cam = this.camera; const up = cam.position.y > 0;
    if (up !== this.above) { this.above = up; this.hooks.surface(up); if (up && !showing) this.post.fx.uDrops.value = Math.max(this.post.fx.uDrops.value, 0.75); }

    this.tackle(realDt, dt, game, view, fighting);
    this.vfx.update(fxDt, fighting && this.rig ? { fish: this.rig.group.position, size: this.rig.species.body.len, line: this.line.points } : null);
    this.effects(realDt, game, view);
    this.renderScene();
  }

  private renderScene() {
    const cam = this.camera; PIXEL.value = this.gl.domElement.height * cam.projectionMatrix.elements[5]!;
    this.ocean.update(cam.position); this.world.update(cam.position.y);
    this.post.fx.uUnder.value = cam.position.y < waveHeight(cam.position.x, cam.position.z) ? 1 : 0; this.post.fx.uLens.value = cam.position.y - waveHeight(cam.position.x, cam.position.z);
    this.post.render(this.scene, cam);
  }

  private enter(view: View, game: Game) {
    const from = this.view; this.view = view;
    if (view === 'title' || from === 'title') this.pose(0, null, game);
    if (view === 'showcase' || from === 'showcase') { if (from === 'showcase') this.showcase.hide(); this.landT = null; }
    if (view === 'surface') { this.anchor = 0; this.flee = 0; if (from === 'underwater') this.director.move(0.9); }
    if (from === 'title' && view !== 'surface') this.world.anchor(this.anchor);
  }

  // 목표 카메라 자세. 바로 잘라야 하면 true.
  private pose(dt: number, input: FrameInput | null, game?: Game): boolean {
    const g = this.director.goal; const t = G.uTime.value; const view = input?.view ?? this.view; const sway = this.spot.scene.waveAmp; g.zoom = 1; g.roll = 0;
    if (view === 'showcase') {
      const r = input?.rect ?? { x: 0, y: 0, w: this.w, h: this.h }; const fov = (this.camera.fov * Math.PI) / 180;
      g.pos.set(0, TANK_Y + 0.25, this.showcase.distance(fov, r.w, r.h, this.h) - 6); g.look.set(0, TANK_Y, -6); this.showcase.update(dt, V(0, TANK_Y, -6));
      this.director.move(0); return true;
    }
    if (view === 'title') {
      g.pos.set(Math.sin(t * 0.07) * 0.7, 2.7 + Math.sin(t * 0.4) * 0.05 * sway, 5.6); g.look.set(Math.sin(t * 0.05) * 2.4, 2.1, -20); g.roll = Math.sin(t * 0.5) * 0.008 * sway;
      this.director.move(0); return true;
    }
    if (view === 'surface') {
      const near = game && (game.mode === 'waiting' || game.mode === 'bite'); const flown = near ? smooth(0, 1, 1 - game.flyLeft / 1.1) : 0;
      const z = lerp(6, this.land.z + 6.4, flown); const boat = this.spot.scene.platform === 'boat' ? waveHeight(0, 4) * 0.5 * (1 - flown) : 0;
      g.pos.set(this.land.x * 0.5 * flown, lerp(3.05, 2.05, flown) + boat + Math.sin(t * 0.9) * 0.02, z); g.look.set(this.land.x * flown, lerp(0.95, 0.35, flown), lerp(-14, this.land.z, flown));
      g.roll = Math.sin(t * 0.7) * 0.007 * sway;
      if (game?.mode === 'bite') { g.zoom = 1.14; }
      return false;
    }
    // 물속: 물고기를 따라가되 조금 늦게, 도약·어획 때는 물 위로 떠오른다
    const L = this.rig?.species.body.len ?? 2; const p = this.pos; const j = game?.jumpT ?? null;
    if (this.landT !== null) { g.pos.set(0, lerp(DEPTH, 1.15 + L * 0.09, smooth(0.05, 0.42, this.landT)), this.anchor); g.look.set(p.x * 0.7, lerp(p.y, Math.max(p.y, 0.5), 0.8), this.anchor + p.z); return false; }
    if (j !== null && j > 0.05 && j < 0.9) { g.pos.set(p.x * 0.18, 0.62 + this.depth * 0.045, this.anchor + 0.4); g.look.set(p.x * 0.72, Math.max(0.25, p.y * 0.72 + 0.35), this.anchor + p.z); g.roll = -p.x * 0.012; return false; }
    g.pos.set(p.x * 0.2 + Math.sin(t * 0.6) * 0.07, DEPTH + 0.12 + Math.sin(t * 0.8) * 0.06, this.anchor);
    g.look.set(p.x * 0.46, lerp(DEPTH, p.y, 0.55), this.anchor + p.z);
    g.roll = (this.fury * Math.sin(t * 5) * 0.035) - p.x * 0.008;
    const zoom = this.vfx.active ? 0.22 : game && game.timeScale < 1 ? 0.34 : 0; g.zoom = 1 + zoom;
    return false;
  }

  // ── 수중 전투 ──
  private span() { return 2 * Math.tan((this.camera.fov * this.director.goal.zoom * Math.PI) / 360) * Math.min(this.camera.aspect, 0.85); }

  private fight(dt: number, game: Game) {
    const rig = this.rig!; const f = game.fish!; const b = rig.species.body; const long = b.plan === 'dragon' || b.plan === 'eel'; const L = b.len * (b.plan === 'ray' ? 1.15 : long ? 0.72 : 1); const t = G.uTime.value; const W = this.span();
    if (f.hp < this.hp - 0.5 * f.maxHp * 0.02) this.hit = Math.max(this.hit, 0.8);
    this.hp = f.hp;
    // 거리 → 화면에서 차지하는 폭. 가까울수록 화면을 꽉 채운다.
    const k = clamp(game.distance / Math.max(8, game.castDistance), 0, 1.2) ** 0.8; const far = Math.min(L / (W * 0.36), 16); const near = Math.min(Math.max(L / (W * 0.95), 2.3), far * 0.5);
    this.depth = damp(this.depth, lerp(near, far, k), 2.4, dt); const D = this.depth; const reachX = D * W * 0.38; const headIn = D * W * 0.43 - b.len * 0.37; // 머리(입과 줄)는 늘 화면 안에 남긴다
    const frozen = game.freezeLeft > 0 && !this.pending; const held = game.held; const dead = game.exhausted; const frenzy = game.frenzy; const dash = game.counterLeft > 0; const j = game.jumpT;
    if (f.dir) this.aim = f.dir;
    let wantYaw: number; let freq = 1; let amp = 0.9; let pitch = 0; let roll = 0;

    if (j !== null) {
      if (!this.jumping) { this.jumping = true; this.jumpFrom.copy(this.pos); this.jumpDir = this.pos.x > 0 ? -1 : 1; }
      const s = this.jumpDir; const R = reachX * 0.95; const H = 0.5 + D * 0.24 + L * 0.06; this.aim = s;
      if (j < 0.2) { const u = ease(j / 0.2) * 0.5 + (j / 0.2) * 0.5; this.pos.set(lerp(this.jumpFrom.x, -s * R, u), lerp(this.jumpFrom.y, 0.05, u * u), -D); pitch = 1.1; } else if (j < 0.8) { const u = (j - 0.2) / 0.6; this.pos.set(lerp(-s * R, s * R, u), H * 4 * u * (1 - u), -D); pitch = lerp(1.1, -1.15, u); roll = f.def.grade === 'common' ? Math.sin(u * 6.28) * 0.7 : ease(clamp((u - 0.2) / 0.55, 0, 1)) * Math.PI * 2; if (!this.breached) { this.breached = true; this.splashAt(this.pos.x, this.anchor - D, 1.5); } } else { const u = (j - 0.8) / 0.2; this.pos.set(lerp(s * R, s * R * 0.7, u), lerp(0, DEPTH - 0.6, u), -D); pitch = lerp(-1.15, -0.2, u); }
      freq = 2.4; amp = 1.5; this.roll = roll; this.pitch = damp(this.pitch, pitch, 16, dt); wantYaw = s > 0 ? -0.05 : -Math.PI + 0.05;
      if (j > 0.2 && j < 0.8 && this.rng() < dt * 60) this.vfx.puff({ kind: 'drop', n: 3, at: this.pos.clone().setZ(this.anchor - D), color: '#e6f8ff', size: [0.03, 0.085], life: [0.5, 0.9], speed: [0.2, 1.4], gravity: 9, drag: 0.4, spread: L * 0.35 });
    } else {
      if (this.jumping) { this.jumping = false; this.breached = false; }
      const burst = frenzy ? 1.3 : dash ? 1.2 : 1; const drift = Math.sin(t * 0.55) * 0.35;
      const tx = held ? this.pos.x : dead ? 0 : f.dir ? f.dir * reachX * burst : drift * reachX;
      this.pos.x = damp(this.pos.x, held ? tx : Math.min(tx * this.aim, headIn) * this.aim, dash || frenzy ? 3.4 : f.dir ? 1.7 : 1.2, dt);
      this.pos.y = damp(this.pos.y, DEPTH + (dead ? 0.35 : f.dir ? Math.sin(t * 2.3) * 0.32 : Math.sin(t * 1.1) * 0.22), 3, dt); this.pos.z = -D;
      const tilt = (f.dir ? 0.12 : 0.42 + (game.input.reel ? 0.3 : 0)) + (long ? 0.3 : 0); wantYaw = -Math.PI / 2 + this.aim * (Math.PI / 2 - tilt);
      freq = frozen ? 0 : dead ? 0.35 : held ? 0.2 : frenzy ? 2.8 : f.dir ? 1.9 : 1.05 + (game.input.reel ? 0.35 : 0); amp = dead ? 0.6 : held ? 0.4 : frenzy ? 1.4 : f.dir ? 1.25 : 0.85;
      pitch = dead ? 0.18 : clamp((this.pos.y - DEPTH) * 0.3, -0.3, 0.3) + (f.dir ? Math.sin(t * 3.1) * 0.12 : 0); roll = dead ? 1.15 + Math.sin(t * 0.9) * 0.12 : held && !frozen ? 0.7 + Math.sin(t * 26) * 0.05 : 0;
      this.pitch = damp(this.pitch, pitch, 5, dt); this.roll = damp(this.roll % (Math.PI * 2), roll, 5, dt);
      if (frenzy && this.rng() < dt * 26) this.vfx.puff({ kind: 'spark', n: 2, at: this.pos.clone().setZ(this.anchor - D), color: '#ff4a3a', size: [0.06, 0.2], life: [0.3, 0.8], speed: [0.5, 2.4], spread: L * 0.3, drag: 2 });
      if ((f.dir || frenzy) && this.rng() < dt * 16) this.vfx.puff({ kind: 'bubble', n: 1, at: this.pos.clone().setZ(this.anchor - D), color: '#e6fbff', size: [0.03, 0.12], life: [0.7, 1.6], speed: [0.1, 0.7], spread: L * 0.2, gravity: -1.8, drag: 1.6 });
    }
    const before = this.yaw; this.yaw = frozen ? this.yaw : damp(this.yaw, wantYaw, j !== null ? 12 : dash || frenzy ? 7 : 4, dt); const turn = dt > 0 ? clamp(((this.yaw - before) / dt) * -0.16, -0.85, 0.85) : 0;
    this.freeze = damp(this.freeze, frozen ? 1 : 0, frozen ? 9 : 14, dt); if (rig.uniforms.uFreeze.value > 0.6 && !frozen && game.freezeLeft <= 0) { this.vfx.shatter(rig.group.position, L); this.freeze = 0; }
    this.fury = damp(this.fury, frenzy ? 1 : game.warnLeft > 0 ? 0.45 : 0, 7, dt);
    const u = rig.uniforms; u.uFreeze.value = this.freeze; u.uFrenzy.value = this.fury; u.uDead.value = dead ? 1 : 0;
    u.uJaw.value = damp(u.uJaw.value, dead ? 0.45 : frenzy || j !== null ? 0.6 + 0.3 * Math.sin(t * 15) : 0.16 + 0.12 * Math.sin(t * 2.4), 12, dt); u.uPuff.value = damp(u.uPuff.value, frenzy ? 1 : f.dir ? 0.35 : 0, 6, dt);
    this.place(dt, freq, amp, frozen ? 0 : turn);
  }

  private place(dt: number, freq: number, amp: number, turn: number) {
    const rig = this.rig!; const ray = rig.species.body.plan === 'ray' ? 0.5 : 0;
    rig.group.position.set(this.pos.x, this.pos.y, this.anchor + this.pos.z); rig.group.rotation.set(this.roll + ray, this.yaw, this.pitch, 'YZX');
    rig.uniforms.uHit.value = this.hit * 0.8; rig.swim(dt, { freq, amp, turn });
  }

  // 놓친 물고기는 어둠 속으로 달아난다
  private escape(dt: number) {
    this.flee += dt; const s = this.aim; this.freeze = this.fury = 0; const u = this.rig!.uniforms; u.uFreeze.value = 0; u.uFrenzy.value = 0; u.uDead.value = 0;
    this.pos.x += s * dt * 3.2 * Math.min(1, this.flee * 2); this.pos.z -= dt * 7 * Math.min(1, this.flee * 1.5); this.pos.y -= dt * 0.7;
    this.yaw = damp(this.yaw, -Math.PI / 2 + s * (Math.PI / 2 + 0.75), 5, dt); this.pitch = damp(this.pitch, -0.15, 4, dt); this.roll = damp(this.roll, 0, 6, dt); this.place(dt, 2.6, 1.3, 0);
  }

  // 어획: 줄에 이끌려 수면을 뚫고 올라온다
  private landing(dt: number) {
    const rig = this.rig!; const L = rig.species.body.len; const long = rig.species.body.plan === 'dragon' || rig.species.body.plan === 'eel'; const t = (this.landT! += dt); const D = clamp(L / (this.span() * (long ? 1 : 0.8)), 3.2, 12);
    const top = 0.55 + L * (long ? 0.3 : 0.24) + D * 0.06; const u = clamp(t / 0.95, 0, 1); const k = 1 - (1 - u) ** 2.4;
    this.pos.set(lerp(this.landFrom.x, 0, smooth(0, 0.5, t)), lerp(this.landFrom.y, top, k) + Math.sin(t * 9) * 0.05, lerp(this.landFrom.z, -D, smooth(0, 0.6, t))); this.depth = D;
    if (!this.landed && this.pos.y > -0.1) { this.landed = true; this.splashAt(this.pos.x, this.anchor + this.pos.z, 3 + Math.min(1, L * 0.12)); this.flash('#ffffff', 0.75); this.director.shake(0.7); this.post.fx.uDrops.value = 1; }
    this.yaw = damp(this.yaw, -0.35 + Math.sin(t * 5) * 0.2, 7, dt); this.pitch = damp(this.pitch, long ? 0.75 : 0.95, 7, dt); this.roll = damp(this.roll, Math.sin(t * 7) * 0.25, 7, dt);
    this.freeze = this.fury = 0; const un = rig.uniforms; un.uFreeze.value = 0; un.uFrenzy.value = 0; un.uDead.value = 0; un.uJaw.value = 0.5 + 0.2 * Math.sin(t * 12); this.place(dt, 1.7, 1.15, 0);
    if (this.landed && this.rng() < dt * 70) this.vfx.puff({ kind: 'drop', n: 3, at: rig.group.position, color: '#e6f8ff', size: [0.03, 0.09], life: [0.5, 1], speed: [0.1, 1], gravity: 9, drag: 0.4, spread: L * 0.35 });
  }

  // 타이틀 바다에서 이따금 물고기가 뛰어오른다
  private leap(dt: number, on: boolean) {
    if (!on) { if (this.leaper) this.leaper.group.visible = false; this.leaper = null; this.leapT = -2; return; }
    const was = this.leapT; this.leapT += dt; const T = 1.5;
    if (was < 0 && this.leapT >= 0) {
      const pool = FISH.filter((f) => f.spotId === this.spot.id); if (this.leaper) this.leaper.group.visible = false;
      this.leaper = this.fishRig(pool[Math.floor(this.rng() * pool.length)]!); this.leaper.group.visible = true; const u = this.leaper.uniforms; u.uFreeze.value = u.uFrenzy.value = u.uDead.value = u.uHit.value = 0; u.uJaw.value = 0.4;
      this.leapAt.set(lerp(-1.6, 1.6, this.rng()), this.rng() < 0.5 ? 1 : -1, -7 - this.leaper.species.body.len * 1.4); this.splashAt(this.leapAt.x - this.leapAt.y * 1.6, this.leapAt.z, 1.3);
    }
    const r = this.leaper; if (!r || this.leapT < 0) return;
    const u = this.leapT / T; const s = this.leapAt.y; const L = r.species.body.len; r.group.position.set(this.leapAt.x + s * lerp(-1.7, 1.7, u), 4 * (1.5 + L * 0.16) * u * (1 - u) - 0.1, this.leapAt.z);
    r.group.rotation.set(Math.sin(u * 6.28) * 0.6, s > 0 ? -0.1 : -Math.PI + 0.1, lerp(1.05, -1.1, u), 'YZX'); r.swim(dt, { freq: 2, amp: 1.3 });
    if (u >= 1) { this.splashAt(r.group.position.x, r.group.position.z, 2.2); r.group.visible = false; this.leaper = null; this.leapT = -(4 + this.rng() * 4); }
  }

  // ── 낚싯대·찌·줄 ──
  private tackle(realDt: number, dt: number, game: Game, view: View, fighting: boolean) {
    const surface = view === 'surface'; const cam = this.camera; const above = cam.position.y > 0.15; const g = this.rod.group; const wide = clamp((cam.aspect - 0.6) / 1.2, 0, 1); const m = game.mode; const t = G.uTime.value;
    g.visible = above && view !== 'title' && view !== 'showcase';
    // 휘두르기: 당겼다가(감기) 앞으로 후려친다
    this.wind = damp(this.wind, m === 'casting' ? 1 : 0, 7, realDt); this.swingT += dt; const w = this.swingT; const whip = w < 0.62 ? (w < 0.16 ? lerp(0, 1, ease(w / 0.16)) : w < 0.3 ? lerp(1, -0.55, ease((w - 0.16) / 0.14)) : lerp(-0.55, 0, ease((w - 0.3) / 0.32))) : 0;
    const lift = fighting ? 0.42 : m === 'bite' ? 0.1 : 0; const p = 0.36 + this.wind * (0.3 + Math.sin(t * 5.7) * 0.05) + whip * 0.95 + lift; const z = cam.fov < 40 ? 0.7 : 1;
    g.position.set(lerp(0.34, 0.95, wide) * z, -1.0 + Math.sin(t * 1.3) * 0.012 + whip * 0.12, -1.0); g.rotation.set(p, lerp(0.02, 0.1, wide) - whip * 0.35 - this.wind * 0.12, 0, 'YXZ'); g.updateMatrixWorld(true);
    const pull = fighting ? (0.45 + game.tension / 100) * 1.0 : m === 'bite' ? 0.35 + 0.25 * Math.sin(t * 22) : w < 0.62 ? -whip * 1.1 : m === 'waiting' ? 0.06 : 0.03;
    this.rod.update(realDt, fighting ? clamp(this.pos.x * 0.12, -0.4, 0.4) : 0, -pull, game.input.reel ? 1 : 0); this.rod.tip(this.tip);

    // 찌: 끝에 매달림 → 포물선 비행 → 착수 후 물결을 탄다
    const u = this.ocean.uniforms.uShadow.value; let slack = 0.05; let tension = game.tension; u.w = damp(u.w, 0, 4, realDt); const flyT = 1 - game.flyLeft / 1.1; const b = this.bobber.group; let show = surface;
    if (surface && (m === 'waiting' || m === 'bite')) {
      if (flyT < 0.24) { this.launch.copy(this.tip); this.bob.copy(this.tip); this.bob.y -= 0.35; } else if (flyT < 1) { const k = (flyT - 0.24) / 0.76; this.bob.lerpVectors(this.launch, this.land, k); this.bob.y = lerp(this.launch.y - 0.35, 0, k) + Math.sin(k * Math.PI) * 3.4; b.rotation.set(k * 9, 0, k * 2); slack = 0.02; } else {
        const y = waveHeight(this.land.x, this.land.z); const bite = m === 'bite'; const nib = game.nibbling && !bite;
        const want = bite ? -0.42 - 0.34 * Math.abs(Math.sin(t * 9)) : nib ? -0.16 * Math.max(0, Math.sin(t * 13)) : 0; this.dip = damp(this.dip, want, bite ? 22 : 12, dt);
        this.bob.set(this.land.x + (bite ? Math.sin(t * 7) * 0.16 : 0), y + this.dip + 0.05, this.land.z); b.rotation.set(Math.sin(t * 1.4) * 0.12, 0, Math.cos(t * 1.1) * 0.13 + (bite ? Math.sin(t * 17) * 0.2 : 0));
        if (bite && (this.ringIn -= dt) <= 0) { this.ringIn = 0.26; this.ocean.ring(this.bob.x, this.bob.z, 0.9); this.vfx.puff({ kind: 'drop', n: 9, at: V(this.bob.x, 0.05, this.bob.z), color: '#e6f8ff', size: [0.02, 0.05], life: [0.35, 0.6], speed: [1, 2.6], up: 1.3, cone: 0.9, gravity: 9.8, drag: 0.3 }); }
        // 입질이 가까우면 물 밑 그림자가 다가온다
        const close = game.nextFish ? smooth(2.6, 0, bite ? 0 : game.biteIn) : 0; const a = t * 0.8; const rad = lerp(4, 0.35, close); u.set(this.land.x + Math.cos(a) * rad, this.land.z + Math.sin(a) * rad * 0.6, a + 1.75, Math.max(u.w, close * 0.75)); this.ocean.uniforms.uShadowLen.value = (game.nextFish?.body.len ?? 2) * 0.62; slack = 0.1; tension = bite ? 70 : 12;
      }
    } else if (surface) { this.bob.copy(this.tip); this.bob.y -= 0.55; this.bob.x += Math.sin(t * 1.7) * 0.05; b.rotation.set(Math.sin(t * 1.9) * 0.1, 0, 0); tension = 40; if (m === 'failed') show = false; }
    b.visible = show; b.position.copy(this.bob); b.scale.setScalar(m === 'waiting' || m === 'bite' ? lerp(0.5, 1.15, smooth(0.24, 1, flyT)) : 0.5);
    const c = this.line.ribbon.mesh;
    if (fighting && this.rig && !this.flee) {
      this.rig.mouth(this.mouth); const from = above ? this.tip : V(0.25 + cam.position.x, 0.1, this.anchor - 1.1); this.line.update(from, this.mouth, this.landT !== null ? 60 : Math.max(tension, 22), t, above ? 0.02 : 0.05); c.visible = true;
    } else if (show && surface) { this.line.update(this.tip, V(this.bob.x, this.bob.y + 0.1, this.bob.z), tension, t, slack); c.visible = true; } else c.visible = false;
  }

  // 폭풍 어장의 번개 섬광
  private storm(dt: number) {
    const s = G.uSky.value; if (!this.spot.scene.storm) { s.z = 0; return; }
    this.boltIn -= dt; this.boltT += dt; if (this.boltIn <= 0) { this.boltIn = 5 + this.rng() * 6; this.boltT = 0; const a = lerp(-0.7, 0.7, this.rng()); G.uBoltDir.value.set(Math.sin(a), 0.22, -Math.cos(a)).normalize(); this.hooks.thunder(); }
    const t = this.boltT; s.z = (Math.exp(-t * 9) + (t > 0.16 ? Math.exp(-(t - 0.16) * 6) * 0.8 : 0)) * 0.6;
  }

  private effects(dt: number, game: Game, view: View) {
    const fx = this.post.fx; const live = view === 'underwater' && game.mode === 'reeling'; const ice = this.ocean.uniforms.uIce.value; this.hit = damp(this.hit, 0, 9, dt);
    fx.uFlash.value = damp(fx.uFlash.value, 0, 8, dt); fx.uDrops.value = view === 'showcase' ? 0 : Math.max(0, fx.uDrops.value - dt * (this.above ? 0.36 : 1.5));
    fx.uDanger.value = damp(fx.uDanger.value, live ? Math.max(smooth(82, 100, game.tension), game.frenzy ? 0.55 : game.warnLeft > 0 ? 0.35 : 0) * (0.75 + 0.25 * Math.sin(G.uTime.value * 9)) : 0, 8, dt);
    const cold = live && game.freezeLeft > 0 && !this.pending ? 1 : 0; fx.uFrost.value = damp(fx.uFrost.value, cold * 0.72, cold ? 6 : 3, dt); fx.uShift.value = damp(fx.uShift.value, game.timeScale < 1 ? 0.3 : this.hit * 0.3, 9, dt);
    ice.w = damp(ice.w, cold, cold ? 7 : 2.4, dt); if (cold) { ice.x = this.pos.x; ice.y = this.anchor + this.pos.z; ice.z = damp(ice.z, 7, 2.5, dt); } else if (ice.w < 0.02) ice.z = 0.5;
  }
}
