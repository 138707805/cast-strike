// vite build 뒤에 돈다(postbuild): dist의 실제 파일 목록을 서비스 워커의 프리캐시 목록에 채운다.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = fileURLToPath(new URL('../dist/', import.meta.url));
const SW = `${DIST}sw.js`;
const MARK = '[/* precache */]';

const files = readdirSync(DIST, { recursive: true, withFileTypes: true })
  .filter((d) => d.isFile())
  .map((d) => relative(DIST, `${d.parentPath}/${d.name}`).replaceAll('\\', '/'))
  .filter((f) => f !== 'sw.js' && f !== '_headers')
  .map((f) => (f === 'index.html' ? './' : `./${f}`))
  .sort();

const code = readFileSync(SW, 'utf8');
if (!code.includes(MARK)) throw new Error('sw.js에서 프리캐시 자리를 찾지 못했습니다');
writeFileSync(SW, code.replace(MARK, `[\n${files.map((f) => `  '${f}',`).join('\n')}\n]`));
console.log(`sw.js 프리캐시 ${files.length}개`);
