import { pick, clamp } from './rng';
import type { Rng } from './rng';
import type { SpotId } from './spots';

export type Grade = 'common' | 'rare' | 'legendary';

export const GRADES: Record<Grade, { label: string; weight: number }> = {
  common: { label: '일반', weight: 0.75 },
  rare: { label: '희귀', weight: 0.2 },
  legendary: { label: '전설', weight: 0.05 },
};

export type Plan = 'fish' | 'eel' | 'ray' | 'puffer' | 'dragon';
export type TailKind = 'fork' | 'fan' | 'moon' | 'point' | 'shark' | 'plume';
export type DorsalKind = 'soft' | 'spiky' | 'ribbon' | 'sail' | 'greatsail' | 'shark' | 'mane' | 'plume' | 'none';
export const PATTERNS = ['none', 'dots', 'blotch', 'bars', 'rings', 'moss', 'candy', 'line', 'veins', 'spots', 'plates', 'bolt'] as const;
export type PatternKind = (typeof PATTERNS)[number];
export type Extra = 'beard' | 'barnacles' | 'spikes' | 'bill' | 'lamp' | 'teeth' | 'gills' | 'horns' | 'whiskers' | 'streamers';

// 3D 체형. 길이 len만 월드 단위이고 나머지는 몸길이에 대한 비율이다.
// top·bottom·side는 코(0)에서 꼬리자루(1)까지 같은 간격으로 잰 윤곽(0~1)으로, 어종의 실루엣을 결정한다.
export interface FishBody {
  plan: Plan;
  len: number;
  height: number;
  width: number;
  top: readonly number[];
  bottom: readonly number[];
  side: readonly number[];
  tail: { kind: TailKind; size: number };
  dorsal: { kind: DorsalKind; h: number; from: number; to: number };
  pectoral: number;
  pattern: PatternKind;
  eye: { s: number; y: number; size: number };
  mouth: number; // 입이 찢어진 길이(몸길이 비율)
  swim: { amp: number; waves: number; freq: number };
  gloss: number; // 비늘 광택 0~1
  extras: readonly Extra[];
}

export interface Species {
  id: string;
  name: string;
  grade: Grade;
  spotId: SpotId;
  minCm: number;
  maxCm: number;
  hp: number; // 전투 체력
  stamina: number; // 맷집. 클수록 릴 감기로 HP가 덜 깎인다
  speed: number; // 도주 속도(m/s)
  pull: number; // 텐션 상승 배수
  frenzyEvery: number; // 폭주 간격(초)
  reward: readonly [number, number];
  colors: { back: string; belly: string; fin: string; mark: string };
  body: FishBody;
  desc: string;
}

