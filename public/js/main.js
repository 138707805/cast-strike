import { Game } from './core/game.js';
import { ANGLERS } from './core/anglers.js';
import { SPOTS, spotById } from './core/spots.js';
import { loadSave, writeSave, defaultSave } from './core/save.js';
import { buyUpgrade, unlockSpot } from './core/economy.js';
import { Scene } from './ui/render.js';
import { Hud } from './ui/hud.js';
import * as screens from './ui/screens.js';
import { Sfx } from './audio/sfx.js';
import { installDebug } from './debug.js';

const $ = (id) => document.getElementById(id);
const app = $('app');

const save = loadSave(window.localStorage);
const saveNow = () => { writeSave(window.localStorage, save); refreshGold(); };
const sfx = new Sfx(save.muted);
const scene = new Scene($('scene'));
const hud = new Hud();
const game = new Game({ save, persist: saveNow, onEvent });
const buzz = (ms) => { if (!save.muted) navigator.vibrate?.(ms); };

// 실제 시간 기준 예약. rAF 루프가 돌리므로 화면이 숨겨지면 함께 멈춘다.
let timers = [];
const after = (sec, fn) => timers.push({ left: sec, fn });
function stepTimers(dt) {
  for (const t of timers) t.left -= dt;
  const due = timers.filter((t) => t.left <= 0);
  timers = timers.filter((t) => t.left > 0);
  for (const t of due) t.fn();
}

// ── 화면 이동(계층형 뒤로가기) ───────────────────────
// stack 예: ['title', 'spots', 'fishing', 'result']. history 항목마다 stack을 통째로 싣는다.
const MODALS = { result: $('modal-result'), reset: $('modal-reset'), dexfish: $('modal-dex') };
const BOOT = `${performance.timeOrigin}`;
const TITLES = { title: '', spots: '어장 선택', dex: '도감', shop: '장비 강화' };
let stack = ['title'];
const isModal = (n) => n in MODALS;

const nav = {
  screen: () => stack.findLast((n) => !isModal(n)),
  modal: () => (isModal(stack.at(-1)) ? stack.at(-1) : null),
  go(name) {
    stack = [...stack, name];
    history.pushState({ boot: BOOT, stack }, '');
    render();
  },
  back(n = 1) { history.go(-n); },
  // 디버그용 즉시 이동: 뒤로가기가 그대로 통하도록 중간 단계까지 history에 쌓는다
  jump(next) {
    const keep = next.every((n, i) => i >= stack.length || n === stack[i]) && next.length >= stack.length;
    let depth = stack.length;
    if (!keep) { depth = 1; history.replaceState({ boot: BOOT, stack: next.slice(0, 1) }, ''); }
    for (; depth < next.length; depth++) history.pushState({ boot: BOOT, stack: next.slice(0, depth + 1) }, '');
    stack = next;
    render(true);
  },
  closeModals() { if (nav.modal()) nav.jump(stack.filter((n) => !isModal(n))); },
};

history.replaceState({ boot: BOOT, stack }, '');
window.addEventListener('popstate', (e) => {
  const s = e.state;
  if (!s || s.boot !== BOOT) { history.back(); return; } // 새로고침 이전에 쌓인 항목은 건너뛴다
  if (hud.cutinLeft > 0 && s.stack.length < stack.length) {
    hud.closeCutin();
    history.pushState({ boot: BOOT, stack }, '');
    return;
  }
  if (s.stack.length > stack.length && isModal(s.stack.at(-1))) { history.back(); return; } // 앞으로 가기로 모달을 되살리지 않는다
  stack = s.stack;
  render();
});

// Esc나 시스템 뒤로가기로 dialog가 스스로 닫히면 history도 맞춘다
for (const [name, el] of Object.entries(MODALS)) {
  el.addEventListener('close', () => { if (stack.at(-1) === name) nav.back(); });
}

let current = null;
let shownModal = null;
function render(force = false) {
  const screen = nav.screen();
  const modal = nav.modal();
  if (shownModal && shownModal !== modal) {
    MODALS[shownModal].close(); // Esc로 이미 닫혔으면 아무 일도 없다
    if (shownModal === 'result' && game.mode === 'result') { game.toIdle(); scene.clear(); hud.snapTo(game); }
  }
  shownModal = modal;
  if (screen !== current || force) {
    if (current === 'fishing' && screen !== 'fishing') { game.enter(game.spot.id); timers = []; hud.closeCutin(); $('danger').dataset.on = ''; hud.seen.delete('danger'); }
    current = screen;
    app.dataset.screen = screen;
    for (const n of ['title', 'spots', 'fishing', 'dex', 'shop']) $(`screen-${n}`).hidden = n !== screen;
    $('btn-back').hidden = screen === 'title';
    $('gold-pill').hidden = screen === 'title';
    $('topbar-title').textContent = screen === 'fishing' ? game.spot.name : TITLES[screen];
    refreshScreen();
    releaseAll();
    scene.clear();
    layout();
  }
  if (modal && !MODALS[modal].open) MODALS[modal].showModal();
}

