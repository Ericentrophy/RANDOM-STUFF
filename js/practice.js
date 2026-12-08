/* ---------- Classic timed / word-count test ---------- */
CL.classic = (() => {
  const $ = CL.$;
  let typer, tick, samples, lastTotal, lastErr, result;

  const randomWord = prev => {
    let w;
    do { w = CL.words[Math.floor(Math.random() * 300)]; } while (w === prev);
    return w;
  };

  let capitalNext = true;
  function makeWords(n) {
    const out = [];
    let prev = '';
    for (let i = 0; i < n; i++) {
      let w = randomWord(prev);
      prev = w;
      if (CL.prefs.nums && Math.random() < 0.14) w = String(Math.floor(Math.random() * 10 ** (1 + Math.floor(Math.random() * 4))));
      if (CL.prefs.punct) {
        if (capitalNext) { w = w[0].toUpperCase() + w.slice(1); capitalNext = false; }
        const r = Math.random();
        if (r < 0.09) { w += '.'; capitalNext = true; }
        else if (r < 0.17) w += ',';
        else if (r < 0.19) { w += CL.pick(['?', '!']); capitalNext = true; }
        else if (r < 0.215) w += CL.pick([';', ':']);
        else if (r < 0.24) w = `"${w}"`;
        else if (r < 0.26) w = `(${w})`;
      }
      out.push(w);
    }
    return out;
  }

  function restart() {
    clearInterval(tick);
    tick = null;
    result = null;
    capitalNext = true;
    samples = [];
    lastTotal = lastErr = 0;
    $('#results').hidden = true;
    $('#classicStage').hidden = false;
    $('#classicBar').hidden = false;
    const timed = CL.prefs.kind === 'time';
    typer.hooks.endOnLast = !timed;
    typer.load(makeWords(timed ? 80 : CL.prefs.count));
    progress();
  }

  function progress() {
    $('#classicProgress').textContent = CL.prefs.kind === 'time'
      ? Math.max(0, Math.ceil(CL.prefs.time - typer.elapsed()))
      : `${Math.min(typer.wi, CL.prefs.count)} / ${CL.prefs.count}`;
  }

  function sample(t, span) {
    samples.push({
      t: Math.round(t * 10) / 10,
      wpm: Math.round(typer.chars().net / 5 / (t / 60)),
      raw: Math.round((typer.total - lastTotal) / 5 / (span / 60)),
      err: typer.errors - lastErr
    });
    lastTotal = typer.total;
    lastErr = typer.errors;
  }

  function start() {
    tick = setInterval(() => {
      const t = typer.elapsed();
      const limit = CL.prefs.kind === 'time' ? CL.prefs.time : Infinity;
      while (samples.length + 1 <= Math.min(t, limit)) sample(samples.length + 1, 1);
      progress();
      if (t >= limit) typer.finish();
    }, 100);
  }

  function finish() {
    clearInterval(tick);
    tick = null;
    const timed = CL.prefs.kind === 'time';
    const seconds = Math.max(0.5, timed ? CL.prefs.time : typer.elapsed());
    const tail = seconds - samples.length;
    if (tail > 0.35) sample(seconds, tail);
    const c = typer.chars();
    const raws = samples.map(s => s.raw);
    const mean = raws.reduce((a, b) => a + b, 0) / (raws.length || 1);
    const sd = Math.sqrt(raws.reduce((a, b) => a + (b - mean) ** 2, 0) / (raws.length || 1));
    result = {
      wpm: Math.round(c.net / 5 / (seconds / 60)),
      raw: Math.round(typer.total / 5 / (seconds / 60)),
      acc: typer.accuracy(),
      consistency: mean ? Math.round(CL.clamp(100 * (1 - sd / mean), 0, 100)) : 0,
      seconds, chars: c
    };
    const id = timed ? `time-${CL.prefs.time}` : `words-${CL.prefs.count}`;
    const bests = CL.store.get('bests', {});
    result.isBest = result.wpm > (bests[id] || 0);
    if (result.isBest) { bests[id] = result.wpm; CL.store.set('bests', bests); }
    result.best = bests[id] || 0;
    result.id = id;
    CL.saveKeys();
    showResults();
  }

  function figure(label, value, cls) {
    const d = CL.el('div', 'fig ' + (cls || ''));
    d.append(CL.el('small', '', label), CL.el('b', '', value));
    return d;
  }

  function showResults() {
    $('#classicStage').hidden = true;
    $('#classicBar').hidden = true;
    const box = $('#results');
    box.textContent = '';
    box.hidden = false;

    const figs = CL.el('div', 'figs');
    figs.append(
      figure(result.isBest ? 'wpm · new best' : `wpm · best ${result.best}`, result.wpm, 'hero'),
      figure('accuracy', result.acc + '%'),
      figure('consistency', result.consistency + '%'),
      figure('raw wpm', result.raw),
      figure('time', Math.round(result.seconds) + 's'),
      figure('correct / wrong / extra / missed', `${result.chars.correct} / ${result.chars.incorrect} / ${result.chars.extra} / ${result.chars.missed}`, 'wide')
    );

    const chart = CL.el('div', 'chartbox');
    const misses = CL.el('div', 'misses');
    misses.appendChild(CL.el('h3', '', 'Most missed keys'));
    const list = Object.entries(typer.missed).sort((a, b) => b[1] - a[1]).slice(0, 6);
    if (!list.length) misses.appendChild(CL.el('div', 'note', 'No errors in this test.'));
    list.forEach(([k, n]) => {
      const row = CL.el('div', 'miss');
      const bar = CL.el('div');
      bar.style.width = (n / list[0][1] * 100) + '%';
      row.append(CL.el('span', '', k), bar, CL.el('span', '', n));
      misses.appendChild(row);
    });

    const again = CL.el('button', 'primary again', 'Next test (Tab or Enter)');
    again.onclick = restart;
    box.append(figs, chart, misses, again);
    drawChart(chart);
  }

  function drawChart(host) {
    host.textContent = '';
    const head = CL.el('div', 'chart-head');
    [['--series1', 'wpm (running)'], ['--series2', 'raw (each second)'], ['--err', '× errors']].forEach(([v, label]) => {
      const s = CL.el('span');
      if (v !== '--err') { const i = CL.el('i'); i.style.background = `var(${v})`; s.appendChild(i); }
      else s.style.color = 'var(--err)';
      s.append(label);
      head.appendChild(s);
    });
    const toggle = CL.el('button', 'chip', 'Table');
    head.appendChild(toggle);
    host.appendChild(head);

    const W = Math.max(240, host.clientWidth - 16), H = 170, L = 30, R = 10, T = 10, B = 20;
    const max = Math.max(20, Math.ceil(Math.max(...samples.map(s => Math.max(s.wpm, s.raw)), 0) / 20) * 20);
    const t0 = samples.length ? samples[0].t : 0, t1 = samples.length ? samples[samples.length - 1].t : 1;
    const x = t => L + (t1 === t0 ? 0.5 : (t - t0) / (t1 - t0)) * (W - L - R);
    const y = v => T + (1 - v / max) * (H - T - B);
    const path = key => samples.map((s, i) => `${i ? 'L' : 'M'}${x(s.t).toFixed(1)} ${y(s[key]).toFixed(1)}`).join('');
    let g = '';
    for (let i = 0; i <= 4; i++) {
      const v = max * i / 4;
      g += `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${L - 6}" y="${y(v) + 3}" text-anchor="end">${v}</text>`;
    }
    const step = Math.max(1, Math.ceil(samples.length / 10));
    samples.forEach((s, i) => { if (i % step === 0) g += `<text x="${x(s.t)}" y="${H - 5}" text-anchor="middle">${Math.round(s.t)}s</text>`; });
    g += `<path d="${path('raw')}" fill="none" stroke="var(--series2)" stroke-width="2" stroke-linejoin="round"/>`;
    g += `<path d="${path('wpm')}" fill="none" stroke="var(--series1)" stroke-width="2" stroke-linejoin="round"/>`;
    samples.forEach(s => {
      if (s.err) g += `<text x="${x(s.t)}" y="${y(s.raw) + 4}" text-anchor="middle" style="fill:var(--err);font-size:14px;font-weight:700">×</text>`;
    });
    g += `<line class="cross" y1="${T}" y2="${H - B}" stroke="var(--dim)" stroke-dasharray="3 3" visibility="hidden"/>`;
    const holder = CL.el('div');
    holder.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Words per minute over the test">${g}</svg>`;
    host.appendChild(holder);
    const tip = CL.el('div', 'tip');
    tip.hidden = true;
    host.appendChild(tip);
    const svg = holder.firstChild, cross = svg.querySelector('.cross');
    svg.onpointermove = e => {
      if (!samples.length) return;
      const r = svg.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width * W;
      const s = samples.reduce((a, b) => Math.abs(x(b.t) - px) < Math.abs(x(a.t) - px) ? b : a);
      cross.setAttribute('x1', x(s.t));
      cross.setAttribute('x2', x(s.t));
      cross.setAttribute('visibility', 'visible');
      tip.textContent = `${s.t}s · wpm ${s.wpm} · raw ${s.raw} · errors ${s.err}`;
      tip.hidden = false;
      tip.style.left = CL.clamp(x(s.t) / W * r.width - 80, 4, Math.max(4, r.width - tip.offsetWidth)) + 'px';
      tip.style.top = '30px';
    };
    svg.onpointerdown = svg.onpointermove;
    svg.onpointerleave = () => { tip.hidden = true; cross.setAttribute('visibility', 'hidden'); };

    const table = CL.el('div', 'tablewrap');
    table.hidden = true;
    table.innerHTML = '<table><tr><th>second</th><th>wpm</th><th>raw</th><th>errors</th></tr>' +
      samples.map(s => `<tr><td>${s.t}</td><td>${s.wpm}</td><td>${s.raw}</td><td>${s.err}</td></tr>`).join('') + '</table>';
    host.appendChild(table);
    toggle.onclick = () => {
      table.hidden = !table.hidden;
      holder.hidden = !table.hidden;
      toggle.textContent = table.hidden ? 'Table' : 'Chart';
    };
  }

  function buildBar() {
    const bar = $('#classicBar');
    const amount = $('[data-opt="amount"]', bar);
    const timed = CL.prefs.kind === 'time';
    amount.textContent = '';
    (timed ? [15, 30, 60] : [10, 25, 50]).forEach(v => {
      const b = CL.el('button', '', timed ? v + 's' : v);
      b.dataset.v = v;
      b.classList.toggle('on', v === (timed ? CL.prefs.time : CL.prefs.count));
      amount.appendChild(b);
    });
    $('[data-opt="punct"] button', bar).classList.toggle('on', CL.prefs.punct);
    $('[data-opt="nums"] button', bar).classList.toggle('on', CL.prefs.nums);
    bar.querySelectorAll('[data-opt="kind"] button').forEach(b => b.classList.toggle('on', b.dataset.v === CL.prefs.kind));
  }

  return {
    init() {
      const word = () => {
        if (CL.prefs.kind === 'time' && typer.words.length - typer.wi < 40) typer.append(makeWords(40));
        progress();
      };
      typer = new CL.Typer($('#classicBox'), { start, finish, word });
      $('#classicBar').onclick = e => {
        const b = e.target.closest('button');
        if (!b) return;
        const opt = b.parentElement.dataset.opt;
        if (opt === 'punct' || opt === 'nums') CL.prefs[opt] = !CL.prefs[opt];
        else if (opt === 'kind') CL.prefs.kind = b.dataset.v;
        else CL.prefs[CL.prefs.kind === 'time' ? 'time' : 'count'] = Number(b.dataset.v);
        CL.savePrefs();
        buildBar();
        restart();
      };
      buildBar();
    },
    enter: restart,
    leave() { clearInterval(tick); tick = null; },
    key(k, mod) {
      if (k === 'Tab' || k === 'Escape' || (result && k === 'Enter')) return restart();
      typer.key(k, mod);
    },
    resize() { if (result) drawChart(CL.$('#results .chartbox')); else typer.layout(); },
    live() {
      return { wpm: result ? result.wpm : typer.wpm(), acc: typer.accuracy(), third: typer.streak, label: 'streak' };
    }
  };
})();

