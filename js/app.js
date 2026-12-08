(() => {
  const $ = CL.$;
  const MODES = ['classic', 'adaptive', 'code', 'rain'];
  const SKINS = { volt: 'Acid Volt', amber: 'Tactical Amber' };
  const KS = { solid: 'full colour', soft: 'soft tint', heat: 'heatmap' };
  let mode = null;
  let lastTouch = 0;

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
    if (app.dataset.kbShow === '0' || app.dataset.kbdOpen === '1') return;
    const pad = app.clientWidth <= 768 ? 20 : 32;
    const w = Math.max(180, app.clientWidth - pad), h = app.clientHeight;
    const share = h < 640 ? 0.36 : 0.39;
    const u = Math.min(CL.clamp(CL.clamp(Math.min(w / 15, h * share / 5.55), 18, 56) * (CL.prefs.zKb || 1), 12, 90), w / 15);
    document.documentElement.style.setProperty('--u', u.toFixed(2) + 'px');
  }

  CL.relayout = () => { sizeKeyboard(); if (mode) CL[mode].resize(); };

  const lastLive = { wpm: null, acc: null, third: null, label: null };
  function live(force = false) {
    if (!mode || (document.hidden && !force)) return;
    const s = CL[mode].live();
    if (force || s.wpm !== lastLive.wpm) { $('#lvWpm').textContent = s.wpm; lastLive.wpm = s.wpm; }
    const accStr = s.acc + '%';
    if (force || accStr !== lastLive.acc) { $('#lvAcc').textContent = accStr; lastLive.acc = accStr; }
    if (force || s.third !== lastLive.third) { $('#lvThird').textContent = s.third; lastLive.third = s.third; }
    if (force || s.label !== lastLive.label) { $('#lvThirdLabel').textContent = s.label; lastLive.label = s.label; }
  }

  function closeTools() {
    const nav = $('#nav'), btn = $('#btnMenu');
    if (!nav || !nav.classList.contains('tools-open')) return;
    nav.classList.remove('tools-open');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }

  function go(next) {
    if (!MODES.includes(next)) next = 'classic';
    if (next === mode) return;
    if (mode) CL[mode].leave();
    mode = next;
    $('#app').dataset.mode = mode;
    MODES.forEach(m => { $('#view-' + m).hidden = m !== mode; });
    document.querySelectorAll('#modes button').forEach(b => b.classList.toggle('on', b.dataset.mode === mode));
    CL.prefs.mode = mode;
    CL.savePrefs();
    CL.kb.setNext(null);
    CL.fx.reset();
    CL.mkb && CL.mkb.reset();
    CL.resetTouch && CL.resetTouch();
    closeTools();
    CL[mode].enter();
    if (location.hash !== '#' + mode) {
      try { history.replaceState(null, '', '#' + mode); } catch (e) { /* sandboxed frame */ }
    }
    live(true);
  }

  function labels() {
    document.documentElement.dataset.skin = CL.prefs.skin;
    $('#btnTheme').textContent = `Theme: ${SKINS[CL.prefs.skin] || 'Acid Volt'}`;
    $('#btnSound').textContent = `Switch: ${CL.prefs.sound ? (CL.audio.profiles[CL.prefs.profile] || CL.audio.profiles.tactile).label : 'off'}`;
    $('#btnHeat').textContent = `Colour: ${KS[CL.prefs.kstyle]}`;
    $('#btnHands').textContent = `Finger guide: ${CL.prefs.hands ? 'on' : 'off'}`;
  }

  function feed(key, mod = {}) {
    if (!mode) return;
    CL[mode].key(key, mod);
    live();
  }
  CL.feed = feed;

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
    if (k === 'Escape' && $('#nav').classList.contains('tools-open')) {
      e.preventDefault();
      closeTools();
      return;
    }
    // When hidden touch textarea (#trap) is focused, let #trap's input event handle text, Backspace & Enter
    // so iOS Safari and Android IME keyboards never double-fire or get blocked by keydown.preventDefault().
    if (active === $('#trap') && k !== 'Tab' && k !== 'Escape' && !(mod && k === 'Backspace')) return;
    e.preventDefault();
    if (e.repeat && k !== 'Backspace') return;
    if (active && active.tagName === 'BUTTON') active.blur();
    if (k === 'Escape') CL.resetTouch && CL.resetTouch();
    feed(k, { ctrl: mod });
  }

  /* Viewport & soft-keyboard sync for iOS Safari / Android Chrome / Desktop */
  const coarseMQ = window.matchMedia ? window.matchMedia('(pointer: coarse)') : { matches: false };
  const isTouchLike = () => coarseMQ.matches || innerWidth <= 768 || (performance.now() - lastTouch < 1500);
  const isAndroid = /Android/i.test(navigator.userAgent);
  let lastOrient = innerWidth > innerHeight;
  let maxViewportH = window.visualViewport ? window.visualViewport.height : innerHeight;
  let wasCompact = innerWidth <= 768;

  function syncViewport() {
    const app = $('#app'), trap = $('#trap');
    const vv = window.visualViewport;
    const vvH = Math.round(vv ? vv.height : innerHeight);
    const orient = innerWidth > innerHeight;
    if (orient !== lastOrient) {
      lastOrient = orient;
      maxViewportH = vvH;
    } else if (vvH > maxViewportH) {
      maxViewportH = vvH;
    }

    const touch = isTouchLike();
    if (touch && !isAndroid) {
      document.documentElement.style.setProperty('--vvh', vvH + 'px');
      if (vv && vv.offsetTop > 0) window.scrollTo(0, 0);
    } else {
      document.documentElement.style.removeProperty('--vvh');
    }

    const focused = document.activeElement === trap;
    const isMobileViewport = coarseMQ.matches || innerWidth <= 768;
    const kbdOpen = isMobileViewport && focused && (innerHeight - vvH > 120 || maxViewportH - vvH > 140);
    app.dataset.sysKbd = isMobileViewport && focused ? '1' : '0';
    app.dataset.kbdOpen = kbdOpen ? '1' : '0';

    const mbType = $('#mbType');
    if (mbType) {
      mbType.textContent = kbdOpen ? 'Hide Sys' : focused ? 'Sys Active' : 'Sys Kbd';
      mbType.classList.toggle('on', kbdOpen || focused);
    }

    const compact = innerWidth <= 768;
    if (compact !== wasCompact) {
      wasCompact = compact;
      if (!compact) closeTools();
      CL.layout.apply();
    }
  }

  /* Touch & IME input via hidden textarea (#trap) using a zero-width sentinel */
  function touchInput() {
    const trap = $('#trap');
    const SENTINEL = '\u200b';
    const clean = s => s.replace(/\u200b/g, '');
    const NON_TYPING = 'button, input, a, label, select, #acadSide, #try, #results, .toolbar, .ide-tabs, .langbar';
    let prev = '', composing = false;

    const pinEnd = () => {
      try {
        const end = trap.value.length;
        trap.setSelectionRange(end, end);
      } catch (e) { /* unsupported */ }
    };
    const resetTrap = () => {
      trap.value = SENTINEL;
      prev = '';
      if (document.activeElement === trap) pinEnd();
    };
    resetTrap();

    CL.resetTouch = resetTrap;
    CL.focusTouch = () => {
      if (!trap.value) trap.value = SENTINEL;
      trap.focus({ preventScroll: true });
      pinEnd();
      syncViewport();
    };

    document.addEventListener('touchstart', () => { lastTouch = performance.now(); }, { passive: true, capture: true });

    trap.addEventListener('focus', () => {
      if (!trap.value) trap.value = SENTINEL;
      if (!isAndroid) pinEnd();
      syncViewport();
    });
    trap.addEventListener('blur', () => {
      composing = false;
      resetTrap();
      syncViewport();
    });
    trap.addEventListener('compositionstart', () => { composing = true; });
    trap.addEventListener('compositionend', () => {
      composing = false;
      if (/[\s\n]$/.test(prev) || prev.length > 40 || (prev.length === 0 && !trap.value.includes(SENTINEL))) {
        resetTrap();
      }
    });
    trap.addEventListener('beforeinput', e => {
      if (e.inputType === 'deleteContentBackward' && trap.selectionStart === 0 && trap.selectionEnd === 0) {
        e.preventDefault();
        feed('Backspace');
        resetTrap();
      }
    });
    trap.addEventListener('input', () => {
      const now = trap.value;
      const cur = clean(now);
      if (now === '' && prev === '') {
        feed('Backspace');
        resetTrap();
        return;
      }
      let same = 0;
      while (same < cur.length && same < prev.length && cur[same] === prev[same]) same++;
      for (let i = same; i < prev.length; i++) feed('Backspace');
      for (const c of cur.slice(same)) feed(c === '\n' ? 'Enter' : c);
      prev = cur;
      if (!composing && ((cur.length === 0 && !now.includes(SENTINEL)) || /[\s\n]$/.test(cur) || cur.length > 40)) {
        resetTrap();
      }
    });

    // Tap arena to open mobile keyboard without firing during scroll swipes or blurring #trap on synthetic mousedown
    let down = null;
    $('#arena').addEventListener('pointerdown', e => {
      down = { x: e.clientX, y: e.clientY };
    }, { passive: true });
    $('#arena').addEventListener('mousedown', e => {
      if (document.activeElement === trap && !e.target.closest(NON_TYPING)) e.preventDefault();
    });
    $('#arena').addEventListener('click', e => {
      const moved = down && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 12;
      down = null;
      if (moved) return;
      if (e.target.closest(NON_TYPING)) return;
      if (isTouchLike() && $('#app').dataset.mkb !== '1') CL.focusTouch();
    });

    // Mobile quick-action bar: #mbType is a pure native <label for="trap"> for reliable Android & iOS keyboard opening
    const mbType = $('#mbType');
    if (mbType) {
      let wasOpen = false;
      mbType.addEventListener('pointerdown', () => {
        wasOpen = $('#app').dataset.kbdOpen === '1';
      }, { passive: true });
      mbType.addEventListener('click', e => {
        if (wasOpen) {
          e.preventDefault();
          trap.blur();
          syncViewport();
        } else if (!trap.value) {
          trap.value = SENTINEL;
        }
      });
    }
    const keepFocusBtn = (el, action) => {
      if (!el) return;
      let wasFocused = false;
      el.addEventListener('pointerdown', () => { wasFocused = document.activeElement === trap; }, { passive: true });
      el.addEventListener('click', () => {
        const forceFocus = action();
        if (forceFocus || wasFocused) CL.focusTouch();
      });
    };
    keepFocusBtn($('#mbRestart'), () => { resetTrap(); feed('Escape'); return false; });
    keepFocusBtn($('#mbTab'), () => { feed('Tab'); return false; });
    keepFocusBtn($('#mbPause'), () => CL.rain.togglePause() === 'playing' && isTouchLike() && $('#app').dataset.mkb !== '1');
    const mbKb = $('#mbKb');
    if (mbKb) mbKb.onclick = () => CL.layout.toggleMkb();
  }

  function focusState() {
    $('#focusHint').hidden = isTouchLike() || document.hasFocus();
  }

  function init() {
    CL.kb.mount($('#keyboard'));
    CL.mkb && CL.mkb.mount($('#mKeyboard'));
    labels();
    CL.layout.apply();
    syncViewport();
    sizeKeyboard();
    MODES.forEach(m => CL[m].init());
    CL.offline && CL.offline.init();

    $('#modes').onclick = e => {
      const b = e.target.closest('button');
      if (b) go(b.dataset.mode);
    };
    const btnMenu = $('#btnMenu');
    if (btnMenu) {
      btnMenu.onclick = () => {
        const nav = $('#nav');
        const open = nav.classList.toggle('tools-open');
        btnMenu.setAttribute('aria-expanded', open ? 'true' : 'false');
      };
    }
    const btnKbToggle = $('#btnKbToggle');
    if (btnKbToggle) btnKbToggle.onclick = () => { CL.layout.toggleKb(); closeTools(); };
    $('#btnLayout').addEventListener('click', closeTools, true);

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
    $('#focusHint').onclick = () => { window.focus(); focusState(); if (isTouchLike() && CL.focusTouch) CL.focusTouch(); };

    // Close mobile tools sheet on outside tap
    document.addEventListener('pointerdown', e => {
      if ($('#nav').classList.contains('tools-open') && !e.target.closest('#navTools, #btnMenu')) closeTools();
    });

    // Desktop: clicking a control must not steal typing focus; never interfere with mobile touch/textarea focus
    document.addEventListener('mousedown', e => {
      if (performance.now() - lastTouch < 1000) return;
      if (e.target === $('#trap') || document.activeElement === $('#trap')) return;
      if (e.target.closest('button') && document.hasFocus()) e.preventDefault();
      window.focus();
    });
    document.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (b && e.detail > 0 && document.activeElement === b) b.blur();
      focusState();
    });
    document.addEventListener('keydown', onKeyDown);
    touchInput();

    let resizeFrame;
    const scheduleLayout = () => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => {
        syncViewport();
        sizeKeyboard();
        if (mode) CL[mode].resize();
      });
    };
    window.addEventListener('resize', scheduleLayout);
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', scheduleLayout);
      window.visualViewport.addEventListener('scroll', () => {
        if (isTouchLike() && !isAndroid && window.visualViewport.offsetTop > 0) window.scrollTo(0, 0);
      });
    }
    if (window.ResizeObserver) {
      new ResizeObserver(scheduleLayout).observe($('#app'));
    }

    window.addEventListener('focus', focusState);
    window.addEventListener('blur', () => { CL.rain.pause(); focusState(); });
    document.addEventListener('visibilitychange', () => {
      document.body.classList.toggle('is-hidden', document.hidden);
      if (document.hidden) CL.rain.pause();
      else live(true);
    });
    window.addEventListener('pagehide', () => CL.saveKeys());
    window.addEventListener('hashchange', () => go(location.hash.slice(1)));
    setInterval(live, 250);

    go(location.hash.slice(1) || CL.prefs.mode);
    window.focus();
    focusState();
    // web fonts change glyph widths, so re-measure the caret once they arrive
    if (document.fonts) {
      document.fonts.ready.then(() => CL[mode].resize());
      document.fonts.addEventListener && document.fonts.addEventListener('loadingdone', () => CL[mode].resize());
    }
  }

  init();
})();
