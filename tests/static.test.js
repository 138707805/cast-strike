import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { APP_VERSION } from '../public/js/core/version.js';

const ROOT = new URL('../', import.meta.url);
const PUB = new URL('public/', ROOT);
const files = readdirSync(PUB, { recursive: true, withFileTypes: true }).filter((d) => d.isFile())
  .map((d) => `${d.parentPath}/${d.name}`.replace(PUB.pathname, '').replace(/^\//, ''));
const read = (p) => readFileSync(new URL(p, PUB));
const text = (p) => read(p).toString('utf8');
const html = text('index.html');

test('버전은 1.0.0이고 package.json·서비스 워커와 일치한다', () => {
  assert.equal(APP_VERSION, '1.0.0');
  assert.equal(JSON.parse(readFileSync(new URL('package.json', ROOT))).version, APP_VERSION);
  assert.ok(text('sw.js').includes(`const VERSION = '${APP_VERSION}'`));
});
test('저장소 어디에도 금지 문자열이 없다(바이너리 포함)', () => {
  // 이 파일이 스스로 걸리지 않도록 나눠 적는다
  const banned = [['피싱', '스트라이크'], ['Fishing', ' Strike'], ['Fishing', 'Strike'], ['B', 'Y'], ['범', '용']].map((p) => Buffer.from(p.join('')));
  const others = ['README.md', 'package.json', 'scripts/make_icons.mjs', ...readdirSync(new URL('tests/', ROOT)).map((n) => `tests/${n}`)];
  for (const f of [...files.map((n) => `public/${n}`), ...others]) for (const b of banned) assert.ok(!readFileSync(new URL(f, ROOT)).includes(b), `${f}: ${b}`);
});
test('배포 폴더에 외부 URL이 없다', () => { for (const f of files) assert.doesNotMatch(read(f).toString('latin1'), /https?:\/\//, f); });
test('HTML에 인라인 스크립트와 on* 속성이 없다', () => {
  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) { assert.match(m[1], /src="\.\//); assert.equal(m[2].trim(), ''); }
  assert.doesNotMatch(html, /\son[a-z]+\s*=/i);
  assert.doesNotMatch(html, /javascript:/i);
});
test('JS는 외부 패키지를 불러오지 않고 상대 경로만 import한다', () => {
  for (const f of files.filter((x) => x.endsWith('.js'))) {
    for (const m of text(f).matchAll(/^import\s.*?from\s+'([^']+)'/gms)) {
      assert.match(m[1], /^\.\.?\//, f);
      assert.ok(existsSync(new URL(m[1], new URL(f, PUB))), `${f} → ${m[1]}`);
    }
  }
});
test('core 모듈은 DOM을 건드리지 않는다', () => {
  for (const f of files.filter((x) => x.startsWith('js/core/'))) assert.doesNotMatch(text(f), /\b(document|window|navigator|localStorage)\./, f);
});
test('런타임·개발 의존성이 없다', () => {
  const pkg = JSON.parse(readFileSync(new URL('package.json', ROOT)));
  assert.equal(pkg.type, 'module');
  assert.equal(pkg.scripts.test, 'node --test tests/');
  assert.equal(pkg.dependencies, undefined);
  assert.equal(pkg.devDependencies, undefined);
});
test('매니페스트 필수 항목과 아이콘이 갖춰져 있다', () => {
  const m = JSON.parse(text('manifest.webmanifest'));
  assert.deepEqual([m.name, m.short_name, m.lang, m.start_url, m.scope, m.display, m.orientation], ['캐스트 스트라이크', '캐스트 스트라이크', 'ko', './', './', 'standalone', 'any']);
  assert.ok(m.theme_color && m.background_color);
  assert.deepEqual(m.icons.map((i) => `${i.sizes} ${i.purpose}`), ['192x192 any', '512x512 any', '512x512 maskable']);
  for (const i of m.icons) assert.ok(existsSync(new URL(i.src, PUB)), i.src);
});
test('아이콘은 표기한 크기의 진짜 PNG다', () => {
  for (const [f, size] of [['icon-192', 192], ['icon-512', 512], ['icon-maskable-512', 512]]) {
    const b = read(`icons/${f}.png`);
    assert.equal(b.subarray(1, 4).toString(), 'PNG');
    assert.deepEqual([b.readUInt32BE(16), b.readUInt32BE(20)], [size, size]);
  }
});
test('서비스 워커가 앱 셸의 모든 파일을 미리 저장한다', () => {
  const shell = [...text('sw.js').matchAll(/^ {2}'\.\/([^']*)',$/gm)].map((m) => m[1]);
  const need = files.filter((f) => !['sw.js', '_headers', 'index.html'].includes(f));
  assert.deepEqual([...shell].sort(), ['', ...need].sort());
});
test('_headers에 보안 헤더와 sw.js no-cache가 있다', () => {
  const h = text('_headers');
  for (const s of ['X-Content-Type-Options: nosniff', 'Referrer-Policy: no-referrer', "default-src 'self'", "script-src 'self';", "worker-src 'self'", "form-action 'self'"]) assert.ok(h.includes(s), s);
  assert.match(h, /\/sw\.js\n\s+Cache-Control: no-cache/);
});
test('HTML에 PWA·모바일 메타가 있다', () => {
  for (const s of ['lang="ko"', 'viewport-fit=cover', 'rel="manifest"', 'name="theme-color"', 'rel="apple-touch-icon"', 'apple-mobile-web-app-capable']) assert.ok(html.includes(s), s);
});
test('자동 실측용 testid가 모두 있고 HTML 안에서 겹치지 않는다', () => {
  const ids = ['app', 'screen-title', 'btn-start', 'btn-dex', 'btn-shop', 'btn-mute', 'screen-spots', 'screen-fishing', 'hud', 'cast-gauge', 'cast-zone-perfect', 'btn-cast', 'bite-indicator', 'btn-hook', 'btn-reel', 'btn-left', 'btn-right', 'tension-bar', 'tension-fill', 'distance-readout', 'fish-name', 'fish-stamina', 'mana-fill', 'cutin', 'cutin-name', 'screen-result', 'result-card', 'result-name', 'result-size', 'result-grade', 'result-gold', 'btn-result-again', 'btn-result-spots', 'screen-dex', 'screen-shop', 'btn-back', 'toast', 'modal-reset'];
  for (const id of ids) assert.equal(html.split(`data-testid="${id}"`).length - 1, 1, id);
  const js = text('js/ui/hud.js') + text('js/ui/screens.js');
  for (const id of ['skill-card-${i}', 'skill-cd-${i}', 'skill-ready-${i}', 'spot-card-${i}', 'spot-lock-${i}', 'dex-item-${f.id}', 'upgrade-${u.id}']) assert.ok(js.includes(id), id);
});
