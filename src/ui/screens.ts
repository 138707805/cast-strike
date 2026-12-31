// 타이틀·어장·도감·강화·결과 화면. 상태를 받아 DOM을 채우기만 한다. 그림은 paint 콜백이 3D로 채운다.
import { SPOTS, spotById } from '../core/spots';
import type { Spot } from '../core/spots';
import { GRADES, fishById, fishInSpot } from '../core/fish';
import type { Species } from '../core/fish';
import type { CatchResult } from '../core/game';
import { UPGRADES, MAX_LEVEL, describeUpgrade, upgradeCost } from '../core/economy';
import type { UpgradeId } from '../core/economy';
import { dexProgress, biggestCatch } from '../core/save';
import type { SaveData } from '../core/save';
import { APP_VERSION } from '../core/version';
import { $, won } from './dom';

const UP_ICON: Record<UpgradeId, string> = {
  rod: '<path d="M6 43C13 25 25 11 43 5"/><path d="M6 43l6-12" stroke-width="5"/><path d="M43 5c2 9 0 18-3 25"/><path d="M40 30c-3 0-3 5 0 5s4-2 4-4"/>',
  line: '<ellipse cx="24" cy="9" rx="15" ry="4"/><ellipse cx="24" cy="39" rx="15" ry="4"/><path d="M14 13v22M34 13v22M14 18c6 3 14 3 20 0M14 24c6 3 14 3 20 0M14 30c6 3 14 3 20 0"/>',
  reel: '<circle cx="21" cy="25" r="15"/><circle cx="21" cy="25" r="4"/><path d="M21 10v11M34 32l-9.500-5.500M8 32l9.500-5.500M36 25h6v-9"/><circle cx="42" cy="13" r="3"/>',
};

export function renderTitle(save: SaveData) {
  const best = biggestCatch(save);
  $('version').textContent = `v${APP_VERSION}`;
  $('title-stats').innerHTML = `<div><dt>총 어획</dt><dd>${save.stats.caught}마리</dd></div><div><dt>최대 크기</dt><dd>${best ? `${best.cm.toFixed(1)}cm` : '기록 없음'}</dd></div><div><dt>골드</dt><dd>${won(save.gold)}</dd></div>`;
}

export function renderSpots(save: SaveData, onPick: (id: string) => void, paint: (spot: Spot) => HTMLCanvasElement) {
  $('spot-list').innerHTML = SPOTS.map((s, i) => {
    const open = save.unlocked.includes(s.id); const prev = SPOTS[i - 1]; const prevOpen = !prev || save.unlocked.includes(prev.id);
    const p = dexProgress(save, s.id); const rich = save.gold >= s.unlock;
    const lock = !prevOpen ? `${prev!.name}부터 열어 주세요` : rich ? `${won(s.unlock)}로 열기` : `${won(s.unlock)} 필요 · ${won(s.unlock - save.gold)} 부족`;
    return `<button type="button" class="spot ${open ? '' : 'locked'}" data-testid="spot-card-${i}" data-spot="${s.id}">
      <span class="spot-info"><span class="spot-tag">${s.level} · 캐스팅 ${s.castBase}m</span><b>${s.name}</b><small>${s.desc}</small><span class="spot-dex">도감 ${p.found}/${p.total}<i style="--p:${p.pct}%"></i></span></span>
      <span class="spot-lock ${prevOpen && rich ? 'can' : ''}" data-testid="spot-lock-${i}" ${open ? 'hidden' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>${lock}</span></button>`;
  }).join('');
  for (const el of document.querySelectorAll<HTMLElement>('.spot')) { const id = el.dataset.spot!; el.prepend(paint(spotById(id)!)); el.addEventListener('click', () => onPick(id)); }
}

