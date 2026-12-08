/* Built-in zero-latency tappable on-screen keyboard for mobile & tablet users */
CL.mkb = (() => {
  const $ = CL.$;
  const CODE_STRIP = ['Tab', '<', '>', '/', '(', ')', '{', '}', ';', '=', '"', "'", ':', '_', '-', '[', ']', '!', '$', '#'];

  const LAYERS = {
    abc: [
      ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
      ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
      [{ act: 'shift', lbl: '⇧', w: 1.45 }, 'z', 'x', 'c', 'v', 'b', 'n', 'm', { act: 'bksp', lbl: '⌫', w: 1.45 }],
      [{ act: 'layer', to: 'num', lbl: '123', w: 1.4 }, ',', { k: ' ', lbl: 'SPACE', w: 4.4, cls: 'mk-sp' }, '.', { act: 'enter', lbl: '⏎', w: 1.6, cls: 'mk-ent' }]
    ],
    num: [
      ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
      ['-', '/', ':', ';', '(', ')', '$', '&', '@', '"'],
      [{ act: 'layer', to: 'sym', lbl: '#+=', w: 1.45 }, '.', ',', '?', '!', "'", '_', '=', { act: 'bksp', lbl: '⌫', w: 1.45 }],
      [{ act: 'layer', to: 'abc', lbl: 'ABC', w: 1.4 }, '<', { k: ' ', lbl: 'SPACE', w: 4.4, cls: 'mk-sp' }, '>', { act: 'enter', lbl: '⏎', w: 1.6, cls: 'mk-ent' }]
    ],
    sym: [
      ['[', ']', '{', '}', '#', '%', '^', '*', '+', '='],
      ['_', '\\', '|', '~', '<', '>', '`', '!', '?', "'"],
      [{ act: 'layer', to: 'num', lbl: '123', w: 1.45 }, '(', ')', ';', ':', '/', '"', '$', { act: 'bksp', lbl: '⌫', w: 1.45 }],
      [{ act: 'layer', to: 'abc', lbl: 'ABC', w: 1.4 }, ',', { k: ' ', lbl: 'SPACE', w: 4.4, cls: 'mk-sp' }, '.', { act: 'enter', lbl: '⏎', w: 1.6, cls: 'mk-ent' }]
    ]
  };

  // Finger zone palette matching desktop keyboard for optional colour cues
  const ZONE_MAP = {
    '1':0,'q':0,'a':0,'z':0,'`':0,'~':0,'!':0,
    '2':1,'w':1,'s':1,'x':1,'@':1,
    '3':2,'e':2,'d':2,'c':2,'#':2,
    '4':3,'5':3,'r':3,'t':3,'f':3,'g':3,'v':3,'b':3,'$':3,'%':3,
    ' ':4,
    '6':5,'7':5,'y':5,'u':5,'h':5,'j':5,'n':5,'m':5,'^':5,'&':5,
    '8':6,'i':6,'k':6,',':6,'<':6,'*':6,
    '9':7,'o':7,'l':7,'.':7,'>':7,'(':7,
    '0':8,'p':8,';':8,':':8,'/':8,'?':8,'-':8,'_':8,'=':8,'+':8,'[':8,']':8,'{':8,'}':8,'\\':8,'|':8,"'":8,'"':8,')':8
  };
  const ZONE = ['#e06c9f', '#e8925a', '#d9bd4e', '#63b96b', '#8b93a7', '#3fb7b0', '#4f9be8', '#8a7ff0', '#c071d6'];

  let host, stripEl, rowsEl;
  let layer = 'abc';
  let shift = 0; // 0 = off, 1 = once, 2 = caps lock
  let lastShiftTap = 0;
  let expected = null;
  let keyNodes = new Map();
  let actNodes = {};
  let bkspDelay = null, bkspRepeat = null;
  const flashTimers = new Map();

  const layerHas = (name, ch) => {
    const lo = ch.toLowerCase();
    return LAYERS[name].some(row => row.some(item => {
      const k = typeof item === 'string' ? item : item.k;
      return k === ch || (name === 'abc' && k === lo);
    }));
  };

  function clearBksp() {
    clearTimeout(bkspDelay);
    clearInterval(bkspRepeat);
    bkspDelay = bkspRepeat = null;
  }

  function makeKey(item) {
    const b = CL.el('button', 'mk');
    b.type = 'button';
    b.tabIndex = -1;
    if (typeof item === 'string') {
      const isLetter = layer === 'abc' && /^[a-z]$/.test(item);
      const out = isLetter && shift ? item.toUpperCase() : item;
      b.textContent = out;
      b.dataset.k = out;
      const z = ZONE_MAP[item.toLowerCase()];
      if (z !== undefined) b.style.setProperty('--zone', ZONE[z]);
      keyNodes.set(out, b);
      if (isLetter) keyNodes.set(item, b);
    } else {
      if (item.w) b.style.flex = `${item.w} 1 0`;
      if (item.cls) b.classList.add(item.cls);
      if (item.k !== undefined) {
        b.textContent = item.lbl || item.k;
        b.dataset.k = item.k;
        const z = ZONE_MAP[item.k];
        if (z !== undefined) b.style.setProperty('--zone', ZONE[z]);
        keyNodes.set(item.k, b);
      } else {
        b.classList.add('mk-fn');
        b.dataset.act = item.act;
        if (item.to) b.dataset.to = item.to;
        b.textContent = item.act === 'shift' && shift === 2 ? '⇪' : item.lbl;
        if (item.act === 'shift') b.classList.toggle('on', shift > 0);
        if (item.act === 'layer') actNodes['layer-' + item.to] = b;
        else actNodes[item.act] = b;
      }
    }
    return b;
  }

  function buildStrip() {
    stripEl.textContent = '';
    CODE_STRIP.forEach(sym => {
      const b = CL.el('button', 'mk mk-sym', sym === 'Tab' ? '⇥ Tab' : sym);
      b.type = 'button';
      b.tabIndex = -1;
      if (sym === 'Tab') b.dataset.act = 'tab';
      else b.dataset.k = sym;
      const z = ZONE_MAP[sym];
      if (z !== undefined) b.style.setProperty('--zone', ZONE[z]);
      stripEl.appendChild(b);
    });
  }

  function render() {
    if (!rowsEl) return;
    keyNodes.clear();
    actNodes = {};
    rowsEl.textContent = '';
    LAYERS[layer].forEach((row, idx) => {
      const r = CL.el('div', 'mk-row' + (layer === 'abc' && idx === 1 ? ' mk-pad' : ''));
      row.forEach(item => r.appendChild(makeKey(item)));
      rowsEl.appendChild(r);
    });
    paintNext();
    applyPrefs();
  }

  function paintNext() {
    if (!host) return;
    host.querySelectorAll('.mk.next').forEach(el => el.classList.remove('next'));
    if (!expected) return;

    // Highlight matching key in the quick code symbol strip if visible
    if (stripEl && getComputedStyle(stripEl).display !== 'none') {
      const stripMatch = [...stripEl.children].find(b =>
        (expected === '\t' && b.dataset.act === 'tab') || b.dataset.k === expected
      );
      if (stripMatch) {
        stripMatch.classList.add('next');
        stripMatch.scrollIntoView({ block: 'nearest', inline: 'center' });
        return;
      }
    }

    if (expected === '\n' || expected === 'Enter') {
      actNodes.enter && actNodes.enter.classList.add('next');
      return;
    }
    if (expected === '\t' || expected === 'Tab') {
      return;
    }
    if (expected === 'Backspace') {
      actNodes.bksp && actNodes.bksp.classList.add('next');
      return;
    }

    const isUpper = /^[A-Z]$/.test(expected);
    const isLower = /^[a-z]$/.test(expected);
    if (layer === 'abc' && (isUpper || isLower)) {
      const btn = keyNodes.get(expected) || keyNodes.get(expected.toLowerCase());
      if (btn) btn.classList.add('next');
      if (isUpper && !shift && actNodes.shift) actNodes.shift.classList.add('next');
      if (isLower && shift && actNodes.shift) actNodes.shift.classList.add('next');
      return;
    }

    const direct = keyNodes.get(expected);
    if (direct) {
      direct.classList.add('next');
      return;
    }

    // Guide the user to the layer that contains the expected character
    if ((isUpper || isLower) && actNodes['layer-abc']) {
      actNodes['layer-abc'].classList.add('next');
    } else if (layerHas('num', expected) && actNodes['layer-num']) {
      actNodes['layer-num'].classList.add('next');
    } else if (layerHas('sym', expected) && actNodes['layer-sym']) {
      actNodes['layer-sym'].classList.add('next');
    } else if (layer === 'abc' && actNodes['layer-num']) {
      actNodes['layer-num'].classList.add('next');
    }
  }

  function flash(ch, ok) {
    if (!host || !host.offsetParent) return;
    let el = null;
    if (ch === 'Backspace') el = actNodes.bksp;
    else if (ch === 'Enter' || ch === '\n') el = actNodes.enter;
    else el = keyNodes.get(ch) || keyNodes.get(ch && ch.toLowerCase ? ch.toLowerCase() : ch);
    if (!el && stripEl) el = [...stripEl.children].find(b => b.dataset.k === ch);
    if (!el) return;
    clearTimeout(flashTimers.get(el));
    el.classList.remove('hit', 'miss');
    void el.offsetWidth;
    el.classList.add(ok ? 'hit' : 'miss');
    flashTimers.set(el, setTimeout(() => el.classList.remove('hit', 'miss'), ok ? 120 : 240));
  }

  function trigger(btn) {
    const act = btn.dataset.act;
    if (act === 'layer') {
      layer = btn.dataset.to;
      shift = 0;
      render();
      return;
    }
    if (act === 'shift') {
      const now = performance.now();
      if (shift === 1 && now - lastShiftTap < 360) shift = 2;
      else shift = shift ? 0 : 1;
      lastShiftTap = now;
      render();
      return;
    }
    if (act === 'bksp') {
      CL.feed && CL.feed('Backspace');
      clearBksp();
      bkspDelay = setTimeout(() => {
        bkspRepeat = setInterval(() => CL.feed && CL.feed('Backspace'), 55);
      }, 360);
      return;
    }
    if (act === 'enter') {
      CL.feed && CL.feed('Enter');
      return;
    }
    if (act === 'tab') {
      CL.feed && CL.feed('Tab');
      return;
    }
    const k = btn.dataset.k;
    if (k !== undefined) {
      CL.feed && CL.feed(k);
      if (shift === 1 && layer === 'abc' && /^[A-Za-z]$/.test(k)) {
        shift = 0;
        render();
      }
    }
  }

  function origin(ch) {
    if (!host || !host.offsetParent) return null;
    let el = keyNodes.get(ch) || keyNodes.get(ch && ch.toLowerCase ? ch.toLowerCase() : ch);
    if (!el && stripEl) el = [...stripEl.children].find(b => b.dataset.k === ch);
    if (!el) return null;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) return null;
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }

  function applyPrefs() {
    if (!host) return;
    host.dataset.ks = CL.prefs.kstyle || 'solid';
  }

  function mount(el) {
    host = el;
    if (!host) return;
    stripEl = CL.el('div', 'mk-strip');
    rowsEl = CL.el('div', 'mk-rows');
    host.append(stripEl, rowsEl);
    buildStrip();
    render();

    // Zero-latency typing on pointerdown (no 300ms delay, supports fast thumb rolls & multi-touch)
    const activePointers = new Map();
    const release = id => {
      const entry = activePointers.get(id);
      if (entry) {
        const el = entry.sym ? entry.btn : entry;
        el.classList.remove('pressed');
        if (el.dataset.act === 'bksp') clearBksp();
        activePointers.delete(id);
      }
    };

    host.addEventListener('pointerdown', e => {
      const btn = e.target.closest('.mk');
      if (!btn) return;
      // Allow horizontal swiping on the code symbol strip without firing on drag
      if (btn.classList.contains('mk-sym')) {
        activePointers.set(e.pointerId, { btn, x: e.clientX, y: e.clientY, sym: true });
        btn.classList.add('pressed');
        return;
      }
      e.preventDefault();
      btn.classList.add('pressed');
      activePointers.set(e.pointerId, btn);
      trigger(btn);
    });

    host.addEventListener('pointerup', e => {
      const entry = activePointers.get(e.pointerId);
      if (entry && entry.sym) {
        entry.btn.classList.remove('pressed');
        activePointers.delete(e.pointerId);
        if (Math.hypot(e.clientX - entry.x, e.clientY - entry.y) < 12) trigger(entry.btn);
        return;
      }
      release(e.pointerId);
    });
    host.addEventListener('pointercancel', e => {
      const entry = activePointers.get(e.pointerId);
      if (entry && entry.sym) { entry.btn.classList.remove('pressed'); activePointers.delete(e.pointerId); return; }
      release(e.pointerId);
    });
    window.addEventListener('pointerup', e => release(e.pointerId));
    window.addEventListener('blur', clearBksp);
  }

  return {
    mount,
    setNext(ch) { expected = ch; paintNext(); },
    flash,
    origin,
    applyPrefs,
    reset() { layer = 'abc'; shift = 0; clearBksp(); render(); }
  };
})();
