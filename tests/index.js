// Node 22의 `node --test tests/`는 디렉터리를 모듈로 불러오므로, 이 파일이 모든 *.test.js를 모아 실행한다.
import { readdirSync } from 'node:fs';

for (const f of readdirSync(new URL('.', import.meta.url)).filter((n) => n.endsWith('.test.js')).sort()) {
  await import(`./${f}`);
}
