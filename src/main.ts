import './ui/style.css';
import { Game } from './core/game';
import type { Dir, Emit, GameEvents } from './core/game';
import { SPOTS, spotById } from './core/spots';
import type { Spot } from './core/spots';
import { FISH, fishById } from './core/fish';
import type { Species } from './core/fish';
import { defaultSave, loadSave, writeSave } from './core/save';
import { buyUpgrade, unlockSpot } from './core/economy';
import type { UpgradeId } from './core/economy';
import { VIEWS, viewOf } from './core/view';
import type { Modal, Screen, View } from './core/view';
import { LAND_TIME, Stage } from './view/stage';
import { Hud } from './ui/hud';
import { $, won } from './ui/dom';
import * as screens from './ui/screens';
import { Sfx } from './audio/sfx';
import { installDebug } from './debug';

const app = $('app');
// 저장소가 막힌 브라우저는 window.localStorage를 읽기만 해도 던지므로 부를 때마다 찾는다(save.ts가 받아 넘긴다)
const store = { getItem: (k: string) => window.localStorage.getItem(k), setItem: (k: string, v: string) => window.localStorage.setItem(k, v) };
const save = loadSave(store);
const saveNow = () => { writeSave(store, save); refreshGold(); };
const sfx = new Sfx(save.muted);
const hud = new Hud();
const game = new Game({ save, persist: saveNow, onEvent: ((type: keyof GameEvents, data?: unknown) => onEvent(type, data)) as Emit });
const stage = Stage.create($<HTMLCanvasElement>('scene'), {
  thunder: () => sfx.play('rumble'), strike: () => sfx.play('strike'),
  splash: (power) => sfx.play(power > 1.4 ? 'splash' : 'plop'), surface: (above) => sfx.surface(above),
});
// 손을 댄 적이 없으면 브라우저가 진동을 막고 경고를 남기므로 부르지 않는다
const buzz = (ms: number | number[]) => { if (!save.muted && navigator.userActivation?.hasBeenActive) navigator.vibrate?.(ms); };

// 실제 시간 기준 예약. rAF 루프가 돌리므로 화면이 숨겨지면 함께 멈춘다.
let timers: { left: number; fn: () => void }[] = [];
const after = (left: number, fn: () => void) => { timers.push({ left, fn }); };
function stepTimers(dt: number) {
  for (const t of timers) t.left -= dt;
  const due = timers.filter((t) => t.left <= 0); timers = timers.filter((t) => t.left > 0);
  for (const t of due) t.fn();
}

// ── 화면 이동(계층형 뒤로가기) ───────────────────────
// stack 예: ['title', 'spots', 'fishing', 'result']. history 항목마다 stack을 통째로 싣는다.
type Name = Screen | Modal;
const MODALS: Record<Modal, HTMLDialogElement> = { result: $('modal-result'), reset: $('modal-reset'), dexfish: $('modal-dex') };
const BOOT = String(performance.timeOrigin);
const TITLES: Record<Screen, string> = { title: '', spots: '어장 선택', fishing: '', dex: '도감', shop: '장비 강화' };
let stack: Name[] = ['title'];
const isModal = (n: Name | undefined): n is Modal => n !== undefined && n in MODALS;

const nav = {
  screen: () => stack.findLast((n): n is Screen => !isModal(n))!,
  modal: (): Modal | null => { const top = stack.at(-1); return isModal(top) ? top : null; },
  go(name: Name) { stack = [...stack, name]; history.pushState({ boot: BOOT, stack }, ''); render(); },
  back(n = 1) { history.go(-n); },
  // 디버그용 즉시 이동: 뒤로가기가 그대로 통하도록 중간 단계까지 history에 쌓는다
  jump(next: Name[]) {
    const keep = next.length >= stack.length && stack.every((n, i) => n === next[i]);
    let depth = stack.length;
    if (!keep) { depth = 1; history.replaceState({ boot: BOOT, stack: next.slice(0, 1) }, ''); }
    for (; depth < next.length; depth++) history.pushState({ boot: BOOT, stack: next.slice(0, depth + 1) }, '');
    stack = next; render(true);
  },
};

