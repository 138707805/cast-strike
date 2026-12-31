// 앵글러 3인과 스킬 수치. 효과 적용은 game.ts, 3D 연출은 view/vfx.ts가 fx를 읽어 맡는다.
export type SkillId = 'typhoon' | 'frost' | 'thunder';

export interface SkillFx {
  kind: 'vortex' | 'crystal' | 'bolt';
  duration: number; // 3D 연출 길이(초)
  shake: number;
  zoom: number; // 카메라가 물고기로 파고드는 정도(0~1)
  flash: string;
}

export interface Angler {
  id: SkillId;
  name: string;
  short: string;
  role: string;
  skill: string;
  effect: string;
  cd: number;
  mana: number;
  color: string;
  deep: string;
  fx: SkillFx;
  pull?: number;
  comboPull?: number;
  hpCut?: number;
  damage?: number;
  stun?: number;
  freeze?: number;
  counterMana?: number;
}

export const ANGLERS: readonly Angler[] = [
  {
    id: 'typhoon', name: '태풍의 강태공', short: '강태공', role: '파워',
    skill: '태풍 끌어올리기', effect: '거리 28% 회수, HP 10% 감소, 1.5초 기절',
    cd: 16, mana: 30, color: '#2ff0c8', deep: '#06404a',
    pull: 0.28, comboPull: 0.1, hpCut: 0.1, stun: 1.5,
    fx: { kind: 'vortex', duration: 2.6, shake: 0.5, zoom: 0.35, flash: '#8dffe6' },
  },
  {
    id: 'frost', name: '빙결의 서하', short: '서하', role: '제어',
    skill: '빙결 결계', effect: '5초 동안 도주·폭주·텐션 상승 정지',
    cd: 20, mana: 35, color: '#8fe0ff', deep: '#152c6e',
    freeze: 5, counterMana: 20,
    fx: { kind: 'crystal', duration: 2.2, shake: 0.35, zoom: 0.45, flash: '#d8f6ff' },
  },
  {
    id: 'thunder', name: '번개의 하루', short: '하루', role: '연타·치명',
    skill: '뇌전 쇼크', effect: 'HP 90 피해, 텐션 즉시 안정화',
    cd: 18, mana: 30, color: '#ffd84a', deep: '#4a1f78',
    damage: 90, stun: 0.5,
    fx: { kind: 'bolt', duration: 1.7, shake: 0.7, zoom: 0.3, flash: '#fff6c2' },
  },
];