function refreshScreen() {
  if (current === 'title') screens.renderTitle(save);
  else if (current === 'spots') screens.renderSpots(save, pickSpot);
  else if (current === 'dex') screens.renderDex(save, openDexFish);
  else if (current === 'shop') screens.renderShop(save, buy);
  refreshGold();
}

function refreshGold() {
  $('gold').textContent = Math.round(save.gold).toLocaleString('ko-KR');
}

function layout() {
  if (current === 'fishing') {
    const r = $('slot').getBoundingClientRect();
    scene.layout({ x: r.x, y: r.y, w: r.width, h: r.height }, game.spot.id, innerWidth > innerHeight ? 0.43 : 0.38);
  } else if (current === 'title') {
    scene.layout({ x: 0, y: 0, w: innerWidth, h: innerHeight }, SPOTS[0].id, innerWidth > innerHeight ? 0.62 : 0.56);
  }
}

// ── 화면별 동작 ────────────────────────────────────
function startFishing(spotId) {
  timers = [];
  game.enter(spotId);
  hud.snapTo(game);
  nav.jump(['title', 'spots', 'fishing']);
}

function pickSpot(id) {
  if (save.unlocked.includes(id)) {
    sfx.play('click');
    game.enter(id);
    hud.snapTo(game);
    nav.go('fishing');
    return;
  }
  const r = unlockSpot(save, id);
  if (r.ok) {
    saveNow();
    sfx.play('fanfare');
    hud.toast(`${spotById(id).name}이 열렸어요!`);
    refreshScreen();
  } else {
    sfx.play('deny');
    hud.toast(r.reason === 'gold' ? `골드가 ${screens.won(r.need)} 모자라요` : `${r.prev}부터 열어 주세요`);
  }
}

function buy(id) {
  if (!buyUpgrade(save, id).ok) return;
  saveNow();
  sfx.play('coin');
  refreshScreen();
  document.querySelector(`[data-id="${id}"]`)?.classList.add('bought');
}

function openDexFish(id) {
  sfx.play('click');
  const paint = screens.fillDexDetail(save, id, () => nav.back());
  nav.go('dexfish');
  paint();
}

function resetAll() {
  Object.assign(save, defaultSave());
  sfx.setMuted(save.muted);
  refreshMute();
  saveNow();
  game.enter(SPOTS[0].id);
  nav.jump(['title']);
}

function toggleMute() {
  save.muted = !save.muted;
  sfx.setMuted(save.muted);
  saveNow();
  refreshMute();
  sfx.play('click');
}

function refreshMute() {
  $('mute-label').textContent = save.muted ? '소리 켜기' : '소리 끄기';
  $('btn-mute').classList.toggle('muted', save.muted);
}

function openResult() {
  const r = game.result;
  if (!r || nav.screen() !== 'fishing' || nav.modal()) return;
  screens.fillResult(r);
  nav.go('result');
  sfx.play(r.isNew || r.isRecord ? 'record' : 'fanfare');
}

// ── 스킬 ──────────────────────────────────────────
function useSkill(i) {
  const r = game.useSkill(i);
  if (r.ok) return;
  hud.deny(i);
  sfx.play('deny');
  hud.toast(r.reason === 'cooldown' ? `아직 준비 중 · ${r.left.toFixed(1)}초`
    : r.reason === 'mana' ? `마나 부족 · ${Math.ceil(r.need)} 더 필요해요`
      : '물고기를 건 다음에 쓸 수 있어요');
}