history.replaceState({ boot: BOOT, stack }, '');
window.addEventListener('popstate', (e) => {
  const s = e.state as { boot: string; stack: Name[] } | null;
  if (!s || s.boot !== BOOT) { history.back(); return; } // 새로고침 이전에 쌓인 항목은 건너뛴다
  if (hud.cutinLeft > 0 && s.stack.length < stack.length) { hud.closeCutin(); history.pushState({ boot: BOOT, stack }, ''); return; }
  if (s.stack.length > stack.length && isModal(s.stack.at(-1))) { history.back(); return; } // 앞으로 가기로 모달을 되살리지 않는다
  stack = s.stack; render();
});
// Esc나 시스템 뒤로가기로 dialog가 스스로 닫히면 history도 맞춘다
for (const [name, el] of Object.entries(MODALS)) el.addEventListener('close', () => { if (stack.at(-1) === name && !el.open) nav.back(); }); // close는 늦게 오므로 그새 다시 열린 창은 둔다

let forced: View | null = null; let current: Screen | null = null; let shown: Modal | null = null;
const landing = () => stage !== null && stage.landT !== null && nav.modal() === null;
const view = (): View => forced ?? viewOf(nav.screen(), nav.modal(), game.under || landing());

function render(force = false) {
  const screen = nav.screen(); const modal = nav.modal(); forced = null;
  if (shown && shown !== modal) {
    MODALS[shown].close(); // Esc로 이미 닫혔으면 아무 일도 없다
    if (shown === 'result' && game.mode === 'result') { game.toIdle(); hud.snapTo(game); }
  }
  shown = modal; app.dataset.modal = modal ?? '';
  if (screen !== current || force) {
    if (current === 'fishing' && screen !== 'fishing') { game.enter(game.spot.id); timers = []; }
    hud.clear(); current = screen; app.dataset.screen = screen;
    for (const n of ['title', 'spots', 'fishing', 'dex', 'shop'] as const) $(`screen-${n}`).hidden = n !== screen;
    $('btn-back').hidden = $('gold-pill').hidden = screen === 'title';
    $('topbar-title').textContent = screen === 'fishing' ? game.spot.name : TITLES[screen];
    refreshScreen(); releaseAll();
  }
  if (modal && !MODALS[modal].open) MODALS[modal].showModal();
}

function refreshScreen() {
  if (current === 'title') screens.renderTitle(save);
  else if (current === 'spots') screens.renderSpots(save, pickSpot, paintSpot);
  else if (current === 'dex') screens.renderDex(save, openDexFish, paintFish);
  else if (current === 'shop') screens.renderShop(save, buy);
  refreshGold();
}
function refreshGold() { $('gold').textContent = Math.round(save.gold).toLocaleString('ko-KR'); }

// ── 목록 그림: 한 번 찍은 3D 장면을 간직해 두고 다시 쓴다. 한 프레임에 하나씩만 찍는다. ──
const shots = new Map<string, HTMLCanvasElement>(); const queue: (() => void)[] = [];
function shot(key: string, w: number, h: number, draw: (c: HTMLCanvasElement) => void) {
  let c = shots.get(key);
  if (!c) {
    const made = c = document.createElement('canvas'); c.width = w; c.height = h; c.setAttribute('aria-hidden', 'true'); shots.set(key, c);
    queue.push(() => { draw(made); made.classList.add('ready'); });
  }
  return c;
}
const paintSpot = (s: Spot) => shot(`spot:${s.id}`, 720, 480, (c) => stage?.spotThumb(s, c));
const paintFish = (f: Species, known: boolean) => shot(`fish:${f.id}:${known}`, 288, 180, (c) => stage?.thumb(f, known, c));

// ── 화면별 동작 ────────────────────────────────────
function enterSpot(id: string) { timers = []; game.enter(id); stage?.setSpot(game.spot); hud.snapTo(game); }
function startFishing(id: string) { enterSpot(id); nav.jump(['title', 'spots', 'fishing']); }

function pickSpot(id: string) {
  if (save.unlocked.some((s) => s === id)) { sfx.play('click'); enterSpot(id); nav.go('fishing'); return; }
  const r = unlockSpot(save, id);
  if (r.ok) { saveNow(); sfx.play('fanfare'); hud.toast(`${spotById(id)!.name}이 열렸어요!`); refreshScreen(); return; }
  sfx.play('deny');
  hud.toast(r.reason === 'gold' ? `골드가 ${won(r.need)} 모자라요` : r.reason === 'order' ? `${r.prev}부터 열어 주세요` : '지금은 열 수 없어요');
}

