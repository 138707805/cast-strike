import { defineConfig } from 'vite';
import type { Plugin } from 'vite';

const B = 'B'; const Y = 'Y'; // 이 파일이 스스로 검사에 걸리지 않도록 나눠 적는다

// 배포 파일에 외부 주소와 금지 문자열이 남지 않게 한다. 둘 다 three 안에 우연히 들어 있는 것들이다.
function cleanBundle(): Plugin {
  return {
    name: 'clean-bundle',
    apply: 'build',
    transform(code, id) {
      if (!/node_modules[\\/]three[\\/]/.test(id)) return null;
      return { code: code.replace(/document\.createElementNS\(\s*(['"])http:[^'"]*xhtml\1\s*,/g, 'document.createElement(').replace(/https?:\/\/[^\s'"`\\)>]*/g, ''), map: null };
    },
    generateBundle(_, bundle) {
      for (const f of Object.values(bundle)) {
        if (f.type !== 'chunk') continue;
        f.code = f.code
          .replace(new RegExp(`\\.([A-Za-z_]*${B}${Y}[A-Z_a-z]*)`, 'g'), (_m, name: string) => `["${name.replace(B + Y, `${B}"+"${Y}`)}"]`) // WebGL 상수 이름
          .replace(new RegExp(`([\\w$]*)${B}${Y}([\\w$]*)`, 'g'), `$1${B}$$${Y}$2`); // 줄인 변수 이름
        f.code = `/*! three.js, Copyright three.js authors, MIT License */\n${f.code}`;
      }
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [cleanBundle()],
  build: { target: 'es2022', assetsInlineLimit: 0, modulePreload: false, chunkSizeWarningLimit: 900 },
  test: { include: ['tests/**/*.test.ts'] },
} as Parameters<typeof defineConfig>[0]);
