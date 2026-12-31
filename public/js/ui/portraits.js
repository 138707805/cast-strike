// 앵글러 초상(200×200 SVG 문자열). 카드·컷인·타이틀이 같은 그림을 쓴다.
// uid: 같은 그림이 한 화면에 여러 번 나와도 그라데이션 id가 겹치지 않게 하는 접두어.
const INK = '#0b1b33';

const swirl = (cx, cy, r, sw, color, op = 1) =>
  `<path d="M${cx + r} ${cy}a${r} ${r} 0 1 1-${r}-${r}a${r * 0.72} ${r * 0.72} 0 0 1 ${r * 0.72} ${r * 0.72}a${r * 0.46} ${r * 0.46} 0 1 1-${r * 0.46}-${r * 0.46}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" opacity="${op}"/>`;

const flake = (cx, cy, r, sw, color, op = 1) => {
  let d = '';
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    const p = (k, da = 0) => `${(cx + Math.cos(a + da) * r * k).toFixed(1)} ${(cy + Math.sin(a + da) * r * k).toFixed(1)}`;
    d += `M${cx} ${cy}L${p(1)}M${p(0.55)}L${p(0.85, 0.32)}M${p(0.55)}L${p(0.85, -0.32)}`;
  }
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" opacity="${op}"/>`;
};

const bolt = (x, y, k, color, op = 1) =>
  `<path transform="translate(${x} ${y}) scale(${k})" d="M12 0L0 26h10L4 50 26 18H15L22 0Z" fill="${color}" opacity="${op}"/>`;

const bg = (uid, c0, c1, c2) => `
  <defs><radialGradient id="${uid}bg" cx="50%" cy="38%" r="75%"><stop offset="0" stop-color="${c0}"/><stop offset=".55" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient></defs>
  <rect width="200" height="200" fill="url(#${uid}bg)"/>`;

const FACE = 'M64 92C62 128 82 155 100 158C118 155 138 128 136 92C136 66 64 66 64 92Z';

function typhoon(uid, withBg) {
  return `${withBg ? bg(uid, '#a8ffe6', '#17b99b', '#064b56') + swirl(40, 46, 34, 6, '#e6fff7', 0.5) + swirl(172, 120, 26, 5, '#e6fff7', 0.4) + swirl(20, 140, 20, 4, '#e6fff7', 0.35) : ''}
  <g stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
    <path d="M58 92C40 118 44 158 34 178L70 186 66 120ZM142 92C160 118 156 158 166 178L130 186 134 120Z" fill="#d9e4ea"/>
    <path d="M24 204C28 172 60 160 100 160C140 160 172 172 176 204Z" fill="#0f5e63"/>
    <path d="M100 164L78 204H122Z" fill="#f3efe0"/>
    <path d="M84 140V166C92 174 108 174 116 166V140Z" fill="#c98f63"/>
    <path d="${FACE}" fill="#efbd8f"/>
    <path d="M66 112C70 146 86 172 100 180C114 172 130 146 134 112C128 132 118 138 100 137C82 138 72 132 66 112Z" fill="#eef3f5"/>
    <path d="M82 133C88 126 96 126 100 130C104 126 112 126 118 133C112 138 106 137 100 135C94 137 88 138 82 133Z" fill="#d9e4ea" stroke-width="3"/>
  </g>
  <path d="M90 142C96 147 106 146 112 140" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M100 106L96 120H103" fill="none" stroke="#a8683f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M74 108C78 101 90 101 94 109C88 113 79 113 74 108Z" fill="#fff" stroke="${INK}" stroke-width="3"/>
  <circle cx="86" cy="107" r="4.6" fill="#0c8f7c" stroke="${INK}" stroke-width="1.5"/><circle cx="87.6" cy="105.4" r="1.5" fill="#fff"/>
  <path d="M106 109C110 101 122 101 126 108C121 113 112 113 106 109Z" fill="#fff" stroke="${INK}" stroke-width="3"/>
  <circle cx="115" cy="107" r="4.6" fill="#0c8f7c" stroke="${INK}" stroke-width="1.5"/><circle cx="116.6" cy="105.4" r="1.5" fill="#fff"/>
  <path d="M68 97L95 101L93 94L72 89ZM132 97L105 101L107 94L128 89Z" fill="#f4f8fa" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M122 114L131 124" stroke="#a8683f" stroke-width="3" stroke-linecap="round"/>
  <g stroke="${INK}" stroke-width="4" stroke-linejoin="round">
    <path d="M100 10L6 82C36 98 66 92 100 92C134 92 164 98 194 82Z" fill="#e7b75c"/>
    <path d="M100 10L52 47C70 56 130 56 148 47Z" fill="#f7d58a"/>
    <path d="M30 64C70 78 130 78 170 64L180 72C130 88 70 88 20 72Z" fill="#14c8a8"/>
  </g>
  <path d="M100 12L78 52M100 12L122 52M100 12L100 54M46 84L58 74M154 84L142 74M74 88L80 78M126 88L120 78" stroke="#a9762c" stroke-width="2.4" stroke-linecap="round" opacity=".75"/>
  <path d="M38 78C70 88 130 88 162 78L160 88C130 96 70 96 40 88Z" fill="#7a3d1f" opacity=".35"/>
  ${swirl(100, 30, 9, 3.4, '#0b7f73')}
  <g stroke="${INK}" stroke-width="4" stroke-linejoin="round">
    <path d="M42 174C70 192 130 192 158 174L166 190C130 208 70 208 34 190Z" fill="#14c8a8"/>
    <path d="M154 176C176 166 182 150 200 150L196 172C184 176 178 190 164 192Z" fill="#35e6c4"/>
  </g>`;
}

