// 모든 소리를 Web Audio로 합성한다. 파일을 읽지 않는다.
export class Sfx {
  constructor(muted = false) {
    this.muted = muted;
    this.ctx = null;
    this.reelIn = 0;
    this.warnIn = 0;
  }

  // 사용자 제스처 안에서만 호출한다(모바일 자동 재생 제한).
  unlock() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!this.ctx) {
      const ctx = this.ctx = new AC();
      this.master = ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.55;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -16;
      this.master.connect(comp).connect(ctx.destination);
      this.noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const d = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
  }

  setMuted(m) {
    this.muted = m;
    if (this.ctx) this.master.gain.setValueAtTime(m ? 0 : 0.55, this.ctx.currentTime);
  }

  pause() { this.ctx?.suspend(); }
  resume() { this.ctx?.resume(); }

  env(gain, t, dur, attack = 0.005) {
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    g.connect(this.master);
    return g;
  }

  tone(f0, f1, dur, { type = 'sine', gain = 0.3, at = 0, attack } = {}) {
    const t = this.ctx.currentTime + at;
    const o = this.ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    o.connect(this.env(gain, t, dur, attack));
    o.start(t); o.stop(t + dur + 0.02);
  }

  noise(f0, f1, dur, { type = 'bandpass', q = 1, gain = 0.3, at = 0, attack } = {}) {
    const t = this.ctx.currentTime + at;
    const s = this.ctx.createBufferSource();
    s.buffer = this.noiseBuf; s.loop = true;
    const f = this.ctx.createBiquadFilter();
    f.type = type; f.Q.value = q;
    f.frequency.setValueAtTime(f0, t);
    f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur);
    s.connect(f).connect(this.env(gain, t, dur, attack));
    s.start(t, Math.random()); s.stop(t + dur + 0.02);
  }

  play(name) {
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    SOUNDS[name](this);
  }

  // 릴 드르륵·텐션 경고음: 매 프레임 상태를 받아 간격마다 짧게 울린다.
  tickReel(dt, reeling, tension, danger) {
    this.reelIn -= dt;
    if (reeling && this.reelIn <= 0) {
      this.reelIn = 0.075 - tension * 0.00035;
      this.play('ratchet');
    }
    this.warnIn -= dt;
    if (danger && this.warnIn <= 0) { this.warnIn = 0.26; this.play('warn'); }
  }
}

