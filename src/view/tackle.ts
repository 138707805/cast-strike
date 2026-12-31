// 낚싯대·찌·낚싯줄. 낚싯대는 카메라에 붙어 1인칭으로 보이고, 줄과 번개는 같은 띠(Ribbon)로 그린다.
import { AdditiveBlending, BufferAttribute, BufferGeometry, CatmullRomCurve3, Color, DoubleSide, DynamicDrawUsage, Group, Mesh, NormalBlending, ShaderMaterial, Vector2, Vector3 } from 'three';
import { clamp } from '../core/rng';
import { COMMON_GLSL, G } from './shared';
import { PropBuilder, propMaterial } from './props';

const LEN = 3.7;
const v = (x: number, y: number, z: number) => new Vector3(x, y, z);

function rodGeometry(): BufferGeometry {
  const b = new PropBuilder();
  const cork = new Color('#c99a63'); const dark = new Color('#12181f'); const cyan = new Color('#28d3f2'); const gold = new Color('#e9b53a'); const steel = new Color('#9fb2c4'); const carbon = new Color('#1d2c3c');
  const band = (z: number, r: number, h: number, c: Color, n = 14) => b.tube([v(0, 0, z + h), v(0, 0, z + h * 0.98), v(0, 0, z - h * 0.98), v(0, 0, z - h)], [r * 0.8, r, r, r * 0.8], n, (_, o) => o.copy(c));
  // 손잡이: 코르크 → 릴 시트 → 앞손잡이 → 로드
  b.tube([v(0, 0, 0.62), v(0, 0, 0.6), v(0, 0, 0.3), v(0, 0, 0.14)], [0.02, 0.048, 0.043, 0.036], 14, (t, o) => o.copy(t < 0.2 ? dark : cork));
  band(0.13, 0.043, 0.02, gold); b.tube([v(0, 0, 0.11), v(0, 0, -0.18)], [0.033, 0.033], 14, (_, o) => o.copy(dark)); band(-0.19, 0.041, 0.018, cyan);
  b.tube([v(0, 0, -0.2), v(0, 0, -0.32), v(0, 0, -0.44)], [0.036, 0.04, 0.026], 14, (_, o) => o.copy(cork)); band(-0.45, 0.029, 0.012, gold);
  const n = 26; const zs = Array.from({ length: n }, (_, i) => -0.45 - (LEN - 0.45) * (i / (n - 1)));
  b.tube(zs.map((z) => v(0, 0, z)), zs.map((_, i) => 0.021 - 0.0165 * (i / (n - 1))), 9, (t, o) => o.copy(t < 0.06 ? cyan : t > 0.93 ? gold : carbon).lerp(cyan, t > 0.06 && t < 0.93 ? 0.12 : 0));
  // 가이드 링. 줄은 로드 아래쪽을 지난다.
  for (const [z, r] of [[-0.8, 0.062], [-1.3, 0.05], [-1.8, 0.041], [-2.25, 0.034], [-2.7, 0.028], [-3.1, 0.023], [-3.45, 0.019], [-LEN + 0.01, 0.015]] as const) {
    const y = -r - 0.026; const ring = Array.from({ length: 15 }, (_, i) => { const a = (i / 14) * Math.PI * 2; return v(Math.cos(a) * r, y + Math.sin(a) * r, z); });
    b.tube(ring, ring.map(() => r * 0.13 + 0.0022), 6, (_, o) => o.copy(gold));
    b.tube([v(-0.012, -0.012, z + 0.05), v(-r * 0.8, y, z)], [0.005, 0.004], 5, (_, o) => o.copy(steel)); b.tube([v(0.012, -0.012, z + 0.05), v(r * 0.8, y, z)], [0.005, 0.004], 5, (_, o) => o.copy(steel));
    band(z + 0.05, 0.0245 - 0.0165 * (-z / LEN), 0.02, cyan, 9);
  }
  // 릴 몸통: 다리 + 스풀 + 로터 고리
  b.tube([v(0, -0.03, -0.02), v(0, -0.12, -0.03), v(0, -0.17, -0.03)], [0.022, 0.018, 0.03], 9, (_, o) => o.copy(dark));
  b.tube([v(0, -0.22, 0.12), v(0, -0.22, 0.1), v(0, -0.22, -0.04), v(0, -0.22, -0.06)], [0.03, 0.075, 0.082, 0.05], 18, (t, o) => o.copy(dark).lerp(cyan, t > 0.5 ? 0.5 : 0.05));
  b.tube([v(0, -0.22, -0.06), v(0, -0.22, -0.075), v(0, -0.22, -0.2), v(0, -0.22, -0.215), v(0, -0.22, -0.23)], [0.045, 0.095, 0.074, 0.098, 0.03], 20, (t, o) => o.copy(t > 0.2 && t < 0.62 ? new Color('#e6fbff') : gold));
  return b.build();
}

