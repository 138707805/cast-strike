// 파티클·물보라·충격 링과 스킬 3종(소용돌이·얼음 결정·번개)의 3D 연출.
import {
  AdditiveBlending, BufferAttribute, BufferGeometry, Color, CustomBlending, CylinderGeometry, DoubleSide, DynamicDrawUsage, Group, InstancedBufferAttribute, InstancedBufferGeometry,
  Mesh, NormalBlending, OneFactor, OneMinusSrcAlphaFactor, Points, ShaderMaterial, Vector3,
} from 'three';
import { seeded, range, smooth, lerp } from '../core/rng';
import type { SkillFx } from '../core/anglers';
import { COMMON_GLSL, G } from './shared';
import { PIXEL } from './world';
import { Ribbon } from './tackle';

const rnd = seeded(20260731);
const r = (a: number, b: number) => range(rnd, a, b);
const dirRandom = (out: Vector3) => { const a = rnd() * Math.PI * 2; const y = r(-1, 1); const k = Math.sqrt(1 - y * y); return out.set(Math.cos(a) * k, y, Math.sin(a) * k); };

export const KIND = { glow: 0, drop: 1, bubble: 2, spark: 3, shard: 4, foam: 5 } as const;
export interface Puff { kind: keyof typeof KIND; n: number; at: Vector3; color: string | Color; size: [number, number]; life: [number, number]; speed: [number, number]; spread?: number; up?: number; cone?: number; gravity?: number; drag?: number }

