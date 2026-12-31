// VERSION은 src/core/version.ts와 함께 올린다(tests/static.test.ts가 일치를 확인).
// 아래 목록은 빌드가 끝난 뒤 scripts/build-sw.mjs가 dist의 실제 파일 이름으로 채운다.
const VERSION = '2.0.0';
const PREFIX = 'cast-strike-';
const CACHE = PREFIX + VERSION;
const SHELL = [
  './',
  './assets/index-CjYuVRhD.js',
  './assets/index-YzgHCG_p.css',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './manifest.webmanifest',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE)
    .then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

// 옛 버전 캐시와, 같은 버전 안에서 해시가 바뀌어 더는 쓰지 않는 파일을 치운다
self.addEventListener('activate', (e) => {
  const keep = new Set(SHELL.map((u) => new URL(u, self.location).href));
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith(PREFIX) && k !== CACHE) await caches.delete(k);
    const cache = await caches.open(CACHE);
    for (const r of await cache.keys()) if (!keep.has(r.url)) await cache.delete(r);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;

  // HTML은 항상 최신을 먼저 받고, 오프라인일 때만 저장본을 쓴다.
  if (request.mode === 'navigate') {
    e.respondWith(fetch(request).then((res) => {
      if (res.ok && !res.redirected) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then((c) => c.put('./', copy))); }
      return res;
    }).catch(() => caches.match('./')));
    return;
  }
  // 나머지는 이름에 해시가 붙거나 버전과 함께 바뀌므로 저장본을 바로 쓴다.
  e.respondWith(caches.match(request).then((hit) => hit || fetch(request)));
});
