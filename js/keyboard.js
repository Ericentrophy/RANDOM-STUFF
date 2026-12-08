CL.kb = (() => {
  const FINGERS = ['left pinky', 'left ring', 'left middle', 'left index', 'thumb', 'right index', 'right middle', 'right ring', 'right pinky'];
  const ZONE = ['#e06c9f', '#e8925a', '#d9bd4e', '#63b96b', '#8b93a7', '#3fb7b0', '#4f9be8', '#8a7ff0', '#c071d6'];

  // [id, label, width, finger, shiftedChar]
  const ROWS = [
    [['`', '`', 1, 0, '~'], ['1', '1', 1, 0, '!'], ['2', '2', 1, 1, '@'], ['3', '3', 1, 2, '#'], ['4', '4', 1, 3, '$'], ['5', '5', 1, 3, '%'], ['6', '6', 1, 5, '^'], ['7', '7', 1, 5, '&'], ['8', '8', 1, 6, '*'], ['9', '9', 1, 7, '('], ['0', '0', 1, 8, ')'], ['-', '-', 1, 8, '_'], ['=', '=', 1, 8, '+'], ['backspace', 'Bksp', 2, 8]],
    [['tab', 'Tab', 1.5, 0], ['q', 'Q', 1, 0], ['w', 'W', 1, 1], ['e', 'E', 1, 2], ['r', 'R', 1, 3], ['t', 'T', 1, 3], ['y', 'Y', 1, 5], ['u', 'U', 1, 5], ['i', 'I', 1, 6], ['o', 'O', 1, 7], ['p', 'P', 1, 8], ['[', '[', 1, 8, '{'], [']', ']', 1, 8, '}'], ['\\', '\\', 1.5, 8, '|']],
    [['caps', 'Caps', 1.75, 0], ['a', 'A', 1, 0], ['s', 'S', 1, 1], ['d', 'D', 1, 2], ['f', 'F', 1, 3], ['g', 'G', 1, 3], ['h', 'H', 1, 5], ['j', 'J', 1, 5], ['k', 'K', 1, 6], ['l', 'L', 1, 7], [';', ';', 1, 8, ':'], ["'", "'", 1, 8, '"'], ['enter', 'Enter', 2.25, 8]],
    [['lshift', 'Shift', 2.25, 0], ['z', 'Z', 1, 0], ['x', 'X', 1, 1], ['c', 'C', 1, 2], ['v', 'V', 1, 3], ['b', 'B', 1, 3], ['n', 'N', 1, 5], ['m', 'M', 1, 5], [',', ',', 1, 6, '<'], ['.', '.', 1, 7, '>'], ['/', '/', 1, 8, '?'], ['rshift', 'Shift', 2.75, 8]],
    [['lctrl', 'Ctrl', 1.5, 0], ['lmeta', 'Meta', 1.25, 0], ['lalt', 'Alt', 1.25, 4], ['space', '', 7, 4], ['ralt', 'Alt', 1.25, 4], ['rmeta', 'Meta', 1.25, 8], ['rctrl', 'Ctrl', 1.5, 8]]
  ];

  const info = {};
  const charMap = { ' ': ['space', false], '\n': ['enter', false], '\t': ['tab', false] };
  ROWS.forEach((row, r) => {
    let x = 0;
    row.forEach(([id, label, w, finger, shifted]) => {
      info[id] = { id, label, w, finger, shifted, x, r, cx: x + w / 2, cy: r + 0.5 };
      if (id.length === 1) {
        charMap[id] = [id, false];
        if (/[a-z]/.test(id)) charMap[id.toUpperCase()] = [id, true];
        if (shifted) charMap[shifted] = [id, true];
      }
      x += w;
    });
  });

  const lookup = ch => {
    if (ch === 'Backspace') return ['backspace', false];
    if (ch === 'Enter') return ['enter', false];
    if (ch === 'Tab') return ['tab', false];
    return charMap[ch] || null;
  };

  // finger index -> resting fingertip and knuckle position, in key units
  const HOME = { 0: [2.25, 2.55], 1: [3.25, 2.5], 2: [4.25, 2.45], 3: [5.25, 2.5], 5: [8.25, 2.5], 6: [9.25, 2.45], 7: [10.25, 2.5], 8: [11.25, 2.55], 9: [6.1, 4.5], 10: [7.4, 4.5] };
  const BASE = { 0: [2.75, 4.7], 1: [3.45, 4.45], 2: [4.15, 4.35], 3: [4.85, 4.5], 5: [8.65, 4.5], 6: [9.35, 4.35], 7: [10.05, 4.45], 8: [10.75, 4.7], 9: [4.9, 5.35], 10: [8.6, 5.35] };

  const keyEls = {}, fingers = {};
  let root, nextIds = [], lastNext;

  function svg(tag, attrs, parent) {
    const n = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    parent.appendChild(n);
    return n;
  }

  function mount(el) {
    root = el;
    const lg = CL.$('#fingLegend');
    FINGERS.forEach((n, i) => {
      const b = CL.el('i', '', n.replace(/^(left|right) /, '')[0].toUpperCase());
      b.style.background = ZONE[i];
      b.title = n;
      lg.appendChild(b);
    });
    Object.values(info).forEach(k => {
      const d = CL.el('div', 'key');
      d.dataset.id = k.id;
      d.style.cssText = `left:calc(var(--u) * ${k.x} + 2px);top:calc(var(--u) * ${k.r} + 2px);width:calc(var(--u) * ${k.w} - 4px);--zone:${ZONE[k.finger]}`;
      if (k.id.length > 1) d.classList.add('fn');
      if (k.id === 'f' || k.id === 'j') d.classList.add('bump');
      d.append(k.label);
      if (k.shifted) d.append(CL.el('small', '', k.shifted));
      d.append(CL.el('span', 'conf'));
      keyEls[k.id] = d;
      el.appendChild(d);
    });

    const s = svg('svg', { class: 'hands', viewBox: '0 0 15 5.55', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, el);
    const rest = svg('g', { class: 'rest' }, s);
    svg('ellipse', { cx: 3.85, cy: 5.35, rx: 1.35, ry: 1.0 }, rest);
    svg('ellipse', { cx: 9.65, cy: 5.35, rx: 1.35, ry: 1.0 }, rest);
    Object.keys(HOME).forEach(i => {
      const [bx, by] = BASE[i], [tx, ty] = HOME[i];
      const zc = ZONE[i >= 9 ? 4 : i];
      const ghost = svg('line', { x1: bx, y1: by, x2: tx, y2: ty }, rest);
      ghost.style.stroke = zc;
      const act = svg('line', { class: 'act', x1: bx, y1: by, x2: tx, y2: ty }, s);
      const dot = svg('circle', { cx: tx, cy: ty, r: 0.3 }, s);
      dot.style.stroke = zc;
      fingers[i] = { ghost, act, dot, x: tx, y: ty, tx, ty };
    });
    applyPrefs();
    refreshHeat();
  }

  let animating = false;
  function animate() {
    let moving = false;
    Object.values(fingers).forEach(f => {
      f.x += (f.tx - f.x) * 0.45;
      f.y += (f.ty - f.y) * 0.45;
      if (Math.abs(f.tx - f.x) + Math.abs(f.ty - f.y) > 0.01) moving = true;
      else { f.x = f.tx; f.y = f.ty; }
      [f.ghost, f.act].forEach(l => { l.setAttribute('x2', f.x); l.setAttribute('y2', f.y); });
      f.dot.setAttribute('cx', f.x);
      f.dot.setAttribute('cy', f.y);
    });
    animating = moving;
    if (moving) requestAnimationFrame(animate);
  }

  function setNext(ch) {
    if (ch === lastNext) return;
    lastNext = ch;
    nextIds.forEach(id => keyEls[id].classList.remove('next'));
    nextIds = [];
    Object.keys(fingers).forEach(i => {
      const f = fingers[i];
      [f.tx, f.ty] = HOME[i];
      f.act.classList.remove('on');
      f.dot.style.fill = 'none';
    });
    const hint = CL.$('#nextHint');
    hint.textContent = '';
    const hit = ch ? lookup(ch) : null;
    if (hit) {
      const [id, shift] = hit;
      const k = info[id];
      nextIds.push(id);
      const side = k.finger === 4 ? (k.cx < 7.5 ? 9 : 10) : k.finger;
      point(side, k.id === 'space' ? [6.1, 4.5] : [k.cx, k.cy], k.finger);
      let shiftNote = '';
      if (shift) {
        const sid = k.finger < 4 ? 'rshift' : 'lshift';
        const sk = info[sid];
        nextIds.push(sid);
        point(sk.finger, [sk.cx, sk.cy], sk.finger);
        shiftNote = ` + ${k.finger < 4 ? 'right' : 'left'} Shift`;
      }
      nextIds.forEach(n => keyEls[n].classList.add('next'));
      const name = id === 'space' ? 'Space' : id.length > 1 ? k.label : ch.toUpperCase();
      hint.append('Next ', CL.el('b', '', name), ` · ${FINGERS[k.finger]}${shiftNote}`);
    }
    if (!animating) { animating = true; requestAnimationFrame(animate); }
    CL.mkb && CL.mkb.setNext(ch);
  }

  function point(i, [x, y], zone) {
    const f = fingers[i];
    f.tx = x; f.ty = y;
    f.act.style.stroke = ZONE[zone];
    f.act.classList.add('on');
    f.dot.style.fill = ZONE[zone];
  }

  const timers = {};
  function flash(ch, ok) {
    CL.mkb && CL.mkb.flash(ch, ok);
    const hit = lookup(ch);
    if (!hit) return;
    const k = keyEls[hit[0]];
    clearTimeout(timers[hit[0]]);
    k.classList.remove('hit', 'miss', 'rip');
    void k.offsetWidth;
    k.classList.add(ok ? 'hit' : 'miss', 'rip');
    timers[hit[0]] = setTimeout(() => k.classList.remove('hit', 'miss', 'rip'), ok ? 110 : 240);
  }

  function updateKey(id) {
    const el = keyEls[id];
    if (!el) return;
    const c = CL.confidence(id), bar = el.lastChild;
    if (c === null) {
      el.classList.remove('has');
      bar.style.background = 'transparent';
      el.title = 'Not practised yet';
      return;
    }
    el.classList.add('has');
    el.style.setProperty('--heat', CL.heatColor(c));
    bar.style.background = CL.heatColor(c);
    const s = CL.keys[id];
    el.title = `${Math.round(s.acc * 100)}% accurate` + (s.ms ? `, ${Math.round(12000 / s.ms)} WPM` : '') + `, ${s.n} presses`;
  }
  const refreshHeat = () => Object.keys(keyEls).forEach(updateKey);

  function applyPrefs() {
    root.classList.toggle('heat', CL.prefs.heat);
    root.dataset.ks = CL.prefs.kstyle;
    CL.$('.hands', root).style.display = CL.prefs.hands ? '' : 'none';
    CL.mkb && CL.mkb.applyPrefs();
  }

  /* Record one typed character against the expected one: stats, flash, sound */
  function stroke(expected, typed, ok, dt) {
    const e = lookup(expected);
    if (e) { CL.record(e[0], ok, dt); updateKey(e[0]); }
    flash(typed, ok);
    CL.audio.play(!ok ? 'error' : typed === ' ' || typed === '\n' ? 'space' : 'key');
  }

  function origin(ch) {
    const mo = CL.mkb && CL.mkb.origin(ch);
    if (mo) return mo;
    const h = lookup(ch);
    if (!h || !keyEls[h[0]]) return null;
    const r = keyEls[h[0]].getBoundingClientRect();
    if (!r.width || !r.height) return null;
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }

  return { mount, setNext, flash, stroke, refreshHeat, applyPrefs, lookup, origin };
})();
