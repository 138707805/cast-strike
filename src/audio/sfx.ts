// 모든 소리를 Web Audio로 합성한다. 파일을 읽지 않는다.
// world 버스는 물속에서 로우패스를 거쳐 먹먹해지고, ui 버스는 언제나 또렷하다. 둘 다 리버브로 조금씩 보낸다.
type Bus = 'world' | 'ui';
interface Shape { type?: OscillatorType; gain?: number; at?: number; attack?: number }
interface NoiseShape { type?: BiquadFilterType; q?: number; gain?: number; at?: number; attack?: number }

const VOLUME = 0.85;
const OPEN = 20000;
const MUFFLED = 1100;

export class Sfx {
  private ctx: AudioContext | null = null;
  private master!: GainNode; private water!: BiquadFilterNode; private readonly bus = {} as Record<Bus, GainNode>;
  private noiseBuf!: AudioBuffer; private reel!: { src: AudioBufferSourceNode; gain: GainNode }; private sea!: { gain: GainNode; filter: BiquadFilterNode };
  private out: Bus = 'world'; private warnIn = 0; private above = true;

  constructor(private muted = false) {}

  // 사용자 제스처 안에서만 호출한다(모바일 자동 재생 제한).
  unlock() {
    if (!window.AudioContext) return;
    if (!this.ctx) this.build(new AudioContext());
    if (this.ctx!.state === 'suspended' && !document.hidden) void this.ctx!.resume();
  }

  private build(ctx: AudioContext) {
    this.ctx = ctx;
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -16;
    this.master = ctx.createGain(); this.master.gain.value = this.muted ? 0 : VOLUME; this.master.connect(comp).connect(ctx.destination);
    this.noiseBuf = this.buffer(2, () => Math.random() * 2 - 1);
    const verb = ctx.createConvolver(); verb.buffer = this.buffer(1.6, (t) => (Math.random() * 2 - 1) * (1 - t / 1.6) ** 3.2, 2);
    this.water = ctx.createBiquadFilter(); this.water.type = 'lowpass'; this.water.frequency.value = this.above ? OPEN : MUFFLED; this.water.Q.value = 0.8;
    for (const [name, send] of [['world', 0.3], ['ui', 0.14]] as const) {
      const g = this.bus[name] = ctx.createGain(); const s = ctx.createGain(); s.gain.value = send;
      if (name === 'world') { g.connect(this.water); this.water.connect(this.master); this.water.connect(s); } else { g.connect(this.master); g.connect(s); }
      s.connect(verb);
    }
    verb.connect(this.master);

    // 릴: 1초에 14번 딸깍이는 고리를 계속 돌려 두고 누르는 동안만 소리를 연다
    const reel = ctx.createBufferSource(); const rg = ctx.createGain(); rg.gain.value = 0;
    reel.buffer = this.buffer(1, (t) => { const k = (t * 14) % 1; return (Math.random() * 2 - 1) * Math.exp(-k * 26) * 0.8 + Math.sin(t * 2600) * Math.exp(-k * 18) * 0.25; });
    reel.loop = true; reel.connect(rg).connect(this.bus.world); reel.start(); this.reel = { src: reel, gain: rg };

    // 바다: 잡음을 천천히 부풀렸다 빼서 파도 소리를 만든다
    const sea = ctx.createBufferSource(); const f = ctx.createBiquadFilter(); const g = ctx.createGain(); const lfo = ctx.createOscillator(); const depth = ctx.createGain();
    sea.buffer = this.noiseBuf; sea.loop = true; f.type = 'lowpass'; f.frequency.value = 620; g.gain.value = 0; lfo.frequency.value = 0.13; depth.gain.value = 0.015;
    sea.connect(f).connect(g).connect(this.bus.world); lfo.connect(depth).connect(g.gain); sea.start(); lfo.start(); this.sea = { gain: g, filter: f }; this.ambience();
  }

