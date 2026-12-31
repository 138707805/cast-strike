// 타이틀·어장·도감·강화·결과 화면. 상태를 받아 DOM을 채우기만 한다.
import { SPOTS, spotById } from '../core/spots.js';
import { GRADES, fishById, fishInSpot } from '../core/fish.js';
import { ANGLERS } from '../core/anglers.js';
import { UPGRADES, MAX_LEVEL, describeUpgrade, upgradeCost } from '../core/economy.js';
import { dexProgress, biggestCatch } from '../core/save.js';
import { APP_VERSION } from '../core/version.js';
import { portrait } from './portraits.js';
import { paintFishCanvas } from './fishart.js';
import { paintSpotCard } from './render.js';

const $ = (id) => document.getElementById(id);
export const won = (n) => `${Math.round(n).toLocaleString('ko-KR')}G`;
const SHADOW = '#0b3a5e';

const UP_ICON = {
  rod: '<path d="M5 43C10 22 24 8 44 5"/><path d="M5 43l5-11" stroke-width="7"/><path d="M44 5c3 8 1 18-2 26"/><circle cx="41.500" cy="35" r="4"/>',
  line: '<path d="M10 8h28M10 40h28"/><path d="M15 8v32M33 8v32"/><path d="M15 15l18 4M15 22l18 4M15 29l18 4"/>',
  reel: '<circle cx="22" cy="24" r="16"/><circle cx="22" cy="24" r="5"/><path d="M22 24l18 12M37 40l8-7"/>',
};

export function initTitle() {
  $('version').textContent = `v${APP_VERSION}`;
  $('trio').innerHTML = ANGLERS.map((a, i) =>
    `<div class="trio-card" style="--c:${a.color};--d:${a.deep}">${portrait(a.id, `trio${i}`)}<span><b>${a.skill}</b></span></div>`).join('');
}

export function renderTitle(save) {
  const best = biggestCatch(save);
  $('title-stats').innerHTML = `
    <div><dt>총 어획</dt><dd>${save.stats.caught}마리</dd></div>
    <div><dt>최대 크기</dt><dd>${best ? `${best.cm.toFixed(1)}cm` : '기록 없음'}</dd></div>
    <div><dt>골드</dt><dd>${won(save.gold)}</dd></div>`;
}

export function renderSpots(save, onPick) {
  $('spot-list').innerHTML = `<p class="page-lead">어디에 던져 볼까요?</p>${SPOTS.map((s, i) => {
    const open = save.unlocked.includes(s.id);
    const prevOpen = i === 0 || save.unlocked.includes(SPOTS[i - 1].id);
    const p = dexProgress(save, s.id);
    const rich = save.gold >= s.unlock;
    const lock = !prevOpen ? `${SPOTS[i - 1].name}부터 열어 주세요`
      : rich ? `${won(s.unlock)}로 열기` : `${won(s.unlock)} 필요 · ${won(s.unlock - save.gold)} 부족`;
    return `<button type="button" class="spot ${open ? '' : 'locked'}" data-testid="spot-card-${i}" data-spot="${s.id}">
      <canvas aria-hidden="true"></canvas>
      <span class="spot-info"><span class="spot-tag">${s.level} · 캐스팅 ${s.castBase}m</span><b>${s.name}</b><small>${s.desc}</small>
        <span class="spot-dex">도감 ${p.found}/${p.total}<i style="--p:${p.pct}%"></i></span></span>
      <span class="spot-lock ${prevOpen && rich ? 'can' : ''}" data-testid="spot-lock-${i}" ${open ? 'hidden' : ''}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="3"/><path d="M8 10V7a4 4 0 018 0v3"/></svg>${lock}</span>
    </button>`;
  }).join('')}`;
  for (const el of $('spot-list').querySelectorAll('.spot')) {
    paintSpotCard(el.querySelector('canvas'), spotById(el.dataset.spot));
    el.addEventListener('click', () => onPick(el.dataset.spot));
  }
}

