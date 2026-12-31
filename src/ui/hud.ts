// 낚시 화면의 DOM HUD. 값이 바뀐 항목만 DOM에 쓴다.
import { ANGLERS } from '../core/anglers';
import { GRADES } from '../core/fish';
import { RULES } from '../core/game';
import type { FailReason, Game } from '../core/game';
import { $, replay } from './dom';
import { motif, portrait } from './portraits';

const FAILS: Record<FailReason, [string, string]> = {
  snap: ['줄이 끊어졌어요!', '바늘이 붉은 구간에 닿기 전에 릴에서 손을 떼세요.'],
  escape: ['바늘이 빠졌어요', '줄이 느슨하면 도망가요. 조금씩 감아 주세요.'],
  early: ['너무 빨랐어요', '찌가 쏙 잠기고 느낌표가 뜰 때 챔질하세요.'],
  late: ['미끼만 먹고 갔어요', '찌가 잠기면 1초 안에 챔질하세요.'],
};

// 돔 모양 아크 게이지: 반지름 130, 위쪽을 가운데로 140도
const ARC = { sweep: 140, d: 'M9.840 97.540A130 130 0 0 1 254.160 97.540' };
const angle = (v: number) => (v - 0.5) * ARC.sweep;
const span = (id: string, lo: number, hi: number) => $(id).setAttribute('stroke-dasharray', `0 ${lo} ${Math.max(0, hi - lo)} 200`);

interface Card { el: HTMLButtonElement; cd: HTMLElement; ready: HTMLElement }

export class Hud {
  private readonly seen = new Map<string, unknown>();
  private shown = { distance: 0, tension: 0, hp: 0, ghost: 0 };
  private hold = 0; private fxLeft = 0; private counterLeft = 0; private comboLeft = 0; private toastLeft = 0;
  cutinLeft = 0;
  readonly cards: Card[];

  constructor() {
    for (const p of document.querySelectorAll('.ring')) p.setAttribute('d', ARC.d);
    span('zone-good', 50 - RULES.goodHalf * 100, 50 + RULES.goodHalf * 100); span('zone-slack', 0, RULES.slackBelow); span('zone-over', 85, 100);
    this.cards = ANGLERS.map((a, i) => {
      const el = document.createElement('button');
      el.type = 'button'; el.className = 'card glass'; el.dataset.testid = `skill-card-${i}`;
      el.style.cssText = `--c:${a.color};--d:${a.deep}`;
      el.setAttribute('aria-label', `${a.name}, ${a.skill}. ${a.effect}. 마나 ${a.mana}`);
      el.innerHTML = `<span class="card-art">${portrait(a.id, `card${i}`, { color: a.color, deep: a.deep })}</span><span class="card-sweep"></span>
        <span class="card-role">${a.role}</span><span class="card-cost">${a.mana}</span>
        <span class="card-cd" data-testid="skill-cd-${i}" hidden></span><span class="card-ready" data-testid="skill-ready-${i}" hidden></span>
        <span class="card-name"><b><kbd>${i + 1}</kbd>${a.short}</b><small>${a.skill}</small></span>`;
      return { el, cd: el.querySelector<HTMLElement>('.card-cd')!, ready: el.querySelector<HTMLElement>('.card-ready')! };
    });
    $('cards').append(...this.cards.map((c) => c.el));
  }

  private put<T>(key: string, value: T, apply: (v: T) => void) {
    if (this.seen.get(key) === value) return;
    this.seen.set(key, value); apply(value);
  }
  private text(id: string, v: string) { this.put(id, v, (x) => { $(id).textContent = x; }); }
  private show(id: string, on: boolean) { this.put(`${id}?`, on, (x) => { $(id).toggleAttribute('hidden', !x); }); }