  private buffer(sec: number, f: (t: number) => number, channels = 1) {
    const { sampleRate } = this.ctx!; const b = this.ctx!.createBuffer(channels, sec * sampleRate, sampleRate);
    for (let c = 0; c < channels; c++) { const d = b.getChannelData(c); for (let i = 0; i < d.length; i++) d[i] = f(i / sampleRate); }
    return b;
  }

  private ambience() { const t = this.ctx!.currentTime; this.sea.gain.gain.setTargetAtTime(this.above ? 0.03 : 0.06, t, 0.3); this.sea.filter.frequency.setTargetAtTime(this.above ? 620 : 210, t, 0.2); }

  setMuted(m: boolean) { this.muted = m; if (this.ctx) this.master.gain.setValueAtTime(m ? 0 : VOLUME, this.ctx.currentTime); }
  // 수면을 가로지르는 순간 먹먹함을 걸거나 푼다
  surface(above: boolean) { this.above = above; if (!this.ctx) return; this.water.frequency.setTargetAtTime(above ? OPEN : MUFFLED, this.ctx.currentTime, above ? 0.03 : 0.12); this.ambience(); }
  pause() { void this.ctx?.suspend(); }
  resume() { if (this.ctx) void this.ctx.resume(); }

  private env(gain: number, t: number, dur: number, attack = 0.005) {
    const g = this.ctx!.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); g.connect(this.bus[this.out]); return g;
  }
  tone(f0: number, f1: number, dur: number, { type = 'sine', gain = 0.3, at = 0, attack }: Shape = {}) {
    const t = this.ctx!.currentTime + at; const o = this.ctx!.createOscillator(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    o.connect(this.env(gain, t, dur, attack)); o.start(t); o.stop(t + dur + 0.02);
  }
  noise(f0: number, f1: number, dur: number, { type = 'bandpass', q = 1, gain = 0.3, at = 0, attack }: NoiseShape = {}) {
    const t = this.ctx!.currentTime + at; const s = this.ctx!.createBufferSource(); s.buffer = this.noiseBuf; s.loop = true;
    const f = this.ctx!.createBiquadFilter(); f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur);
    s.connect(f).connect(this.env(gain, t, dur, attack)); s.start(t, Math.random()); s.stop(t + dur + 0.02);
  }

  play(name: SoundName) {
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    this.out = UI_SOUNDS.has(name) ? 'ui' : 'world'; SOUNDS[name](this);
  }

  // 매 프레임: 릴 고리를 여닫고, 위험할 때만 경고음을 간격마다 울린다.
  tick(dt: number, reeling: boolean, tension: number, danger: boolean) {
    if (this.ctx) { this.reel.gain.gain.setTargetAtTime(reeling && !this.muted ? 0.32 : 0, this.ctx.currentTime, 0.02); this.reel.src.playbackRate.value = 0.85 + tension * 0.007; }
    this.warnIn -= dt; if (danger && this.warnIn <= 0) { this.warnIn = 0.26; this.play('warn'); }
  }
}

const chord = (s: Sfx, notes: number[], step: number, dur: number, o: Shape) => notes.forEach((f, i) => s.tone(f, f, dur, { ...o, at: (o.at ?? 0) + i * step }));

