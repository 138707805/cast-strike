import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, test } from 'vitest';
import { APP_VERSION } from '../src/core/version';
import { FISH } from '../src/core/fish';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const walk = (dir: string): string[] => readdirSync(ROOT + dir, { recursive: true, withFileTypes: true }).filter((d) => d.isFile()).map((d) => `${d.parentPath}/${d.name}`.replaceAll('\\', '/').replace(ROOT, ''));
const bytes = (f: string) => readFileSync(ROOT + f);
const text = (f: string) => bytes(f).toString('utf8');

const SRC = walk('src'); const PUB = walk('public'); const DIST = walk('dist');
const MINE = ['index.html', 'README.md', 'package.json', 'vite.config.ts', ...walk('scripts'), ...walk('tests'), ...SRC, ...PUB];
const html = text('index.html');

// 이 파일이 스스로 걸리지 않도록 나눠 적는다
const BANNED = [['피싱', '스트라이크'], ['Fishing', ' Strike'], ['Fishing', 'Strike'], ['넷', '마블'], ['Net', 'marble'], ['B', 'Y'], ['범', '용']].map((p) => p.join(''));

describe('오리지널 IP와 외부 자원 0', () => {
  test.each(BANNED.map((b, i) => [i, b] as const))('금지 문자열 %i번이 저장소와 배포 파일 어디에도 없다(바이너리 포함)', (_, b) => {
    const hit = [...MINE, ...DIST].filter((f) => bytes(f).includes(Buffer.from(b)) || f.includes(b)); expect(hit).toEqual([]);
  });
  test('배포 파일에 외부 URL이 없다(주석 포함)', () => { expect(DIST.filter((f) => /https?:\/\//.test(bytes(f).toString('latin1')))).toEqual([]); });
  test('소스와 public에도 외부 URL이 없다', () => { expect(['index.html', ...SRC, ...PUB].filter((f) => /https?:\/\//.test(bytes(f).toString('latin1')))).toEqual([]); });
  test('실행에 필요한 패키지는 three뿐이다', () => {
    const p = JSON.parse(text('package.json')); expect(Object.keys(p.dependencies)).toEqual(['three']); expect(Object.keys(p.devDependencies).sort()).toEqual(['@types/three', 'typescript', 'vite', 'vitest']);
  });
  test('웹폰트·이미지·소리 파일을 쓰지 않는다', () => {
    expect(DIST.filter((f) => !/\.(html|js|css|webmanifest|png)$/.test(f) && f !== 'dist/_headers')).toEqual([]); expect(DIST.filter((f) => f.endsWith('.png')).every((f) => f.startsWith('dist/icons/'))).toBe(true);
    for (const f of [...SRC, ...DIST].filter((x) => x.endsWith('.css'))) expect(text(f)).not.toMatch(/@font-face|@import/);
  });
});

describe('HTML과 구조', () => {
  test.each([['index.html'], ['dist/index.html']])('%s에 인라인 스크립트와 on* 속성이 없다', (f) => {
    const src = text(f); const tags = [...src.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)]; expect(tags).toHaveLength(1);
    for (const [, attr, body] of tags) { expect(attr).toMatch(/type="module"/); expect(attr).toMatch(/src="/); expect(body!.trim()).toBe(''); }
    expect(src).not.toMatch(/\son[a-z]+\s*=/i); expect(src).not.toMatch(/javascript:/i);
  });
  test('배포 HTML은 상대 경로로만 파일을 부르고 모두 존재한다', () => {
    const refs = [...text('dist/index.html').matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => m[1]!); expect(refs.length).toBeGreaterThanOrEqual(4);
    for (const r of refs) { expect(r).toMatch(/^\.\//); expect(existsSync(`${ROOT}dist/${r.slice(2)}`), r).toBe(true); }
  });
  test('모바일·PWA 메타가 있다', () => { for (const s of ['lang="ko"', 'viewport-fit=cover', 'rel="manifest"', 'name="theme-color"', 'rel="apple-touch-icon"', '<title>캐스트 스트라이크</title>']) expect(html).toContain(s); });
  test('core는 Three와 DOM을 건드리지 않는다', () => {
    for (const f of SRC.filter((x) => x.startsWith('src/core/'))) { expect(text(f), f).not.toMatch(/\b(document|window|navigator|localStorage)\./); for (const m of text(f).matchAll(/from\s+'([^']+)'/g)) expect(m[1], f).toMatch(/^\.\/[a-z]+$/); }
  });
  test('view는 화면(ui)과 진입점을 모르고, ui는 Three를 직접 쓰지 않는다', () => {
    for (const f of SRC.filter((x) => x.startsWith('src/view/'))) expect(text(f), f).not.toMatch(/from '\.\.\/(ui|main|debug|audio)/);
    for (const f of SRC.filter((x) => x.startsWith('src/ui/'))) expect(text(f), f).not.toMatch(/from 'three'/);
  });
  const IDS = ['app', 'game-canvas', 'screen-title', 'btn-start', 'btn-dex', 'btn-shop', 'btn-mute', 'screen-spots', 'screen-fishing', 'hud', 'cast-gauge', 'cast-zone-perfect', 'btn-cast', 'bite-indicator', 'btn-hook', 'btn-reel', 'btn-left', 'btn-right', 'tension-arc', 'tension-bar', 'tension-fill', 'distance-readout', 'fish-name', 'fish-stamina', 'hud-hp', 'fish-hp-fill', 'mana-fill', 'counter-prompt', 'counter-banner', 'combo-banner', 'skill-fx', 'cutin', 'cutin-name', 'screen-result', 'result-card', 'result-showcase', 'result-name', 'result-size', 'result-grade', 'result-gold', 'btn-result-again', 'btn-result-spots', 'screen-dex', 'dex-detail', 'screen-shop', 'btn-back', 'toast', 'modal-reset', 'btn-reset-confirm'];
  test.each(IDS)('testid %s가 HTML에 정확히 하나 있다', (id) => { expect(html.split(`data-testid="${id}"`)).toHaveLength(2); });
  test('반복해서 그리는 testid 틀이 있다', () => {
    const ui = text('src/ui/hud.ts') + text('src/ui/screens.ts');
    for (const id of ['skill-card-${i}', 'skill-cd-${i}', 'skill-ready-${i}', 'spot-card-${i}', 'spot-lock-${i}', 'dex-item-${f.id}', 'upgrade-${u.id}']) expect(ui).toContain(id);
  });
  test('화면 코드가 찾는 요소 id가 모두 HTML 안에 있다', () => {
    const made = text('src/ui/screens.ts'); const have = new Set([...(html + made).matchAll(/\bid="([^"$]+)"/g)].map((m) => m[1]));
    for (const f of ['src/main.ts', 'src/ui/hud.ts', 'src/ui/screens.ts']) for (const m of text(f).matchAll(/\$(?:<[^>]+>)?\('([a-z][\w-]*)'\)/g)) expect(have.has(m[1]!), `${f}: ${m[1]}`).toBe(true);
  });
});

describe('PWA와 버전', () => {
  test('버전이 package.json·서비스 워커와 일치한다', () => {
    expect(APP_VERSION).toBe('2.0.0'); expect(JSON.parse(text('package.json')).version).toBe(APP_VERSION);
    for (const f of ['public/sw.js', 'dist/sw.js']) expect(text(f)).toContain(`const VERSION = '${APP_VERSION}'`);
  });
  test('프리캐시 목록이 dist의 실제 파일과 정확히 일치한다', () => {
    const list = [...text('dist/sw.js').match(/const SHELL = \[([\s\S]*?)\]/)![1]!.matchAll(/'([^']+)'/g)].map((m) => m[1]!);
    const want = DIST.map((f) => f.replace('dist/', './')).filter((f) => f !== './sw.js' && f !== './_headers').map((f) => (f === './index.html' ? './' : f));
    expect(list.sort()).toEqual(want.sort()); expect(list.filter((f) => /assets\/.+-[\w-]{8}\.(js|css)$/.test(f)).length).toBeGreaterThanOrEqual(2);
  });
  test('dist가 지금 소스로 만든 것이다', () => { const js = DIST.filter((f) => /assets\/.*\.js$/.test(f)).map(text).join(''); for (const f of FISH) expect(js).toContain(f.name); expect(js).toContain(APP_VERSION); expect(text('dist/_headers')).toBe(text('public/_headers')); });
  test('manifest가 한국어 단독 실행 앱을 선언하고 아이콘이 실제 PNG다', () => {
    const m = JSON.parse(text('dist/manifest.webmanifest')); expect([m.name, m.lang, m.display, m.start_url, m.scope]).toEqual(['캐스트 스트라이크', 'ko', 'standalone', './', './']);
    expect(m.icons.map((i: { sizes: string; purpose: string }) => `${i.sizes} ${i.purpose}`)).toEqual(['192x192 any', '512x512 any', '512x512 maskable']);
    for (const i of m.icons) { const b = bytes(`dist/${i.src.slice(2)}`); expect(b.subarray(1, 4).toString()).toBe('PNG'); expect(`${b.readUInt32BE(16)}x${b.readUInt32BE(20)}`).toBe(i.sizes); }
  });
  test('보안 헤더가 요구한 값 그대로다', () => {
    const h = text('dist/_headers');
    for (const s of ['X-Content-Type-Options: nosniff', 'Referrer-Policy: no-referrer', "Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self'; connect-src 'self'; font-src 'self'; worker-src 'self'; manifest-src 'self'; base-uri 'self'; form-action 'self'"]) expect(h).toContain(s);
    expect(h).toMatch(/\/sw\.js\n\s+Cache-Control: no-cache/);
  });
});