  update(g: Game, dt: number) {
    const { mode } = g; const reeling = mode === 'reeling'; const f = g.fish;
    this.hold = Math.max(0, this.hold - dt);
    const s = this.shown;
    // 스킬 결과는 컷인이 걷힌 뒤에 눈금이 움직이도록 잠깐 붙잡아 둔다
    if (this.hold === 0) {
      const k = Math.min(1, dt * 16);
      s.distance += (g.distance - s.distance) * k; s.tension += (g.tension - s.tension) * k; s.hp += ((f?.hp ?? 0) - s.hp) * k;
      if (f && Math.abs(f.hp - s.hp) < 0.05) s.hp = f.hp;
    }
    s.ghost = s.ghost < s.hp ? s.hp : s.ghost + (s.hp - s.ghost) * Math.min(1, dt * 2.6);

    this.text('distance', `${s.distance.toFixed(1)}m`);
    this.text('fish-name', f ? f.def.name : mode === 'bite' ? '입질이 왔어요!' : mode === 'waiting' ? '입질을 기다리는 중' : '잔잔한 물밑');
    this.put('grade', f?.def.grade ?? ('' as const), (v) => { const el = $('fish-grade'); el.hidden = !v; el.dataset.grade = v; el.textContent = v ? GRADES[v].label : ''; });
    const pct = f ? (s.hp / f.maxHp) * 100 : 0;
    this.put('hp', Math.round(pct * 10) / 10, (v) => { $('hp-fill').style.width = `${v}%`; $('fish-hp').setAttribute('aria-valuenow', String(Math.round(v))); $('fish-hp').dataset.low = String(v <= 30); });
    this.put('ghost', f ? Math.round((s.ghost / f.maxHp) * 1000) / 10 : 0, (v) => { $('hp-ghost').style.width = `${v}%`; });
    this.text('hp-text', f ? (f.hp <= 0 && s.hp < 1 ? '탈진! 쭉 감으세요' : `HP ${Math.ceil(s.hp)} / ${f.maxHp}`) : '');

    this.gauge(g, reeling);
    this.put('mana', Math.floor(g.mana), (v) => { $('mana-fill').style.width = `${v}%`; $('mana-num').textContent = String(v); });
    this.skills(g, reeling);

    const gauge = mode === 'idle' || mode === 'casting';
    this.show('btn-cast', gauge || mode === 'failed' || mode === 'result');
    this.text('btn-cast', mode === 'casting' ? '지금!' : mode === 'result' ? '끌어올리는 중' : '캐스팅');
    this.put('landing', mode === 'result', (v) => { $<HTMLButtonElement>('btn-cast').disabled = v; });
    this.put('casting', mode === 'casting', (v) => $('btn-cast').classList.toggle('hot', v));
    this.show('btn-hook', mode === 'waiting' || mode === 'bite');
    this.put('hot', mode === 'bite', (v) => $('btn-hook').classList.toggle('hot', v));
    for (const id of ['btn-left', 'btn-reel', 'btn-right']) this.show(id, reeling);
    this.put('reelOn', reeling && g.input.reel, (v) => $('btn-reel').classList.toggle('on', v));

    // 돌진 중에는 당길 쪽(돌진 반대)을 크게 알려 준다
    const dash1 = reeling && g.counterLeft > 0 ? f!.dir : 0; const want = reeling ? -f!.dir : 0;
    this.put('counter', dash1, (v) => {
      const el = $('counter'); el.hidden = !v; if (!v) return;
      el.dataset.side = v > 0 ? 'left' : 'right';
      el.querySelector('b')!.textContent = `${v > 0 ? '왼쪽' : '오른쪽'}으로 당겨!`;
      el.querySelector('small')!.textContent = `물고기가 ${v > 0 ? '오른쪽 ▶' : '◀ 왼쪽'} 돌진`;
      el.style.setProperty('--t', `${g.counterLeft}s`); replay(el, 'go');
    });
    this.put('pullL', `${want < 0}${dash1 > 0}${reeling && g.input.pull < 0}`, () => { const c = $('btn-left').classList; c.toggle('want', want < 0); c.toggle('hot', dash1 > 0); c.toggle('on', reeling && g.input.pull < 0); });
    this.put('pullR', `${want > 0}${dash1 < 0}${reeling && g.input.pull > 0}`, () => { const c = $('btn-right').classList; c.toggle('want', want > 0); c.toggle('hot', dash1 < 0); c.toggle('on', reeling && g.input.pull > 0); });

    this.show('bite', mode === 'bite');
    this.put('edge', !reeling ? '' : g.frenzy ? 'on' : g.warnLeft > 0 ? 'warn' : '', (v) => { $('edge').dataset.on = v; });
    this.put('fail', mode === 'failed' ? g.failReason : null, (v) => { const el = $('banner'); el.hidden = !v; if (v) [el.firstElementChild!.textContent, el.lastElementChild!.textContent] = FAILS[v]; });
    this.text('hint', this.hintFor(g));
    this.stepOverlays(dt);
  }

