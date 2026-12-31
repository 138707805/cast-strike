// 장면을 HDR 버퍼에 그린 뒤 블룸·톤매핑·화면 물방울·서리·반잠수 수면선을 한 번에 합성한다.
import { AdditiveBlending, BufferAttribute, BufferGeometry, Color, HalfFloatType, LinearFilter, Mesh, OrthographicCamera, RGBAFormat, Scene, ShaderMaterial, UnsignedByteType, Vector2, Vector3, WebGLRenderTarget } from 'three';
import type { IUniform, PerspectiveCamera, Texture, WebGLRenderer } from 'three';
import { G } from './shared';

const VERT = 'varying vec2 vUv; void main(){ vUv = position.xy*.5 + .5; gl_Position = vec4(position.xy, 0., 1.); }';
const LEVELS = 5;

export class Post {
  private readonly quad = new Mesh(new BufferGeometry());
  private readonly scene = new Scene();
  private readonly cam = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private readonly main: WebGLRenderTarget;
  private readonly mips: WebGLRenderTarget[] = [];
  private readonly size = new Vector2();
  bloom = true;
  readonly stats = { calls: 0, triangles: 0 }; // 장면 한 장을 그린 비용(후처리 제외)

  private readonly down = new ShaderMaterial({
    depthTest: false, depthWrite: false, vertexShader: VERT,
    uniforms: { uT: { value: null as Texture | null }, uPx: { value: new Vector2() }, uFirst: { value: 0 } },
    fragmentShader: `varying vec2 vUv; uniform sampler2D uT; uniform vec2 uPx; uniform float uFirst;
    void main(){
      vec3 c = vec3(0.);
      for (int i = 0; i < 4; i++) { vec2 o = vec2(i < 2 ? -1. : 1., i == 0 || i == 2 ? -1. : 1.)*uPx; c += min(texture2D(uT, vUv + o).rgb, vec3(12.)); }
      c *= .25;
      if (uFirst > .5) { float l = max(c.r, max(c.g, c.b)); c *= smoothstep(.75, 1.9, l); }
      gl_FragColor = vec4(c, 1.);
    }`,
  });
  private readonly up = new ShaderMaterial({
    depthTest: false, depthWrite: false, vertexShader: VERT,
    blending: AdditiveBlending, transparent: true,
    uniforms: { uT: { value: null as Texture | null }, uPx: { value: new Vector2() } },
    fragmentShader: `varying vec2 vUv; uniform sampler2D uT; uniform vec2 uPx;
    void main(){
      vec3 c = texture2D(uT, vUv).rgb*4.; vec2 d = uPx;
      c += (texture2D(uT, vUv + vec2(d.x, 0.)).rgb + texture2D(uT, vUv - vec2(d.x, 0.)).rgb + texture2D(uT, vUv + vec2(0., d.y)).rgb + texture2D(uT, vUv - vec2(0., d.y)).rgb)*2.;
      c += texture2D(uT, vUv + d).rgb + texture2D(uT, vUv - d).rgb + texture2D(uT, vUv + vec2(d.x, -d.y)).rgb + texture2D(uT, vUv + vec2(-d.x, d.y)).rgb;
      gl_FragColor = vec4(c/16., 1.);
    }`,
  });

  readonly fx = {
    uScene: { value: null } as IUniform<Texture | null>, uGlow: { value: null } as IUniform<Texture | null>,
    uNoise: G.uNoise, uTime: G.uTime, uWTop: G.uWTop, uWMid: G.uWMid,
    uBloom: { value: 0.42 }, uAspect: { value: 1 },
    uDrops: { value: 0 }, // 화면 물방울 0~1
    uFlash: { value: 0 }, uFlashC: { value: new Color('#ffffff') },
    uFrost: { value: 0 }, uDanger: { value: 0 }, uShift: { value: 0 }, uVig: { value: 0.5 },
    uUnder: { value: 0 }, uLens: { value: 9 }, // 카메라의 수면 위 높이. 0 근처면 렌즈가 반쯤 잠긴다
    uUp: { value: new Vector3() }, // 화면 가운데 광선의 y, 화면 세로·가로 한 칸당 y 변화
  };