// 정점 셰이더가 궤적을 계산하는 파티클 풀. CPU는 태어날 때 한 번만 쓴다.
class Particles {
  readonly points: Points;
  private readonly N = 1500; private at = 0;
  private readonly p; private readonly vel; private readonly a; private readonly c;
  private lo = Infinity; private hi = -1;
  constructor(clock: { value: number }) {
    const mk = (k: number) => new BufferAttribute(new Float32Array(this.N * k), k).setUsage(DynamicDrawUsage) as BufferAttribute;
    this.p = mk(3); this.vel = mk(4); this.a = mk(4); this.c = mk(4);
    for (let i = 0; i < this.N; i++) this.a.setXYZW(i, -99, 0.01, 0, 0);
    const g = new BufferGeometry(); g.setAttribute('position', this.p); g.setAttribute('aVel', this.vel); g.setAttribute('aLife', this.a); g.setAttribute('aCol', this.c);
    this.points = new Points(g, new ShaderMaterial({
      uniforms: { ...G, uPx: PIXEL, uClock: clock }, transparent: true, depthWrite: false, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor,
      vertexShader: `attribute vec4 aVel, aLife, aCol; varying vec4 vC; varying float vK, vT, vR; varying vec3 vW; uniform float uPx, uClock;
      void main(){
        float t = uClock - aLife.x; float k = t/aLife.y; vK = floor(aLife.w + .01); vR = fract(aLife.w)*6.283; vT = k; vC = vec4(aCol.rgb, 1.);
        if (k < 0. || k >= 1.) { gl_Position = vec4(2., 2., 2., 1.); gl_PointSize = 0.; return; }
        float dr = max(aCol.a, .001); vec3 p = position + aVel.xyz*(1. - exp(-dr*t))/dr; p.y -= aVel.w*(t - (1. - exp(-dr*t))/dr)/dr;
        if (vK == 2.) { p.x += sin(t*5. + vR)*.09; p.z += cos(t*4.3 + vR)*.09; if (p.y > -.02) k = 1.; }
        if ((vK == 1. || vK == 5.) && position.y > -.3 && p.y < -.25) k = 1.;
        vW = p; vec4 mv = viewMatrix*vec4(p, 1.); float s = aLife.z;
        if (vK == 0. || vK == 3.) s *= 1. - k*k; else if (vK == 5.) s *= .5 + 1.6*sqrt(k); else if (vK == 2.) s *= .7 + .5*k; else s *= 1. - .5*k*k;
        gl_PointSize = k >= 1. || mv.z > -.12 ? 0. : clamp(uPx*s/-mv.z, 1., 420.); gl_Position = projectionMatrix*mv;
      }`,
      fragmentShader: `varying vec4 vC; varying float vK, vT, vR; varying vec3 vW; ${COMMON_GLSL}
      void main(){
        vec2 q = gl_PointCoord*2. - 1.; float d = length(q); float cs = cos(vR + vT*3.), sn = sin(vR + vT*3.); vec2 w = vec2(q.x*cs - q.y*sn, q.x*sn + q.y*cs); float fade = 1. - smoothstep(.6, 1., vT);
        vec3 c = vC.rgb; float a = 0.;
        if (vK < .5) { float g = pow(max(1. - d, 0.), 2.); gl_FragColor = vec4(c*g*2.*fade, 0.); return; }
        if (vK < 1.5) { a = smoothstep(1., .7, d); c = c*(uAmbUp*.5 + uSunCol*.35)*(.55 + .75*smoothstep(.2, 1., d)) + uSunCol*smoothstep(.42, .0, length(q - vec2(-.3, -.35)))*1.1; a *= .82; }
        else if (vK < 2.5) { float rim = smoothstep(.5, .92, d)*smoothstep(1., .92, d); float hi = smoothstep(.32, .0, length(q - vec2(-.35, -.4))); a = rim*.8 + hi + .05*step(d, 1.); c = c*(.7 + hi); }
        else if (vK < 3.5) { float s = max(0., 1. - abs(w.x)*9.*(.15 + abs(w.y)))*max(0., 1. - abs(w.y)) + max(0., 1. - abs(w.y)*9.*(.15 + abs(w.x)))*max(0., 1. - abs(w.x)); s += pow(max(1. - d, 0.), 3.); gl_FragColor = vec4(c*s*2.2*fade, 0.); return; }
        else if (vK < 4.5) { float h = max(abs(w.x)*1.9 + abs(w.y)*.55, abs(w.y)); a = smoothstep(1., .82, h)*.85; c *= .7 + .9*smoothstep(.0, .3, w.x + w.y*.2); }
        else { float n = texture2D(uNoise, gl_PointCoord*.35 + vR).r; a = smoothstep(1., .1, d + (n - .5)*1.3)*smoothstep(1., .55, d)*.4; c *= (uAmbUp*.5 + uSunCol*.45)*(.72 + n*.5); }
        a *= fade; if (a < .01) discard; c = atmos(c, vW); gl_FragColor = vec4(c*a, a);
      }`,
    }));
    this.points.frustumCulled = false; this.points.renderOrder = 8;
  }
  emit(o: Puff, now: number) {
    const c = o.color instanceof Color ? o.color : new Color(o.color); const d = new Vector3();
    for (let i = 0; i < o.n; i++) {
      const k = this.at; this.at = (this.at + 1) % this.N; this.lo = Math.min(this.lo, k); this.hi = Math.max(this.hi, k);
      dirRandom(d); const s = o.spread ?? 0; this.p.setXYZ(k, o.at.x + d.x * s * rnd(), o.at.y + d.y * s * rnd(), o.at.z + d.z * s * rnd());
      const sp = r(...o.speed); if (o.up !== undefined) { const a = rnd() * 6.283; const w = rnd() ** 0.6 * (o.cone ?? 0.4); d.set(Math.cos(a) * w, o.up, Math.sin(a) * w); }
      this.vel.setXYZW(k, d.x * sp, d.y * sp, d.z * sp, o.gravity ?? 0);
      this.a.setXYZW(k, now + rnd() * 0.05, r(...o.life), r(...o.size), KIND[o.kind] + rnd() * 0.98); this.c.setXYZW(k, c.r, c.g, c.b, o.drag ?? 1.2);
    }
  }
  flush() { if (this.hi < 0) return; for (const b of [this.p, this.vel, this.a, this.c]) { b.clearUpdateRanges(); b.addUpdateRange(this.lo * b.itemSize, (this.hi - this.lo + 1) * b.itemSize); b.needsUpdate = true; } this.lo = Infinity; this.hi = -1; }
}