// 릴 손잡이는 감을 때 돌아야 하므로 따로 만든다
function crankGeometry(): BufferGeometry {
  const b = new PropBuilder(); const steel = new Color('#b9c9d8'); const dark = new Color('#10161d');
  b.tube([v(0, 0, 0), v(-0.09, 0, 0)], [0.018, 0.016], 9, (_, o) => o.copy(steel));
  b.tube([v(-0.085, -0.03, 0), v(-0.09, 0.05, 0), v(-0.095, 0.15, 0)], [0.012, 0.015, 0.011], 7, (_, o) => o.copy(steel));
  b.tube([v(-0.09, 0.15, 0), v(-0.13, 0.15, 0), v(-0.17, 0.15, 0), v(-0.19, 0.15, 0)], [0.012, 0.032, 0.034, 0.012], 12, (_, o) => o.copy(dark));
  return b.build();
}

export class Rod {
  readonly group = new Group();
  private readonly crank: Mesh;
  private readonly bend = { value: new Vector3() };
  private readonly vel = new Vector3();
  private readonly want = new Vector3();
  private spin = 0;

  constructor() {
    const m = propMaterial();
    m.uniforms = { ...m.uniforms, uGloss: { value: 1.1 }, uBend: this.bend };
    // 로드가 끝으로 갈수록 휘고, 화면 앞이라 안개·수중 감쇠를 받지 않는다
    m.vertexShader = `attribute vec3 color, aFx; varying vec3 vC, vN, vW, vF; uniform vec3 uBend;
      void main(){ vec3 q = position; float t = clamp(-q.z/${LEN.toFixed(2)}, 0., 1.); q += uBend*t*t*(1.4 - .4*t); vC = color; vF = aFx; vN = normalize(mat3(modelMatrix)*normal); vec4 w = modelMatrix*vec4(q, 1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`;
    m.fragmentShader = `varying vec3 vC, vN, vW, vF; uniform float uGloss; ${COMMON_GLSL}
      void main(){ vec3 N = normalize(vN); vec3 V = normalize(cameraPosition - vW); vec3 c = lit(vC, N, vec3(vW.x, max(vW.y, .1), vW.z), uGloss); c += skyColor(reflect(-V, N))*(.05 + .5*pow(1. - max(dot(N, V), 0.), 4.)); gl_FragColor = vec4(c, 1.); }`;
    const rod = new Mesh(rodGeometry(), m);
    this.crank = new Mesh(crankGeometry(), m);
    this.crank.position.set(-0.05, -0.22, 0.03);
    rod.frustumCulled = this.crank.frustumCulled = false;
    this.group.add(rod, this.crank);
  }

  // 휨은 용수철처럼 따라온다. want는 로드 기준 끝점이 끌려가는 양.
  update(dt: number, wantX: number, wantY: number, reel: number) {
    this.want.set(wantX, wantY, 0);
    const b = this.bend.value; const h = Math.min(dt, 1 / 30);
    this.vel.addScaledVector(this.want.sub(b), 130 * h).multiplyScalar(Math.exp(-7 * h));
    b.addScaledVector(this.vel, h);
    b.z = (b.x * b.x + b.y * b.y) * 0.16; // 휜 만큼 끝이 뒤로 당겨진다
    this.spin += reel * dt * 13;
    this.crank.rotation.x = this.spin;
  }

