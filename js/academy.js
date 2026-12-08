/* Academy track for the Code Typer: open-access syllabus, explorer, intel banner, Try It panel, symbol stats */
CL.acad = (() => {
  const $ = CL.$, P = CL.prefs, SYL = CL.syl;
  const PS = { js: '> node lesson.js', sql: 'mysql> source lesson.sql;', py: '$ python lesson.py', php: '$ php lesson.php', c: '$ gcc lesson.c && ./a.out', cpp: '$ g++ lesson.cpp && ./a.out',
    java: '$ javac Main.java && java Main', cs: '$ dotnet run', swift: '$ swift lesson.swift' };
  const DIFF = { B: 'BEGINNER', I: 'INTERMEDIATE', A: 'ADVANCED', P: 'PROJECT', C: 'CHALLENGE', R: 'REFERENCE' };
  const RANKS = [[0, 'RECRUIT'], [100, 'OPERATOR'], [300, 'SPECIALIST'], [700, 'VANGUARD'], [1500, 'ARCHITECT'], [3000, 'MYTHIC']];
  const SYM = new Set('{}();<>$#&*:=[]"%'.split(''));
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const keyOf = (c, p) => c === '>' && p === '-' ? '->' : c === ':' && p === ':' ? '::' : c;

  /* flatten language -> section -> topic */
  const ORDER = CL.lang.order.filter(l => SYL[l]).concat(Object.keys(SYL).filter(l => !CL.lang.order.includes(l))), ALL = [], BY = {}, SEC = {};
  ORDER.forEach(l => SYL[l].S.forEach(([name, d, items, view], si) => {
    const key = l + '.' + si, sec = SEC[key] = { key, l, name, d, items: [] };
    items.forEach(([title, intel, code, out, v]) => {
      const o = { id: `${key}.${slug(title)}`, key, l, name, d, title, code, out: out || '', view: v || view || '', n: ALL.length,
        intel: intel || `Type the \`${title}\` syntax exactly as shown.` };
      ALL.push(o); BY[o.id] = o; sec.items.push(o);
    });
  }));

  const saved = CL.store.get('acad2', {}), syms = CL.store.get('syms', {});
  let xp = CL.store.get('acadxp', 0);
  const open = new Set(P.aopen || []);
  const on = () => P.cmode === 'acad';
  const cur = () => BY[P.alid] || ALL[0];
  const done = o => saved[o.id] !== undefined;
  const count = list => list.filter(done).length;
  const rank = () => RANKS.filter(r => xp >= r[0]).pop()[1];
  const reveal = o => { open.add(o.l); open.add(o.key); P.aopen = [...open]; };

  function file() {
    const c = cur(), t = SYL[c.l];
    return { name: `${slug(c.title)}.${t.ext}`, lang: c.l, label: t.label, dot: t.dot, path: ['academy', c.l, slug(c.name)] };
  }

  /* ---- symbol mastery ---- */
  let symTimer;
  function sym(exp, ok, dt, prev) {
    if (!on() || !SYM.has(exp)) return;
    const k = keyOf(exp, prev), s = syms[k] || (syms[k] = { n: 0, ok: 0, ms: 0, tn: 0 });
    s.n++;
    if (ok) { s.ok++; if (dt > 20 && dt < 2000) { s.tn++; s.ms += dt; } }
    clearTimeout(symTimer);
    symTimer = setTimeout(() => CL.store.set('syms', syms), 800);
    symbar();
  }
  function symbar() {
    const text = cur().code, seen = {};
    for (let i = 0; i < text.length; i++) if (SYM.has(text[i])) { const k = keyOf(text[i], text[i - 1]); seen[k] = (seen[k] || 0) + 1; }
    const top = Object.keys(seen).sort((a, b) => seen[b] - seen[a]).slice(0, 5);
    const acc = k => syms[k] && syms[k].n ? Math.round(syms[k].ok / syms[k].n * 100) + '%' : '--';
    const wpm = k => syms[k] && syms[k].tn ? Math.round(12000 / (syms[k].ms / syms[k].tn)) : '--';
    const bar = $('#sbSym');
    bar.textContent = 'SYM ' + top.map(k => `${k} ${acc(k)}`).join('  ');
    bar.title = top.map(k => `${k}: ${acc(k)} accuracy, ${wpm(k)} WPM, ${syms[k] ? syms[k].n : 0} presses`).join('\n');
  }

  /* ---- Try It Yourself panel ---- */
  function standby() {
    const b = $('#tryBody');
    b.textContent = '';
    b.classList.remove('fr');
    b.append(CL.el('div', 'standby', '▌ OUTPUT PENDING'), CL.el('div', 'standby', 'Finish the block with zero errors to run it.'));
    $('#tryState').textContent = 'AWAITING SYNC // 0%';
  }
  function showOut(c) {
    const b = $('#tryBody'), web = c.l === 'html' || c.l === 'css' || !!c.view;
    b.textContent = '';
    b.classList.toggle('fr', web);
    $('#tryState').textContent = 'OUTPUT // EXECUTED';
    if (web) {
      const f = CL.el('iframe');
      f.setAttribute('sandbox', '');
      f.title = 'Preview';
      const page = c.l === 'css' ? `<style>div{background:#e3e8f0;padding:6px}${c.code}</style>${c.view}` : c.view || c.code;
      f.srcdoc = '<style>body{margin:10px;font:14px system-ui,sans-serif;color:#111;background:#fff}</style>' + page;
      b.appendChild(f);
    } else {
      const pre = CL.el('pre', 'term');
      pre.append(CL.el('span', 'ps', (PS[c.l] || '$ run') + '\n'), CL.el('span', 'out', c.out || '(no output)'));
      b.appendChild(pre);
    }
  }

  /* ---- syllabus explorer: language > chapter > topic, with filter ---- */
  const match = (o, q) => !q || `${o.title} ${o.name} ${SYL[o.l].label}`.toLowerCase().includes(q);
  function tree() {
    const box = $('#acadTree'), q = $('#acadFind').value.trim().toLowerCase(), c = cur();
    box.textContent = '';
    $('#acadTotal').textContent = `${rank()} // ${xp} XP // ${count(ALL)}/${ALL.length}`;
    const toggle = k => { open.has(k) ? open.delete(k) : open.add(k); P.aopen = [...open]; CL.savePrefs(); tree(); };
    const head = (cls, label, list, k, shown) => {
      const h = CL.el('button', cls + (shown ? ' open' : ''));
      h.append(CL.el('s', '', shown ? '▾' : '▸'), CL.el('span', '', label), CL.el('em', '', `${count(list)}/${list.length}`));
      h.onclick = () => toggle(k);
      box.appendChild(h);
      return h;
    };
    ORDER.forEach(l => {
      const secs = Object.values(SEC).filter(s => s.l === l);
      if (q && !secs.some(s => s.items.some(o => match(o, q)))) return;
      const h = head('tl-lang', SYL[l].label, ALL.filter(o => o.l === l), l, q || open.has(l));
      h.firstChild.nextSibling.prepend(CL.lang.logo(l, 16));
      if (!q && !open.has(l)) return;
      secs.forEach(s => {
        const hits = s.items.filter(o => match(o, q));
        if (!hits.length) return;
        const shown = q || open.has(s.key);
        head('tl-sec', s.name, s.items, s.key, shown);
        if (shown) hits.forEach(o => {
          const b = CL.el('button', 'tl-les' + (o === c ? ' on' : '') + (done(o) ? ' ok' : ''));
          b.dataset.d = o.d;
          b.title = `${DIFF[o.d]}${done(o) ? ' // best ' + saved[o.id] + ' WPM' : ''}`;
          b.append(CL.el('u'), CL.el('span', '', o.title), CL.el('em', '', done(o) ? '[✓]' : ''));
          b.onclick = () => pick(o.id);
          box.appendChild(b);
        });
      });
    });
    const row = box.querySelector('.on');
    if (row) box.scrollTop = Math.max(0, row.offsetTop - box.offsetTop - box.clientHeight / 2);
  }

  function pick(id) {
    const find = $('#acadFind');
    P.alid = id;
    P.alast = Object.assign({}, P.alast, { [BY[id].l]: id });
    reveal(BY[id]);
    if (innerWidth <= 900) P.atree = false;
    find.value = '';
    find.blur();
    CL.savePrefs();
    CL.code.reload();
  }

  function layout() {
    const ide = $('#ide');
    const tree = P.atree === undefined ? innerWidth > 900 : P.atree;
    const out = P.atry === undefined ? innerWidth > 760 : P.atry !== false;
    ide.dataset.tree = tree ? 1 : 0;
    ide.dataset.try = out ? 1 : 0;
    $('#btnTree').textContent = `Explorer: ${tree ? 'on' : 'off'}`;
    $('#btnTry').textContent = `Output: ${out ? 'on' : 'off'}`;
  }

  function sync() {
    const a = on(), ide = $('#ide');
    const rm = P.codeRand && P.codeRand !== 'off' ? P.codeRand : 'off';
    ide.dataset.m = a ? 'acad' : 'free';
    [...$('#ideMode').children].forEach(b => b.classList.toggle('on', b.dataset.v === (a ? 'acad' : 'free')));
    $('#btnSnippet').textContent = a ? (rm !== 'off' ? 'Random lesson >>' : 'Next lesson >>') : (rm !== 'off' ? 'Next random' : 'Next snippet');
    if (!a) return;
    const c = cur(), f = $('#acadFile');
    reveal(c);
    layout();
    CL.lang.tag(f, c.l, file().name, 14);
    $('#briefTxt').replaceChildren(...c.intel.split('`').map((s, k) => k % 2 ? CL.el('code', '', s) : s));
    CL.lang.tag($('#sbLang'), c.l, `${SYL[c.l].label} // ${DIFF[c.d]}`, 14);
    $('#sbLang').title = c.name;
    $('#sbHint').textContent = rm !== 'off' ? `Esc restarts · Shuffle: ${rm}` : 'Esc restarts lesson';
    tree();
    symbar();
    standby();
  }

  function prog(p, n) {
    if (on() && p < n) $('#tryState').textContent = `AWAITING SYNC // ${Math.floor(p / n * 100)}%`;
  }

  function next() {
    const n = ALL[(cur().n + 1) % ALL.length];
    P.alid = n.id;
    P.alast = Object.assign({}, P.alast, { [n.l]: n.id });
    reveal(n);
    CL.savePrefs();
  }

  function random(scope = 'all') {
    const c = cur();
    const base = scope === 'lang' ? ALL.filter(o => o.l === c.l) : ALL;
    const others = base.filter(o => o.id !== c.id);
    const pool = others.length ? others : base;
    const uncleared = pool.filter(o => !done(o));
    const hit = CL.pick(uncleared.length ? uncleared : pool);
    if (!hit) return;
    P.alid = hit.id;
    P.alast = Object.assign({}, P.alast, { [hit.l]: hit.id });
    reveal(hit);
    CL.savePrefs();
    CL.toast && CL.toast(`Random // ${SYL[hit.l].label} · ${hit.title}`);
  }

  /* language bar: progress per language, and a jump to where the learner left off in it */
  const langs = () => ORDER.map(l => {
    const list = ALL.filter(o => o.l === l);
    return { l, done: count(list), total: list.length, active: l === cur().l };
  });
  function jump(l) {
    const list = ALL.filter(o => o.l === l), t = BY[(P.alast || {})[l]] || list.find(o => !done(o)) || list[0];
    if (t) pick(t.id);
  }

  function finish(w, acc, secs, advance) {
    const c = cur(), fresh = !done(c), before = saved[c.id] || 0, big = c.d === 'P' || c.d === 'C';
    const gain = fresh ? Math.ceil(c.code.length / 8) * (big ? 3 : 1) : 0, was = rank();
    saved[c.id] = Math.max(before, w);
    xp += gain;
    CL.store.set('acad2', saved);
    CL.store.set('acadxp', xp);
    CL.store.set('syms', syms);
    CL.saveKeys();
    showOut(c);
    if (innerWidth <= 760 && P.atry === undefined) {
      $('#ide').dataset.try = 1;
      $('#btnTry').textContent = 'Output: on';
    }
    tree();
    if (rank() !== was) CL.toast(`RANK UP // ${rank()}`);
    const tag = fresh ? `[✓] CLEARED${big ? ' · ' + DIFF[c.d] + ' BADGE' : ''} · +${gain} XP` : w > before ? 'new best' : `best ${before}`;
    const rm = P.codeRand && P.codeRand !== 'off';
    const btn = CL.el('button', 'primary', rm ? 'Random lesson >> (Tab / Enter)' : 'Next lesson >> (Tab / Enter)'), p = $('#codeDone');
    btn.onclick = advance;
    const rbtn = CL.el('button', 'chip', 'Randomize');
    rbtn.onclick = () => CL.code.randomize();
    const actions = CL.el('div', 'done-actions');
    actions.append(btn, rbtn);
    p.textContent = '';
    const mark = CL.lang.logo(c.l, 48);
    mark.classList.add('done-logo');
    p.append(mark, CL.el('b', '', `${w} WPM`), CL.el('div', '', `${acc}% accuracy · ${secs}s · ${tag}`), actions);
    p.hidden = false;
  }

  /* ---- wiring ---- */
  $('#ideMode').onclick = e => {
    const b = e.target.closest('button');
    if (!b) return;
    P.cmode = b.dataset.v;
    CL.savePrefs();
    CL.code.reload();
  };
  $('#btnTree').onclick = () => { P.atree = !(P.atree === undefined ? innerWidth > 900 : P.atree); CL.savePrefs(); layout(); };
  $('#btnTry').onclick = () => { const curOut = P.atry === undefined ? innerWidth > 760 : P.atry !== false; P.atry = !curOut; CL.savePrefs(); layout(); };
  const backdrop = $('#acadBackdrop');
  if (backdrop) backdrop.onclick = () => { P.atree = false; CL.savePrefs(); layout(); };
  const find = $('#acadFind');
  find.oninput = tree;
  find.onkeydown = e => {
    e.stopPropagation();
    if (e.key === 'Escape') { find.value = ''; find.blur(); tree(); }
    else if (e.key === 'Enter') { const q = find.value.trim().toLowerCase(), hit = ALL.find(o => match(o, q)); if (hit) pick(hit.id); }
  };

  return { on, file, text: () => cur().code, sync, layout, sym, prog, finish, next, random, langs, jump };
})();