function frost(uid, withBg) {
  return `${withBg ? bg(uid, '#e9fbff', '#4fa9f2', '#1b2f86') + flake(34, 40, 26, 4, '#fff', 0.65) + flake(174, 58, 20, 3.4, '#fff', 0.55) + flake(180, 150, 13, 3, '#fff', 0.45) + flake(18, 128, 12, 3, '#fff', 0.45) : ''}
  <g stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
    <path d="M100 26C44 26 34 78 40 122C44 154 36 176 28 192L172 192C164 176 156 154 160 122C166 78 156 26 100 26Z" fill="#7fb6ee"/>
    <path d="M18 206C22 172 58 160 100 160C142 160 178 172 182 206Z" fill="#2b4fb8"/>
    <path d="M100 172V206" stroke="#a9dcff" stroke-width="5"/>
    <path d="M86 140V166C94 174 106 174 114 166V140Z" fill="#e9bdb2"/>
    <path d="${FACE}" fill="#ffe9df"/>
  </g>
  <path d="M44 172C36 160 44 150 54 154C56 144 70 142 76 152C84 146 96 150 98 160C108 148 122 146 128 154C136 144 150 146 150 156C162 152 168 164 158 174C162 186 148 192 140 184C132 194 118 192 114 184C106 192 92 192 88 184C80 194 66 192 62 184C52 190 40 184 44 172Z" fill="#f6fbff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <ellipse cx="78" cy="127" rx="8" ry="4.5" fill="#ff9fae" opacity=".55"/><ellipse cx="122" cy="127" rx="8" ry="4.5" fill="#ff9fae" opacity=".55"/>
  <path d="M73 112C75 102 91 101 95 110C95 121 77 123 73 112Z" fill="#fff"/><path d="M105 110C109 101 125 102 127 112C123 123 105 121 105 110Z" fill="#fff"/>
  <ellipse cx="85" cy="112" rx="6.6" ry="8" fill="#2a6de0"/><ellipse cx="85" cy="114.5" rx="4" ry="4.6" fill="#7fd4ff"/><circle cx="85" cy="111" r="3" fill="${INK}"/><circle cx="87.6" cy="108" r="2.2" fill="#fff"/>
  <ellipse cx="115" cy="112" rx="6.6" ry="8" fill="#2a6de0"/><ellipse cx="115" cy="114.5" rx="4" ry="4.6" fill="#7fd4ff"/><circle cx="115" cy="111" r="3" fill="${INK}"/><circle cx="117.6" cy="108" r="2.2" fill="#fff"/>
  <path d="M69 110C74 99 90 98 96 107M131 110C126 99 110 98 104 107M69 110L65 105M131 110L135 105" fill="none" stroke="${INK}" stroke-width="4.4" stroke-linecap="round"/>
  <path d="M75 96C80 92 88 92 93 95M125 96C120 92 112 92 107 95" fill="none" stroke="#3a6fb5" stroke-width="3.4" stroke-linecap="round"/>
  <path d="M94 139C98 142 103 142 107 138" fill="none" stroke="#a03b55" stroke-width="3.6" stroke-linecap="round"/>
  <path d="M100 118L98 126" stroke="#e0a294" stroke-width="2.6" stroke-linecap="round"/>
  <g stroke="${INK}" stroke-width="4" stroke-linejoin="round">
    <path d="M100 34C62 34 50 66 56 108C62 100 66 90 68 80C72 92 74 94 78 98C82 88 86 78 88 68C94 84 100 90 108 96C108 86 108 78 106 70C116 78 126 88 132 98C134 92 136 86 135 80C140 92 142 100 145 108C150 66 138 34 100 34Z" fill="#b9e2ff"/>
    <path d="M56 100C50 124 56 150 48 174L62 168C68 146 62 124 64 106ZM145 100C150 124 144 150 152 174L138 168C132 146 138 124 137 106Z" fill="#a4d4fa"/>
  </g>
  <path d="M72 48C82 40 96 38 106 40M66 62C68 56 72 52 76 50" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".9"/>
  <g stroke="${INK}" stroke-width="4" stroke-linejoin="round">
    <path d="M46 78C44 42 68 18 100 18C132 18 156 42 154 78C150 62 140 50 128 42C112 32 88 32 72 42C60 50 50 62 46 78Z" fill="#f6fbff"/>
  </g>
  <circle cx="138" cy="66" r="14" fill="#1b3fa8" stroke="${INK}" stroke-width="3"/>${flake(138, 66, 10, 2.8, '#eafaff')}`;
}