const SOUNDS = {
  click: (s: Sfx) => { s.tone(620, 880, 0.07, { type: 'triangle', gain: 0.34 }); s.noise(4200, 3200, 0.03, { q: 3, gain: 0.08 }); },
  deny: (s: Sfx) => { s.tone(220, 180, 0.09, { type: 'square', gain: 0.1 }); s.tone(180, 140, 0.12, { type: 'square', gain: 0.1, at: 0.1 }); },
  cast: (s: Sfx) => { s.noise(500, 3400, 0.34, { q: 1.4, gain: 0.5, attack: 0.09 }); s.tone(300, 900, 0.22, { gain: 0.07 }); s.noise(5200, 2400, 0.8, { q: 6, gain: 0.1, at: 0.2, attack: 0.1 }); },
  perfect: (s: Sfx) => chord(s, [880, 1175, 1568], 0.06, 0.22, { type: 'triangle', gain: 0.16 }),
  plop: (s: Sfx) => { s.tone(420, 130, 0.16, { gain: 0.45 }); s.noise(1400, 500, 0.24, { gain: 0.2, at: 0.02 }); },
  nibble: (s: Sfx) => { s.tone(760, 700, 0.06, { gain: 0.16 }); s.tone(820, 740, 0.06, { gain: 0.16, at: 0.12 }); },
  bite: (s: Sfx) => { s.tone(300, 80, 0.24, { gain: 0.5 }); s.tone(1318, 1318, 0.4, { type: 'triangle', gain: 0.3 }); s.tone(1760, 1760, 0.45, { type: 'triangle', gain: 0.26, at: 0.09 }); },
  hook: (s: Sfx) => { s.tone(180, 760, 0.12, { type: 'sawtooth', gain: 0.24 }); s.tone(1200, 420, 0.3, { type: 'triangle', gain: 0.26, at: 0.08 }); s.noise(900, 3000, 0.18, { gain: 0.3 }); s.noise(700, 160, 0.9, { type: 'lowpass', gain: 0.5, at: 0.25, attack: 0.2 }); },
  warn: (s: Sfx) => s.tone(980, 940, 0.11, { type: 'square', gain: 0.26 }),
  snap: (s: Sfx) => { s.noise(5200, 900, 0.09, { type: 'highpass', gain: 0.6 }); s.tone(1500, 90, 0.26, { type: 'sawtooth', gain: 0.28 }); },
  dash: (s: Sfx) => { s.noise(300, 1500, 0.4, { type: 'lowpass', gain: 0.6, attack: 0.05 }); s.tone(520, 780, 0.12, { type: 'square', gain: 0.1 }); s.tone(520, 780, 0.12, { type: 'square', gain: 0.1, at: 0.15 }); },
  counterGood: (s: Sfx) => { s.tone(90, 45, 0.35, { gain: 0.7 }); s.noise(2600, 500, 0.22, { gain: 0.6 }); chord(s, [659, 988, 1319], 0.05, 0.3, { type: 'triangle', gain: 0.24 }); },
  counterBad: (s: Sfx) => { s.tone(330, 150, 0.3, { type: 'sawtooth', gain: 0.3 }); s.noise(400, 160, 0.3, { type: 'lowpass', gain: 0.4 }); },
  frenzyWarn: (s: Sfx) => [0, 0.2, 0.4].forEach((at) => { s.tone(440, 660, 0.15, { type: 'sawtooth', gain: 0.16, at }); s.tone(220, 330, 0.15, { type: 'square', gain: 0.09, at }); }),
  frenzy: (s: Sfx) => { s.noise(180, 1400, 0.6, { type: 'lowpass', gain: 0.7, attack: 0.04 }); s.tone(110, 60, 0.5, { type: 'sawtooth', gain: 0.24 }); },
  exhausted: (s: Sfx) => { chord(s, [784, 988, 1319], 0.08, 0.35, { type: 'triangle', gain: 0.18 }); s.tone(160, 60, 0.5, { gain: 0.35 }); },
  jump: (s: Sfx) => { s.noise(500, 3200, 0.55, { type: 'lowpass', gain: 0.75, attack: 0.03 }); s.tone(220, 760, 0.42, { gain: 0.14 }); s.noise(6000, 3000, 0.7, { type: 'highpass', gain: 0.12, at: 0.15, attack: 0.1 }); },
  splash: (s: Sfx) => { s.tone(120, 38, 0.6, { gain: 0.8 }); s.noise(2400, 220, 1, { type: 'lowpass', gain: 0.95, attack: 0.012 }); s.noise(6500, 2200, 1.3, { type: 'highpass', gain: 0.22, at: 0.12, attack: 0.12 }); [0.35, 0.5, 0.62, 0.8].forEach((at) => s.tone(500 + Math.random() * 500, 220, 0.08, { gain: 0.1, at })); },
  cutin: (s: Sfx) => { s.noise(300, 7000, 0.3, { q: 0.8, gain: 0.42, attack: 0.12 }); s.tone(130, 520, 0.28, { type: 'sawtooth', gain: 0.16 }); s.tone(1046, 1046, 0.3, { type: 'triangle', gain: 0.12, at: 0.2 }); },
  typhoon: (s: Sfx) => {
    s.noise(140, 1100, 1.6, { type: 'lowpass', gain: 1, attack: 0.1 }); s.noise(400, 2200, 1.3, { q: 3, gain: 0.45, attack: 0.3 }); s.noise(1800, 500, 1.4, { q: 5, gain: 0.35, at: 0.25, attack: 0.4 });
    s.tone(80, 40, 0.9, { gain: 0.7 }); chord(s, [523, 659, 784], 0.07, 0.4, { type: 'triangle', gain: 0.1, at: 0.1 });
  },
  frost: (s: Sfx) => { chord(s, [2093, 2637, 3136, 3951, 4699], 0.045, 0.6, { gain: 0.13 }); s.noise(7000, 2500, 0.5, { type: 'highpass', gain: 0.24 }); s.tone(160, 50, 0.3, { gain: 0.4 }); chord(s, [5274, 4186, 6272, 3729], 0.07, 0.16, { type: 'triangle', gain: 0.08, at: 0.34 }); },
  shatter: (s: Sfx) => { s.noise(8000, 3000, 0.28, { type: 'highpass', gain: 0.34 }); chord(s, [4186, 5274, 3520, 6272, 2960], 0.035, 0.2, { type: 'triangle', gain: 0.1 }); },
  strike: (s: Sfx) => { s.noise(8000, 500, 0.16, { gain: 0.8, q: 0.6 }); s.tone(1700, 80, 0.13, { type: 'sawtooth', gain: 0.22 }); s.tone(70, 35, 0.35, { gain: 0.5 }); },
  thunder: (s: Sfx) => { s.noise(9000, 1800, 0.07, { type: 'highpass', gain: 0.5 }); s.noise(220, 50, 1.6, { type: 'lowpass', gain: 0.95, at: 0.3 }); },
  rumble: (s: Sfx) => { s.noise(170, 45, 2.6, { type: 'lowpass', gain: 0.5, at: 0.7, attack: 0.5 }); },
  combo: (s: Sfx) => chord(s, [784, 988, 1175, 1568], 0.055, 0.26, { type: 'square', gain: 0.09 }),
  leap: (s: Sfx) => { s.noise(600, 2600, 0.6, { type: 'lowpass', gain: 0.7, attack: 0.03 }); s.tone(260, 780, 0.4, { gain: 0.14 }); },
  fanfare: (s: Sfx) => [523, 659, 784, 1046].forEach((f, i) => { const d = i === 3 ? 0.8 : 0.18; s.tone(f, f, d, { type: 'triangle', gain: 0.26, at: i * 0.12 }); s.tone(f / 2, f / 2, d, { type: 'square', gain: 0.07, at: i * 0.12 }); if (i === 3) s.tone(f * 1.5, f * 1.5, d, { type: 'triangle', gain: 0.12, at: i * 0.12 }); }),
  record: (s: Sfx) => { SOUNDS.fanfare(s); chord(s, [1318, 1568, 2093], 0.1, 0.5, { type: 'triangle', gain: 0.17, at: 0.55 }); },
  coin: (s: Sfx) => { s.tone(1318, 1318, 0.07, { type: 'square', gain: 0.17 }); s.tone(1760, 1760, 0.22, { type: 'square', gain: 0.17, at: 0.07 }); },
  fail: (s: Sfx) => [392, 349, 294].forEach((f, i) => s.tone(f, f * 0.97, 0.26, { type: 'triangle', gain: 0.2, at: i * 0.17 })),
};
export type SoundName = keyof typeof SOUNDS;
const UI_SOUNDS = new Set<SoundName>(['click', 'deny', 'perfect', 'bite', 'warn', 'frenzyWarn', 'cutin', 'combo', 'counterGood', 'exhausted', 'fanfare', 'record', 'coin', 'fail']);
