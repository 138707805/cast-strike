// 앵글러 3인과 스킬 수치. 효과 적용은 game.js, 초상은 ui/portraits.js가 맡는다.
export const ANGLERS = [
  {
    id: 'typhoon', name: '태풍의 강태공', short: '강태공', role: '파워',
    skill: '태풍 끌어올리기', effect: '거리 25% 즉시 회수, 1.5초 기절',
    cd: 16, mana: 30, color: '#14c8a8', deep: '#064b56',
    pull: 0.25, comboPull: 0.1, stun: 1.5,
  },
  {
    id: 'frost', name: '빙결의 서하', short: '서하', role: '제어',
    skill: '빙결 결계', effect: '5초 동안 도주·폭주·텐션 상승 정지',
    cd: 20, mana: 35, color: '#58c4ff', deep: '#1b2f86',
    freeze: 5, counterMana: 20,
  },
  {
    id: 'thunder', name: '번개의 하루', short: '하루', role: '연타·치명',
    skill: '뇌전 쇼크', effect: '스태미나 40 감소, 텐션 즉시 안정화',
    cd: 18, mana: 30, color: '#ffc21f', deep: '#5a1d8c',
    damage: 40, stun: 0.5,
  },
];
