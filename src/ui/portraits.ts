// 앵글러 3인의 SVG 초상과 스킬 모티프. 외곽선 없이 면과 빛으로만 그린다.
import type { SkillId } from '../core/anglers';

const stops = (id: string, x2: number, y2: number, ...c: [number, string][]) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${c.map(([o, s]) => `<stop offset="${o}" stop-color="${s}"/>`).join('')}</linearGradient>`;

export const motif: Record<SkillId, string> = {
  typhoon: '<svg viewBox="0 0 200 200" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-linecap="round"><path stroke-width="9" d="M100 100c0-12 18-14 22-2 6 18-16 32-34 24-26-11-24-48 4-60 40-16 80 16 72 60"/><path stroke-width="6" opacity=".75" d="M100 100c0 14-20 14-24 0-6-22 22-38 44-26 30 16 26 60-8 74-46 18-90-22-78-70"/><path stroke-width="3" opacity=".5" d="M20 120C6 60 60 8 120 22M182 86c12 60-42 108-100 94"/></g></svg>',
  frost: `<svg viewBox="0 0 200 200" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="6">${[0, 60, 120, 180, 240, 300].map((a) => `<g transform="rotate(${a} 100 100)"><path d="M100 100V18"/><path d="M100 40l-17-15M100 40l17-15M100 64l-22-19M100 64l22-19" stroke-width="5"/><path d="M100 84l-10-9M100 84l10-9" stroke-width="4" opacity=".7"/></g>`).join('')}</g></svg>`,
  thunder: '<svg viewBox="0 0 200 200" aria-hidden="true"><path fill="currentColor" d="M118 6 44 112h44l-20 82 90-114h-50z"/><path fill="currentColor" opacity=".45" d="M176 20l-26 40h16l-10 34 34-46h-18zM40 22 16 58h14l-8 30 30-40H36z"/></svg>',
};

// 세 사람이 같은 두상 비율을 쓰고 이목구비·머리·옷만 달라진다
const face = (u: string, skin: [string, string, string], o: { jaw?: string; blush?: string } = {}) => `
  <path d="M49 62h22v24c0 7-22 7-22 0z" fill="${skin[2]}"/>
  <ellipse cx="37.500" cy="53" rx="4.200" ry="6.500" fill="${skin[1]}"/><ellipse cx="82.500" cy="53" rx="4.200" ry="6.500" fill="${skin[2]}"/>
  <path d="${o.jaw ?? 'M38 40c0-16 10-24 22-24s22 8 22 24c0 14-2 24-8 31-4 5-9 8-14 8s-10-3-14-8c-6-7-8-17-8-31z'}" fill="url(#${u}sk)"/>
  <path d="M82 40c0 14-2 24-8 31-4 5-9 8-14 8 7-5 11-13 12-22 1-12 0-24-2-37 7 3 12 10 12 20z" fill="${skin[2]}" opacity=".55"/>
  <path d="M60 52c1.500 4 3.500 7 3 9-.4 1.300-2.600 1.500-4.600 1" fill="none" stroke="${skin[2]}" stroke-width="1.500" stroke-linecap="round"/>
  ${o.blush ? `<ellipse cx="46" cy="61" rx="5" ry="2.600" fill="${o.blush}" opacity=".4"/><ellipse cx="74" cy="61" rx="5" ry="2.600" fill="${o.blush}" opacity=".4"/>` : ''}`;

const eye = (x: number, y: number, iris: string, flip: number, h = 4.6) => `<g transform="translate(${x} ${y}) scale(${flip} 1)">
  <path d="M-6.500.6C-4.500-3.200 2.500-4.200 6.200-.6 4 3.200-4 3.800-6.500.6z" fill="#fff"/><ellipse cx=".3" cy="-.1" rx="3.100" ry="${h / 1.35}" fill="${iris}"/><ellipse cx=".3" cy=".3" rx="1.500" ry="1.900" fill="#0b1420"/><circle cx="1.400" cy="-1.300" r=".9" fill="#fff"/>
  <path d="M-7.300.9C-5-4 3-5.200 7.200-1.200 3.200-3.300-3.200-2.700-7.300.9z" fill="#141a26"/></g>`;

const art: Record<SkillId, (u: string) => { defs: string; body: string }> = {
  // 강태공: 바람에 넘긴 짙은 머리, 짧은 수염, 청록 스포츠 재킷과 이마 위 편광 고글
  typhoon: (u) => ({
    defs: stops(`${u}sk`, 0.4, 1, [0, '#e9b68c'], [1, '#c98d63']) + stops(`${u}jk`, 1, 1, [0, '#19c9ad'], [0.55, '#0b7f86'], [1, '#073f52']) + stops(`${u}hr`, 0, 1, [0, '#31506a'], [1, '#101c2c']) + stops(`${u}ln`, 1, 0, [0, '#ffb23e'], [0.5, '#ff5e7a'], [1, '#6a5cff']),
    body: `<path d="M8 124c1-22 12-32 34-37l18 8 18-8c22 5 33 15 34 37z" fill="url(#${u}jk)"/>
      <path d="M42 87l18 9 18-9 4 5-22 17-22-17z" fill="#e8fff9"/><path d="M41 86l19 23-7 15H34c-2-16 0-28 7-38zM79 86l-19 23 7 15h19c2-16 0-28-7-38z" fill="#0a5f6c"/>
      <path d="M10 118c3-14 10-22 22-26l3 5c-10 4-16 11-18 21zM110 118c-3-14-10-22-22-26l-3 5c10 4 16 11 18 21z" fill="#baffea" opacity=".85"/><path d="M59 109h2v15h-2z" fill="#baffea"/>
      ${face(u, ['#e9b68c', '#d49c72', '#a96c49'], { jaw: 'M38 40c0-16 10-24 22-24s22 8 22 24c0 12-1 22-6 29-4 6-10 10-16 10s-12-4-16-10c-5-7-6-17-6-29z' })}
      <path d="M41 58c3 13 9 21 19 21s16-8 19-21c0 5-1 9-3 12-4 6-10 10-16 10s-12-4-16-10c-2-3-3-7-3-12z" fill="#22354a" opacity=".6"/><path d="M52 66.500c5-2.400 11-2.400 16 0-2 1.200-14 1.200-16 0z" fill="#22354a" opacity=".72"/>
      <path d="M53 70c4 2.200 10.500 2 14-1.400-2 4.600-11 5.800-14 1.400z" fill="#fff"/>
      ${eye(50, 51, '#1c8f86', 1, 4)}${eye(70, 51, '#1c8f86', -1, 4)}
      <path d="M42 45.500c4-3.200 10-3.300 15-.6l-.8 2.600c-4.500-1.600-9-1.600-13.600 0zM78 45.500c-4-3.200-10-3.300-15-.6l.8 2.600c4.500-1.600 9-1.600 13.600 0z" fill="#16263a"/>
      <path d="M35 46c-5-20 7-36 26-36 9-6 22-1 27 7 7 1 9 8 6 13 2 5-1 11-6 17l-4 1c1-8-1-14-5-18-10 2-26 2-33-1-5 4-8 10-8 18z" fill="url(#${u}hr)"/>
      <path d="M42 24c12-10 32-12 46-3-10-2-20-1-28 3 9-1 17 1 23 5-12-3-28-3-41-5z" fill="#5f8aa8" opacity=".55"/>
      <path d="M36 33c8-6 40-7 48 0 1 4 0 8-3 10-6 2-13 1-16-3h-10c-3 4-10 5-16 3-3-2-4-6-3-10z" fill="#0c1826"/><path d="M40 34.500c5-2.500 13-3 17-1.500-.5 5-4 8-9 8-5 .5-8-2-8-6.500zM80 34.500c-5-2.500-13-3-17-1.500.5 5 4 8 9 8 5 .5 8-2 8-6.500z" fill="url(#${u}ln)"/><path d="M43 35.500c3-1.500 6-2 9-1.500l-6 5c-2-.5-3-2-3-3.500zM66 34c3-.6 6-.4 9 .4l-6 4.600c-1.800-1-2.800-2.800-3-5z" fill="#fff" opacity=".5"/>`,
  }),
  // 서하: 은청색 단발, 후드 달린 방한 재킷, 투명 고글
  frost: (u) => ({
    defs: stops(`${u}sk`, 0.4, 1, [0, '#ffe6da'], [1, '#f0c3b4']) + stops(`${u}jk`, 1, 1, [0, '#f3fbff'], [0.6, '#a9cdee'], [1, '#5c84c0']) + stops(`${u}hr`, 0.3, 1, [0, '#eefaff'], [0.5, '#a9d8f7'], [1, '#5b8fd0']) + stops(`${u}hd`, 0, 1, [0, '#4a78c4'], [1, '#1b2f6e']) + stops(`${u}ln`, 1, 1, [0, '#d8fbff'], [0.5, '#5cc8ff'], [1, '#3a5fe0']),
    body: `<path d="M24 62C20 28 38 6 60 6s40 22 36 56c-1 14-6 26-14 32H38C30 88 25 76 24 62z" fill="url(#${u}hd)"/>
      <path d="M28 60C26 32 40 13 60 13s34 19 32 47c-1 12-4 22-10 28H38c-6-6-9-16-10-28z" fill="#0f1e4c"/>
      <path d="M22 58c-4 10 0 24 8 32 6 6 14 5 20 3-10-6-18-18-20-34zM98 58c4 10 0 24-8 32-6 6-14 5-20 3 10-6 18-18 20-34z" fill="#fff"/><path d="M24 66c1 9 5 17 12 22M96 66c-1 9-5 17-12 22" stroke="#c4e2f8" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M32 40c-3 14-3 28 2 40 5 2 10 0 12-4L43 44zM88 40c3 14 3 28-2 40-5 2-10 0-12-4l3-32z" fill="#5b8fd0"/>
      <path d="M6 124c2-20 14-30 32-34l22 10 22-10c18 4 30 14 32 34z" fill="url(#${u}jk)"/><path d="M38 90l22 11 22-11 3 6-25 20-25-20z" fill="#24408c"/><path d="M58.500 112h3v12h-3z" fill="#24408c"/><path d="M18 124c1-10 5-18 12-22M102 124c-1-10-5-18-12-22" stroke="#4fd0ff" stroke-width="3.400" fill="none" stroke-linecap="round"/>
      ${face(u, ['#ffe6da', '#f6cfc0', '#d69c92'], { jaw: 'M39 42c0-16 9-25 21-25s21 9 21 25c0 13-3 22-9 29-4 5-8 7.500-12 7.500S52 76 48 71c-6-7-9-16-9-29z', blush: '#ff8fa0' })}
      <path d="M55 69.500c3 1.700 7 1.700 10 0-1.500 3-8.500 3-10 0z" fill="#d85f74"/>
      ${eye(50, 53, '#3fa4f0', 1, 5.4)}${eye(70, 53, '#3fa4f0', -1, 5.4)}<path d="M43.500 46.500c4-2 8-2 12-.6M76.500 46.500c-4-2-8-2-12-.6" stroke="#7fb0de" stroke-width="1.700" fill="none" stroke-linecap="round"/>
      <path d="M35 58c-4-24 5-44 25-44s29 20 25 44c-3-8-5-15-6-23-4 5-8 8-13 10 2-4 3-7 3-11-7 8-16 12-26 13-3 3-6 7-8 11z" fill="url(#${u}hr)"/><path d="M44 27c6-7 16-9 25-6-9 0-16 3-21 9-4 4-7 8-10 14 0-7 2-12 6-17z" fill="#fff" opacity=".75"/>
      <path d="M36 27c10-8 38-8 48 0l-1 8c-14-6-32-6-46 0z" fill="#1b2f6e"/><path d="M40 24c12-7 28-7 40 0 1 6-1 11-6 13-5 1-9-1-11-4h-6c-2 3-6 5-11 4-5-2-7-7-6-13z" fill="url(#${u}ln)" opacity=".94"/><path d="M43 26c7-4 15-5 23-4l-14 11c-5 2-9-1-9-7z" fill="#fff" opacity=".6"/>`,
  }),
  // 하루: 짧게 친 금발, 이어피스와 마이크, 보라·금빛 경기 유니폼
  thunder: (u) => ({
    defs: stops(`${u}sk`, 0.4, 1, [0, '#f7c9a0'], [1, '#d99a70']) + stops(`${u}jk`, 1, 1, [0, '#7a3fc4'], [0.55, '#44218c'], [1, '#1f0f4e']) + stops(`${u}hr`, 0.2, 1, [0, '#fff3a8'], [0.45, '#ffcf3a'], [1, '#d9811a']),
    body: `<path d="M8 124c1-22 13-32 34-36l18 8 18-8c21 4 33 14 34 36z" fill="url(#${u}jk)"/>
      <path d="M42 88l6-6h24l6 6-18 15z" fill="#2a1460"/><path d="M42 88l18 15-3 6-19-17zM78 88l-18 15 3 6 19-17z" fill="#ffcf3a"/>
      <path d="M28 98l16 8-9 3 14 15H28l3-9-9-4zM92 98l-16 8 9 3-14 15h21l-3-9 9-4z" fill="#ffcf3a" opacity=".92"/>
      ${face(u, ['#f7c9a0', '#e6ad83', '#b87850'])}
      <path d="M53 68.500c5 2.600 11 2 15.500-1.900-1.500 6-12.500 7.900-15.500 1.900z" fill="#8c2f3c"/><path d="M54.500 69c4 1.700 9 1.300 12.600-1.100l-.6 1.700c-3.400 1.800-8.400 2-11.200.7z" fill="#fff"/>
      ${eye(50, 52, '#f0a020', 1, 4.8)}${eye(70, 52, '#f0a020', -1, 4.8)}
      <path d="M42.500 47c4-3.600 9-4 14-1.600l-.6 2.300c-4.600-1.300-8.600-1-12.800 1zM77.500 44.500c-4-2.600-9-2.600-13.500.6l.9 2.300c4.200-2 8.200-2.200 12.200-.7z" fill="#a85f14"/>
      <path d="M36 47c-4-10-2-20 4-26l-3-7 9 2 2-9 9 6 6-9 6 8 9-5-1 9 10 1-5 7c5 6 6 14 2 23l-3-3c0-6-2-11-5-14l-5 5-3-7-8 7-3-7-8 8-3-3c-4 4-6 8-6 14z" fill="url(#${u}hr)"/><path d="M46 20l6-6 1 6 8-7 1 6 9-4-3 6c-8-1-16 0-24 5z" fill="#fff" opacity=".6"/>
      <path d="M80 44c6 0 9 4 9 10s-3 10-9 10c-2-6-2-14 0-20z" fill="#1a1038"/><path d="M82.500 48c3 .4 4.500 2.800 4.500 6s-1.500 5.600-4.500 6c-1-4-1-8 0-12z" fill="#ffcf3a"/><path d="M83 63c-2 8-8 12-17 12" stroke="#1a1038" stroke-width="2.200" fill="none" stroke-linecap="round"/><rect x="61" y="72.500" width="7" height="4.400" rx="2.200" fill="#1a1038"/><path d="M84 45C84 22 72 10 60 9" stroke="#1a1038" stroke-width="2.600" fill="none" opacity=".0"/>`,
  }),
};

export function portrait(id: SkillId, uid: string, { bg = true, color = '#fff', deep = '#000' } = {}): string {
  const u = `${uid}-`; const a = art[id](u);
  return `<svg viewBox="0 0 120 124" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><defs>${a.defs}<radialGradient id="${u}bg" cx=".5" cy=".3" r=".85"><stop offset="0" stop-color="${color}" stop-opacity=".62"/><stop offset=".45" stop-color="${color}" stop-opacity=".16"/><stop offset="1" stop-color="${deep}" stop-opacity="0"/></radialGradient></defs>
    ${bg ? `<rect width="120" height="124" fill="${deep}"/><rect width="120" height="124" fill="url(#${u}bg)"/><g color="${color}" opacity=".3"><svg x="-14" y="-20" width="148" height="148" viewBox="0 0 200 200">${motif[id].replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg></g>` : ''}${a.body}</svg>`;
}