/* ---------- Adaptive practice ---------- */
CL.adaptive = (() => {
  const $ = CL.$;
  const ORDER = 'eniarltosudycghmpbkvwfzxqj';
  let typer, focus = 'e', lessons = CL.store.get('lessons', { n: 0, wpm: 0, acc: 100 }), lastWpm = 0, resetArmed = null;

  // letter-pair model used to invent pronounceable words when few real ones fit
  const chain = {};
  CL.words.forEach(w => {
    const s = `^^${w}$`;
    for (let i = 2; i < s.length; i++) {
      const k = s.slice(i - 2, i);
      (chain[k] || (chain[k] = [])).push(s[i]);
    }
  });

  const active = () => ORDER.slice(0, CL.prefs.unlocked).split('');
  const weakness = l => 1 - (CL.confidence(l) || 0);

  function invent(allowed, must) {
    for (let tries = 0; tries < 80; tries++) {
      let a = '^', b = '^', w = '';
      while (w.length < 8) {
        let opts = (chain[a + b] || []).filter(c => c === '$' ? w.length >= 3 : allowed.has(c));
        if (!opts.length) break;
        const c = CL.pick(opts);
        if (c === '$') break;
        w += c;
        a = b; b = c;
      }
      if (w.length >= 3 && (w.includes(must) || tries > 50)) return w;
    }
    const list = [...allowed];
    return CL.pick(list) + must + CL.pick(list);
  }

  function lesson() {
    const letters = active();
    const allowed = new Set(letters);
    focus = letters.reduce((a, b) => weakness(b) > weakness(a) ? b : a);
    const real = CL.words.filter(w => w.length > 1 && [...w].every(c => allowed.has(c)));
    const weights = real.map(w => {
      const avg = [...w].reduce((s, c) => s + weakness(c), 0) / w.length;
      return (w.includes(focus) ? 5 : 1) + avg * 3;
    });
    const total = weights.reduce((a, b) => a + b, 0);
    const out = [];
    while (out.length < 18) {
      let w;
      // small alphabets have few real words, so mix in invented ones
      if (Math.random() < Math.min(1, real.length / 60)) {
        let r = Math.random() * total, i = 0;
        while (i < real.length - 1 && (r -= weights[i]) > 0) i++;
        w = real[i];
      } else w = invent(allowed, focus);
      if (w && w !== out[out.length - 1]) out.push(w);
    }
    return out;
  }

  function meters() {
    const box = $('#meters');
    if (!box.children.length) {
      [...ORDER].forEach(l => {
        const m = CL.el('div', 'meter');
        m.dataset.l = l;
        const i = CL.el('i');
        i.appendChild(CL.el('b'));
        m.append(l, i);
        box.appendChild(m);
      });
    }
    [...box.children].forEach((m, idx) => {
      const l = m.dataset.l, locked = idx >= CL.prefs.unlocked, c = CL.confidence(l);
      m.classList.toggle('locked', locked);
      m.classList.toggle('focus', l === focus);
      const fill = m.querySelector('b');
      fill.style.height = locked || c === null ? '0' : Math.max(6, c * 100) + '%';
      fill.style.background = CL.heatColor(c || 0);
      m.title = locked ? `${l.toUpperCase()}: locked` : `${l.toUpperCase()}: ${c === null ? 'not practised' : Math.round(c * 100) + '% confidence'}`;
    });
    $('#adaptInfo').textContent = `Lesson ${lessons.n + 1} · ${CL.prefs.unlocked}/26 letters · focus ${focus.toUpperCase()}` + (lessons.n ? ` · last ${lessons.wpm} WPM ${lessons.acc}%` : '');
    const waiting = active().filter(l => !(CL.keys[l] && CL.keys[l].mastered >= CL.prefs.target)).length;
    $('#adaptHint').textContent = CL.prefs.unlocked >= 26 ? 'All letters unlocked.'
      : !waiting ? `Finish this lesson to unlock ${ORDER[CL.prefs.unlocked].toUpperCase()}.`
      : `To unlock ${ORDER[CL.prefs.unlocked].toUpperCase()}, bring ${waiting} more ${waiting > 1 ? 'letters' : 'letter'} to ${CL.prefs.target} WPM at 95% accuracy.`;
  }

  function finish() {
    lastWpm = typer.wpm();
    lessons = { n: lessons.n + 1, wpm: lastWpm, acc: typer.accuracy() };
    CL.store.set('lessons', lessons);
    const ready = active().every(l => CL.keys[l] && CL.keys[l].mastered >= CL.prefs.target);
    if (ready && CL.prefs.unlocked < 26) {
      CL.prefs.unlocked++;
      CL.savePrefs();
      CL.toast(`Unlocked the letter ${ORDER[CL.prefs.unlocked - 1].toUpperCase()}`);
    }
    CL.saveKeys();
    const streak = typer.streak;
    next();
    typer.streak = streak;
  }

  function next() {
    const words = lesson();
    typer.load(words);
    meters();
  }

  function targets() {
    const seg = $('#targetSeg');
    seg.textContent = '';
    [20, 35, 50, 65].forEach(v => {
      const b = CL.el('button', v === CL.prefs.target ? 'on' : '', `${v} wpm`);
      b.onclick = () => {
        CL.prefs.target = v;
        CL.savePrefs();
        targets();
        meters();
        CL.kb.refreshHeat();
      };
      seg.appendChild(b);
    });
  }

  return {
    init() {
      typer = new CL.Typer($('#adaptBox'), { finish, word: () => meters(), endOnLast: true });
      targets();
      const reset = $('#btnResetStats');
      reset.onclick = () => {
        if (!resetArmed) {
          reset.textContent = 'Click again to erase key stats';
          resetArmed = setTimeout(() => { resetArmed = null; reset.textContent = 'Reset progress'; }, 3000);
          return;
        }
        clearTimeout(resetArmed);
        resetArmed = null;
        reset.textContent = 'Reset progress';
        CL.keys = {};
        CL.saveKeys();
        lessons = { n: 0, wpm: 0, acc: 100 };
        CL.store.set('lessons', lessons);
        CL.prefs.unlocked = 26;
        CL.savePrefs();
        lastWpm = 0;
        CL.kb.refreshHeat();
        next();
      };
    },
    enter: next,
    leave() {},
    key(k, mod) {
      if (k === 'Tab' || k === 'Escape') return next();
      typer.key(k, mod);
    },
    resize() { typer.layout(); },
    live() { return { wpm: typer.started ? typer.wpm() : lastWpm, acc: typer.accuracy(), third: typer.streak, label: 'streak' }; }
  };
})();