function thunder(uid, withBg) {
  return `${withBg ? bg(uid, '#fff3a8', '#ff9d2e', '#5a1d8c') + bolt(14, 20, 1.5, '#fff7c4', 0.8) + bolt(162, 104, 1.1, '#fff7c4', 0.7) + bolt(8, 118, 0.9, '#fff7c4', 0.55) : ''}
  <g stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
    <path d="M54 132C36 118 30 92 40 70L20 66C32 54 42 48 52 46L42 24C62 26 78 30 88 36C98 14 130 2 170 8C156 16 150 22 148 30C168 28 184 38 194 56C180 52 170 54 164 60C176 74 178 96 168 118C164 126 156 132 146 134Z" fill="#ffc21f"/>
    <path d="M20 66L40 70C39 60 44 52 52 46C42 48 32 54 20 66ZM170 8C150 8 132 16 124 28C132 26 142 26 148 30C150 22 156 16 170 8ZM194 56C184 38 168 28 148 30C154 38 160 48 164 60C170 54 180 52 194 56ZM42 24L52 46C62 40 74 36 88 36C78 30 62 26 42 24Z" fill="#ff4f9a"/>
    <path d="M22 206C26 176 60 164 100 164C140 164 174 176 178 206Z" fill="#43207c"/>
    <path d="M86 140V168C94 176 106 176 114 168V140Z" fill="#cf8757"/>
    <path d="${FACE}" fill="#f9c596"/>
    <path d="M62 170C70 158 84 160 100 172C116 160 130 158 138 170L130 190C118 184 108 184 100 192C92 184 82 184 70 190Z" fill="#ffc21f"/>
  </g>
  <ellipse cx="77" cy="128" rx="8" ry="4.5" fill="#ff8a5c" opacity=".55"/><ellipse cx="122" cy="129" rx="7" ry="4" fill="#ff8a5c" opacity=".45"/>
  <path d="M72 112C73 100 92 99 95 110C95 123 75 125 72 112Z" fill="#fff"/><path d="M105 110C108 99 127 100 128 112C125 125 105 123 105 110Z" fill="#fff"/>
  <ellipse cx="85" cy="112" rx="6.8" ry="8.2" fill="#c43c00"/><ellipse cx="85" cy="115" rx="4.2" ry="4.4" fill="#ffb43d"/><circle cx="85" cy="111" r="3.2" fill="${INK}"/><circle cx="87.8" cy="107.8" r="2.4" fill="#fff"/>
  <ellipse cx="115" cy="112" rx="6.8" ry="8.2" fill="#c43c00"/><ellipse cx="115" cy="115" rx="4.2" ry="4.4" fill="#ffb43d"/><circle cx="115" cy="111" r="3.2" fill="${INK}"/><circle cx="117.8" cy="107.8" r="2.4" fill="#fff"/>
  <path d="M69 110C73 98 91 97 96 107M131 110C127 98 109 97 104 107M131 110L136 104" fill="none" stroke="${INK}" stroke-width="4.6" stroke-linecap="round"/>
  <path d="M72 95C78 90 86 91 93 96M129 91C122 88 113 90 107 96" fill="none" stroke="#b3650a" stroke-width="4.4" stroke-linecap="round"/>
  <path d="M82 133C92 138 108 137 120 129C119 141 110 148 100 148C91 148 84 142 82 133Z" fill="#fff" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
  <path d="M85 140C94 143 108 142 117 137" fill="none" stroke="#9fb0c4" stroke-width="2"/>
  <path d="M100 117L97 124" stroke="#c57a47" stroke-width="2.8" stroke-linecap="round"/>
  <path d="M127 116L120 126H126L122 135L134 123H128L132 116Z" fill="#8c35e8" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
  <g stroke="${INK}" stroke-width="4" stroke-linejoin="round">
    <path d="M60 118C52 96 54 74 66 62C96 44 140 52 146 84C150 98 146 110 140 118C140 104 136 94 128 86C116 96 98 98 80 90C84 94 86 97 88 101C78 100 70 98 65 92C62 102 61 110 60 118Z" fill="#ffd84a"/>
    <path d="M128 86C132 92 136 98 138 106L146 84C142 78 136 78 128 86ZM65 92C68 96 76 100 88 101C84 94 80 88 74 84Z" fill="#ff4f9a"/>
    <path d="M46 74C62 44 132 38 156 66L160 80C132 58 76 60 50 90Z" fill="#43207c"/>
    <path d="M60 60C80 40 126 38 142 54C146 60 146 66 142 68C122 58 88 60 68 74C60 74 56 66 60 60Z" fill="#34d8ff"/>
  </g>
  <path d="M72 62L84 50M92 56L104 46M114 52L122 46" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".9"/>
  ${bolt(92, 170, 0.6, '#43207c')}`;
}

const DRAW = { typhoon, frost, thunder };

export function portrait(id, uid, { withBg = true } = {}) {
  return `<svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMin slice" aria-hidden="true" focusable="false">${DRAW[id](uid, withBg)}</svg>`;
}

export const motif = {
  typhoon: `<svg viewBox="0 0 200 200" aria-hidden="true">${swirl(100, 100, 84, 13, '#eafff9')}${swirl(100, 100, 50, 7, '#ffffff', 0.7)}</svg>`,
  frost: `<svg viewBox="0 0 200 200" aria-hidden="true">${flake(100, 100, 90, 11, '#f2fcff')}</svg>`,
  thunder: `<svg viewBox="0 0 200 200" aria-hidden="true">${bolt(52, 4, 3.8, '#fffbe0')}</svg>`,
};
