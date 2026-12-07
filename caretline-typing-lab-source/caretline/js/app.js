(() => {
  const $ = CL.$;
  const MODES = ['classic', 'adaptive', 'code', 'rain'];
  const SKINS = { volt: 'Acid Volt', amber: 'Tactical Amber' };
  const KS = { solid: 'full colour', soft: 'soft tint', heat: 'heatmap' };
  let mode = null;

  let toastTimer;
  CL.toast = msg => {
    const t = $('#toast');
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.hidden = true; }, 2600);
  };

  function sizeKeyboard() {
    const app = $('#app');
    const w = app.clientWidth - 32, h = app.clientHeight;
    const share = h < 640 ? 0.36 : 0.39;
    const u = Math.min(CL.clamp(CL.clamp(Math.min(w / 15, h * share / 5.55), 18, 56) * (CL.prefs.zKb || 1), 12, 90), w / 15);
    document.documentElement.style.setProperty('--u', u.toFixed(2) + 'px');
  }

  CL.relayout = () => { sizeKeyboard(); if (mode) CL[mode].resize(); };

  function live() {
    if (!mode) return;
    const s = CL[mode].live();
    $('#lvWpm').textContent = s.wpm;
    $('#lvAcc').textContent = s.acc + '%';
    $('#lvThird').textContent = s.third;
    $('#lvThirdLabel').textContent = s.label;
  }

  function go(next) {
    if (!MODES.includes(next)) next = 'classic';
    if (next === mode) return;
    if (mode) CL[mode].leave();
    mode = next;
    MODES.forEach(m => { $('#view-' + m).hidden = m !== mode; });
    document.querySelectorAll('#modes button').forEach(b => b.classList.toggle('on', b.dataset.mode === mode));
    CL.prefs.mode = mode;
    CL.savePrefs();
    CL.kb.setNext(null);
    CL.fx.reset();
    CL[mode].enter();
    if (location.hash !== '#' + mode) {
      try { history.replaceState(null, '', '#' + mode); } catch (e) { /* sandboxed frame */ }
    }
    live();
  }

  function labels() {
    document.documentElement.dataset.skin = CL.prefs.skin;
    $('#btnTheme').textContent = `Theme: ${SKINS[CL.prefs.skin] || 'Acid Volt'}`;
    $('#btnSound').textContent = `Switch: ${CL.prefs.sound ? (CL.audio.profiles[CL.prefs.profile] || CL.audio.profiles.tactile).label : 'off'}`;
    $('#btnHeat').textContent = `Colour: ${KS[CL.prefs.kstyle]}`;
    $('#btnHands').textContent = `Finger guide: ${CL.prefs.hands ? 'on' : 'off'}`;
  }

  function feed(key, mod = {}) {
    CL[mode].key(key, mod);
    live();
  }

  function onKeyDown(e) {
    if (e.isComposing || e.keyCode === 229) return;
    const active = document.activeElement;
    if (active && active.tagName === 'INPUT') return; // syllabus filter box types for itself
    if (active && active.tagName === 'BUTTON' && (e.key === 'Enter' || e.key === ' ' || e.key === 'Tab')) return;
    if (e.key === 'Tab' && e.shiftKey) return;
    const altGraph = e.getModifierState && e.getModifierState('AltGraph');
    const mod = !altGraph && (e.ctrlKey || e.metaKey || e.altKey);
    // leave browser shortcuts alone, except word-delete
    if (mod && e.key !== 'Backspace') return;
    const k = e.key;
    if (k.length !== 1 && !['Backspace', 'Enter', 'Tab', 'Escape'].includes(k)) return;
    e.preventDefault();
    if (e.repeat && k !== 'Backspace') return;
    if (active && active.tagName === 'BUTTON') active.blur();
    feed(k, { ctrl: mod });
  }

  /* Touch keyboards often send no usable keydown, so diff a hidden textarea instead */
  function touchInput() {
    const trap = $('#trap');
    let before = '  ';
    const clear = () => { trap.value = before = '  '; };
    clear();
    trap.addEventListener('input', () => {
      const now = trap.value;
      let same = 0;
      while (same < now.length && same < before.length && now[same] === before[same]) same++;
      for (let i = same; i < before.length; i++) feed('Backspace');
      for (const c of now.slice(same)) feed(c === '\n' ? 'Enter' : c);
      before = now;
      if (now.length > 40 || now.length < 2) clear();
    });
    $('#arena').addEventListener('pointerup', e => {
      if (e.pointerType === 'touch' && !e.target.closest('button, input')) trap.focus({ preventScroll: true });
    });
  }

  function focusState() {
    $('#focusHint').hidden = document.hasFocus();
  }

  function init() {
    CL.kb.mount($('#keyboard'));
    labels();
    CL.layout.apply();
    sizeKeyboard();
    MODES.forEach(m => CL[m].init());

    $('#modes').onclick = e => {
      const b = e.target.closest('button');
      if (b) go(b.dataset.mode);
    };
    $('#btnTheme').onclick = () => {
      const keys = Object.keys(SKINS);
      CL.prefs.skin = keys[(keys.indexOf(CL.prefs.skin) + 1) % keys.length];
      CL.savePrefs();
      labels();
      CL[mode].resize();
    };
    $('#btnSound').onclick = () => {
      const order = ['off', ...Object.keys(CL.audio.profiles)];
      const next = order[(order.indexOf(CL.prefs.sound ? CL.prefs.profile : 'off') + 1) % order.length];
      CL.prefs.sound = next !== 'off';
      if (CL.prefs.sound) CL.prefs.profile = next;
      CL.savePrefs(); labels(); CL.audio.play('key');
    };
    $('#btnHeat').onclick = () => {
      const o = Object.keys(KS);
      CL.prefs.kstyle = o[(o.indexOf(CL.prefs.kstyle) + 1) % o.length];
      CL.prefs.heat = CL.prefs.kstyle === 'heat';
      CL.savePrefs(); labels(); CL.kb.applyPrefs();
    };
    $('#btnHands').onclick = () => { CL.prefs.hands = !CL.prefs.hands; CL.savePrefs(); labels(); CL.kb.applyPrefs(); };

    // clicking a control must not steal the typing focus
    // (only once the page has focus: cancelling the first click would keep an embedding frame unfocused)
    document.addEventListener('mousedown', e => {
      if (e.target.closest('button') && document.hasFocus()) e.preventDefault();
      window.focus();
    });
    document.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (b && e.detail > 0) b.blur();
      focusState();
    });
    document.addEventListener('keydown', onKeyDown);
    touchInput();

    let resizeFrame;
    window.addEventListener('resize', () => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => { sizeKeyboard(); CL[mode].resize(); });
    });
    window.addEventListener('focus', focusState);
    window.addEventListener('blur', () => { CL.rain.pause(); focusState(); });
    document.addEventListener('visibilitychange', () => { if (document.hidden) CL.rain.pause(); });
    window.addEventListener('pagehide', () => CL.saveKeys());
    window.addEventListener('hashchange', () => go(location.hash.slice(1)));
    setInterval(live, 250);

    go(location.hash.slice(1) || CL.prefs.mode);
    window.focus();
    focusState();
    // web fonts change glyph widths, so re-measure the caret once they arrive
    if (document.fonts) document.fonts.ready.then(() => CL[mode].resize());
  }

  init();
})();