// ── 게임 이벤트 → 연출·소리 ─────────────────────────
function onEvent(type, d) {
  switch (type) {
    case 'castStart': sfx.play('click'); hud.snapTo(game); break;
    case 'cast':
      hud.snapTo(game);
      hud.pop({ perfect: '퍼펙트!', good: '좋아요!', miss: '아쉬워요' }[d.quality], d.quality);
      sfx.play('cast');
      if (d.quality === 'perfect') sfx.play('perfect');
      if (d.quality !== 'miss' && scene.tipX) scene.emit('star', scene.tipX, scene.tipY, d.quality === 'perfect' ? 16 : 6, { speed: 190, g: 160, life: 0.8, size: 6, colors: ['#ffd23f', '#ffffff'] });
      break;
    case 'splash': sfx.play('plop'); scene.splash(landX(), 0.8); break;
    case 'nibble': sfx.play('nibble'); break;
    case 'bite': sfx.play('bite'); buzz(60); scene.splash(landX(), 1.2); break;
    case 'hook':
      hud.snapTo(game);
      hud.pop('챔질 성공!', 'good'); sfx.play('hook'); buzz(40);
      scene.fish.x = landX(); scene.fish.y = scene.geo.water + 20;
      scene.addShake(7); scene.splash(landX(), 1.8);
      break;
    case 'frenzyWarn': hud.pop('폭주 임박!', 'danger'); sfx.play('frenzyWarn'); break;
    case 'frenzyStart': hud.pop('폭주!!', 'danger'); sfx.play('frenzy'); buzz([40, 40, 80]); scene.addShake(12); break;
    case 'skill':
      hud.cutin(d.i); sfx.play('cutin');
      after(0.18, () => { scene.angler = d.i; });
      after(0.6, () => {
        scene.impact(d.i, d.combo);
        sfx.play(d.id);
        buzz(d.combo ? [60, 30, 90] : 70);
        if (d.combo) { sfx.play('combo'); hud.pop(d.combo === 'counter' ? '카운터! 마나 +20' : '콤보! 거리 −35%', 'combo'); }
      });
      break;
    case 'fail':
      sfx.play(d.reason === 'snap' ? 'snap' : 'fail');
      if (d.reason === 'snap') after(0.35, () => sfx.play('fail'));
      buzz(d.reason === 'snap' ? 120 : 40);
      scene.iceOn = false;
      scene.fleeFish(d.fish, d.reason === 'snap');
      break;
    case 'catch':
      sfx.play('leap'); buzz([50, 30, 120]);
      scene.leapFish(d.fish, scene.fishLen(d.fish, 1));
      hud.pop('낚았다!', 'perfect');
      after(0.55, () => { scene.emit('coin', scene.geo.x + scene.geo.w * 0.42, scene.geo.water - 40, 26, { speed: 330, spread: 2, g: 620, life: 1.1, size: 7, colors: ['#ffd23f', '#ffe98a'] }); sfx.play('coin'); });
      after(1.15, openResult);
      break;
    default:
  }
}

const landX = () => scene.geo.x + scene.geo.w * (0.56 - 0.36 * Math.min(1, game.castDistance / 40));

// ── 입력 ──────────────────────────────────────────
const held = { reelPtr: null, reelX: 0, drag: 0, left: false, right: false, keyReel: false, keyL: false, keyR: false };
const DRAG_MIN = 22;

function releaseAll() {
  Object.assign(held, { reelPtr: null, drag: 0, left: false, right: false, keyReel: false, keyL: false, keyR: false });
  applyInput();
}
function applyInput() {
  game.input.reel = held.reelPtr !== null || held.keyReel;
  game.input.pull = held.drag || Math.sign((held.right || held.keyR ? 1 : 0) - (held.left || held.keyL ? 1 : 0));
}

// 반응이 중요한 버튼은 누르는 순간 발동하고, 키보드·보조기기의 click(detail 0)도 받는다
function press(el, fn) {
  el.addEventListener('pointerdown', (e) => { if (e.button === 0) fn(e); });
  el.addEventListener('click', (e) => { if (e.detail === 0) fn(null); });
}
const capture = (e) => { try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* 합성 이벤트에는 활성 포인터가 없다 */ } };

function castOrStop() { if (!game.startCast()) game.stopCast(); }

function grabReel(e) { held.reelPtr = e.pointerId; held.reelX = e.clientX; held.drag = 0; }