function buy(id: UpgradeId) {
  if (!buyUpgrade(save, id).ok) return;
  saveNow(); sfx.play('coin'); refreshScreen();
  const el = document.querySelector<HTMLElement>(`.upgrade[data-id="${id}"]`); el?.classList.add('bought'); el?.focus({ preventScroll: true });
}

function openDexFish(id: string) {
  const f = fishById(id)!; const known = Boolean(save.dex[id]);
  sfx.play('click'); screens.fillDexDetail(save, f, () => nav.back()); $('modal-dex').dataset.known = String(known);
  stage?.showcase.show(f, known); nav.go('dexfish');
}

function resetAll() { Object.assign(save, defaultSave()); sfx.setMuted(save.muted); refreshMute(); saveNow(); enterSpot(SPOTS[0]!.id); nav.jump(['title']); }
function toggleMute() { save.muted = !save.muted; sfx.setMuted(save.muted); saveNow(); refreshMute(); sfx.play('click'); }
function refreshMute() { $('mute-label').textContent = save.muted ? '소리 켜기' : '소리 끄기'; $('btn-mute').classList.toggle('muted', save.muted); }

function openResult() {
  const r = game.result; if (!r || nav.screen() !== 'fishing' || nav.modal()) return;
  timers = []; hud.clear(); screens.fillResult(r); stage?.showcase.show(r.fish); nav.go('result'); sfx.play(r.isNew || r.isRecord ? 'record' : 'fanfare');
}

function useSkill(i: number) {
  const r = game.useSkill(i); if (r.ok) return;
  hud.deny(i); sfx.play('deny');
  hud.toast(r.reason === 'cooldown' ? `아직 준비 중 · ${r.left.toFixed(1)}초` : r.reason === 'mana' ? `마나 부족 · ${Math.ceil(r.need)} 더 필요해요` : '물고기를 건 다음에 쓸 수 있어요');
}

// ── 게임 이벤트 → 연출·소리 ─────────────────────────
function onEvent(type: keyof GameEvents, data: unknown) {
  const get = <K extends keyof GameEvents>(_: K) => data as GameEvents[K];
  forced = null; stage?.on(type, data as never, game);
  switch (type) {
    case 'castStart': sfx.play('click'); hud.snapTo(game); break;
    case 'cast': {
      const { quality } = get('cast'); hud.snapTo(game); sfx.play('cast'); if (quality === 'perfect') sfx.play('perfect');
      hud.pop({ perfect: '퍼펙트!', good: '좋아요!', miss: '아쉬워요' }[quality], quality); break;
    }
    case 'nibble': sfx.play('nibble'); break;
    case 'bite': sfx.play('bite'); buzz(60); break;
    case 'hook': hud.snapTo(game); hud.pop('챔질 성공!', 'good'); sfx.play('hook'); buzz(40); break;
    case 'dash': sfx.play('dash'); buzz(30); break;
    case 'counter': { const c = get('counter'); hud.counter(c.good, c.why); sfx.play(c.good ? 'counterGood' : 'counterBad'); buzz(c.good ? [30, 20, 60] : 50); break; }
    case 'frenzyWarn': hud.pop('폭주 임박!', 'danger'); sfx.play('frenzyWarn'); buzz([30, 60, 30]); break;
    case 'frenzyStart': hud.pop('폭주!!', 'danger'); sfx.play('frenzy'); buzz([40, 40, 80]); break;
    case 'exhausted': hud.pop('탈진! 끌어올려요', 'perfect'); sfx.play('exhausted'); break;
    case 'jump': sfx.play('jump'); break;
    case 'jumpLand': buzz(70); break;
    case 'skill': {
      const { i, id, combo, label } = get('skill'); hud.cutin(i); sfx.play('cutin');
      after(0.42, () => { sfx.play(id); buzz(combo ? [60, 30, 90] : 70); if (combo) { sfx.play('combo'); hud.combo(label, combo === 'counter' ? '마나 +20 · 텐션 안정' : '거리 −38% · 마나 +10'); } });
      break;
    }
    case 'fail': {
      const { reason } = get('fail'); hud.clear(); sfx.play(reason === 'snap' ? 'snap' : 'fail'); if (reason === 'snap') after(0.35, () => sfx.play('fail'));
      buzz(reason === 'snap' ? 120 : 40); break;
    }
    case 'catch':
      timers = []; hud.clear(); sfx.play('leap'); buzz([50, 30, 120]); hud.pop('낚았다!', 'perfect');
      after(0.8, () => sfx.play('coin')); after(LAND_TIME, openResult); break;
    default:
  }
}