  private readonly mix = new ShaderMaterial({
    depthTest: false, depthWrite: false, vertexShader: VERT, uniforms: this.fx,
    fragmentShader: `varying vec2 vUv; uniform sampler2D uScene, uGlow, uNoise; uniform vec3 uFlashC, uWTop, uWMid, uUp;
    uniform float uTime, uBloom, uAspect, uDrops, uFlash, uFrost, uDanger, uShift, uVig, uUnder, uLens;
    vec3 film(vec3 x){ x *= .92; return clamp((x*(2.51*x + .03))/(x*(2.43*x + .59) + .14), 0., 1.); }
    vec3 srgb(vec3 c){ return mix(c*12.92, 1.055*pow(max(c, vec3(0.)), vec3(1./2.4)) - .055, step(.0031308, c)); }
    vec2 h2(vec2 p){ vec3 q = fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz)*q.zy); }
    // 칸마다 물방울 하나. 안쪽은 렌즈처럼 장면을 뒤집어 굴절시킨다.
    vec3 drops(vec2 uv, float n, float amount){
      vec2 p = uv*vec2(uAspect, 1.)*n; vec2 id = floor(p); vec2 r = h2(id + n);
      if (r.x > amount) return vec3(0.);
      vec2 s = h2(id*1.7 + n*3.);
      float slide = (1. - uDrops)*(.25 + s.y*.5);
      vec2 q = fract(p) - vec2(.3 + .4*s.x, .72 - .3*s.y - slide*.6);
      float rad = .1 + .17*r.y; q.y *= .82; float d = length(q)/rad; if (d > 1.) return vec3(0.);
      float a = smoothstep(1., .75, d); return vec3(-q*(1.6/rad)*.045*(1. - d*d*.4), a);
    }
    void main(){
      vec2 uv = vUv; vec2 c0 = uv - .5;
      float lens = uLens + uUp.x + uUp.y*c0.y*2. + uUp.z*c0.x*2. + sin(uv.x*9. + uTime*5.)*.012 + sin(uv.x*23. - uTime*7.)*.005;
      float wet = uUnder > .5 ? 1. : 0.; float near = 1. - smoothstep(.3, .75, abs(uLens));
      float sub = near*smoothstep(.006, -.006, lens);
      float soak = max(wet, sub);
      uv += soak*vec2(sin(uv.y*16. + uTime*1.5), cos(uv.x*13. + uTime*1.2))*.0016;
      uv += sub*vec2(sin(uv.y*20. + uTime*6.), cos(uv.x*17. + uTime*5.))*.006;
      vec3 w = vec3(0.);
      if (uDrops > .002) {
        float amt = uDrops*.42;
        w = drops(uv, 6., amt*.55); vec3 b = drops(uv + .31, 13., amt*.8); if (b.z > w.z) w = b;
        vec3 e = drops(uv + .77, 26., amt); if (e.z > w.z) w = e;
        uv += w.xy*w.z;
      }
      float ice = 0.;
      if (uFrost > .002) {
        float edge = max(abs(c0.x)*1.75, abs(c0.y)*1.8); float n = texture2D(uNoise, vUv*vec2(uAspect, 1.)*1.7).b*.55 + texture2D(uNoise, vUv*vec2(uAspect, 1.)*4.).a*.35;
        ice = smoothstep(1.28 - uFrost*.52, 1.5 - uFrost*.35, edge + n*.55);
        uv += (n - .4)*ice*.03;
      }
      vec2 ca = c0*uShift*.03;
      vec3 c = uShift > .002 ? vec3(texture2D(uScene, uv + ca).r, texture2D(uScene, uv).g, texture2D(uScene, uv - ca).b) : texture2D(uScene, uv).rgb;
      c += texture2D(uGlow, uv).rgb*uBloom;
      c = mix(c, c*.55 + mix(uWMid, uWTop, vUv.y)*.45, sub*(1. - wet));
      float line = near*smoothstep(.02, .0, abs(lens));
      c = mix(c, uWTop*1.25 + .1, line*.75);
      c *= 1. - w.z*.12*smoothstep(-.01, .03, w.y); c += w.z*.16*smoothstep(.024, .05, -w.y);
      c = mix(c, vec3(.62,.86,1.)*1.05, ice*.62);
      float v = dot(c0, c0); c *= 1. - uVig*v*1.25;
      c = mix(c, vec3(1.1,.07,.1), uDanger*smoothstep(.22, .62, v)*.6);
      c = c*(1. - uFlash*.5) + uFlashC*uFlash*1.5;
      c = srgb(film(c));
      c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)))*43758.5453) - .5)/255.;
      gl_FragColor = vec4(c, 1.);
    }`,
  });