export function renderDex(save: SaveData, onOpen: (id: string) => void, paint: (f: Species, known: boolean) => HTMLCanvasElement) {
  const all = dexProgress(save);
  $('dex-body').innerHTML = `<div class="dex-total glass"><b>${all.pct}%</b><span>전체 완성률<small>${all.found}/${all.total}종 발견</small></span><i style="--p:${all.pct}%"></i></div>${SPOTS.map((s) => {
    const p = dexProgress(save, s.id);
    return `<section class="dex-group"><h2>${s.name}<span>${p.found}/${p.total} · ${p.pct}%</span></h2><div class="dex-grid">${fishInSpot(s.id).map((f) => {
      const e = save.dex[f.id];
      return `<button type="button" class="dex-item ${e ? '' : 'unknown'}" data-testid="dex-item-${f.id}" data-id="${f.id}" data-grade="${f.grade}"><em class="grade" data-grade="${f.grade}">${GRADES[f.grade].label}</em><b>${e ? f.name : '???'}</b><small>${e ? `최대 ${e.maxCm.toFixed(1)}cm · ${e.count}마리` : '아직 못 만났어요'}</small></button>`;
    }).join('')}</div></section>`;
  }).join('')}`;
  for (const el of document.querySelectorAll<HTMLElement>('.dex-item')) { const id = el.dataset.id!; el.prepend(paint(fishById(id)!, Boolean(save.dex[id]))); el.addEventListener('click', () => onOpen(id)); }
}

export function fillDexDetail(save: SaveData, f: Species, onClose: () => void) {
  const e = save.dex[f.id]; const spot = spotById(f.spotId)!;
  $('dex-detail').innerHTML = `<em class="grade" data-grade="${f.grade}">${GRADES[f.grade].label}</em><h2 id="detail-name">${e ? f.name : '???'}</h2><p class="desc">${e ? f.desc : `${spot.name}에서 만날 수 있어요.`}</p>
    <dl class="facts"><div><dt>사는 곳</dt><dd>${spot.name}</dd></div><div><dt>HP</dt><dd>${e ? f.hp : '???'}</dd></div><div><dt>크기</dt><dd>${e ? `${f.minCm}~${f.maxCm}cm` : '알 수 없음'}</dd></div><div><dt>최대 기록</dt><dd>${e ? `${e.maxCm.toFixed(1)}cm · ${e.count}마리` : '없음'}</dd></div></dl>
    <div class="row"><button type="button" class="btn primary" id="btn-detail-close">닫기</button></div>`;
  $('btn-detail-close').addEventListener('click', onClose);
}

export function renderShop(save: SaveData, onBuy: (id: UpgradeId) => void) {
  $('shop-body').innerHTML = `<p class="page-lead">잡은 물고기로 번 골드로 장비를 다듬어요.</p>${UPGRADES.map((u) => {
    const lv = save.upgrades[u.id]; const max = lv >= MAX_LEVEL; const cost = upgradeCost(u.id, lv) ?? 0; const short = !max && save.gold < cost;
    return `<button type="button" class="upgrade glass" data-testid="upgrade-${u.id}" data-id="${u.id}" ${max || short ? 'disabled' : ''}>
      <svg class="up-icon" viewBox="0 0 48 48" aria-hidden="true">${UP_ICON[u.id]}</svg>
      <span class="up-head"><b>${u.name}</b><span class="lv">Lv.${lv}</span><span class="pips" aria-hidden="true">${Array.from({ length: MAX_LEVEL }, (_, i) => `<i class="${i < lv ? 'on' : ''}"></i>`).join('')}</span></span>
      <span class="up-desc">${u.desc}</span>
      <span class="up-row"><small>현재</small>${describeUpgrade(u.id, lv)}</span><span class="up-row next"><small>다음</small>${max ? '더 올릴 단계가 없어요' : describeUpgrade(u.id, lv + 1)}</span>
      <span class="up-buy ${short ? 'short' : ''}">${max ? '최고 단계예요' : short ? `${won(cost)} · ${won(cost - save.gold)} 부족` : `${won(cost)}로 강화`}</span></button>`;
  }).join('')}`;
  for (const el of document.querySelectorAll<HTMLElement>('.upgrade')) el.addEventListener('click', () => onBuy(el.dataset.id as UpgradeId));
}

export function fillResult(r: CatchResult) {
  $('result-card').dataset.grade = $('result-grade').dataset.grade = r.fish.grade;
  $('result-grade').textContent = GRADES[r.fish.grade].label; $('result-name').textContent = r.fish.name; $('result-size').textContent = `${r.size.toFixed(1)}cm`; $('result-desc').textContent = r.fish.desc; $('result-gold').textContent = `+${won(r.gold)}`;
  $('result-bonus').textContent = [r.perfect && '퍼펙트 캐스팅 +10%', r.exhausted && '탈진 어획 +10%'].filter(Boolean).join(' · ');
  const stamp = $('result-stamp'); stamp.textContent = r.isNew ? 'NEW' : r.isRecord ? 'NEW RECORD' : ''; stamp.hidden = !stamp.textContent;
}