  tip(out: Vector3): Vector3 { out.copy(this.bend.value); out.z -= LEN; out.y -= 0.02; return this.group.localToWorld(out); }
}

export class Bobber {
  readonly group = new Group();
  constructor() {
    const b = new PropBuilder(); const red = new Color('#ff3b46'); const white = new Color('#fdfdf6'); const black = new Color('#141a22'); const lime = new Color('#e6ff5c');
    const prof = [[-0.62, 0.006], [-0.5, 0.012], [-0.3, 0.016], [-0.26, 0.05], [-0.18, 0.13], [-0.06, 0.18], [0, 0.187], [0.012, 0.187], [0.09, 0.172], [0.19, 0.11], [0.25, 0.045], [0.27, 0.022]] as const;
    b.tube(prof.map(([y]) => v(0, y, 0)), prof.map(([, r]) => r), 22, (t, o) => { const y = prof[Math.round(t * (prof.length - 1))]![0]; o.copy(y < -0.2 ? black : y < 0.005 ? white : red); });
    b.tube([v(0, 0.27, 0), v(0, 0.44, 0), v(0, 0.445, 0), v(0, 0.56, 0), v(0, 0.565, 0), v(0, 0.72, 0)], [0.017, 0.015, 0.019, 0.019, 0.015, 0.013], 9, (t, o) => o.copy(t < 0.3 ? white : t < 0.7 ? black : lime), (t) => [0, t > 0.7 ? 0.7 : 0, 0]);
    b.tube([0.7, 0.72, 0.77, 0.82, 0.84].map((y) => v(0, y, 0)), [0.01, 0.035, 0.045, 0.034, 0.002], 12, (_, o) => o.copy(lime), () => [0, 0.9, 0]);
    const m = propMaterial(); m.uniforms = { ...m.uniforms, uGloss: { value: 1.2 } };
    this.group.add(new Mesh(b.build(), m));
  }
}

// 카메라를 향하는 띠 여러 가닥을 한 번에 그린다. 굵기는 월드 단위지만 화면에서 1픽셀 밑으로 가늘어지지 않는다.
export class Ribbon {
  readonly mesh: Mesh;
  readonly uniforms = { ...G, uRes: { value: new Vector2(1, 1) }, uCol: { value: new Color('#ffffff') }, uAlpha: { value: 1 }, uCore: { value: 0 }, uMin: { value: 1.3 }, uHead: { value: 1 } };
  private readonly at: BufferAttribute; private readonly next: BufferAttribute; private readonly info: BufferAttribute;
  private n = 0; private i = 0;

  constructor(private readonly max: number, additive: boolean) {
    const g = new BufferGeometry(); const attr = (k: number) => new BufferAttribute(new Float32Array(max * 2 * k), k).setUsage(DynamicDrawUsage) as BufferAttribute;
    this.at = attr(3); this.next = attr(3); this.info = attr(3); // 옆(±1), 굵기, 진행도
    g.setAttribute('position', this.at); g.setAttribute('aNext', this.next); g.setAttribute('aInfo', this.info);
    g.setIndex(new BufferAttribute(new Uint16Array(max * 6), 1));
    this.mesh = new Mesh(g, new ShaderMaterial({
      uniforms: this.uniforms, transparent: true, depthWrite: false, side: DoubleSide, blending: additive ? AdditiveBlending : NormalBlending,
      vertexShader: `attribute vec3 aNext, aInfo; uniform vec2 uRes; uniform float uMin; varying vec2 vUv; varying float vThin; varying vec3 vW;
      void main(){
        vec4 a = projectionMatrix*viewMatrix*vec4(position, 1.), b = projectionMatrix*viewMatrix*vec4(aNext, 1.);
        vec2 d = b.xy/max(b.w, .01) - a.xy/max(a.w, .01); d.x *= uRes.x/uRes.y; d = normalize(d + 1e-6); vec2 n = vec2(-d.y, d.x); n.x *= uRes.y/uRes.x;
        float px = aInfo.y*projectionMatrix[1][1]/max(a.w, .05)*uRes.y*.5; vThin = min(1., px/uMin); px = max(px, uMin);
        a.xy += n*aInfo.x*px/uRes.y*2.*a.w; vUv = vec2(aInfo.x, aInfo.z); vW = position; gl_Position = a;
      }`,
      fragmentShader: `varying vec2 vUv; varying float vThin; varying vec3 vW; uniform vec3 uCol; uniform float uAlpha, uCore, uHead; ${COMMON_GLSL}
      void main(){
        if (vUv.y > uHead) discard; float e = abs(vUv.x);
        if (uCore > .5) { float c = smoothstep(.34, .06, e); float g = pow(1. - e, 2.2); gl_FragColor = vec4((uCol*g*1.5 + vec3(1.6)*c)*uAlpha*vThin, 1.); }
        else { float a = smoothstep(1., .35, e)*uAlpha*(.35 + .65*vThin); gl_FragColor = vec4(uCol*(.55 + uSunCol*.35 + uAmbUp*.25), a); }
      }`,
    }));
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 7;
  }