// 퍼져 나가는 고리. flat=1이면 수면에 눕고 0이면 카메라를 본다.
class Shocks {
  readonly mesh: Mesh; private at = 0; private readonly a; private readonly b; private readonly c; private readonly N = 14;
  constructor(clock: { value: number }) {
    const g = new InstancedBufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0]), 3)); g.setIndex([0, 1, 2, 1, 3, 2]); g.instanceCount = this.N;
    this.a = new InstancedBufferAttribute(new Float32Array(this.N * 4), 4); this.b = new InstancedBufferAttribute(new Float32Array(this.N * 4).fill(-99), 4); this.c = new InstancedBufferAttribute(new Float32Array(this.N * 3), 3);
    g.setAttribute('aAt', this.a); g.setAttribute('aT', this.b); g.setAttribute('aCol', this.c);
    this.mesh = new Mesh(g, new ShaderMaterial({
      uniforms: { ...G, uClock: clock }, transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide,
      vertexShader: `attribute vec4 aAt, aT; attribute vec3 aCol; varying vec2 vQ; varying float vK; varying vec3 vC; uniform float uClock;
      void main(){ float k = (uClock - aT.x)/aT.y; vK = k; vQ = position.xy; vC = aCol; if (k < 0. || k >= 1.) { gl_Position = vec4(2.); return; }
        float s = aAt.w*(1. - pow(1. - k, 3.)); vec3 x = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), y = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
        if (aT.z > .5) { x = vec3(1.,0.,0.); y = vec3(0.,0.,1.); } gl_Position = projectionMatrix*viewMatrix*vec4(aAt.xyz + (x*position.x + y*position.y)*s, 1.); }`,
      fragmentShader: `varying vec2 vQ; varying float vK; varying vec3 vC; uniform sampler2D uNoise; void main(){ float d = length(vQ); float w = mix(.22, .05, vK); float a = smoothstep(1. - w, .98, d)*smoothstep(1., .985, d); a *= .7 + .6*texture2D(uNoise, vQ*.4 + vK).r; gl_FragColor = vec4(vC*a*pow(1. - vK, 1.5)*1.25, 1.); }`,
    }));
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 7;
  }
  add(at: Vector3, radius: number, life: number, color: Color, now: number, flat = false, delay = 0) {
    const k = this.at; this.at = (this.at + 1) % this.N; this.a.setXYZW(k, at.x, at.y, at.z, radius); this.b.setXYZW(k, now + delay, life, flat ? 1 : 0, 0); this.c.setXYZ(k, color.r, color.g, color.b);
    this.a.needsUpdate = this.b.needsUpdate = this.c.needsUpdate = true;
  }
}

