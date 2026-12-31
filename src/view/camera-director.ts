// 카메라 연출. 매 프레임 정해지는 목표 자세를 부드럽게 따라가고, 잠수처럼 큰 전환은 정해진 시간 동안 이어 붙인다.
import { PerspectiveCamera, Vector3 } from 'three';
import { clamp, lerp } from '../core/rng';

export const damp = (a: number, b: number, rate: number, dt: number) => b + (a - b) * Math.exp(-rate * dt);
export const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
export const fovFor = (aspect: number) => lerp(62, 46, clamp((aspect - 0.6) / 0.9, 0, 1));

export interface Pose { pos: Vector3; look: Vector3; roll: number; zoom: number }
export const pose = (): Pose => ({ pos: new Vector3(0, 3, 6), look: new Vector3(0, 1, -14), roll: 0, zoom: 1 });

export class CameraDirector {
  readonly camera = new PerspectiveCamera(60, 1, 0.05, 1600);
  readonly goal = pose();
  private readonly cur = pose();
  private readonly from = pose();
  private t = 1; private dur = 1;
  private shakeV = 0; private punchV = 0; private time = 0;
  private readonly focus = { x: 0.5, y: 0.5 };
  private readonly eye = new Vector3();

  // 지금 자세에서 목표까지 dur초 동안 이동한다. 0이면 바로 자른다.
  move(dur: number) {
    if (dur <= 0) { this.t = 1; this.copy(this.cur, this.goal); return; }
    this.copy(this.from, this.cur); this.t = 0; this.dur = dur;
  }
  get moving() { return this.t < 1; }
  shake(v: number) { this.shakeV = Math.min(1.2, Math.max(this.shakeV, v)); }
  punch(v: number) { this.punchV = v; }

  private copy(a: Pose, b: Pose) { a.pos.copy(b.pos); a.look.copy(b.look); a.roll = b.roll; a.zoom = b.zoom; }

  // focus: 피사체가 놓일 화면 위치(0~1). HUD가 덮는 쪽을 피해 구도를 옮긴다.
  update(dt: number, rate: number, w: number, h: number, fx: number, fy: number, cut: boolean) {
    const c = this.cur; const g = this.goal; this.time += dt;
    if (this.t < 1) {
      this.t = Math.min(1, this.t + dt / this.dur); const k = ease(this.t);
      c.pos.lerpVectors(this.from.pos, g.pos, k); c.look.lerpVectors(this.from.look, g.look, k); c.roll = lerp(this.from.roll, g.roll, k); c.zoom = lerp(this.from.zoom, g.zoom, k);
    } else {
      const k = 1 - Math.exp(-rate * dt);
      c.pos.lerp(g.pos, k); c.look.lerp(g.look, k); c.roll = lerp(c.roll, g.roll, k); c.zoom = lerp(c.zoom, g.zoom, k);
    }
    this.focus.x = cut ? fx : damp(this.focus.x, fx, 6, dt); this.focus.y = cut ? fy : damp(this.focus.y, fy, 6, dt);
    this.shakeV = damp(this.shakeV, 0, 4.5, dt); this.punchV = damp(this.punchV, 0, 7, dt);
    const s = this.shakeV * this.shakeV * 0.5; const t = this.time * 31; const cam = this.camera;
    this.eye.set(Math.sin(t) + Math.sin(t * 1.7 + 2), Math.sin(t * 1.3 + 1) + Math.sin(t * 2.1), 0).multiplyScalar(s * 0.5);
    cam.position.copy(c.pos).add(this.eye);
    cam.up.set(0, 1, 0);
    cam.lookAt(this.eye.multiplyScalar(-0.6).add(c.look));
    cam.rotateZ(c.roll + s * 0.12 * Math.sin(t * 0.9));
    cam.aspect = w / h;
    cam.fov = fovFor(cam.aspect) / c.zoom * (1 - this.punchV * 0.16);
    cam.setViewOffset(w, h, w * (0.5 - this.focus.x), h * (0.5 - this.focus.y), w, h);
    cam.updateMatrixWorld(true);
  }
}
