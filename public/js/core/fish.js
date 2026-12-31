import { pick, clamp } from './rng.js';

export const GRADES = {
  common: { label: '일반', weight: 0.75 },
  rare: { label: '희귀', weight: 0.2 },
  legendary: { label: '전설', weight: 0.05 },
};

// stamina: 릴 감기로 지치는 데 드는 맷집(100 기준), speed: 도주 속도(m/s), pull: 텐션 상승 배수,
// frenzyEvery: 폭주 간격(초), art: ui/fishart.js가 읽는 체형 정보.
export const FISH = [
  {
    id: 'pebbling', name: '은비늘 조약이', grade: 'common', spotId: 'ripple',
    minCm: 12, maxCm: 28, stamina: 60, speed: 0.6, pull: 0.75, frenzyEvery: 13, reward: [40, 62],
    colors: { back: '#4b86b4', belly: '#f3fbff', fin: '#8fc4de', mark: '#ffd66b' },
    art: { shape: 'std', h: 0.27, tail: 'fork', dorsal: 'soft', pattern: 'dots' },
    desc: '조약돌 틈에서 반짝이다 들키면 돌인 척한다.',
  },
  {
    id: 'sunnap', name: '볕쬐기 뭉툭이', grade: 'common', spotId: 'ripple',
    minCm: 15, maxCm: 34, stamina: 75, speed: 0.55, pull: 0.85, frenzyEvery: 14, reward: [45, 75],
    colors: { back: '#b9793f', belly: '#ffe9c2', fin: '#e2a45a', mark: '#7c4a22' },
    art: { shape: 'std', h: 0.36, tail: 'fan', dorsal: 'spiky', pattern: 'blotch' },
    desc: '낮에는 얕은 바위에 배를 데우느라 입질이 느긋하다.',
  },
  {
    id: 'barley', name: '청보리돔', grade: 'common', spotId: 'ripple',
    minCm: 20, maxCm: 45, stamina: 90, speed: 0.7, pull: 1, frenzyEvery: 12, reward: [55, 90],
    colors: { back: '#2f8f5b', belly: '#eaf7b8', fin: '#7cc25a', mark: '#1b6043' },
    art: { shape: 'std', h: 0.5, tail: 'fork', dorsal: 'spiky', pattern: 'bars' },
    desc: '떼 지어 돌면 바닷속에 보리밭 물결이 인다.',
  },
  {
    id: 'duskribbon', name: '노을리본 장어', grade: 'rare', spotId: 'ripple',
    minCm: 45, maxCm: 90, stamina: 125, speed: 0.95, pull: 1.4, frenzyEvery: 11, reward: [150, 220],
    colors: { back: '#f0563f', belly: '#ffd9a0', fin: '#ffb03b', mark: '#8e2358' },
    art: { shape: 'eel', h: 0.13, tail: 'point', dorsal: 'ribbon', pattern: 'rings' },
    desc: '해 질 녘이면 물 위로 리본을 풀어 노을을 묶어 둔다.',
  },
  {
    id: 'oldrock', name: '갯바위 터줏영감', grade: 'legendary', spotId: 'ripple',
    minCm: 95, maxCm: 170, stamina: 190, speed: 1.1, pull: 1.85, frenzyEvery: 9, reward: [500, 700],
    colors: { back: '#4c5a63', belly: '#d6c9a5', fin: '#6f8a80', mark: '#e8b84a' },
    art: { shape: 'std', h: 0.5, tail: 'fan', dorsal: 'spiky', pattern: 'moss', beard: true },
    desc: '등에 따개비를 인 채 백 년째 같은 바위를 지킨다는 소문.',
  },
  {
    id: 'candybar', name: '사탕줄 나비돔', grade: 'common', spotId: 'coral',
    minCm: 14, maxCm: 30, stamina: 75, speed: 0.75, pull: 0.9, frenzyEvery: 12, reward: [60, 90],
    colors: { back: '#ff5b8f', belly: '#fff3f6', fin: '#ffc23d', mark: '#ffffff' },
    art: { shape: 'std', h: 0.66, tail: 'fan', dorsal: 'sail', pattern: 'candy' },
    desc: '산호 사이를 뱅글뱅글 돌아 줄무늬가 휘었다.',
  },
  {
    id: 'puffbell', name: '볼빵빵 방울복', grade: 'common', spotId: 'coral',
    minCm: 16, maxCm: 36, stamina: 95, speed: 0.6, pull: 1.05, frenzyEvery: 11, reward: [65, 100],
    colors: { back: '#f2a51f', belly: '#fffbe6', fin: '#ff7f50', mark: '#a65412' },
    art: { shape: 'puffer', h: 0.72, tail: 'fan', dorsal: 'soft', pattern: 'dots' },
    desc: '삐치면 두 배로 부풀고, 칭찬하면 방울 소리를 낸다.',
  },
  {
    id: 'plumechat', name: '산호깃 재롱치', grade: 'common', spotId: 'coral',
    minCm: 22, maxCm: 48, stamina: 90, speed: 0.8, pull: 1, frenzyEvery: 10, reward: [70, 110],
    colors: { back: '#7a4be0', belly: '#ffd7ef', fin: '#ff7ac6', mark: '#35e0d0' },
    art: { shape: 'std', h: 0.33, tail: 'moon', dorsal: 'plume', pattern: 'line' },
    desc: '깃털 지느러미를 흔들며 낚싯줄 앞에서 춤부터 춘다.',
  },
  {
    id: 'glasswing', name: '유리날개 가오리', grade: 'rare', spotId: 'coral',
    minCm: 60, maxCm: 130, stamina: 140, speed: 1, pull: 1.45, frenzyEvery: 9.5, reward: [210, 290],
    colors: { back: '#3fc9d8', belly: '#e9ffff', fin: '#a5f3ee', mark: '#ff9ad5' },
    art: { shape: 'ray', h: 0.6, tail: 'point', dorsal: 'none', pattern: 'veins' },
    desc: '날개 너머로 산호가 그대로 비쳐 그림자만 헤엄치는 듯하다.',
  },
  {
    id: 'rubysail', name: '홍옥돛 임금치', grade: 'legendary', spotId: 'coral',
    minCm: 150, maxCm: 290, stamina: 205, speed: 1.35, pull: 1.9, frenzyEvery: 8, reward: [700, 950],
    colors: { back: '#28337f', belly: '#ffe2c9', fin: '#ff2f55', mark: '#ffd23f' },
    art: { shape: 'std', h: 0.24, tail: 'moon', dorsal: 'greatsail', pattern: 'line', bill: true },
    desc: '붉은 돛을 펴면 해협의 물길이 스스로 비켜선다.',
  },
  {
    id: 'lampkin', name: '등불이 초롱치', grade: 'common', spotId: 'abyss',
    minCm: 18, maxCm: 40, stamina: 90, speed: 0.75, pull: 1, frenzyEvery: 11, reward: [80, 110],
    colors: { back: '#3a2f6b', belly: '#8d7ad6', fin: '#5a4ba5', mark: '#ffe66b' },
    art: { shape: 'std', h: 0.56, tail: 'fan', dorsal: 'soft', pattern: 'none', lamp: true, teeth: true },
    desc: '이마의 등불로 길 잃은 새우를 집까지 데려다준다.',
  },
  {
    id: 'sawmoray', name: '톱니턱 심연곰치', grade: 'common', spotId: 'abyss',
    minCm: 55, maxCm: 110, stamina: 100, speed: 0.85, pull: 1.1, frenzyEvery: 10, reward: [85, 115],
    colors: { back: '#235d5a', belly: '#b9e08d', fin: '#2f8d78', mark: '#d8f36a' },
    art: { shape: 'eel', h: 0.17, tail: 'point', dorsal: 'ribbon', pattern: 'spots', teeth: true },
    desc: '턱에서 톱질 소리가 나지만 사실은 이갈이 중이다.',
  },
  {
    id: 'ironscale', name: '무쇠비늘 볼치', grade: 'common', spotId: 'abyss',
    minCm: 28, maxCm: 60, stamina: 115, speed: 0.7, pull: 1.15, frenzyEvery: 11, reward: [90, 120],
    colors: { back: '#4a5570', belly: '#b9c4d8', fin: '#77839f', mark: '#ff7a3d' },
    art: { shape: 'std', h: 0.44, tail: 'moon', dorsal: 'spiky', pattern: 'plates' },
    desc: '비늘끼리 부딪히면 대장간 소리가 바닥까지 울린다.',
  },
  {
    id: 'boltshark', name: '벼락무늬 상어', grade: 'rare', spotId: 'abyss',
    minCm: 140, maxCm: 260, stamina: 155, speed: 1.15, pull: 1.5, frenzyEvery: 8.5, reward: [270, 350],
    colors: { back: '#2c4a8a', belly: '#e3ecff', fin: '#23386b', mark: '#ffe14a' },
    art: { shape: 'std', h: 0.27, tail: 'shark', dorsal: 'shark', pattern: 'bolt', teeth: true },
    desc: '폭풍 치는 날 태어나 옆구리에 첫 벼락을 새겼다.',
  },
  {
    id: 'stormwyrm', name: '해룡 너울마루', grade: 'legendary', spotId: 'abyss',
    minCm: 320, maxCm: 620, stamina: 230, speed: 1.4, pull: 2, frenzyEvery: 7.5, reward: [900, 1200],
    colors: { back: '#1c6f8c', belly: '#c9fff1', fin: '#37f0d0', mark: '#ffd23f' },
    art: { shape: 'dragon', h: 0.135, tail: 'plume', dorsal: 'mane', pattern: 'plates', beard: true },
    desc: '숨을 고르면 너울이 일고, 뒤척이면 폭풍이 된다.',
  },
];

export const fishById = (id) => FISH.find((f) => f.id === id);
export const fishInSpot = (spotId) => FISH.filter((f) => f.spotId === spotId);

export function pickFish(spotId, rng) {
  const roll = rng();
  const grade = roll < GRADES.legendary.weight ? 'legendary'
    : roll < GRADES.legendary.weight + GRADES.rare.weight ? 'rare' : 'common';
  return pick(rng, fishInSpot(spotId).filter((f) => f.grade === grade));
}

// 멀리 던질수록 큰 개체가 나오도록 분포를 당긴다(12m는 작은 쪽, 40m는 큰 쪽).
export function rollSize(fish, rng, castDistance = 20) {
  const t = rng() ** clamp(1.8 - castDistance / 32, 0.55, 1.6);
  return Math.round((fish.minCm + (fish.maxCm - fish.minCm) * t) * 10) / 10;
}

export const PERFECT_BONUS = 1.1;

export function rewardFor(fish, sizeCm, perfect = false) {
  const t = clamp((sizeCm - fish.minCm) / (fish.maxCm - fish.minCm), 0, 1);
  const base = fish.reward[0] + (fish.reward[1] - fish.reward[0]) * t;
  return Math.round(base * (perfect ? PERFECT_BONUS : 1));
}