export const FISH: readonly Species[] = [
  {
    id: 'pebbling', name: '은비늘 조약이', grade: 'common', spotId: 'ripple',
    minCm: 12, maxCm: 28, hp: 100, stamina: 60, speed: 0.6, pull: 0.75, frenzyEvery: 13, reward: [40, 62],
    colors: { back: '#4b86b4', belly: '#f3fbff', fin: '#8fc4de', mark: '#ffd66b' },
    body: {
      plan: 'fish', len: 1.7, height: 0.235, width: 0.13,
      top: [0.12, 0.55, 0.84, 0.98, 1, 0.88, 0.66, 0.42, 0.26], bottom: [0.1, 0.5, 0.82, 1, 0.98, 0.82, 0.56, 0.34, 0.24], side: [0.2, 0.7, 0.95, 1, 0.96, 0.8, 0.55, 0.32, 0.16],
      tail: { kind: 'fork', size: 0.24 }, dorsal: { kind: 'soft', h: 0.1, from: 0.4, to: 0.66 }, pectoral: 0.13,
      pattern: 'dots', eye: { s: 0.13, y: 0.16, size: 0.034 }, mouth: 0.05, swim: { amp: 0.42, waves: 1.05, freq: 9 }, gloss: 1, extras: [],
    },
    desc: '조약돌 틈에서 반짝이다 들키면 돌인 척한다.',
  },
  {
    id: 'sunnap', name: '볕쬐기 뭉툭이', grade: 'common', spotId: 'ripple',
    minCm: 15, maxCm: 34, hp: 115, stamina: 75, speed: 0.55, pull: 0.85, frenzyEvery: 14, reward: [45, 75],
    colors: { back: '#b9793f', belly: '#ffe9c2', fin: '#e2a45a', mark: '#7c4a22' },
    body: {
      plan: 'fish', len: 1.8, height: 0.32, width: 0.25,
      top: [0.42, 0.82, 0.98, 1, 0.92, 0.78, 0.6, 0.44, 0.34], bottom: [0.4, 0.78, 0.95, 1, 0.95, 0.76, 0.54, 0.38, 0.3], side: [0.5, 0.92, 1, 0.96, 0.84, 0.66, 0.46, 0.3, 0.18],
      tail: { kind: 'fan', size: 0.2 }, dorsal: { kind: 'spiky', h: 0.13, from: 0.26, to: 0.82 }, pectoral: 0.2,
      pattern: 'blotch', eye: { s: 0.13, y: 0.36, size: 0.04 }, mouth: 0.09, swim: { amp: 0.36, waves: 0.95, freq: 7 }, gloss: 0.45, extras: [],
    },
    desc: '낮에는 얕은 바위에 배를 데우느라 입질이 느긋하다.',
  },
  {
    id: 'barley', name: '청보리돔', grade: 'common', spotId: 'ripple',
    minCm: 20, maxCm: 45, hp: 130, stamina: 90, speed: 0.7, pull: 1, frenzyEvery: 12, reward: [55, 90],
    colors: { back: '#2f8f5b', belly: '#eaf7b8', fin: '#7cc25a', mark: '#1b6043' },
    body: {
      plan: 'fish', len: 2.1, height: 0.47, width: 0.17,
      top: [0.1, 0.52, 0.86, 1, 0.98, 0.84, 0.58, 0.3, 0.18], bottom: [0.1, 0.42, 0.72, 0.94, 1, 0.88, 0.56, 0.27, 0.17], side: [0.18, 0.66, 0.95, 1, 0.94, 0.74, 0.46, 0.24, 0.13],
      tail: { kind: 'fork', size: 0.26 }, dorsal: { kind: 'spiky', h: 0.15, from: 0.24, to: 0.84 }, pectoral: 0.2,
      pattern: 'bars', eye: { s: 0.14, y: 0.24, size: 0.038 }, mouth: 0.06, swim: { amp: 0.36, waves: 0.95, freq: 7.5 }, gloss: 0.8, extras: [],
    },
    desc: '떼 지어 돌면 바닷속에 보리밭 물결이 인다.',
  },
  {
    id: 'duskribbon', name: '노을리본 장어', grade: 'rare', spotId: 'ripple',
    minCm: 45, maxCm: 90, hp: 220, stamina: 125, speed: 0.95, pull: 1.4, frenzyEvery: 11, reward: [150, 220],
    colors: { back: '#f0563f', belly: '#ffd9a0', fin: '#ffb03b', mark: '#8e2358' },
    body: {
      plan: 'eel', len: 4.2, height: 0.072, width: 0.052,
      top: [0.3, 0.84, 1, 0.96, 0.92, 0.86, 0.74, 0.52, 0.2], bottom: [0.3, 0.86, 1, 0.98, 0.94, 0.86, 0.72, 0.5, 0.2], side: [0.36, 0.9, 1, 0.98, 0.94, 0.84, 0.68, 0.46, 0.16],
      tail: { kind: 'point', size: 0.1 }, dorsal: { kind: 'ribbon', h: 0.075, from: 0.1, to: 1 }, pectoral: 0.05,
      pattern: 'rings', eye: { s: 0.036, y: 0.3, size: 0.0115 }, mouth: 0.035, swim: { amp: 0.72, waves: 1.7, freq: 6.5 }, gloss: 0.75, extras: [],
    },
    desc: '해 질 녘이면 물 위로 리본을 풀어 노을을 묶어 둔다.',
  },
  {
    id: 'oldrock', name: '갯바위 터줏영감', grade: 'legendary', spotId: 'ripple',
    minCm: 95, maxCm: 170, hp: 340, stamina: 190, speed: 1.1, pull: 1.85, frenzyEvery: 9, reward: [500, 700],
    colors: { back: '#4c5a63', belly: '#d6c9a5', fin: '#6f8a80', mark: '#e8b84a' },
    body: {
      plan: 'fish', len: 4, height: 0.44, width: 0.3,
      top: [0.24, 0.62, 0.92, 1, 0.94, 0.8, 0.6, 0.4, 0.3], bottom: [0.34, 0.8, 0.98, 1, 0.92, 0.76, 0.54, 0.36, 0.28], side: [0.42, 0.86, 1, 0.98, 0.86, 0.66, 0.46, 0.28, 0.18],
      tail: { kind: 'fan', size: 0.24 }, dorsal: { kind: 'spiky', h: 0.17, from: 0.22, to: 0.86 }, pectoral: 0.24,
      pattern: 'moss', eye: { s: 0.15, y: 0.34, size: 0.027 }, mouth: 0.13, swim: { amp: 0.3, waves: 0.9, freq: 4.6 }, gloss: 0.4, extras: ['beard', 'barnacles'],
    },
    desc: '등에 따개비를 인 채 백 년째 같은 바위를 지킨다는 소문.',
  },
  {
    id: 'candybar', name: '사탕줄 나비돔', grade: 'common', spotId: 'coral',
    minCm: 14, maxCm: 30, hp: 120, stamina: 75, speed: 0.75, pull: 0.9, frenzyEvery: 12, reward: [60, 90],
    colors: { back: '#ff5b8f', belly: '#fff3f6', fin: '#ffc23d', mark: '#ffffff' },
    body: {
      plan: 'fish', len: 1.6, height: 0.68, width: 0.13,
      top: [0.05, 0.16, 0.56, 0.9, 1, 0.94, 0.7, 0.32, 0.12], bottom: [0.05, 0.16, 0.5, 0.84, 1, 0.96, 0.72, 0.32, 0.12], side: [0.18, 0.44, 0.84, 1, 0.96, 0.8, 0.52, 0.28, 0.14],
      tail: { kind: 'fan', size: 0.2 }, dorsal: { kind: 'sail', h: 0.24, from: 0.34, to: 0.9 }, pectoral: 0.17,
      pattern: 'candy', eye: { s: 0.19, y: 0.08, size: 0.04 }, mouth: 0.05, swim: { amp: 0.32, waves: 0.85, freq: 8.5 }, gloss: 0.7, extras: ['streamers'],
    },
    desc: '산호 사이를 뱅글뱅글 돌아 줄무늬가 휘었다.',
  },
  {
    id: 'puffbell', name: '볼빵빵 방울복', grade: 'common', spotId: 'coral',
    minCm: 16, maxCm: 36, hp: 140, stamina: 95, speed: 0.6, pull: 1.05, frenzyEvery: 11, reward: [65, 100],
    colors: { back: '#f2a51f', belly: '#fffbe6', fin: '#ff7f50', mark: '#a65412' },
    body: {
      plan: 'puffer', len: 1.6, height: 0.66, width: 0.62,
      top: [0.2, 0.6, 0.86, 0.98, 1, 0.86, 0.5, 0.24, 0.16], bottom: [0.16, 0.64, 0.94, 1, 1, 0.88, 0.5, 0.22, 0.15], side: [0.2, 0.66, 0.94, 1, 0.97, 0.8, 0.44, 0.2, 0.12],
      tail: { kind: 'fan', size: 0.18 }, dorsal: { kind: 'soft', h: 0.13, from: 0.7, to: 0.86 }, pectoral: 0.19,
      pattern: 'dots', eye: { s: 0.2, y: 0.42, size: 0.062 }, mouth: 0.04, swim: { amp: 0.34, waves: 0.7, freq: 10 }, gloss: 0.6, extras: ['spikes'],
    },
    desc: '삐치면 두 배로 부풀고, 칭찬하면 방울 소리를 낸다.',
  },
  {
    id: 'plumechat', name: '산호깃 재롱치', grade: 'common', spotId: 'coral',
    minCm: 22, maxCm: 48, hp: 150, stamina: 90, speed: 0.8, pull: 1, frenzyEvery: 10, reward: [70, 110],
    colors: { back: '#7a4be0', belly: '#ffd7ef', fin: '#ff7ac6', mark: '#35e0d0' },
    body: {
      plan: 'fish', len: 2.2, height: 0.29, width: 0.16,
      top: [0.1, 0.56, 0.9, 1, 0.92, 0.76, 0.56, 0.36, 0.22], bottom: [0.1, 0.46, 0.8, 0.98, 1, 0.84, 0.58, 0.34, 0.2], side: [0.2, 0.68, 0.95, 1, 0.92, 0.74, 0.5, 0.3, 0.15],
      tail: { kind: 'moon', size: 0.34 }, dorsal: { kind: 'plume', h: 0.38, from: 0.24, to: 0.8 }, pectoral: 0.26,
      pattern: 'line', eye: { s: 0.13, y: 0.2, size: 0.034 }, mouth: 0.05, swim: { amp: 0.42, waves: 1, freq: 8 }, gloss: 0.85, extras: ['streamers'],
    },
    desc: '깃털 지느러미를 흔들며 낚싯줄 앞에서 춤부터 춘다.',
  },
  {
    id: 'glasswing', name: '유리날개 가오리', grade: 'rare', spotId: 'coral',
    minCm: 60, maxCm: 130, hp: 245, stamina: 140, speed: 1, pull: 1.45, frenzyEvery: 9.5, reward: [210, 290],
    colors: { back: '#3fc9d8', belly: '#e9ffff', fin: '#a5f3ee', mark: '#ff9ad5' },
    body: {
      plan: 'ray', len: 3.4, height: 0.12, width: 1.12,
      top: [0.3, 0.72, 0.98, 1, 0.74, 0.34, 0.2, 0.14, 0.06], bottom: [0.3, 0.7, 0.95, 1, 0.7, 0.32, 0.19, 0.13, 0.06], side: [0.08, 0.3, 0.72, 1, 0.52, 0.09, 0.024, 0.016, 0.007],
      tail: { kind: 'point', size: 0.12 }, dorsal: { kind: 'none', h: 0, from: 0, to: 0 }, pectoral: 0,
      pattern: 'veins', eye: { s: 0.13, y: 0.72, size: 0.022 }, mouth: 0.02, swim: { amp: 0.14, waves: 1.2, freq: 3.6 }, gloss: 0.9, extras: [],
    },
    desc: '날개 너머로 산호가 그대로 비쳐 그림자만 헤엄치는 듯하다.',
  },
  {
    id: 'rubysail', name: '홍옥돛 임금치', grade: 'legendary', spotId: 'coral',
    minCm: 150, maxCm: 290, hp: 380, stamina: 205, speed: 1.35, pull: 1.9, frenzyEvery: 8, reward: [700, 950],
    colors: { back: '#28337f', belly: '#ffe2c9', fin: '#ff2f55', mark: '#ffd23f' },
    body: {
      plan: 'fish', len: 4.8, height: 0.19, width: 0.12,
      top: [0.14, 0.6, 0.94, 1, 0.9, 0.74, 0.54, 0.34, 0.2], bottom: [0.12, 0.54, 0.88, 1, 0.94, 0.78, 0.54, 0.32, 0.19], side: [0.2, 0.7, 0.96, 1, 0.92, 0.74, 0.52, 0.34, 0.2],
      tail: { kind: 'moon', size: 0.3 }, dorsal: { kind: 'greatsail', h: 0.3, from: 0.14, to: 0.8 }, pectoral: 0.17,
      pattern: 'line', eye: { s: 0.1, y: 0.14, size: 0.02 }, mouth: 0.07, swim: { amp: 0.34, waves: 0.9, freq: 7 }, gloss: 1, extras: ['bill'],
    },
    desc: '붉은 돛을 펴면 해협의 물길이 스스로 비켜선다.',
  },
  {
    id: 'lampkin', name: '등불이 초롱치', grade: 'common', spotId: 'abyss',
    minCm: 18, maxCm: 40, hp: 145, stamina: 90, speed: 0.75, pull: 1, frenzyEvery: 11, reward: [80, 110],
    colors: { back: '#3a2f6b', belly: '#8d7ad6', fin: '#5a4ba5', mark: '#ffe66b' },
    body: {
      plan: 'fish', len: 1.9, height: 0.6, width: 0.44,
      top: [0.36, 0.76, 0.96, 1, 0.92, 0.72, 0.46, 0.26, 0.18], bottom: [0.5, 0.92, 1, 0.98, 0.86, 0.64, 0.4, 0.24, 0.17], side: [0.5, 0.9, 1, 0.94, 0.8, 0.58, 0.36, 0.22, 0.13],
      tail: { kind: 'fan', size: 0.22 }, dorsal: { kind: 'soft', h: 0.14, from: 0.6, to: 0.86 }, pectoral: 0.17,
      pattern: 'none', eye: { s: 0.17, y: 0.46, size: 0.034 }, mouth: 0.22, swim: { amp: 0.36, waves: 0.8, freq: 6.5 }, gloss: 0.3, extras: ['lamp', 'teeth'],
    },
    desc: '이마의 등불로 길 잃은 새우를 집까지 데려다준다.',
  },
  {
    id: 'sawmoray', name: '톱니턱 심연곰치', grade: 'common', spotId: 'abyss',
    minCm: 55, maxCm: 110, hp: 160, stamina: 100, speed: 0.85, pull: 1.1, frenzyEvery: 10, reward: [85, 115],
    colors: { back: '#235d5a', belly: '#b9e08d', fin: '#2f8d78', mark: '#d8f36a' },
    body: {
      plan: 'eel', len: 3.9, height: 0.125, width: 0.088,
      top: [0.3, 0.74, 1, 0.98, 0.92, 0.84, 0.7, 0.46, 0.16], bottom: [0.32, 0.78, 0.98, 1, 0.94, 0.84, 0.68, 0.44, 0.15], side: [0.42, 0.86, 1, 0.98, 0.92, 0.8, 0.62, 0.4, 0.13],
      tail: { kind: 'point', size: 0.09 }, dorsal: { kind: 'ribbon', h: 0.055, from: 0.16, to: 1 }, pectoral: 0,
      pattern: 'spots', eye: { s: 0.052, y: 0.4, size: 0.0115 }, mouth: 0.1, swim: { amp: 0.66, waves: 1.45, freq: 5.6 }, gloss: 0.5, extras: ['teeth'],
    },
    desc: '턱에서 톱질 소리가 나지만 사실은 이갈이 중이다.',
  },
  {
    id: 'ironscale', name: '무쇠비늘 볼치', grade: 'common', spotId: 'abyss',
    minCm: 28, maxCm: 60, hp: 180, stamina: 115, speed: 0.7, pull: 1.15, frenzyEvery: 11, reward: [90, 120],
    colors: { back: '#4a5570', belly: '#b9c4d8', fin: '#77839f', mark: '#ff7a3d' },
    body: {
      plan: 'fish', len: 2.4, height: 0.38, width: 0.22,
      top: [0.2, 0.66, 0.94, 1, 0.95, 0.8, 0.56, 0.34, 0.22], bottom: [0.26, 0.7, 0.96, 1, 0.92, 0.74, 0.5, 0.3, 0.2], side: [0.3, 0.8, 1, 0.98, 0.88, 0.68, 0.44, 0.27, 0.16],
      tail: { kind: 'moon', size: 0.24 }, dorsal: { kind: 'spiky', h: 0.12, from: 0.28, to: 0.8 }, pectoral: 0.17,
      pattern: 'plates', eye: { s: 0.13, y: 0.24, size: 0.03 }, mouth: 0.08, swim: { amp: 0.3, waves: 0.85, freq: 6.2 }, gloss: 1, extras: [],
    },
    desc: '비늘끼리 부딪히면 대장간 소리가 바닥까지 울린다.',
  },
  {
    id: 'boltshark', name: '벼락무늬 상어', grade: 'rare', spotId: 'abyss',
    minCm: 140, maxCm: 260, hp: 275, stamina: 155, speed: 1.15, pull: 1.5, frenzyEvery: 8.5, reward: [270, 350],
    colors: { back: '#2c4a8a', belly: '#e3ecff', fin: '#23386b', mark: '#ffe14a' },
    body: {
      plan: 'fish', len: 4.6, height: 0.2, width: 0.18,
      top: [0.16, 0.6, 0.88, 1, 0.98, 0.8, 0.54, 0.32, 0.22], bottom: [0.08, 0.42, 0.82, 1, 0.96, 0.76, 0.5, 0.3, 0.2], side: [0.24, 0.78, 0.98, 1, 0.92, 0.72, 0.46, 0.27, 0.17],
      tail: { kind: 'shark', size: 0.27 }, dorsal: { kind: 'shark', h: 0.17, from: 0.4, to: 0.56 }, pectoral: 0.24,
      pattern: 'bolt', eye: { s: 0.12, y: 0.12, size: 0.015 }, mouth: 0.1, swim: { amp: 0.4, waves: 0.95, freq: 5.4 }, gloss: 0.45, extras: ['teeth', 'gills'],
    },
    desc: '폭풍 치는 날 태어나 옆구리에 첫 벼락을 새겼다.',
  },
  {
    id: 'stormwyrm', name: '해룡 너울마루', grade: 'legendary', spotId: 'abyss',
    minCm: 320, maxCm: 620, hp: 420, stamina: 230, speed: 1.4, pull: 2, frenzyEvery: 7.5, reward: [900, 1200],
    colors: { back: '#1c6f8c', belly: '#c9fff1', fin: '#37f0d0', mark: '#ffd23f' },
    body: {
      plan: 'dragon', len: 9, height: 0.082, width: 0.07,
      top: [0.42, 1, 0.8, 0.94, 0.98, 0.9, 0.72, 0.46, 0.14], bottom: [0.38, 0.86, 0.76, 0.96, 1, 0.92, 0.72, 0.44, 0.13], side: [0.46, 1, 0.74, 0.94, 1, 0.9, 0.7, 0.42, 0.12],
      tail: { kind: 'plume', size: 0.14 }, dorsal: { kind: 'mane', h: 0.075, from: 0.07, to: 0.98 }, pectoral: 0.13,
      pattern: 'plates', eye: { s: 0.066, y: 0.42, size: 0.0105 }, mouth: 0.085, swim: { amp: 0.78, waves: 1.8, freq: 3.8 }, gloss: 0.9, extras: ['horns', 'whiskers', 'beard', 'teeth'],
    },
    desc: '숨을 고르면 너울이 일고, 뒤척이면 폭풍이 된다.',
  },
];

