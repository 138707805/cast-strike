// 배포할 때 core/version.js와 함께 올린다(tests/static.test.js가 일치를 확인).
const VERSION = '1.0.0';
const PREFIX = 'cast-strike-';
const CACHE = PREFIX + VERSION;
const SHELL = [
  './',
  './manifest.webmanifest',
  './css/style.css',
  './js/main.js',
  './js/debug.js',
  './js/audio/sfx.js',
  './js/core/anglers.js',
  './js/core/economy.js',
  './js/core/fish.js',
  './js/core/game.js',
  './js/core/rng.js',
  './js/core/save.js',
  './js/core/spots.js',
  './js/core/version.js',
  './js/ui/fishart.js',
  './js/ui/hud.js',
  './js/ui/portraits.js',
  './js/ui/render.js',
  './js/ui/screens.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE)
    .then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

async function store(key, res) {
  if (res.ok && !res.redirected) await (await caches.open(CACHE)).put(key, res);
}

self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;

  // HTML은 항상 최신을 먼저 받고, 오프라인일 때만 저장본을 쓴다.
  if (request.mode === 'navigate') {
    e.respondWith(fetch(request).then((res) => {
      e.waitUntil(store('./', res.clone()));
      return res;
    }).catch(() => caches.match('./')));
    return;
  }

  // 나머지는 저장본을 바로 쓰고 뒤에서 갱신한다.
  const fresh = fetch(request).then((res) => {
    e.waitUntil(store(request, res.clone()));
    return res;
  });
  e.respondWith(caches.match(request).then((hit) => hit || fresh));
  e.waitUntil(fresh.catch(() => {}));
});