// ── 입력 ──────────────────────────────────────────
const held = { reelPtr: null as number | null, reelX: 0, drag: 0, left: false, right: false, keyReel: false, keyL: false, keyR: false };
const DRAG_MIN = 22;

function releaseAll() { Object.assign(held, { reelPtr: null, drag: 0, left: false, right: false, keyReel: false, keyL: false, keyR: false }); applyInput(); }
function applyInput() {
  game.input.reel = held.reelPtr !== null || held.keyReel;
  game.pull((held.drag || Number(held.right || held.keyR) - Number(held.left || held.keyL)) as Dir);
}

// 반응이 중요한 버튼은 누르는 순간 발동하고, 키보드·보조기기의 click(detail 0)도 받는다
function press(el: HTMLElement, fn: (e: PointerEvent | null) => void) {
  el.addEventListener('pointerdown', (e) => { if (e.button === 0) fn(e); });
  el.addEventListener('click', (e) => { if (e.detail === 0) fn(null); });
}
const capture = (e: PointerEvent) => { try { (e.currentTarget as Element).setPointerCapture(e.pointerId); } catch { /* 합성 이벤트에는 활성 포인터가 없다 */ } };
const castOrStop = () => { if (!game.startCast()) game.stopCast(); };
const grabReel = (e: PointerEvent) => { held.reelPtr = e.pointerId; held.reelX = e.clientX; held.drag = 0; applyInput(); };

press($('btn-cast'), castOrStop);
press($('btn-hook'), (e) => { if (game.hook() && e) grabReel(e); }); // 챔질을 누른 손가락을 떼지 않으면 그대로 릴 감기로 이어진다
$('btn-reel').addEventListener('pointerdown', (e) => { if (e.button === 0) { capture(e); grabReel(e); } });
window.addEventListener('pointermove', (e) => {
  if (e.pointerId !== held.reelPtr) return;
  const dx = e.clientX - held.reelX; held.drag = Math.abs(dx) < DRAG_MIN ? 0 : Math.sign(dx);
  // 끝까지 민 손가락이 조금만 되돌아와도 방향이 바뀌도록 기준점을 따라가게 한다
  if (Math.abs(dx) > DRAG_MIN * 2) held.reelX = e.clientX - Math.sign(dx) * DRAG_MIN * 2;
  applyInput();
});
const dropReel = (e: PointerEvent) => { if (e.pointerId === held.reelPtr) { held.reelPtr = null; held.drag = 0; applyInput(); } };
window.addEventListener('pointerup', dropReel); window.addEventListener('pointercancel', dropReel);
for (const side of ['left', 'right'] as const) {
  const el = $(`btn-${side}`);
  el.addEventListener('pointerdown', (e) => { if (e.button === 0) { capture(e); held[side] = true; applyInput(); } });
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) el.addEventListener(t, () => { held[side] = false; applyInput(); });
}
hud.cards.forEach((c, i) => press(c.el, () => useSkill(i)));

// 수조를 좌우로 밀면 물고기가 돈다
for (const id of ['tank-result', 'tank-dex']) {
  const el = $(id); let x: number | null = null;
  el.addEventListener('pointerdown', (e) => { capture(e); x = e.clientX; });
  el.addEventListener('pointermove', (e) => { if (x !== null) { stage?.showcase.drag(e.clientX - x); x = e.clientX; } });
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) el.addEventListener(t, () => { x = null; stage?.showcase.release(); });
}

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (nav.modal()) return; // dialog가 직접 닫고 close 이벤트로 이어진다
    if (hud.cutinLeft > 0) hud.closeCutin(); else if (nav.screen() !== 'title') nav.back();
    return;
  }
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.code === 'KeyM' && !e.repeat) { toggleMute(); return; }
  if (nav.modal() && (e.code === 'ArrowLeft' || e.code === 'ArrowRight')) { stage?.showcase.drag(e.code === 'ArrowLeft' ? -14 : 14); stage?.showcase.release(); return; }
  if (nav.screen() !== 'fishing' || nav.modal()) return;
  if (e.code === 'Space') {
    const target = e.target as Element;
    if (target.closest('button')?.matches(':focus-visible') && !$('controls').contains(target)) return;
    e.preventDefault(); if (e.repeat) return;
    if (game.mode === 'reeling') held.keyReel = true; else if (game.mode === 'waiting' || game.mode === 'bite') held.keyReel = game.hook(); else castOrStop();
  } else if (e.code === 'ArrowLeft') { e.preventDefault(); held.keyL = true; } else if (e.code === 'ArrowRight') { e.preventDefault(); held.keyR = true; } else if (/^(Digit|Numpad)[1-3]$/.test(e.code) && !e.repeat) useSkill(Number(e.code.at(-1)) - 1);
  applyInput();
});
window.addEventListener('keyup', (e) => {
  if (e.code === 'Space') { held.keyReel = false; if ($('controls').contains(e.target as Element)) e.preventDefault(); } else if (e.code === 'ArrowLeft') held.keyL = false; else if (e.code === 'ArrowRight') held.keyR = false;
  applyInput();
});
$('screen-fishing').addEventListener('contextmenu', (e) => e.preventDefault());
window.addEventListener('blur', releaseAll);
for (const t of ['pointerdown', 'pointerup', 'keydown']) window.addEventListener(t, () => sfx.unlock(), { passive: true });