  private gauge(g: Game, reeling: boolean) {
    const cast = g.mode === 'idle' || g.mode === 'casting'; const t = this.shown.tension;
    this.show('cast-gauge', cast); this.show('tension-arc', !cast);
    if (cast) {
      const half = g.gear.perfectHalf * 100; this.put('perfect', half, (v) => span('zone-perfect', 50 - v, 50 + v));
      $('cast-needle').style.transform = `rotate(${angle(g.gaugePos)}deg)`;
      return;
    }
    const { safeLow, safeHigh } = g.gear; const [lo, hi] = g.sweet;
    this.put('safe', `${safeLow}/${safeHigh}`, () => span('zone-safe', safeLow, safeHigh));
    this.put('sweet', `${lo}/${hi}`, () => span('zone-sweet', lo, hi));
    this.put('tension', Math.round(t * 10) / 10, (v) => {
      $('tension-needle').style.transform = `rotate(${angle(v / 100)}deg)`; span('tension-value', 0, v);
      $('tension-fill').style.width = `${v}%`; $('tension-num').textContent = String(Math.round(v)); $('tension-arc').setAttribute('aria-valuenow', String(Math.round(v)));
    });
    const zone = !reeling ? 'off' : t > 85 || g.frenzy ? 'danger' : t > safeHigh ? 'high' : t < safeLow ? 'low' : g.inSweet ? 'sweet' : 'ok';
    this.put('zone', zone, (v) => { $('dial').dataset.zone = v; });
  }

  private skills(g: Game, reeling: boolean) {
    const hot = g.frenzy || g.warnLeft > 0;
    ANGLERS.forEach((a, i) => {
      const c = this.cards[i]!; const cd = g.cds[i]!; const ready = cd === 0 && g.mana >= a.mana;
      this.put(`cd${i}`, cd > 0 ? cd.toFixed(1) : '', (v) => { c.cd.hidden = !v; c.cd.textContent = v; });
      this.put(`sweep${i}`, Math.round((cd / a.cd) * 1000) / 10, (v) => c.el.style.setProperty('--p', `${v}%`));
      this.put(`ready${i}`, ready, (v) => { c.ready.hidden = !v; });
      const combo = !reeling || !ready ? '' : a.id === 'typhoon' && g.held ? '콤보!' : a.id === 'frost' && hot ? '카운터!' : '';
      this.put(`state${i}`, cd > 0 ? 'cooling' : !ready ? 'nomana' : combo ? 'combo' : reeling ? 'ready' : 'wait', (v) => { c.el.dataset.state = v; });
      this.put(`label${i}`, combo || (reeling ? '터치!' : '준비'), (v) => { c.ready.textContent = v; });
    });
  }

  // 컷인·토스트처럼 실제 시간으로 사라지는 것들. 낚시 화면 밖에서도 돈다.
  stepOverlays(dt: number) {
    if (this.cutinLeft > 0 && (this.cutinLeft -= dt) <= 0) this.closeCutin();
    if (this.toastLeft > 0 && (this.toastLeft -= dt) <= 0) $('toast').hidden = true;
    if (this.fxLeft > 0 && (this.fxLeft -= dt) <= 0) $('skill-fx').hidden = true;
    if (this.counterLeft > 0 && (this.counterLeft -= dt) <= 0) $('counter-banner').hidden = true;
    if (this.comboLeft > 0 && (this.comboLeft -= dt) <= 0) $('combo-banner').hidden = true;
  }