const SOUNDS = {
  click: (s) => s.tone(620, 880, 0.07, { type: 'triangle', gain: 0.2 }),
  deny: (s) => { s.tone(220, 180, 0.09, { type: 'square', gain: 0.1 }); s.tone(180, 140, 0.12, { type: 'square', gain: 0.1, at: 0.1 }); },
  cast: (s) => { s.noise(500, 3400, 0.34, { q: 1.4, gain: 0.5, attack: 0.09 }); s.tone(300, 900, 0.22, { gain: 0.07 }); },
  perfect: (s) => [880, 1175, 1568].forEach((f, i) => s.tone(f, f, 0.22, { type: 'triangle', gain: 0.16, at: i * 0.06 })),
  plop: (s) => { s.tone(420, 130, 0.16, { gain: 0.45 }); s.noise(1400, 500, 0.24, { gain: 0.2, at: 0.02 }); },
  nibble: (s) => { s.tone(760, 700, 0.06, { gain: 0.16 }); s.tone(820, 740, 0.06, { gain: 0.16, at: 0.12 }); },
  bite: (s) => { s.tone(300, 80, 0.24, { gain: 0.5 }); s.tone(1318, 1318, 0.4, { type: 'triangle', gain: 0.3 }); s.tone(1760, 1760, 0.45, { type: 'triangle', gain: 0.26, at: 0.09 }); },
  hook: (s) => { s.tone(180, 760, 0.12, { type: 'sawtooth', gain: 0.24 }); s.tone(1200, 420, 0.3, { type: 'triangle', gain: 0.26, at: 0.08 }); s.noise(900, 3000, 0.18, { gain: 0.3 }); },
  ratchet: (s) => { s.noise(2600, 1900, 0.028, { q: 5, gain: 0.24 }); s.tone(210, 170, 0.025, { type: 'square', gain: 0.05 }); },
  warn: (s) => s.tone(980, 940, 0.09, { type: 'square', gain: 0.1 }),
  snap: (s) => { s.noise(5200, 900, 0.09, { type: 'highpass', gain: 0.6 }); s.tone(1500, 90, 0.26, { type: 'sawtooth', gain: 0.28 }); },
  frenzyWarn: (s) => [0, 0.2, 0.4].forEach((at) => { s.tone(440, 660, 0.15, { type: 'sawtooth', gain: 0.16, at }); s.tone(220, 330, 0.15, { type: 'square', gain: 0.09, at }); }),
  frenzy: (s) => { s.noise(180, 1400, 0.6, { type: 'lowpass', gain: 0.7, attack: 0.04 }); s.tone(110, 60, 0.5, { type: 'sawtooth', gain: 0.24 }); },
  cutin: (s) => { s.noise(300, 7000, 0.3, { q: 0.8, gain: 0.42, attack: 0.12 }); s.tone(130, 520, 0.28, { type: 'sawtooth', gain: 0.16 }); s.tone(1046, 1046, 0.3, { type: 'triangle', gain: 0.12, at: 0.2 }); },
  typhoon: (s) => {
    s.noise(140, 1100, 1.3, { type: 'lowpass', gain: 0.95, attack: 0.1 });
    s.noise(400, 2200, 1.1, { q: 3, gain: 0.45, attack: 0.3 });
    s.tone(80, 40, 0.7, { gain: 0.6 });
    [523, 659, 784].forEach((f, i) => s.tone(f, f * 1.01, 0.4, { type: 'triangle', gain: 0.1, at: 0.1 + i * 0.07 }));
  },
  frost: (s) => {
    [2093, 2637, 3136, 3951, 4699].forEach((f, i) => s.tone(f, f * 0.98, 0.5, { gain: 0.12, at: i * 0.045 }));
    s.noise(7000, 2500, 0.5, { type: 'highpass', gain: 0.24 });
    s.tone(160, 50, 0.3, { gain: 0.4 });
  },
  thunder: (s) => {
    for (let i = 0; i < 3; i++) {
      s.noise(8000, 500, 0.16, { gain: 0.75, q: 0.6, at: i * 0.13 });
      s.tone(1800 - i * 200, 80, 0.13, { type: 'sawtooth', gain: 0.2, at: i * 0.13 });
    }
    s.noise(220, 50, 1.3, { type: 'lowpass', gain: 0.95, at: 0.22 });
  },
  combo: (s) => [784, 988, 1175, 1568].forEach((f, i) => s.tone(f, f, 0.26, { type: 'square', gain: 0.09, at: i * 0.055 })),
  leap: (s) => { s.noise(600, 2600, 0.6, { type: 'lowpass', gain: 0.7, attack: 0.03 }); s.tone(260, 780, 0.4, { gain: 0.14 }); },
  fanfare: (s) => [523, 659, 784, 1046].forEach((f, i) => { s.tone(f, f, i === 3 ? 0.7 : 0.18, { type: 'triangle', gain: 0.26, at: i * 0.12 }); s.tone(f / 2, f / 2, i === 3 ? 0.7 : 0.18, { type: 'square', gain: 0.07, at: i * 0.12 }); }),
  record: (s) => { SOUNDS.fanfare(s); [1318, 1568, 2093].forEach((f, i) => s.tone(f, f, 0.5, { type: 'triangle', gain: 0.17, at: 0.55 + i * 0.1 })); },
  coin: (s) => { s.tone(1318, 1318, 0.07, { type: 'square', gain: 0.09 }); s.tone(1760, 1760, 0.22, { type: 'square', gain: 0.09, at: 0.07 }); },
  fail: (s) => [392, 349, 294].forEach((f, i) => s.tone(f, f * 0.97, 0.26, { type: 'triangle', gain: 0.2, at: i * 0.17 })),
};
