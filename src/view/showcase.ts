// 수족관 쇼케이스(결과·도감 상세)와 목록용 미리보기 그림.
import { Group, PerspectiveCamera, Scene, Vector3 } from 'three';
import type { WebGLRenderer } from 'three';
import type { Species } from '../core/fish';
import { spotById } from '../core/spots';
import { damp } from './camera-director';
import { FishRig } from './fish-rig';
import { Ocean } from './ocean';
import { Post } from './post';
import { G, applySpot } from './shared';
import { PIXEL } from './world';

export const TANK_Y = -4.2;
const SPAN = 3; // 어떤 물고기든 수조 안에서는 이 길이로 맞춘다

export class Showcase {
  readonly group = new Group();
  private readonly rigs = new Map<string, FishRig>();
  private rig: FishRig | null = null;
  private yaw = 0.5; private vel = 0; private idle = 0; private dragging = false;
  species: Species | null = null;

  show(species: Species, known = true) {
    if (this.rig) this.rig.group.visible = false;
    let r = this.rigs.get(species.id);
    if (!r) { r = new FishRig(species); this.rigs.set(species.id, r); this.group.add(r.group); r.uniforms.uShow.value = 1; }
    this.rig = r; r.uniforms.uSil.value = known ? 0 : 1; r.group.visible = true; r.group.scale.setScalar(SPAN / this.reach(species));
    this.species = species; this.yaw = -0.35; this.vel = 0; this.idle = 9; this.dragging = false;
  }

  hide() { if (this.rig) this.rig.group.visible = false; this.rig = null; this.species = null; }

  // 꼬리·주둥이창·날개까지 넣은 실제 너비
  private reach({ body: b }: Species) { return b.len * Math.max(b.plan === 'ray' ? 1.3 : 1.2, b.extras.includes('bill') ? 1.45 : 0) * (b.height > 0.45 ? 1.25 : 1); }

  drag(dx: number) { this.dragging = true; this.vel = dx * 0.012; this.yaw += this.vel; this.idle = 0; }
  release() { this.dragging = false; }
  get angle() { return this.yaw; }

  // rect 안에 물고기가 꽉 차 보이는 카메라 거리
  distance(fovRad: number, rectW: number, rectH: number, h: number) {
    const k = 2 * Math.tan(fovRad / 2); return Math.max((SPAN * 1.12 * h) / (k * rectW), (SPAN * 0.72 * h) / (k * rectH));
  }

  update(dt: number, at: Vector3) {
    const r = this.rig; if (!r) return;
    this.idle += dt;
    if (!this.dragging) { this.vel = damp(this.vel, 0, 3, dt); this.yaw += this.vel * dt * 40 + dt * 0.42 * Math.min(1, this.idle * 0.6); }
    const c = r.middle * r.group.scale.x; r.group.position.copy(at); r.group.position.x -= Math.cos(this.yaw) * c; r.group.position.z += Math.sin(this.yaw) * c; r.group.position.y += Math.sin(G.uTime.value * 1.1) * 0.07;
    r.group.rotation.set(r.species.body.plan === 'ray' ? 0.42 : 0.06, this.yaw, 0, 'YXZ');
    r.uniforms.uJaw.value = 0.12 + 0.1 * Math.sin(G.uTime.value * 1.7);
    r.swim(dt, { freq: 0.75, amp: 0.8 });
  }
}

// 도감 칸에 들어갈 정지 그림. 메인 캔버스 구석에 그린 뒤 곧바로 2D 캔버스로 옮긴다(같은 프레임에 본 장면이 다시 덮는다).
export class Thumbs {
  private readonly post: Post; private readonly scene = new Scene(); readonly cam = new PerspectiveCamera(24, 1.6, 0.1, 1600); private readonly ocean = new Ocean();
  constructor(private readonly gl: WebGLRenderer) { this.post = new Post(gl); this.post.fx.uVig.value = 0.35; this.scene.add(this.ocean.group); this.ocean.group.children[1]!.visible = false; }

  draw(species: Species, known: boolean, out: HTMLCanvasElement) {
    applySpot(spotById(species.spotId)!);
    const rig = new FishRig(species); const { body: b } = species; const time = G.uTime.value; G.uTime.value = 5;
    rig.uniforms.uShow.value = 1; rig.uniforms.uSil.value = known ? 0 : 1; rig.uniforms.uJaw.value = 0.12;
    for (let i = 0; i < 40; i++) rig.swim(1 / 30, { amp: 0.75 });
    const span = b.len * Math.max(b.plan === 'ray' ? 1.35 : 1.22, b.extras.includes('bill') ? 1.5 : 0, (b.height + 0.42) * 1.6 * (b.plan === 'eel' || b.plan === 'dragon' ? 0 : 1));
    const d = span / (2 * Math.tan((12 * Math.PI) / 180) * 1.6);
    rig.group.position.set(-Math.cos(0.42) * rig.middle, -5, -d); rig.group.rotation.set(b.plan === 'ray' ? 0.75 : 0.1, -0.42, 0, 'YXZ');
    this.cam.position.set(0, -5, 0); this.cam.rotation.set(0, 0, 0); this.cam.fov = 24; this.scene.add(rig.group);
    this.shoot(this.scene, true, out); this.scene.remove(rig.group); rig.dispose(); G.uTime.value = time;
  }

  // this.cam으로 본 장면을 out에 옮겨 그린다
  shoot(scene: Scene, under: boolean, out: HTMLCanvasElement) {
    const src = this.gl.domElement; const k = Math.min(1, src.width / out.width, src.height / out.height); const w = Math.round(out.width * k); const h = Math.round(out.height * k); const { fx } = this.post;
    this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.cam.updateMatrixWorld(); PIXEL.value = h * this.cam.projectionMatrix.elements[5]!;
    fx.uUnder.value = under ? 1 : 0; fx.uLens.value = under ? -5 : 5; this.post.resize(w, h, 4);
    const pr = this.gl.getPixelRatio(); this.gl.setViewport(0, 0, w / pr, h / pr); this.post.render(scene, this.cam);
    out.getContext('2d')!.drawImage(src, 0, src.height - h, w, h, 0, 0, out.width, out.height);
    this.gl.setViewport(0, 0, src.width / pr, src.height / pr);
  }
}