  private hintFor(g: Game): string {
    switch (g.mode) {
      case 'idle': return '캐스팅을 누르고, 바늘이 금빛 구간에 오면 한 번 더!';
      case 'casting': return '금빛 구간에서 멈추면 가장 멀리 날아가요';
      case 'waiting': return '찌가 쏙 잠길 때까지 기다리세요';
      case 'bite': return '지금 챔질!';
      case 'reeling':
        if (g.jumpT !== null) return '뛰어올랐다! 텐션을 지켜요';
        if (g.exhausted) return '물고기가 지쳤어요. 쭉 감으세요!';
        if (g.held && g.cds[0] === 0 && g.mana >= ANGLERS[0]!.mana) return '묶였을 때 태풍을 쓰면 거리 38% 회수';
        if (g.frenzy || g.warnLeft > 0) return g.cds[1] === 0 && g.mana >= ANGLERS[1]!.mana ? '폭주에 빙결을 쓰면 카운터!' : '폭주 중엔 줄이 두 배로 팽팽해져요';
        if (g.counterLeft > 0) return '';
        if (g.fish!.dir && !g.resisting) return `${g.fish!.dir < 0 ? '오른쪽' : '왼쪽'}으로 당겨서 버티세요`;
        return '밝은 금빛 구간에서 감으면 피해가 커져요';
      default: return '';
    }
  }

  // ── 연출 ──
  pop(text: string, tone = '') { const el = $('pop'); el.textContent = text; el.dataset.tone = tone; replay(el, 'go'); }

  counter(good: boolean, why: string) {
    if (!good) { this.pop(why === 'wrong' ? '반대쪽이에요!' : '놓쳤어요!', 'danger'); return; }
    const el = $('counter-banner'); el.hidden = false; el.lastElementChild!.textContent = 'HP −8% · 마나 +12 · 0.8초 기절'; replay(el, 'go'); this.counterLeft = 1.5;
  }

  combo(label: string, bonus: string) { const el = $('combo-banner'); el.hidden = false; el.firstElementChild!.textContent = label; el.lastElementChild!.textContent = bonus; replay(el, 'go'); this.comboLeft = RULES.comboShow; }

  cutin(i: number) {
    const a = ANGLERS[i]!; const el = $('cutin'); const css = `--c:${a.color};--d:${a.deep}`;
    el.hidden = false; el.style.cssText = css; el.dataset.id = a.id;
    $('cutin-face').innerHTML = portrait(a.id, 'cut', { bg: false }); $('cutin-motif').innerHTML = motif[a.id]; $('cutin-who').textContent = a.name;
    // 단어마다 한 줄씩 크게(textContent는 스킬명 그대로 유지)
    $('cutin-name').innerHTML = a.skill.split(' ').map((w) => `<span>${w}</span>`).join(' ');
    replay(el, 'go'); this.cutinLeft = RULES.cutin; this.hold = RULES.cutin;
    const fx = $('skill-fx'); fx.hidden = false; fx.style.cssText = css; replay(fx, 'go'); this.fxLeft = 0.42 + a.fx.duration;
  }

  closeCutin() { this.cutinLeft = 0; $('cutin').hidden = true; }
  deny(i: number) { replay(this.cards[i]!.el, 'shake'); }
  toast(text: string) { const el = $('toast'); el.hidden = false; el.textContent = text; replay(el, 'go'); this.toastLeft = 1.9; }

  // 새 낚시를 시작할 때 이전 수치에서 미끄러져 오지 않게 한다
  snapTo(g: Game) { const hp = g.fish?.hp ?? 0; this.shown = { distance: g.distance, tension: g.tension, hp, ghost: hp }; this.hold = 0; }
  clear() { this.closeCutin(); this.fxLeft = this.counterLeft = this.comboLeft = 0; for (const id of ['skill-fx', 'counter-banner', 'combo-banner', 'counter']) $(id).hidden = true; this.seen.delete('counter'); $('edge').dataset.on = ''; this.seen.delete('edge'); $('pop').classList.remove('go'); }
}
