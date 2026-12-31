// 하늘 돔과 바다 수면. 수면은 위에서는 하늘을 반사하고, 아래에서는 스넬의 창으로 하늘을 굴절시켜 보여 준다.
import { BackSide, BufferAttribute, BufferGeometry, Color, DoubleSide, Group, Mesh, ShaderMaterial, SphereGeometry, Vector2, Vector4 } from 'three';
import type { Vector3 } from 'three';
import { COMMON_GLSL, G, WAVE_GLSL } from './shared';

const CLOUD_GLSL = `
float cloudN(vec2 p){
  return texture2D(uNoise, p*.045 + uTime*vec2(.0016,.0007)).r*.62 + texture2D(uNoise, p*.13 + uTime*vec2(.0026,.001)).g*.27 + texture2D(uNoise, p*.42).a*.11;
}
vec4 clouds(vec3 d){
  if (d.y < .005) return vec4(0.);
  vec2 p = d.xz/(d.y + .16)*1.7 + 3.;
  float n = cloudN(p);
  float edge = mix(.74, .26, uSky.x);
  float a = smoothstep(edge, edge + .2, n)*smoothstep(.01, .16, d.y);
  if (a <= .001) return vec4(0.);
  float lit = clamp((n - cloudN(p + normalize(uSunDir.xz + 1e-3)*.42))*3.4 + .56, 0., 1.);
  vec3 c = mix(uCloudD, uCloudC, lit*(1. - .35*smoothstep(edge + .1, edge + .45, n)));
  float s = max(dot(d, uSunDir), 0.);
  c += uSunCol*(pow(s, 9.)*.7*(1. - a*.6) + lit*.12);
  float b = max(dot(d, uBoltDir), 0.);
  c += vec3(.75,.82,1.)*uSky.z*(.2 + pow(b, 10.)*2.6)*(.4 + n);
  return vec4(c, a);
}`;

function skyDome() {
  const m = new ShaderMaterial({
    uniforms: { ...G },
    side: BackSide, depthWrite: false, depthTest: false,
    vertexShader: `varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix*viewMatrix*vec4(position + cameraPosition, 1.); }`,
    fragmentShader: `varying vec3 vP; ${COMMON_GLSL} ${CLOUD_GLSL}
    void main(){
      vec3 d = normalize(vP); vec3 c;
      if (cameraPosition.y < 0.) c = waterColor(d);
      else {
        c = skyColor(d);
        float s = dot(d, uSunDir); float r = .00045*uSky.y*uSky.y;
        float disc = smoothstep(1. - r*1.5, 1. - r*.7, s);
        c = mix(c, uSunCol*4.2, disc*(1. - uSky.w*.6));
        vec4 k = clouds(d);
        c = mix(c, k.rgb, k.a*(1. - disc*.5));
      }
      gl_FragColor = vec4(c, 1.);
    }`,
  });
  const mesh = new Mesh(new SphereGeometry(700, 32, 20), m);
  mesh.frustumCulled = false;
  mesh.renderOrder = -10;
  return mesh;
}