press($('btn-cast'), castOrStop);
press($('btn-hook'), (e) => {
  // 챔질을 누른 손가락을 떼지 않으면 그대로 릴 감기로 이어진다
  if (game.hook() && e) grabReel(e);
});
$('btn-reel').addEventListener('pointerdown', (e) => { if (e.button === 0) { capture(e); grabReel(e); } });
window.addEventListener('pointermove', (e) => {
  if (e.pointerId !== held.reelPtr) return;
  const dx = e.clientX - held.reelX;
  held.drag = Math.abs(dx) < DRAG_MIN ? 0 : Math.sign(dx);
  // 끝까지 민 손가락이 조금만 되돌아와도 방향이 바뀌도록 기준점을 따라가게 한다
  if (Math.abs(dx) > DRAG_MIN * 2) held.reelX = e.clientX - Math.sign(dx) * DRAG_MIN * 2;
});
const dropReel = (e) => { if (e.pointerId === held.reelPtr) { held.reelPtr = null; held.drag = 0; } };
window.addEventListener('pointerup', dropReel);
window.addEventListener('pointercancel', dropReel);
for (const side of ['left', 'right']) {
  const el = $(`btn-${side}`);
  el.addEventListener('pointerdown', (e) => { if (e.button === 0) { capture(e); held[side] = true; } });
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(t, () => { held[side] = false; });
}
hud.cards.forEach((c, i) => press(c.el, () => useSkill(i)));

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (nav.modal()) return; // dialog가 직접 닫고 close 이벤트로 이어진다
    if (hud.cutinLeft > 0) hud.closeCutin();
    else if (nav.screen() !== 'title') nav.back();
    return;
  }
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.code === 'KeyM' && !e.repeat) { toggleMute(); return; }
  if (nav.screen() !== 'fishing' || nav.modal()) return;
  if (e.code === 'Space') {
    if (e.target.closest?.('button')?.matches(':focus-visible') && !$('controls').contains(e.target)) return;
    e.preventDefault();
    if (e.repeat) return;
    if (game.mode === 'reeling') held.keyReel = true;
    else if (game.mode === 'waiting' || game.mode === 'bite') held.keyReel = game.hook();
    else castOrStop();
  } else if (e.code === 'ArrowLeft') { e.preventDefault(); held.keyL = true; }
  else if (e.code === 'ArrowRight') { e.preventDefault(); held.keyR = true; }
  else if (/^(Digit|Numpad)[1-3]$/.test(e.code) && !e.repeat) useSkill(Number(e.code.at(-1)) - 1);
});
window.addEventListener('keyup', (e) => {
  if (e.code === 'Space') { held.keyReel = false; if ($('controls').contains(e.target)) e.preventDefault(); }
  else if (e.code === 'ArrowLeft') held.keyL = false;
  else if (e.code === 'ArrowRight') held.keyR = false;
});
$('screen-fishing').addEventListener('contextmenu', (e) => e.preventDefault());
window.addEventListener('blur', releaseAll);

for (const t of ['pointerdown', 'pointerup', 'keydown']) window.addEventListener(t, () => sfx.unlock(), { passive: true });

const click = (id, fn) => $(id).addEventListener('click', () => { sfx.play('click'); fn(); });
click('btn-start', () => nav.go('spots'));
click('btn-dex', () => nav.go('dex'));
click('btn-shop', () => nav.go('shop'));
click('btn-reset', () => nav.go('reset'));
click('btn-back', () => { if (hud.cutinLeft > 0) hud.closeCutin(); else nav.back(); });
click('btn-result-again', () => nav.back());
click('btn-result-spots', () => nav.back(2));
click('btn-reset-no', () => nav.back());
click('btn-reset-yes', () => { resetAll(); hud.toast('처음 상태로 돌아왔어요'); });
$('btn-mute').addEventListener('click', toggleMute);

// ── 루프 ──────────────────────────────────────────
let last = performance.now();
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
  last = now;
  stepTimers(dt);
  if (current === 'fishing') {
    applyInput();
    const world = dt * game.timeScale;
    game.update(dt);
    hud.update(game, dt);
    sfx.tickReel(dt, game.mode === 'reeling' && game.input.reel, game.tension, game.mode === 'reeling' && !game.held && game.tension > game.gear.safeHigh);
    scene.draw(game, world, dt);
    if (nav.modal() === 'result') screens.paintResultFish(game.result, now / 1000);
  } else {
    hud.stepOverlays(dt);
    if (current === 'title') scene.draw(null, dt, dt);
  }
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) { releaseAll(); sfx.pause(); } else { last = performance.now(); sfx.resume(); }
});
window.addEventListener('resize', () => { layout(); if (current === 'spots' || current === 'dex') refreshScreen(); });

screens.initTitle();
refreshMute();
render(true);
installDebug({ game, nav, saveNow, resetAll, startFishing });
requestAnimationFrame(frame);

if ('serviceWorker' in navigator && window.isSecureContext) {
  // 새 버전이 설치되면 새 HTML과 옛 JS가 섞이지 않게 다시 연다(플레이 중에는 건드리지 않는다)
  const updating = navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (updating && nav.screen() === 'title') location.reload(); });
  navigator.serviceWorker.register('./sw.js').catch(() => { /* 오프라인 저장이 안 될 뿐 게임은 그대로 돈다 */ });
}
