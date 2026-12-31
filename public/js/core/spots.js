// 어장 3곳. tensionMul·frenzyMul이 난이도, palette가 하늘·바다·해저 색을 정한다.
export const SPOTS = [
  {
    id: 'ripple',
    name: '잔물결 갯바위',
    desc: '볕이 좋고 물살이 순한 첫 어장. 손맛을 익히기에 좋아요.',
    level: '잔잔함',
    unlock: 0,
    castBase: 20,
    tensionMul: 1,
    frenzyMul: 1,
    palette: {
      sky: ['#1f8fe0', '#6fd0f7', '#fdf3cf'],
      sun: '#fff6c8', sunPos: [0.24, 0.3], cloud: '#ffffff', isle: ['#6fb7c9', '#3f8f86'],
      far: ['#5fd6dc', '#1fa7c4'], sea: ['#25b9cc', '#0d7fae', '#0a4f86'],
      foam: '#f2ffff', ray: '#eaffff', floor: ['#1b7f9f', '#136486', '#d9b67a'],
      plant: ['#2f9e6b', '#1d7a5c', '#8fd06a'], rock: ['#5d6b7c', '#3b4657'],
    },
  },
  {
    id: 'coral',
    name: '산호빛 해협',
    desc: '노을이 물드는 산호 골짜기. 빠르고 화려한 녀석들이 지나다녀요.',
    level: '거센 물살',
    unlock: 1500,
    castBase: 25,
    tensionMul: 1.12,
    frenzyMul: 1.15,
    palette: {
      sky: ['#5b3fa8', '#ff7e83', '#ffd58a'],
      sun: '#fff0b0', sunPos: [0.3, 0.72], cloud: '#ffc3b0', isle: ['#b05a91', '#74356f'],
      far: ['#ffb08a', '#d86b8e'], sea: ['#2cc3bd', '#1a7fae', '#3b2f82'],
      foam: '#fff4e6', ray: '#ffe9c4', floor: ['#3b5aa6', '#4a3f93', '#f0b48c'],
      plant: ['#ff5f7e', '#ffa14a', '#b56bff'], rock: ['#6d4a86', '#43305f'],
    },
  },
  {
    id: 'abyss',
    name: '폭풍의 심해구',
    desc: '번개가 내리꽂히는 밤바다. 바닥이 보이지 않는 골에 전설이 잠들어 있어요.',
    level: '폭풍 경보',
    unlock: 5000,
    castBase: 30,
    tensionMul: 1.25,
    frenzyMul: 1.35,
    palette: {
      sky: ['#0d1433', '#2b3a6b', '#6a86a8'],
      sun: '#dfeaff', sunPos: [0.26, 0.26], cloud: '#3d4a72', isle: ['#2b3963', '#1a2447'],
      far: ['#4d7296', '#254a73'], sea: ['#1d5c86', '#0e2c5a', '#060d27'],
      foam: '#dff2ff', ray: '#9fd4ff', floor: ['#12305c', '#0c2047', '#1a2a4d'],
      plant: ['#33f0d0', '#7a5cff', '#2a7fd0'], rock: ['#2a3558', '#151d38'],
    },
  },
];

export const spotById = (id) => SPOTS.find((s) => s.id === id);