// 카메라에서 멀어질수록 칸이 커지는 원판 격자. 적은 정점으로 수평선까지 덮는다.
function polarGrid(rings: number, spokes: number, near: number, far: number) {
  const pos: number[] = [0, 0, 0]; const idx: number[] = [];
  for (let r = 0; r < rings; r++) {
    const d = near * (far / near) ** (r / (rings - 1));
    for (let s = 0; s < spokes; s++) { const a = (s / spokes) * Math.PI * 2; pos.push(Math.cos(a) * d, 0, Math.sin(a) * d); }
  }
  for (let s = 0; s < spokes; s++) idx.push(0, 1 + ((s + 1) % spokes), 1 + s);
  for (let r = 0; r < rings - 1; r++) for (let s = 0; s < spokes; s++) {
    const a = 1 + r * spokes + s; const b = 1 + r * spokes + ((s + 1) % spokes);
    idx.push(a, b, a + spokes, b, b + spokes, a + spokes);
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
  g.setIndex(idx);
  return g;
}

export const RINGS = 8;

export class Ocean {
  readonly group = new Group();
  private readonly sea: Mesh;
  private ringAt = 0;
  readonly uniforms = {
    ...G,
    uCenter: { value: new Vector2() },
    uRings: { value: Array.from({ length: RINGS }, () => new Vector4(0, 0, -99, 0)) }, // x, z, 시작 시각, 세기
    uIce: { value: new Vector4(0, 0, 0, 0) }, // x, z, 반지름, 진하기
    uShadow: { value: new Vector4(0, 0, 0, 0) }, // 물밑 그림자: x, z, 방향, 진하기
    uShadowLen: { value: 1 },
    uShore: { value: new Vector4(0, 6, 9, 1) }, // 발판 둘레의 얕은 물: x, z, 반지름, 진하기
    uShoreCol: { value: new Color() },
  };

  constructor() {
    const mat = new ShaderMaterial({
      uniforms: this.uniforms,
      side: DoubleSide,
      vertexShader: `uniform vec2 uCenter; varying vec2 vP; varying vec3 vW; varying float vH; ${COMMON_GLSL} ${WAVE_GLSL}
      void main(){
        vP = position.xz + uCenter; float d = length(position.xz); vec3 n;
        float fade = 1. - smoothstep(60., 320., d);
        vec3 o = waveAt(vP, fade, n); vW = o; vH = o.y;
        gl_Position = projectionMatrix*viewMatrix*vec4(o, 1.);
      }`,
      fragmentShader: `varying vec2 vP; varying vec3 vW; varying float vH;
      uniform vec4 uRings[${RINGS}]; uniform vec4 uIce, uShadow, uShore; uniform vec3 uShoreCol; uniform float uShadowLen;
      ${COMMON_GLSL} ${WAVE_GLSL} ${CLOUD_GLSL}
      void main(){
        vec3 V = cameraPosition - vW; float dist = length(V); V /= dist;
        vec3 N; waveAt(vP, 1. - smoothstep(60., 320., dist), N);
        vec4 r1 = texture2D(uRipple, vP*.085 + uTime*vec2(.012,.02));
        vec4 r2 = texture2D(uRipple, vP*.031 - uTime*vec2(.009,.006));
        vec4 r3 = texture2D(uRipple, vP*.31 + uTime*vec2(-.03,.026));
        vec4 r4 = texture2D(uRipple, vP*.93 + uTime*vec2(.05,-.04));
        vec2 rn = (r1.xy - .5)*.4 + (r2.xy - .5)*.42 + (r3.xy - .5)*.36*exp(-dist*.05) + (r4.xy - .5)*.42*exp(-dist*.16);
        rn *= .55 + uAmp*.35;
        float foam = 0.; float bright = 0.;
        for (int i = 0; i < ${RINGS}; i++) {
          vec4 q = uRings[i]; float t = uTime - q.z; if (q.w <= 0. || t < 0. || t > 5.) continue;
          vec2 dv = vP - q.xy; float d = length(dv); float front = t*(1.6 + q.w*.9);
          float env = exp(-pow((d - front)*(.9/(.5 + t*.35)), 2.))*exp(-t*1.1)*q.w;
          float w = sin((d - front)*(9. - t))*env;
          rn += normalize(dv + 1e-4)*w*.85; bright += max(w, 0.)*.5;
          foam += smoothstep(1.2 + q.w, 0., d)*exp(-t*1.7)*q.w*.62*smoothstep(.42, .8, r3.b + .1*r4.b);
        }
        N = normalize(N + vec3(rn.x, 0., rn.y));
        vec3 c;
        if (cameraPosition.y >= 0.) {
          float nv = max(dot(N, V), 0.);
          float fr = .025 + .975*pow(1. - nv, 5.);
          fr *= 1. - .35*smoothstep(20., 200., dist);
          vec3 R = reflect(-V, N); R.y = abs(R.y) + .02; R = normalize(R);
          vec3 refl = skyColor(R);
          vec4 k = clouds(R); refl = min(mix(refl, min(k.rgb, uCloudC*1.1), k.a*.28), vec3(1.5));
          float shore = uShore.w*smoothstep(uShore.z, uShore.z*.25, length(vP - uShore.xy) + (r2.b - .5)*3.);
          vec3 body = mix(uSeaDeep, uSeaShallow, clamp(.2 + (1. - nv)*.35 + vH*.42 + shore*.75, 0., 1.));
          body += uShoreCol*shore*(.28 + caustic(vP*1.6)*.9);
          float crest = smoothstep(-.02, .34, vH/max(uAmp, .4));
          float toSun = pow(max(dot(normalize(vec3(-V.x, 0., -V.z)), normalize(vec3(uSunDir.x, 0., uSunDir.z))), 0.), 3.);
          body += uSeaGlow*crest*(.12 + toSun*.55);
          if (uShadow.w > 0.) {
            vec2 q = vP - uShadow.xy; float cs = cos(uShadow.z), sn = sin(uShadow.z);
            q = vec2(q.x*cs + q.y*sn, -q.x*sn + q.y*cs)/uShadowLen; q.y += sin(q.x*3. - uTime*7.)*.06*(1. - q.x);
            float bodyS = smoothstep(1., .55, length(q*vec2(1.9, 6.5))); float tail = smoothstep(.2, .0, abs(q.y) - (-q.x - .5)*.55)*step(q.x, -.48)*step(-.78, q.x);
            body = mix(body, uSeaDeep*.25, max(bodyS, tail)*uShadow.w*.8);
          }
          c = mix(body, refl, fr);
          float sp = max(dot(R, uSunDir), 0.);
          c += uSunCol*(pow(sp, mix(1500., 380., smoothstep(4., 60., dist)))*1.9 + pow(sp, 60.)*.1)*(1. - uSky.w*.55);
          float glint = pow(max(r4.x*r3.y*2.2 - .5, 0.), 2.)*22.*exp(-dist*.05);
          c += uSunCol*glint*pow(sp, 60.)*(1. - uSky.w*.6);
          foam += smoothstep(.5, .85, crest*r1.b*1.35 + r3.b*.12)*smoothstep(.75, 1.7, uAmp)*.85;
          foam += shore*smoothstep(.72, .9, r1.b)*.3;
          c = mix(c, uFoamC*(uAmbUp*.45 + uSunCol*.6), clamp(foam, 0., 1.)*.9);
          c += bright*mix(uSeaGlow, uFoamC, .5)*.5;
          if (uIce.w > 0.) {
            float d = length(vP - uIce.xy); float a = uIce.w*smoothstep(uIce.z, uIce.z*.8, d + (texture2D(uNoise, vP*.12).b - .5)*1.6);
            c = mix(c, vec3(.72,.92,1.)*(.55 + texture2D(uNoise, vP*.2).b*.7), a*.85);
          }
          float hz = 1. - exp(-dist*uDens.x*1.15);
          c = mix(c, skyColor(vec3(-V.x, .012, -V.z)), hz);
        } else {
          vec3 n = -N; vec3 I = -V; vec3 T = refract(I, n, 1.33);
          vec3 inner = waterColor(normalize(vec3(I.x, -abs(I.y)*.4 + .12, I.z)))*1.08;
          float up = dot(T, T) > 0. ? 1. : 0.;
          float win = 0.; if (up > .5) win = 1. - pow(1. - clamp(dot(-n, T)*1.15, 0., 1.), 3.);
          vec3 above = mix(skyColor(vec3(T.x, abs(T.y), T.z)), uWTop, .42)*1.15;
          c = mix(inner, above, win*up);
          c += uSunCol*pow(max(dot(T, uSunDir), 0.), 26.)*up*1.4;
          c += mix(uWTop, uSunCol, .4)*pow(texture2D(uRipple, vP*.06 + uTime*vec2(.011,.017) + rn*.09).a*.62 + texture2D(uRipple, vP*.023 - uTime*vec2(.008,.005) + rn*.05).a*.38, 5.)*.62*exp(-dist*.03);
          c = mix(c, uFoamC*.8, clamp(foam*.5 + bright*.4, 0., .8));
          if (uIce.w > 0.) {
            float d = length(vP - uIce.xy); float crack = texture2D(uNoise, vP*.13).b; float a = uIce.w*smoothstep(uIce.z, uIce.z*.75, d + (crack - .5)*2.);
            c = mix(c, mix(vec3(.2,.5,.85), vec3(.8,.96,1.), smoothstep(.15, .6, crack))*(.55 + smoothstep(.08, .0, abs(crack - .32))*.9), a*.82);
          }
          c = mix(c, waterColor(I), 1. - exp(-pow(dist*uDens.y*.85, 1.35)));
        }
        gl_FragColor = vec4(c, 1.);
      }`,
    });
    this.sea = new Mesh(polarGrid(92, 120, 0.35, 640), mat);
    this.sea.frustumCulled = false;
    this.group.add(skyDome(), this.sea);
  }

  ring(x: number, z: number, power: number) {
    this.uniforms.uRings.value[this.ringAt]!.set(x, z, G.uTime.value, power);
    this.ringAt = (this.ringAt + 1) % RINGS;
  }

  update(camera: Vector3) { this.uniforms.uCenter.value.set(camera.x, camera.z); }
}
