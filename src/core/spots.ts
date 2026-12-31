// 어장 3곳. tensionMul·frenzyMul이 난이도, palette와 scene이 3D 하늘·바다·안개·해저를 정한다.
export type SpotId = 'ripple' | 'coral' | 'abyss';

export interface SpotPalette {
  skyTop: string; skyMid: string; skyLow: string;
  sun: string; cloud: string; cloudDark: string;
  seaDeep: string; seaShallow: string; seaGlow: string; foam: string;
  waterTop: string; waterMid: string; waterDeep: string; // 수중에서 위·앞·아래를 볼 때의 물빛
  ray: string; ambUp: string; ambDown: string;
  sand: string; sandDark: string; rock: string; rockTop: string;
  plants: [string, string, string]; glow: string; isle: string; isleTop: string;
}

export interface SpotScene {
  platform: 'rock' | 'pier' | 'boat';
  floor: 'reef' | 'garden' | 'canyon';
  sunDir: [number, number, number];
  sunPower: number; sunSize: number;
  cloudAmount: number; waveAmp: number;
  haze: number; // 수면 위 안개 농도
  fog: number; // 수중 안개 농도
  rays: number; // 신광 세기
  floorDepth: number;
  storm: boolean;
}

export interface Spot {
  id: SpotId; name: string; desc: string; level: string;
  unlock: number; castBase: number; tensionMul: number; frenzyMul: number;
  palette: SpotPalette; scene: SpotScene;
}

export const SPOTS: readonly Spot[] = [
  {
    id: 'ripple', name: '잔물결 갯바위', level: '잔잔함',
    desc: '볕이 좋고 물살이 순한 첫 어장. 손맛을 익히기에 좋아요.',
    unlock: 0, castBase: 20, tensionMul: 1, frenzyMul: 1,
    palette: {
      skyTop: '#1458b8', skyMid: '#3f98e4', skyLow: '#bfe4f4',
      sun: '#fff0c4', cloud: '#ffffff', cloudDark: '#9db9d4',
      seaDeep: '#04506e', seaShallow: '#16a5a8', seaGlow: '#3fe0c0', foam: '#f4ffff',
      waterTop: '#8ff2ea', waterMid: '#1c9fb4', waterDeep: '#07496b',
      ray: '#e4fff4', ambUp: '#9fe4f0', ambDown: '#3b6f72',
      sand: '#e6d3a0', sandDark: '#8d8a68', rock: '#4c585c', rockTop: '#8b9a78',
      plants: ['#3f9a58', '#e98a6a', '#c9d86a'], glow: '#bff7e8', isle: '#4d6f66', isleTop: '#79a05c',
    },
    scene: { platform: 'rock', floor: 'reef', sunDir: [-0.34, 0.5, -0.8], sunPower: 1.12, sunSize: 1, cloudAmount: 0.42, waveAmp: 0.75, haze: 0.0011, fog: 0.034, rays: 1, floorDepth: 9, storm: false },
  },
  {
    id: 'coral', name: '산호빛 해협', level: '거센 물살',
    desc: '노을이 물드는 산호 골짜기. 빠르고 화려한 녀석들이 지나다녀요.',
    unlock: 1500, castBase: 25, tensionMul: 1.12, frenzyMul: 1.15,
    palette: {
      skyTop: '#2c2a7c', skyMid: '#b8467f', skyLow: '#ff9a52',
      sun: '#ffc46b', cloud: '#ff9d86', cloudDark: '#6b3f86',
      seaDeep: '#2a1d5a', seaShallow: '#a0527e', seaGlow: '#ff9a62', foam: '#ffe6cf',
      waterTop: '#ffc78f', waterMid: '#a5568f', waterDeep: '#2b1c5c',
      ray: '#ffd39a', ambUp: '#ffc0a0', ambDown: '#5a3f86',
      sand: '#e8b088', sandDark: '#7d5584', rock: '#5d4270', rockTop: '#a8648a',
      plants: ['#ff4f74', '#ffa733', '#b75cff'], glow: '#ffe08a', isle: '#54315f', isleTop: '#a04f6a',
    },
    scene: { platform: 'pier', floor: 'garden', sunDir: [0.2, 0.115, -0.97], sunPower: 0.95, sunSize: 1.7, cloudAmount: 0.6, waveAmp: 0.85, haze: 0.0014, fog: 0.037, rays: 0.95, floorDepth: 8, storm: false },
  },
  {
    id: 'abyss', name: '폭풍의 심해구', level: '폭풍 경보',
    desc: '번개가 내리꽂히는 밤바다. 바닥이 보이지 않는 골에 전설이 잠들어 있어요.',
    unlock: 5000, castBase: 30, tensionMul: 1.25, frenzyMul: 1.35,
    palette: {
      skyTop: '#0b0f26', skyMid: '#232c52', skyLow: '#4c6184',
      sun: '#b9d0ff', cloud: '#4a5680', cloudDark: '#0c1024',
      seaDeep: '#070b22', seaShallow: '#1b3560', seaGlow: '#3a6a9a', foam: '#c4d8ee',
      waterTop: '#4e7ac0', waterMid: '#1d2a66', waterDeep: '#090a26',
      ray: '#8fb4ff', ambUp: '#6a8ad8', ambDown: '#2a1f5a',
      sand: '#3a4270', sandDark: '#1c1f42', rock: '#343a70', rockTop: '#6a7cc4',
      plants: ['#2bf0d0', '#a56bff', '#3f9cff'], glow: '#5cffe0', isle: '#161b36', isleTop: '#2a3358',
    },
    scene: { platform: 'boat', floor: 'canyon', sunDir: [-0.3, 0.42, -0.85], sunPower: 0.5, sunSize: 0.7, cloudAmount: 0.95, waveAmp: 1.7, haze: 0.0055, fog: 0.043, rays: 0.55, floorDepth: 12, storm: true },
  },
];

export const spotById = (id: string): Spot | undefined => SPOTS.find((s) => s.id === id);
