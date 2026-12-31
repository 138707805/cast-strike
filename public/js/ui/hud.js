// 낚시 화면의 DOM HUD. 값이 바뀐 항목만 DOM에 쓴다.
import { ANGLERS } from '../core/anglers.js';
import { GRADES } from '../core/fish.js';
import { RULES } from '../core/game.js';
import { portrait, motif } from './portraits.js';

const $ = (id) => document.getElementById(id);

const FAILS = {
  snap: ['줄이 끊어졌어요!', '빨간 구간에 닿기 전에 릴에서 손을 떼세요.'],
  escape: ['바늘이 빠졌어요', '줄이 느슨하면 도망가요. 조금씩 감아 주세요.'],
  early: ['너무 빨랐어요', '찌가 쏙 잠기고 느낌표가 뜰 때 챔질하세요.'],
  late: ['미끼만 먹고 갔어요', '찌가 잠기면 1초 안에 챔질하세요.'],
};

export class Hud {
  constructor() {
    this.seen = new Map();
    this.shown = { distance: 0, tension: 0, stamina: 100 };
    this.hold = 0;
    this.cutinLeft = 0;
    this.toastLeft = 0;
    this.cards = ANGLERS.map((a, i) => this.buildCard(a, i));
    $('cards').append(...this.cards.map((c) => c.el));
  }

  buildCard(a, i) {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'card';
    el.dataset.testid = `skill-card-${i}`;
    el.style.cssText = `--c:${a.color};--d:${a.deep}`;
    el.setAttribute('aria-label', `${a.name}, ${a.skill}. ${a.effect}. 마나 ${a.mana}`);
    el.innerHTML = `
      <span class="card-art">${portrait(a.id, `card${i}`)}</span>
      <span class="card-mask"></span>
      <span class="card-role">${a.role}</span><kbd>${i + 1}</kbd>
      <span class="card-cd" data-testid="skill-cd-${i}" hidden></span>
      <span class="card-ready" data-testid="skill-ready-${i}" hidden>터치!</span>
      <span class="card-name"><b>${a.name}</b><small>${a.skill}</small></span>
      <span class="card-cost">${a.mana}</span>`;
    const q = (s) => el.querySelector(s);
    return { el, cd: q('.card-cd'), ready: q('.card-ready'), mask: q('.card-mask') };
  }

  // 같은 값이면 건너뛴다
  put(key, value, apply) {
    if (this.seen.get(key) === value) return;
    this.seen.set(key, value);
    apply(value);
  }
  text(id, v) { this.put(id, v, (x) => { $(id).textContent = x; }); }
  show(id, on) { this.put(`${id}?`, on, (x) => { $(id).hidden = !x; }); }

  update(g, dt) {
    const mode = g.mode;
    const reeling = mode === 'reeling';
    this.hold = Math.max(0, this.hold - dt);

    // 스킬 결과는 컷인이 걷힌 뒤에 눈금이 움직이도록 잠깐 붙잡아 둔다
    if (this.hold === 0) {
      const k = Math.min(1, dt * 16);
      const s = this.shown;
      s.distance += (g.distance - s.distance) * k;
      s.tension += (g.tension - s.tension) * k;
      s.stamina += ((g.fish?.stamina ?? 100) - s.stamina) * k;
    }
    const { distance, tension, stamina } = this.shown;

    this.text('distance', `${distance.toFixed(1)}m`);
    this.text('fish-name', g.fish ? g.fish.name : mode === 'bite' ? '입질이 왔어요!' : mode === 'waiting' ? '입질을 기다리는 중' : '아직 조용해요');
    this.put('grade', g.fish?.grade ?? '', (v) => {
      const el = $('fish-grade');
      el.hidden = !v; el.dataset.grade = v; el.textContent = v ? GRADES[v].label : '';
    });
    this.put('stamina', Math.round(g.fish ? stamina : 0), (v) => {
      const el = $('fish-stamina');
      el.setAttribute('aria-valuenow', v);
      el.firstElementChild.style.width = `${v}%`;
      el.classList.toggle('low', v <= 30);
    });

    const gauge = mode === 'idle' || mode === 'casting';
    this.show('cast-gauge', gauge);
    this.show('tension', !gauge);
    if (gauge) {
      const half = g.gear.perfectHalf * 100;
      this.put('perfect', half, (v) => { const z = $('zone-perfect'); z.style.left = `${50 - v}%`; z.style.width = `${v * 2}%`; });
      $('cast-needle').style.left = `${g.gaugePos * 100}%`;
    } else {
      const { safeLow, safeHigh } = g.gear;
      this.put('safe', `${safeLow}/${safeHigh}`, () => { $('tension').style.setProperty('--lo', `${safeLow}%`); $('tension').style.setProperty('--hi', `${safeHigh}%`); });
      this.put('tension', Math.round(tension * 10) / 10, (v) => {
        $('tension-fill').style.width = `${v}%`;
        $('tension-needle').style.left = `${v}%`;
        $('tension').setAttribute('aria-valuenow', Math.round(v));
      });
      const zone = !reeling ? 'off' : tension > safeHigh ? 'high' : tension < safeLow ? 'low' : 'ok';
      this.put('zone', zone, (v) => { $('tension').dataset.zone = v; });
    }

    this.put('mana', Math.floor(g.mana), (v) => { $('mana-fill').style.width = `${v}%`; $('mana-num').textContent = v; });

    const held = g.held;
    const hot = g.frenzy || g.warnLeft > 0;
    ANGLERS.forEach((a, i) => {
      const c = this.cards[i];
      const cd = g.cds[i];
      const ready = cd === 0 && g.mana >= a.mana;
      this.put(`cd${i}`, cd > 0 ? cd.toFixed(1) : '', (v) => { c.cd.hidden = !v; c.cd.textContent = v; });
      this.put(`mask${i}`, Math.round((cd / a.cd) * 100), (v) => c.mask.style.setProperty('--p', `${v}%`));
      this.put(`ready${i}`, ready, (v) => { c.ready.hidden = !v; });
      const combo = reeling && ready && ((a.id === 'typhoon' && held) ? '콤보!' : (a.id === 'frost' && hot) ? '카운터!' : '');
      const state = cd > 0 ? 'cooling' : !ready ? 'nomana' : combo ? 'combo' : reeling ? 'ready' : 'wait';
      this.put(`state${i}`, state, (v) => { c.el.dataset.state = v; });
      this.put(`label${i}`, combo || '터치!', (v) => { c.ready.textContent = v; });
    });

    this.show('btn-cast', gauge || mode === 'failed' || mode === 'result');
    this.text('btn-cast', mode === 'casting' ? '지금!' : '캐스팅');
    this.show('btn-hook', mode === 'waiting' || mode === 'bite');
    this.put('hot', mode === 'bite', (v) => $('btn-hook').classList.toggle('hot', v));
    for (const id of ['btn-left', 'btn-reel', 'btn-right']) this.show(id, reeling);
    this.put('reelOn', reeling && g.input.reel, (v) => $('btn-reel').classList.toggle('on', v));

    const dir = reeling ? g.fish.dir : 0;
    this.put('dir', `${dir}${g.countering}`, () => {
      const el = $('dir');
      el.hidden = !dir;
      if (!dir) return;
      el.dataset.side = dir < 0 ? 'left' : 'right';
      el.dataset.ok = g.countering;
      el.lastElementChild.textContent = g.countering ? '버티는 중' : '당겨요!';
    });
    this.put('pullL', reeling ? `${dir === -1}${g.input.pull === -1}` : '', () => { $('btn-left').classList.toggle('want', dir === -1); $('btn-left').classList.toggle('on', g.input.pull === -1); });
    this.put('pullR', reeling ? `${dir === 1}${g.input.pull === 1}` : '', () => { $('btn-right').classList.toggle('want', dir === 1); $('btn-right').classList.toggle('on', g.input.pull === 1); });

    this.show('bite', mode === 'bite');
    this.put('danger', g.frenzy ? 'on' : g.warnLeft > 0 ? 'warn' : g.freezeLeft > 0 && this.hold === 0 ? 'ice' : '', (v) => { $('danger').dataset.on = v; });
    this.put('fail', mode === 'failed' ? g.failReason : '', (v) => {
      const el = $('banner');
      el.hidden = !v;
      if (v) [el.firstElementChild.textContent, el.lastElementChild.textContent] = FAILS[v];
    });
    this.text('hint', this.hintFor(g, held, hot));
    this.stepOverlays(dt);
  }