  begin() { this.n = this.i = 0; }
  add(pts: readonly Vector3[], width: (t: number) => number) {
    if (pts.length < 2 || this.n + pts.length > this.max) return;
    const idx = this.mesh.geometry.getIndex()!; const dir = new Vector3();
    pts.forEach((p, k) => {
      const q = pts[k + 1]; if (q) dir.copy(q).sub(p);
      const t = k / (pts.length - 1); const o = (this.n + k) * 2;
      for (let s = 0; s < 2; s++) { this.at.setXYZ(o + s, p.x, p.y, p.z); this.next.setXYZ(o + s, p.x + dir.x, p.y + dir.y, p.z + dir.z); this.info.setXYZ(o + s, s ? 1 : -1, width(t), t); }
      if (q) { for (const e of [o, o + 1, o + 2, o + 1, o + 3, o + 2]) idx.setX(this.i++, e); }
    });
    this.n += pts.length;
  }
  end() {
    this.mesh.visible = this.i > 0;
    this.mesh.geometry.setDrawRange(0, this.i);
    this.at.needsUpdate = this.next.needsUpdate = this.info.needsUpdate = true; this.mesh.geometry.getIndex()!.needsUpdate = true;
  }
}

// 낚싯대 끝에서 찌·물고기 입까지 잇는 줄. 팽팽하면 곧고 떨리며, 느슨하면 물결치듯 처진다.
export class Line {
  readonly ribbon = new Ribbon(72, false);
  readonly points: Vector3[] = Array.from({ length: 64 }, () => new Vector3());
  private readonly curve = new CatmullRomCurve3(Array.from({ length: 5 }, () => new Vector3()));
  private readonly side = new Vector3();

  update(a: Vector3, b: Vector3, tension: number, time: number, slack: number) {
    const c = this.curve.points; const len = a.distanceTo(b); const loose = clamp(1 - tension / 100, 0, 1);
    this.side.subVectors(b, a).cross(v(0, 1, 0)).normalize();
    for (let i = 0; i < 5; i++) {
      const t = i / 4; const arch = Math.sin(t * Math.PI);
      c[i]!.lerpVectors(a, b, t);
      c[i]!.y -= arch * len * slack * (0.35 + loose);
      c[i]!.addScaledVector(this.side, arch * Math.sin(time * 1.9 + t * 5) * len * 0.03 * loose);
    }
    const buzz = clamp((tension - 55) / 45, 0, 1) * 0.02;
    this.points.forEach((p, i) => {
      const t = i / 63; this.curve.getPoint(t, p); const arch = Math.sin(t * Math.PI);
      p.addScaledVector(this.side, arch * (Math.sin(t * 24 - time * 9) * 0.035 * loose + Math.sin(t * 60 + time * 95) * buzz));
    });
    const heat = clamp((tension - 72) / 28, 0, 1);
    this.ribbon.uniforms.uCol.value.setRGB(0.95 + heat * 1.2, 1 - heat * 0.72, 1 - heat * 0.8);
    this.ribbon.uniforms.uAlpha.value = 0.82;
    this.ribbon.begin(); this.ribbon.add(this.points, () => 0.0065 + heat * 0.004); this.ribbon.end();
  }
}