export const fishById = (id: string): Species | undefined => FISH.find((f) => f.id === id);
export const fishInSpot = (spotId: SpotId) => FISH.filter((f) => f.spotId === spotId);

export function pickFish(spotId: SpotId, rng: Rng): Species {
  const roll = rng();
  const grade: Grade = roll < GRADES.legendary.weight ? 'legendary'
    : roll < GRADES.legendary.weight + GRADES.rare.weight ? 'rare' : 'common';
  return pick(rng, fishInSpot(spotId).filter((f) => f.grade === grade));
}

// 멀리 던질수록 큰 개체가 나오도록 분포를 당긴다(12m는 작은 쪽, 40m는 큰 쪽).
export function rollSize(fish: Species, rng: Rng, castDistance = 20): number {
  const t = rng() ** clamp(1.8 - castDistance / 32, 0.55, 1.6);
  return Math.round((fish.minCm + (fish.maxCm - fish.minCm) * t) * 10) / 10;
}

export const PERFECT_BONUS = 1.1;
export const EXHAUST_BONUS = 1.1;

export function rewardFor(fish: Species, sizeCm: number, perfect = false, exhausted = false): number {
  const t = clamp((sizeCm - fish.minCm) / (fish.maxCm - fish.minCm), 0, 1);
  const base = fish.reward[0] + (fish.reward[1] - fish.reward[0]) * t;
  return Math.round(base * (perfect ? PERFECT_BONUS : 1) * (exhausted ? EXHAUST_BONUS : 1));
}
