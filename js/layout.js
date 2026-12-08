/* Layout panel: zoom and placement for the whole app. Everything is a saved preference; nothing gates anything. */
CL.layout = (() => {
  const $ = CL.$, P = CL.prefs, root = document.documentElement;
  const KEYS = ['zUi', 'zText', 'zKb', 'kbShow', 'mkbShow', 'kbPos', 'kbAlign', 'treeSide', 'tryPos', 'treeW', 'tryW', 'tryH', 'pos', 'caret'];
  const get = (k, d) => P[k] === undefined ? d : P[k];
  const isCompact = () => innerWidth <= 768;
  const kbShown = () => {
    const v = get('kbShow', 'auto');
    return v === 'auto' ? !isCompact() : v === 'show';
  };
  const mkbShown = () => P.mkbShow !== false;
  let frame;

  function syncKbButtons() {
    const shown = kbShown();
    const btn = $('#btnKbToggle');
    if (btn) {
      btn.textContent = `Keyboard: ${shown ? 'on' : 'off'}`;
      btn.classList.toggle('off', !shown);
    }
    const mShown = mkbShown();
    const mb = $('#mbKb');
    if (mb) {
      mb.textContent = mShown ? 'Hide Kbd' : 'App Kbd';
      mb.classList.toggle('mb-pri', !mShown);
      mb.classList.toggle('on', mShown);
    }
  }

  function toggleKb() {
    P.kbShow = kbShown() ? 'hide' : 'show';
    CL.savePrefs();
    refresh.forEach(f => f());
    apply();
  }

  function toggleMkb() {
    P.mkbShow = !mkbShown();
    if (P.mkbShow && document.activeElement === $('#trap')) $('#trap').blur();
    CL.savePrefs();
    apply();
  }

  function apply() {
    const app = $('#app'), ide = $('#ide'), z = isCompact() ? 1 : get('zUi', 1);
    app.style.zoom = z === 1 ? '' : z;
    root.style.setProperty('--tz', get('zText', 1));
    app.dataset.kbShow = kbShown() ? '1' : '0';
    app.dataset.mkb = mkbShown() ? '1' : '0';
    app.dataset.kb = get('kbPos', 'bottom');
    app.dataset.ka = get('kbAlign', 'center');
    app.dataset.cm = get('caret', 'smooth');
    ide.dataset.ts = get('treeSide', 'left');
    ide.dataset.tp = get('tryPos', 'right');
    ['treeW', 'tryW', 'tryH'].forEach(k => P[k] === undefined ? root.style.removeProperty('--' + k) : root.style.setProperty('--' + k, P[k] + 'px'));
    syncKbButtons();
    place();
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => CL.relayout && CL.relayout());
  }

  /* ---- panel ---- */
  const panel = $('#layoutPanel'), refresh = [];
  const row = (label, ctl, out) => {
    const r = CL.el('div', 'lp-row');
    r.append(CL.el('label', '', label), ctl);
    if (out) r.append(out);
    panel.appendChild(r);
  };
  function slider(label, key, min, max) {
    const i = CL.el('input'), o = CL.el('output');
    i.type = 'range';
    Object.assign(i, { min, max, step: 0.05 });
    const show = () => { i.value = get(key, 1); o.textContent = Math.round(i.value * 100) + '%'; };
    i.oninput = () => { P[key] = +i.value; show(); apply(); };
    i.onchange = () => { CL.savePrefs(); i.blur(); };
    row(label, i, o);
    refresh.push(show);
  }
  function seg(label, key, def, opts) {
    const s = CL.el('div', 'seg small');
    opts.forEach(([v, t]) => { const b = CL.el('button', '', t); b.dataset.v = v; s.appendChild(b); });
    const show = () => [...s.children].forEach(b => b.classList.toggle('on', b.dataset.v === get(key, def)));
    s.onclick = e => {
      const b = e.target.closest('button');
      if (!b) return;
      P[key] = b.dataset.v;
      CL.savePrefs();
      show();
      apply();
    };
    row(label, s);
    refresh.push(show);
  }
  slider('Interface', 'zUi', 0.7, 1.5);
  slider('Typing text', 'zText', 0.7, 2);
  slider('Keyboard', 'zKb', 0.5, 1.4);
  seg('Keyboard', 'kbShow', 'auto', [['auto', 'Auto'], ['show', 'Show'], ['hide', 'Hide']]);
  seg('Keyboard at', 'kbPos', 'bottom', [['bottom', 'Bottom'], ['top', 'Top']]);
  seg('Keyboard align', 'kbAlign', 'center', [['left', 'Left'], ['center', 'Center'], ['right', 'Right']]);
  seg('Explorer', 'treeSide', 'left', [['left', 'Left'], ['right', 'Right']]);
  seg('Output pane', 'tryPos', 'right', [['right', 'Right'], ['bottom', 'Bottom']]);
  seg('Caret', 'caret', 'smooth', [['smooth', 'Smooth'], ['snap', 'Snap']]);
  const reset = CL.el('button', 'chip', 'Reset layout');
  function resetAll() { KEYS.forEach(k => delete P[k]); CL.savePrefs(); refresh.forEach(f => f()); apply(); }
  reset.onclick = resetAll;

  const expBtn = CL.el('button', 'chip', 'Export backup');
  expBtn.onclick = () => CL.offline && CL.offline.exportData();
  const impInput = CL.el('input');
  impInput.type = 'file';
  impInput.accept = '.json,application/json';
  impInput.hidden = true;
  impInput.onchange = () => {
    if (impInput.files && impInput.files[0] && CL.offline) CL.offline.importData(impInput.files[0]);
    impInput.value = '';
  };
  const impBtn = CL.el('button', 'chip', 'Import backup');
  impBtn.onclick = () => impInput.click();

  const actions = CL.el('div', 'lp-actions');
  actions.append(reset, expBtn, impBtn, impInput);
  if (!window.__CL_STANDALONE__ && location.protocol !== 'file:') {
    const dl = CL.el('a', 'chip', 'Download offline HTML');
    dl.href = 'dist/typing-trainer.html';
    dl.download = 'caretline-typing-lab-offline.html';
    dl.style.textDecoration = 'none';
    actions.append(dl);
  }
  panel.append(
    CL.el('p', 'lp-note', 'On PC, use Drag & size in the top bar to move panels freely. Progress saves locally for offline use and can be exported to transfer between PC and mobile.'),
    CL.el('div', 'lp-sep'),
    actions
  );
  const isIOS = (/iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) && !window.navigator.standalone;
  if (isIOS) {
    panel.appendChild(CL.el('p', 'lp-ios', 'Offline app on iOS: tap Share → Add to Home Screen for fullscreen offline launch.'));
  }

  const open = () => { panel.hidden = false; refresh.forEach(f => f()); };
  const close = () => { panel.hidden = true; const a = document.activeElement; if (a && panel.contains(a)) a.blur(); };
  $('#btnLayout').onclick = () => panel.hidden ? open() : close();
  document.addEventListener('pointerdown', e => { if (!panel.hidden && !e.target.closest('#layoutPanel, #btnLayout')) close(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && (!panel.hidden || editing)) { e.stopPropagation(); e.preventDefault(); if (editing) edit(false); else close(); }
  }, true);

  /* ---- drag splitters (sizes are stored in unzoomed px) ---- */
  function splitter(host, cls, key, measure) {
    const h = CL.el('div', 'rz ' + cls);
    host.appendChild(h);
    h.onpointerdown = e => {
      e.preventDefault();
      h.setPointerCapture(e.pointerId);
      h.classList.add('drag');
      h.onpointermove = ev => { P[key] = Math.round(measure(ev, get('zUi', 1))); apply(); };
      h.onpointerup = () => { h.classList.remove('drag'); h.onpointermove = h.onpointerup = null; CL.savePrefs(); };
    };
    h.ondblclick = () => { delete P[key]; CL.savePrefs(); apply(); };
  }
  splitter($('#acadSide'), 'rz-tree', 'treeW', (e, z) => {
    const r = $('#acadSide').getBoundingClientRect();
    return CL.clamp((get('treeSide', 'left') === 'left' ? e.clientX - r.left : r.right - e.clientX) / z, 150, 420);
  });
  splitter($('#try'), 'rz-tw', 'tryW', (e, z) => {
    const r = $('.split').getBoundingClientRect();
    return CL.clamp((r.right - e.clientX) / z, 180, r.width / z * 0.7);
  });
  splitter($('#try'), 'rz-th', 'tryH', (e, z) => {
    const r = $('.split').getBoundingClientRect();
    return CL.clamp((r.bottom - e.clientY) / z, 60, r.height / z * 0.7);
  });

  /* ---- free-form drag & resize: move panels by their tab, resize or scale by the corner grip ---- */
  const PANELS = [
    { id: 'kb', sel: '#board', label: 'KEYBOARD', scale: 'zKb', lo: 0.5, hi: 1.4 },
    { id: 'ide', sel: '#ide', label: 'EDITOR', size: 1 },
    { id: 'cbox', sel: '#classicBox', label: 'TYPING', scale: 'zText', lo: 0.7, hi: 2 },
    { id: 'abox', sel: '#adaptBox', label: 'TYPING', scale: 'zText', lo: 0.7, hi: 2 },
    { id: 'rain', sel: '#rainField', label: 'RAIN FIELD', size: 1 },
    { id: 'hud', sel: '.live', label: 'TELEMETRY', zoom: 1 },
    { id: 'heat', sel: '.heat', label: 'HEAT GAUGE', zoom: 1 },
    { id: 'brand', sel: '.brand', label: 'LOGO', zoom: 1 },
    { id: 'modes', sel: '#modes', label: 'MODES', zoom: 1 },
    { id: 'tools', sel: '.tools', label: 'BUTTONS', zoom: 1 },
    { id: 'cbar', sel: '#classicBar', label: 'OPTIONS', zoom: 1 },
    { id: 'abar', sel: '#view-adaptive .toolbar', label: 'OPTIONS', zoom: 1 },
    { id: 'meters', sel: '#meters', label: 'KEY METERS', zoom: 1 },
    { id: 'res', sel: '#results', label: 'RESULTS', size: 1 },
    { id: 'tree', sel: '#acadSide', label: 'EXPLORER', size: 1 },
    { id: 'brief', sel: '#brief', label: 'SYNTAX INTEL', zoom: 1 },
    { id: 'try', sel: '#try', label: 'OUTPUT', size: 1 },
    { id: 'rhud', sel: '.rain-hud', label: 'RAIN HUD', zoom: 1 }
  ];
  const pos = () => P.pos || (P.pos = {});
  function place() {
    const compact = isCompact();
    PANELS.forEach(p => {
      const el = $(p.sel), v = compact ? [] : ((P.pos || {})[p.id] || []);
      const s = v[4] || 1;
      el.style.transform = (v[0] || v[1] ? `translate(${v[0] || 0}px, ${v[1] || 0}px)` : '') + (s !== 1 ? ` scale(${s})` : '');
      el.style.transformOrigin = s !== 1 ? '0 0' : '';
      if (p.size) {
        el.style.width = v[2] ? v[2] + 'px' : '';
        el.style.maxWidth = v[2] ? 'none' : '';
        el.style.height = v[3] ? v[3] + 'px' : '';
        el.style.flex = v[3] ? '0 0 auto' : '';
      }
    });
  }
  const layer = $('#editLayer'), boxes = [];
  let editing = false, raf;
  function start(e, h, p, kind) {
    e.preventDefault();
    h.setPointerCapture(e.pointerId);
    const el = $(p.sel), r0 = el.getBoundingClientRect(), z = get('zUi', 1), v0 = (pos()[p.id] || []).slice();
    const w0 = el.offsetWidth, h0 = el.offsetHeight, s0 = p.scale ? get(p.scale, 1) : 1, x0 = e.clientX, y0 = e.clientY;
    h.onpointermove = ev => {
      let dx = ev.clientX - x0, dy = ev.clientY - y0;
      if (kind === 'move') {
        dx = CL.clamp(r0.left + dx, 60 - r0.width, innerWidth - 60) - r0.left;
        dy = CL.clamp(r0.top + dy, 0, innerHeight - 40) - r0.top;
        pos()[p.id] = [Math.round((v0[0] || 0) + dx / z), Math.round((v0[1] || 0) + dy / z), v0[2], v0[3], v0[4]];
      } else if (p.zoom) {
        pos()[p.id] = [v0[0], v0[1], v0[2], v0[3], +CL.clamp((v0[4] || 1) * (r0.width + dx) / r0.width, 0.5, 3).toFixed(2)];
      } else if (p.scale) {
        P[p.scale] = +CL.clamp(s0 * (r0.width + dx) / r0.width, p.lo, p.hi).toFixed(2);
      } else {
        pos()[p.id] = [v0[0] || 0, v0[1] || 0, Math.round(CL.clamp(w0 + dx / z, 220, 3000)), Math.round(CL.clamp(h0 + dy / z, 100, 3000))];
      }
      apply();
    };
    h.onpointerup = () => { h.onpointermove = h.onpointerup = null; CL.savePrefs(); refresh.forEach(f => f()); };
  }
  PANELS.forEach(p => {
    const b = CL.el('div', 'pn'), bar = CL.el('div', 'pn-bar', '⠿ ' + p.label), grip = CL.el('div', 'pn-grip');
    grip.title = p.scale || p.zoom ? 'Drag to zoom' : p.size ? 'Drag to resize' : '';
    if (!p.scale && !p.size && !p.zoom) grip.hidden = true;
    b.hidden = true;
    b.append(bar, grip);
    layer.appendChild(b);
    boxes.push(b);
    bar.onpointerdown = e => start(e, bar, p, 'move');
    grip.onpointerdown = e => start(e, grip, p, 'size');
    bar.ondblclick = () => { if (P.pos) delete P.pos[p.id]; CL.savePrefs(); apply(); };
  });
  function track() {
    PANELS.forEach((p, i) => {
      const r = $(p.sel).getBoundingClientRect(), b = boxes[i], on = r.width > 8 && r.height > 8;
      b.hidden = !on;
      if (!on) return;
      Object.assign(b.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
      b.firstChild.style.top = r.top < 22 ? '0' : '';
    });
    if (editing) raf = requestAnimationFrame(track);
  }
  function edit(on) {
    editing = on;
    layer.hidden = !on;
    $('#btnEdit').classList.toggle('on', on);
    cancelAnimationFrame(raf);
    if (on) { close(); track(); }
  }
  $('#btnEdit').onclick = () => edit(!editing);
  $('#editDone').onclick = () => edit(false);
  $('#editReset').onclick = resetAll;

  return { apply, kbShown, toggleKb, mkbShown, toggleMkb };
})();