  constructor(private readonly gl: WebGLRenderer) {
    const g = this.quad.geometry;
    g.setAttribute('position', new BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
    this.quad.frustumCulled = false;
    this.scene.add(this.quad);
    const type = gl.extensions.has('EXT_color_buffer_float') || gl.extensions.has('EXT_color_buffer_half_float') ? HalfFloatType : UnsignedByteType;
    const opt = { type, format: RGBAFormat, minFilter: LinearFilter, magFilter: LinearFilter, generateMipmaps: false } as const;
    this.main = new WebGLRenderTarget(4, 4, { ...opt, samples: 0 });
    for (let i = 0; i < LEVELS; i++) this.mips.push(new WebGLRenderTarget(4, 4, { ...opt, depthBuffer: false }));
  }

  // 화면 배율이 낮은 기기에서만 MSAA를 켠다(2배 화면은 그 자체로 충분히 매끈하다)
  resize(w: number, h: number, samples: number) {
    this.size.set(w, h);
    if (this.main.samples !== samples) { this.main.samples = samples; this.main.dispose(); }
    this.main.setSize(w, h);
    this.mips.forEach((m, i) => m.setSize(Math.max(2, w >> (i + 2)), Math.max(2, h >> (i + 2))));
    this.fx.uAspect.value = w / h;
  }

  private pass(mat: ShaderMaterial, to: WebGLRenderTarget | null) {
    this.quad.material = mat;
    this.gl.setRenderTarget(to);
    this.gl.render(this.scene, this.cam);
  }

  render(scene: Scene, camera: PerspectiveCamera) {
    this.gl.setRenderTarget(this.main);
    this.gl.render(scene, camera);
    this.stats.calls = this.gl.info.render.calls; this.stats.triangles = this.gl.info.render.triangles;
    if (this.bloom) {
      let src = this.main;
      this.mips.forEach((m, i) => {
        this.down.uniforms.uT.value = src.texture;
        this.down.uniforms.uPx.value.set(1 / src.width, 1 / src.height);
        this.down.uniforms.uFirst.value = i === 0 ? 1 : 0;
        this.pass(this.down, m);
        src = m;
      });
      // 위로 올라오며 더한다. 읽는 대상과 쓰는 대상이 겹치지 않도록 더하기 혼합을 쓴다.
      for (let i = LEVELS - 1; i > 0; i--) {
        const s = this.mips[i]!;
        this.up.uniforms.uT.value = s.texture;
        this.up.uniforms.uPx.value.set(1 / s.width, 1 / s.height);
        this.pass(this.up, this.mips[i - 1]!);
      }
    }
    this.fx.uScene.value = this.main.texture;
    this.fx.uGlow.value = this.bloom ? this.mips[0]!.texture : null;
    const f = camera.matrixWorld.elements; const t = Math.tan((camera.fov * Math.PI) / 360) * 0.35;
    const oy = camera.view?.enabled ? (camera.view.offsetY / camera.view.fullHeight) * 2 : 0;
    this.fx.uUp.value.set(-f[9]! * 0.35 - f[5]! * t * oy, f[5]! * t, f[1]! * t * camera.aspect);
    this.pass(this.mix, null);
  }
}