export function renderDex(save, onOpen) {
  const all = dexProgress(save);
  $('dex-body').innerHTML = `<div class="dex-total"><b>${all.pct}%</b><span>전체 완성률 · ${all.found}/${all.total}종 발견</span><i style="--p:${all.pct}%"></i></div>${SPOTS.map((s) => {
    const p = dexProgress(save, s.id);
    return `<section class="dex-group"><h2>${s.name}<span>${p.found}/${p.total} · ${p.pct}%</span></h2><div class="dex-grid">${fishInSpot(s.id).map((f) => {
      const e = save.dex[f.id];
      return `<button type="button" class="dex-item ${e ? '' : 'unknown'}" data-testid="dex-item-${f.id}" data-id="${f.id}" data-grade="${f.grade}">
        <canvas aria-hidden="true"></canvas><em class="grade" data-grade="${f.grade}">${GRADES[f.grade].label}</em>
        <b>${e ? f.name : '???'}</b><small>${e ? `최대 ${e.maxCm.toFixed(1)}cm · ${e.count}마리` : '아직 못 만났어요'}</small></button>`;
    }).join('')}</div></section>`;
  }).join('')}`;
  for (const el of $('dex-body').querySelectorAll('.dex-item')) {
    paintFishCanvas(el.querySelector('canvas'), fishById(el.dataset.id), { sil: save.dex[el.dataset.id] ? null : SHADOW });
    el.addEventListener('click', () => onOpen(el.dataset.id));
  }
}

export function fillDexDetail(save, id, onClose) {
  const f = fishById(id);
  const e = save.dex[id];
  $('dex-detail').innerHTML = `
    <div class="result-art ${e ? '' : 'dark'}"><canvas aria-hidden="true"></canvas></div>
    <em class="grade" data-grade="${f.grade}">${GRADES[f.grade].label}</em>
    <h2 id="detail-name">${e ? f.name : '???'}</h2>
    <p class="result-desc">${e ? f.desc : `${spotById(f.spotId).name}에서 만날 수 있어요.`}</p>
    <dl class="facts">
      <div><dt>사는 곳</dt><dd>${spotById(f.spotId).name}</dd></div>
      <div><dt>크기</dt><dd>${e ? `${f.minCm}~${f.maxCm}cm` : '알 수 없음'}</dd></div>
      <div><dt>최대 기록</dt><dd>${e ? `${e.maxCm.toFixed(1)}cm` : '없음'}</dd></div>
      <div><dt>잡은 수</dt><dd>${e?.count ?? 0}마리</dd></div>
    </dl>
    <button type="button" class="btn primary" id="btn-detail-close">닫기</button>`;
  $('btn-detail-close').addEventListener('click', onClose);
  return () => paintFishCanvas($('dex-detail').querySelector('canvas'), f, { sil: e ? null : SHADOW });
}

export function renderShop(save, onBuy) {
  $('shop-body').innerHTML = `<p class="page-lead">가진 골드 <b>${won(save.gold)}</b></p>${UPGRADES.map((u) => {
    const lv = save.upgrades[u.id];
    const max = lv >= MAX_LEVEL;
    const cost = upgradeCost(u.id, lv);
    const short = !max && save.gold < cost;
    const action = max ? '최고 단계예요' : short ? `${won(cost)} · ${won(cost - save.gold)} 부족` : `${won(cost)}로 강화`;
    return `<button type="button" class="upgrade" data-testid="upgrade-${u.id}" data-id="${u.id}" ${max || short ? 'disabled' : ''}>
      <svg class="up-icon" viewBox="0 0 48 48" aria-hidden="true">${UP_ICON[u.id]}</svg>
      <span class="up-head"><b>${u.name}</b><span class="lv">Lv.${lv}</span><span class="pips" aria-hidden="true">${Array.from({ length: MAX_LEVEL }, (_, i) => `<i class="${i < lv ? 'on' : ''}"></i>`).join('')}</span></span>
      <span class="up-desc">${u.desc}</span>
      <span class="up-row"><small>현재</small>${describeUpgrade(u.id, lv)}</span>
      <span class="up-row next"><small>다음</small>${max ? '더 올릴 단계가 없어요' : describeUpgrade(u.id, lv + 1)}</span>
      <span class="up-buy ${short ? 'short' : ''}">${action}</span></button>`;
  }).join('')}`;
  for (const el of $('shop-body').querySelectorAll('.upgrade')) el.addEventListener('click', () => onBuy(el.dataset.id));
}

export function fillResult(r) {
  $('result-card').dataset.grade = r.fish.grade;
  $('result-grade').dataset.grade = r.fish.grade;
  $('result-grade').textContent = GRADES[r.fish.grade].label;
  $('result-name').textContent = r.fish.name;
  $('result-size').textContent = `${r.size.toFixed(1)}cm`;
  $('result-desc').textContent = r.fish.desc;
  $('result-gold').textContent = `+${won(r.gold)}`;
  $('result-bonus').textContent = r.perfect ? '퍼펙트 캐스팅 +10%' : '';
  const stamp = $('result-stamp');
  stamp.textContent = r.isNew ? 'NEW' : r.isRecord ? 'NEW RECORD' : '';
  stamp.hidden = !stamp.textContent;
}

export const paintResultFish = (r, t) => paintFishCanvas($('result-fish'), r.fish, { t });