// 물기둥. 안쪽 기둥과 바깥 왕관 두 겹이 솟았다가 무너진다.
class Splashes {
  readonly group = new Group(); private readonly pool: { m: Mesh; u: { uT: { value: number }; uP: { value: number } }; t: number; life: number }[] = []; private at = 0;
  constructor() {
    const g = new CylinderGeometry(1, 1, 1, 40, 14, true).translate(0, 0.5, 0);
    for (let i = 0; i < 3; i++) for (const crown of [0, 1]) {
      const u = { uT: { value: 0 }, uP: { value: 1 } };
      const m = new Mesh(g, new ShaderMaterial({
        uniforms: { ...G, ...u, uCrown: { value: crown } }, transparent: true, depthWrite: false, side: DoubleSide,
        vertexShader: `varying vec2 vUv; varying vec3 vW, vN; uniform float uT, uP, uCrown; uniform sampler2D uNoise;
        void main(){ vUv = uv; float a = uv.x*6.283; float n = texture2D(uNoise, vec2(uv.x, .31 + uP*.1)).r; float rise = uT < .32 ? 1. - pow(1. - uT/.32, 2.) : 1. - pow((uT - .32)/.68, 2.)*1.1;
          float h = max(rise, 0.)*(uCrown > .5 ? .75 + n*1.1 : 1.5 + n*2.2)*uP; float R = uCrown > .5 ? (.35 + uT*1.25 + uv.y*uv.y*.75*(.4 + uT))*uP : (.3 + uT*.3)*uP*(1. - uv.y*.55 + pow(uv.y, 6.)*.5);
          vec3 p = vec3(cos(a)*R, uv.y*h - .25*uP*step(uv.y, .01), sin(a)*R); vN = vec3(cos(a), .3, sin(a)); vec4 w = modelMatrix*vec4(p, 1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,
        fragmentShader: `varying vec2 vUv; varying vec3 vW, vN; uniform float uT, uCrown; ${COMMON_GLSL}
        void main(){ float n = texture2D(uNoise, vec2(vUv.x*3., vUv.y*.55 - uT*1.1)).r*.6 + texture2D(uNoise, vec2(vUv.x*9., vUv.y*1.6 - uT*2.1)).g*.4; float cut = mix(.24, .78, vUv.y*.75 + uT*.5); float a = smoothstep(cut, cut + .13, n)*(1. - smoothstep(.68, 1., uT));
          vec3 c = mix(uSeaGlow*.5 + uFoamC*.35, uFoamC, smoothstep(cut + .04, cut + .26, n))*(uAmbUp*.5 + uSunCol*(.45 + .35*max(dot(normalize(vN), uSunDir), 0.)) + uSky.z*.4); c += uLightCol*uLight.w*.12; gl_FragColor = vec4(atmos(c, vW), a*.92); }`,
      }));
      m.visible = false; m.frustumCulled = false; m.renderOrder = 6; this.group.add(m); this.pool.push({ m, u, t: 9, life: 1 });
    }
  }
  add(x: number, z: number, power: number) {
    for (let k = 0; k < 2; k++) { const s = this.pool[this.at]!; this.at = (this.at + 1) % this.pool.length; s.m.position.set(x, 0, z); s.u.uP.value = power; s.t = 0; s.life = 0.55 + power * 0.35; }
  }
  update(dt: number) { for (const s of this.pool) { s.t += dt; s.u.uT.value = Math.min(1, s.t / s.life); s.m.visible = s.t < s.life; } }
}

// ── 태풍: 나선 물살 두 겹 + 회전 링 + 빨려 올라가는 거품 ──
class Vortex {
  readonly group = new Group(); private readonly u = { uK: { value: 0 }, uPow: { value: 0 }, uTint: { value: new Color('#2ff0c8') } };
  constructor() {
    const g = new CylinderGeometry(1, 1, 1, 64, 24, true);
    for (const layer of [0, 1, 2]) {
      const m = new Mesh(g, new ShaderMaterial({
        uniforms: { ...G, ...this.u, uLayer: { value: layer } }, transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending,
        vertexShader: `varying vec2 vUv; varying vec3 vN, vW; uniform float uK, uPow, uLayer, uTime;
        void main(){ vUv = uv; float y = uv.y; float a = uv.x*6.283 - uTime*(3.5 + uLayer) ; float R = (.42 + pow(y, 1.7)*1.7)*(1. + uLayer*.34)*(.35 + .65*uPow) + .12*sin(a*3. + y*9. - uTime*7.);
          vec3 p = vec3(cos(a)*R + sin(y*5. + uTime*4.)*.22*y, (y - .42)*5.2, sin(a)*R + cos(y*4.4 + uTime*3.4)*.22*y); vN = vec3(cos(a), 0., sin(a)); vec4 w = modelMatrix*vec4(p, 1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,
        fragmentShader: `varying vec2 vUv; varying vec3 vN, vW; uniform vec3 uTint; uniform float uPow, uLayer, uTime; uniform sampler2D uNoise;
        void main(){ float tw = vUv.x*2. + vUv.y*(1.5 + uLayer*.5); float n = texture2D(uNoise, vec2(tw - uTime*.55, vUv.y*.42 - uTime*.35)).r; float n2 = texture2D(uNoise, vec2(tw*2. - uTime*.9, vUv.y*1.2 + uLayer)).a;
          float band = smoothstep(.5, .74, n*.68 + n2*.4); float line = pow(abs(sin((vUv.x*2. + vUv.y*2.4 + uLayer*.2)*6.283)), 14.); float V = abs(dot(normalize(vN), normalize(cameraPosition - vW)));
          float a = (band*.55 + line*.5*n2 + .05)*smoothstep(0., .14, vUv.y)*smoothstep(1., .72, vUv.y)*uPow*(1.25 - V*.7)*(uLayer > 1.5 ? .45 : .8); if (vW.y > .05) a *= .35;
          gl_FragColor = vec4(mix(uTint, vec3(.9,1.,1.), band*.55 + line*.25)*a, 1.); }`,
      }));
      m.frustumCulled = false; m.renderOrder = 6; this.group.add(m);
    }
    const N = 260; const p = new Float32Array(N * 3); for (let i = 0; i < N * 3; i++) p[i] = rnd(); const pg = new BufferGeometry(); pg.setAttribute('position', new BufferAttribute(p, 3));
    const pts = new Points(pg, new ShaderMaterial({
      uniforms: { ...G, ...this.u, uPx: PIXEL }, transparent: true, depthWrite: false, blending: AdditiveBlending,
      vertexShader: `uniform float uTime, uPx, uPow; varying float vA; void main(){ float y = fract(position.x + uTime*(.35 + position.z*.4)); float a = position.y*6.283 + uTime*(5. + position.z*3.) + y*7.; float R = (.4 + pow(y, 1.6)*1.9)*(.7 + position.z*.7)*(.4 + .6*uPow);
        vec4 mv = viewMatrix*modelMatrix*vec4(cos(a)*R, (y - .42)*5.2, sin(a)*R, 1.); vA = uPow*smoothstep(0., .1, y)*smoothstep(1., .8, y); gl_PointSize = clamp(uPx*(.03 + position.z*position.z*.09)/max(-mv.z, .3), 1., 60.); gl_Position = projectionMatrix*mv; }`,
      fragmentShader: `varying float vA; uniform vec3 uTint; void main(){ float d = length(gl_PointCoord*2. - 1.); float a = smoothstep(.55, .9, d)*smoothstep(1., .9, d) + smoothstep(.4, 0., length(gl_PointCoord*2. - vec2(.65)))*.8; gl_FragColor = vec4(mix(uTint, vec3(1.), .55)*a*vA, 1.); }`,
    }));
    pts.frustumCulled = false; pts.renderOrder = 7; this.group.add(pts); this.group.visible = false;
  }
  set(k: number) { this.group.visible = k < 1; this.u.uK.value = k; this.u.uPow.value = smooth(0, 0.16, k) * smooth(1, 0.68, k); }
}

// ── 빙결: 물고기에서 터져 나오는 다면체 얼음 ──
class Crystals {
  readonly mesh: Mesh; private readonly u = { uK: { value: 2 } };
  constructor() {
    const g = new InstancedBufferGeometry(); const P: number[] = []; const Nn: number[] = []; const S = 6;
    const ring = (y: number, rad: number, i: number) => new Vector3(Math.cos((i / S) * 6.283) * rad, y, Math.sin((i / S) * 6.283) * rad); const a = new Vector3(); const b = new Vector3();
    const tri = (x: Vector3, y: Vector3, z: Vector3) => { a.subVectors(y, x); b.subVectors(z, x); a.cross(b).normalize(); for (const q of [x, y, z]) { P.push(q.x, q.y, q.z); Nn.push(a.x, a.y, a.z); } };
    for (let i = 0; i < S; i++) { const [p0, p1, q0, q1] = [ring(0, 0.13, i), ring(0, 0.13, i + 1), ring(0.68, 0.17, i), ring(0.68, 0.17, i + 1)]; tri(p0, q0, p1); tri(p1, q0, q1); tri(q0, new Vector3(0.02, 1, 0.01), q1); }
    g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setAttribute('normal', new BufferAttribute(new Float32Array(Nn), 3));
    const N = 52; const d = new Float32Array(N * 4); const e = new Float32Array(N * 4); const q = new Vector3();
    for (let i = 0; i < N; i++) { dirRandom(q); q.y *= 0.8; q.normalize(); d.set([q.x, q.y, q.z, rnd()], i * 4); e.set([r(-0.42, 0.42), r(0.45, 1.5), r(0.6, 1.5), rnd()], i * 4); }
    g.setAttribute('aDir', new InstancedBufferAttribute(d, 4)); g.setAttribute('aS', new InstancedBufferAttribute(e, 4)); g.instanceCount = N;
    this.mesh = new Mesh(g, new ShaderMaterial({
      uniforms: { ...G, ...this.u }, transparent: true, depthWrite: false, side: DoubleSide, blending: NormalBlending,
      vertexShader: `attribute vec4 aDir, aS; varying vec3 vN, vW; varying float vY, vR, vA; uniform float uK;
      void main(){ float g0 = clamp((uK - aS.w*.05)/.1, 0., 1.); float g = 1. - pow(1. - g0, 3.); g *= 1. + .18*sin(g0*3.14); float out0 = smoothstep(.46 + aS.w*.12, 1., uK);
        vec3 Y = normalize(aDir.xyz); vec3 X = normalize(cross(Y, vec3(.31,.93,.2))); vec3 Z = cross(X, Y); float sp = aDir.w*6. + out0*3.*(aS.w - .5); X = X*cos(sp) + Z*sin(sp); Z = cross(X, Y);
        vec3 p = X*position.x*aS.z*1.3 + Y*position.y*aS.y + Z*position.z*aS.z*1.3; vec3 c = vec3(aS.x, 0., 0.) + Y*(.12 + out0*2.6); c.y -= out0*out0*1.2;
        vec4 w = modelMatrix*vec4(c + p*g*(1. - out0*.6), 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix)*(X*normal.x + Y*normal.y + Z*normal.z)); vY = position.y; vR = aDir.w; vA = g0*(1. - out0); gl_Position = projectionMatrix*viewMatrix*w; }`,
      fragmentShader: `varying vec3 vN, vW; varying float vY, vR, vA; ${COMMON_GLSL}
      void main(){ vec3 N = normalize(vN); if (!gl_FrontFacing) N = -N; vec3 V = normalize(cameraPosition - vW); float f = pow(1. - max(dot(N, V), 0.), 2.); float n = texture2D(uNoise, vW.xy*.7 + vR).b; vec3 R = reflect(-V, N);
        vec3 c = mix(vec3(.16,.5,.95), vec3(.85,.97,1.), f*.8 + vY*.25) + n*.18; c += vec3(.8,.95,1.)*pow(max(dot(R, uSunW), 0.), 9.)*1.6 + uLightCol*uLight.w*.1; gl_FragColor = vec4(atmos(c, vW), vA*(.42 + f*.5 + (1. - n)*.12)); }`,
    }));
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 6; this.mesh.visible = false;
  }
  set(k: number) { this.mesh.visible = k < 1; this.u.uK.value = k; }
}

// ── 번개: 줄을 타고 내려오는 지그재그 + 갈래 ──
function zigzag(path: readonly Vector3[], amp: number): Vector3[] {
  const out: Vector3[] = []; const d = new Vector3();
  path.forEach((p, i) => { const q = p.clone(); if (i > 0 && i < path.length - 1) q.addScaledVector(dirRandom(d), amp * r(0.25, 1)); out.push(q); });
  return out;
}
class Bolt {
  readonly ribbon = new Ribbon(420, true); private left = 0; private life = 1;
  constructor() { this.ribbon.uniforms.uCore.value = 1; this.ribbon.uniforms.uMin.value = 2; this.ribbon.uniforms.uCol.value.set('#ffd23a'); this.ribbon.mesh.visible = false; }
  strike(line: readonly Vector3[], life: number, width: number) {
    this.life = this.left = life; const path = line.filter((_, i) => i % 3 === 0 || i === line.length - 1); this.ribbon.begin();
    const main = zigzag(path, 0.26); this.ribbon.add(main, () => width); this.ribbon.add(zigzag(path, 0.42), () => width * 0.42);
    for (let k = 0; k < 9; k++) {
      const from = main[Math.floor(r(0.2, 1) * (main.length - 1))]!; const dir = dirRandom(new Vector3()); dir.y -= 0.35; const len = r(0.7, 2.3); const n = 9;
      this.ribbon.add(zigzag(Array.from({ length: n }, (_, i) => from.clone().addScaledVector(dir, (len * i) / (n - 1))), 0.16), (t) => width * 0.5 * (1 - t));
    }
    this.ribbon.end();
  }
  update(dt: number) { this.left -= dt; const k = Math.max(0, this.left / this.life); this.ribbon.mesh.visible = k > 0; this.ribbon.uniforms.uAlpha.value = k > 0.86 ? 1 : k * (0.45 + 0.55 * Number(Math.sin(this.left * 95) > -0.2)); }
}

export interface FxTarget { fish: Vector3; size: number; line: readonly Vector3[] }
export interface FxHooks { shake: (v: number) => void; flash: (c: string, v: number) => void; strike: (n: number) => void }

export class Vfx {
  readonly group = new Group();
  readonly clock = { value: 0 };
  private readonly parts = new Particles(this.clock); private readonly shocks = new Shocks(this.clock); private readonly splashes = new Splashes();
  private readonly vortex = new Vortex(); private readonly crystals = new Crystals(); private readonly bolt = new Bolt();
  private skill: { fx: SkillFx; t: number; hits: number } | null = null;
  private light = 0; private lightFade = 4;

  constructor(private readonly hooks: FxHooks) {
    this.group.add(this.parts.points, this.shocks.mesh, this.splashes.group, this.vortex.group, this.crystals.mesh, this.bolt.ribbon.mesh);
  }

  get active() { return this.skill !== null; }
  puff(o: Puff) { this.parts.emit(o, this.clock.value); }
  shock(at: Vector3, radius: number, life: number, color: string, flat = false, delay = 0) { this.shocks.add(at, radius, life, new Color(color), this.clock.value, flat, delay); }
  glow(at: Vector3, color: string, power: number, fade = 4) { G.uLight.value.set(at.x, at.y, at.z, 0); G.uLightCol.value.set(color); this.light = power; this.lightFade = fade; }
  resize(w: number, h: number) { this.bolt.ribbon.uniforms.uRes.value.set(w, h); }

  // power 1 = 찌 착수, 3 이상 = 거대 스플래시
  splash(x: number, z: number, power: number) {
    const at = new Vector3(x, 0.05, z); this.splashes.add(x, z, power * 0.62);
    this.puff({ kind: 'drop', n: Math.round(26 + power * 44), at, color: '#dff6ff', size: [0.02, 0.045 + power * 0.022], life: [0.6, 1.1 + power * 0.22], speed: [1.6 + power * 0.7, 3 + power * 1.75], up: 1.5, cone: 0.95, gravity: 9.8, drag: 0.25, spread: 0.12 * power });
    this.puff({ kind: 'foam', n: Math.round(6 + power * 9), at, color: '#ffffff', size: [0.2 * power, 0.45 * power], life: [0.5, 1.1], speed: [0.4, 1 + power * 0.5], up: 0.8, cone: 1.1, gravity: 2.5, drag: 1.4, spread: 0.25 * power });
    if (power > 1.8) this.puff({ kind: 'bubble', n: 70, at: at.clone().setY(-0.8), color: '#e8fbff', size: [0.05, 0.2], life: [0.9, 2.1], speed: [0.4, 2.6], spread: 0.9, gravity: -1.6, drag: 1.8 });
  }

  start(fx: SkillFx) { this.skill = { fx, t: 0, hits: 0 }; this.vortex.set(1); this.crystals.set(1); }

  update(dt: number, target: FxTarget | null) {
    this.clock.value += dt; this.splashes.update(dt); this.bolt.update(dt);
    this.light *= Math.exp(-this.lightFade * dt); G.uLight.value.w = this.light;
    const s = this.skill;
    if (s) {
      const before = s.t; s.t += dt; const k = s.t / s.fx.duration;
      if (target) this.play(s, before, k, target, dt);
      if (k >= 1 || !target) { this.skill = null; this.vortex.set(1); this.crystals.set(1); }
    }
    this.parts.flush();
  }

  private play(s: { fx: SkillFx; t: number; hits: number }, before: number, k: number, { fish, size, line }: FxTarget, dt: number) {
    const first = before === 0;
    if (s.fx.kind === 'vortex') {
      this.vortex.group.position.copy(fish); this.vortex.group.scale.set(1, 1, 1).multiplyScalar(lerp(0.75, 1.25, Math.min(1, size / 5))); this.vortex.set(k);
      if (first) { this.glow(fish, '#4dffdc', 7, 1.2); this.hooks.shake(s.fx.shake); for (let i = 0; i < 4; i++) this.shock(fish.clone().setY(fish.y - 1.6 + i * 0.9), 2.6 + i * 0.5, 0.9, '#46ffd6', true, i * 0.16); }
      if (rnd() < dt * 40 && k < 0.75) this.puff({ kind: 'bubble', n: 3, at: fish, color: '#d8fff6', size: [0.05, 0.16], life: [0.6, 1.4], speed: [1, 3.4], spread: 1.2, gravity: -3, drag: 1.6 });
      if (s.hits === 0 && k > 0.28) { s.hits = 1; this.splash(fish.x, fish.z, 2.4); this.hooks.shake(s.fx.shake * 0.7); }
    } else if (s.fx.kind === 'crystal') {
      this.crystals.mesh.position.copy(fish); this.crystals.mesh.scale.setScalar(lerp(0.7, 1.5, Math.min(1, size / 5))); this.crystals.set(k);
      if (first) {
        this.glow(fish, '#9be4ff', 8, 1.6); this.hooks.shake(s.fx.shake); this.shock(fish, 4.2, 0.8, '#9fe6ff'); this.shock(fish, 6.5, 1.2, '#5cb8ff', false, 0.1);
        this.puff({ kind: 'shard', n: 70, at: fish, color: '#c9f1ff', size: [0.05, 0.2], life: [0.8, 2], speed: [2, 7], spread: 0.3, gravity: 0.7, drag: 2 });
        this.puff({ kind: 'spark', n: 40, at: fish, color: '#aee9ff', size: [0.08, 0.26], life: [0.6, 1.5], speed: [1, 5], spread: 0.5, drag: 2.2 });
      }
    } else {
      // 낙뢰 3연타
      if (s.hits < 3 && s.t >= s.hits * 0.24) {
        s.hits += 1; this.bolt.strike(line, s.hits === 3 ? 0.62 : 0.34, s.hits === 3 ? 0.3 : 0.19); this.glow(fish, '#ffe27a', 10 + s.hits * 3, 5); this.hooks.shake(s.fx.shake * (0.5 + s.hits * 0.2)); this.hooks.flash(s.fx.flash, 0.12 + s.hits * 0.06); this.hooks.strike(s.hits);
        this.shock(fish, 2.4 + s.hits * 1.5, 0.5, '#ffe06a'); this.shock(fish, 1.6 + s.hits, 0.38, '#ffffff', false, 0.05);
        this.puff({ kind: 'spark', n: 26 + s.hits * 10, at: fish, color: '#ffd94a', size: [0.07, 0.24], life: [0.25, 0.75], speed: [3, 9], spread: 0.2, drag: 3.4 });
        this.puff({ kind: 'bubble', n: 14, at: fish, color: '#fff4cf', size: [0.04, 0.12], life: [0.5, 1.3], speed: [1, 4], spread: 0.4, gravity: -2, drag: 2.2 });
      }
    }
  }

  // 얼음이 풀릴 때 껍질이 깨진다
  shatter(at: Vector3, size: number) {
    this.puff({ kind: 'shard', n: 60, at, color: '#d6f5ff', size: [0.05, 0.19], life: [0.6, 1.5], speed: [1, 5], spread: size * 0.35, gravity: 2.2, drag: 1.7 }); this.shock(at, size * 0.9 + 1, 0.5, '#bdeeff');
  }
}