  // 컷인·토스트처럼 실제 시간으로 사라지는 것들. 낚시 화면 밖에서도 돈다.
  stepOverlays(dt) {
    if (this.cutinLeft > 0 && (this.cutinLeft -= dt) <= 0) this.closeCutin();
    if (this.toastLeft > 0 && (this.toastLeft -= dt) <= 0) $('toast').hidden = true;
  }

  hintFor(g, held, hot) {
    switch (g.mode) {
      case 'idle': return '캐스팅을 누르고, 바늘이 노란 구간에 오면 한 번 더!';
      case 'casting': return '노란 구간에서 멈추면 가장 멀리 날아가요';
      case 'waiting': return '찌가 쏙 잠길 때까지 기다리세요';
      case 'bite': return '지금 챔질!';
      case 'reeling':
        if (g.fish.stamina <= 0) return '물고기가 지쳤어요. 쭉 감으세요!';
        if (held && g.cds[0] === 0) return '묶였을 때 태풍을 쓰면 거리 35% 회수';
        if (hot) return g.cds[1] === 0 ? '폭주에 빙결을 쓰면 카운터!' : '폭주 중엔 줄이 두 배로 팽팽해져요';
        if (g.fish.dir && !g.countering) return `${g.fish.dir < 0 ? '왼쪽' : '오른쪽'}으로 당겨서 버티세요`;
        return '초록 구간을 지키며 감으세요';
      default: return '';
    }
  }

  // ── 연출 ──
  replay(el, cls) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }

  pop(text, tone = '') {
    const el = $('pop');
    el.textContent = text;
    el.dataset.tone = tone;
    this.replay(el, 'go');
  }

  cutin(i) {
    const a = ANGLERS[i];
    const el = $('cutin');
    el.hidden = false;
    el.style.cssText = `--c:${a.color};--d:${a.deep}`;
    el.dataset.id = a.id;
    $('cutin-face').innerHTML = portrait(a.id, 'cut', { withBg: false });
    $('cutin-motif').innerHTML = motif[a.id];
    $('cutin-who').textContent = a.name;
    // 단어마다 한 줄씩 크게(textContent는 스킬명 그대로 유지)
    $('cutin-name').innerHTML = a.skill.split(' ').map((w) => `<span>${w}</span>`).join(' ');
    this.replay(el, 'go');
    this.cutinLeft = RULES.cutin;
    this.hold = RULES.cutin;
  }

  closeCutin() { this.cutinLeft = 0; $('cutin').hidden = true; }

  deny(i) { this.replay(this.cards[i].el, 'shake'); }

  toast(text) {
    const el = $('toast');
    el.hidden = false;
    el.textContent = text;
    this.replay(el, 'go');
    this.toastLeft = 1.9;
  }

  // 새 낚시를 시작할 때 이전 수치에서 미끄러져 오지 않게 한다
  snapTo(g) { this.shown = { distance: g.distance, tension: g.tension, stamina: 100 }; this.hold = 0; }
}