const click = (id: string, fn: () => void) => $(id).addEventListener('click', () => { sfx.play('click'); fn(); });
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
let last = performance.now(); let froze = false;
function frame(now: number) {
  requestAnimationFrame(frame);
  const real = Math.max(0, (now - last) / 1000); last = now;
  const dt = Math.min(0.1, real);
  stepTimers(Math.min(0.25, real)); // 화면이 버벅여도 결과 창은 제시간에 열린다
  if (current === 'fishing') {
    applyInput(); if (nav.modal() === null) { game.update(dt / 2); game.update(dt / 2); } // 느린 프레임도 규칙은 50ms 이하로 잘게 돈다
    hud.update(game, dt);
    const reeling = game.mode === 'reeling'; if (froze && game.freezeLeft <= 0 && reeling) sfx.play('shatter'); froze = game.freezeLeft > 0;
    sfx.tick(dt, reeling && game.input.reel, game.tension, reeling && !game.held && game.tension > game.gear.safeHigh);
  } else hud.stepOverlays(dt);
  if (!stage) return;
  queue.shift()?.();
  const modal = nav.modal(); const tank = modal === 'result' ? 'tank-result' : modal === 'dexfish' ? 'tank-dex' : null;
  const r = tank ? $(tank).getBoundingClientRect() : null; const v = view(); app.dataset.view = v;
  stage.frame(dt, game, { view: v, rect: r && { x: r.x, y: r.y, w: r.width, h: r.height } });
  if (game.mode === 'bite') { const p = stage.bobberOnScreen(); if (p) $('bite').style.transform = `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px)`; }
}

function setView(v: View) {
  if (!VIEWS.includes(v)) return;
  if (v === 'showcase' && stage && !stage.showcase.species) stage.showcase.show(game.fish?.def ?? game.result?.fish ?? FISH[0]!);
  forced = v;
}

refreshMute(); render(true);
installDebug({
  game, screen: nav.screen, modal: nav.modal, view, saveNow, resetAll, startFishing, openResult, setView,
  webgl: () => ({ ok: stage !== null, renderer: stage?.renderer ?? '', ...stage?.stats }),
  open: (screen) => { if (screen === 'fishing') startFishing(game.spot.id); else nav.jump(screen === 'title' ? ['title'] : ['title', screen]); },
  closeModals: () => { if (nav.modal()) nav.jump(stack.filter((n) => !isModal(n))); },
  tick: (seconds) => { game.tick(seconds); stepTimers(seconds); },
});

if (stage) {
  window.addEventListener('resize', () => stage.resize());
  document.addEventListener('visibilitychange', () => { if (document.hidden) { releaseAll(); sfx.pause(); } else { last = performance.now(); sfx.resume(); } });
  requestAnimationFrame((now) => { last = now; frame(now); document.body.classList.add('ready'); });
} else { app.hidden = true; $('nogl').hidden = false; }

if (import.meta.env.PROD && 'serviceWorker' in navigator && window.isSecureContext) {
  // 새 버전이 설치되면 새 HTML과 옛 JS가 섞이지 않게 다시 연다(플레이 중에는 건드리지 않는다)
  const updating = navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (updating && nav.screen() === 'title') location.reload(); });
  navigator.serviceWorker.register('./sw.js').catch(() => { /* 오프라인 저장이 안 될 뿐 게임은 그대로 돈다 */ });
}
