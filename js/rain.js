CL.rain = (() => {
  const $ = CL.$;
  const TOKENS = '=> -> :: && || == != <= >= += -= ++ -- {} () [] <> /* */ // ?. ?? ** << >> if for int var let auto const return while class struct void def self import from async await fn mut pub use null true false this new i++ x+=1 a[i] n-1 std:: cout<< #include nullptr vector<int> print() len(s) .map() .push() u32 &mut Some(x) None <div> </p> ${id} `${x}` !done @media'.split(' ');

  let canvas, g, W = 0, H = 0, state = 'ready', items = [], bits = [], locked = null;
  let score, combo, lives, destroyed, level, streak, typedGood, typedAll, playTime, spawnIn, shake, frame = 0, prev = 0, last = 0, lastOk = false, colors = {};

  let tracers = [];
  const best = () => CL.store.get('rain', {})[CL.prefs.rainSet] || 0;
  const mult = () => Math.min(5, 1 + Math.floor(combo / 4));
  const fontSize = () => CL.clamp(Math.min(H / 17, W / 18), 12, 21) * (CL.prefs.zText || 1);

  function syncControls() {
    const pBtn = $('#btnRainPause');
    if (pBtn) {
      pBtn.hidden = state !== 'playing' && state !== 'paused';
      pBtn.textContent = state === 'paused' ? 'Resume' : 'Pause';
    }
    const mb = $('#mbPause');
    if (mb) mb.textContent = state === 'playing' ? 'Pause' : state === 'paused' ? 'Resume' : 'Start';
  }

  function reset() {
    items = [];
    bits = [];
    tracers = [];
    locked = null;
    score = combo = destroyed = streak = typedGood = typedAll = playTime = shake = 0;
    lives = 3;
    level = 1;
    spawnIn = 0.2;
    hud();
  }

  function hud() {
    $('#rScore').textContent = score;
    $('#rBest').textContent = Math.max(best(), score);
    $('#rLevel').textContent = level;
    $('#rCombo').textContent = combo;
    $('#rMult').textContent = '×' + mult();
    $('#rLives').textContent = '◆'.repeat(lives) + '◇'.repeat(3 - lives);
  }

  function overlay(title, lines, button) {
    const o = $('#rainOverlay');
    o.textContent = '';
    o.hidden = !title;
    if (!title) return;
    o.appendChild(CL.el('h2', '', title));
    lines.forEach(l => o.appendChild(CL.el('p', '', l)));
    const b = CL.el('button', 'primary', button);
    b.onclick = () => {
      if (state === 'paused') resume(); else start();
      if (CL.focusTouch && window.matchMedia && window.matchMedia('(pointer: coarse)').matches) CL.focusTouch();
    };
    o.appendChild(b);
  }

  function ready() {
    state = 'ready';
    reset();
    overlay('Word Rain', ['Type a falling word to lock on and destroy it.', 'Three shields. Four clean words raise the multiplier, up to ×5.', 'Esc releases a lock or pauses.'], 'Start (Enter or Space)');
    CL.kb.setNext(null);
    syncControls();
    draw();
  }

  function start() {
    reset();
    state = 'playing';
    overlay(null);
    syncControls();
    run();
  }

  function pause() {
    if (state !== 'playing') return;
    state = 'paused';
    overlay('Paused', ['The words are holding still.'], 'Resume (Enter or Space)');
    syncControls();
  }

  function resume() {
    state = 'playing';
    overlay(null);
    lastOk = false;
    syncControls();
    run();
  }

  function togglePause() {
    if (state === 'playing') pause();
    else if (state === 'paused') resume();
    else start();
    return state;
  }

  function over() {
    state = 'over';
    locked = null;
    const table = CL.store.get('rain', {});
    const isBest = score > (table[CL.prefs.rainSet] || 0);
    if (isBest) { table[CL.prefs.rainSet] = score; CL.store.set('rain', table); }
    CL.saveKeys();
    overlay(isBest ? 'New high score' : 'Shields down', [`Score ${score} · level ${level} · ${destroyed} destroyed`, `Best ${table[CL.prefs.rainSet] || 0}`], 'Play again (Enter)');
    CL.kb.setNext(null);
    syncControls();
  }

  function pickText() {
    const used = new Set(items.map(i => i.text[0]));
    let pool;
    if (CL.prefs.rainSet === 'code') {
      pool = level < 3 ? TOKENS.filter(t => t.length <= 4) : level < 5 ? TOKENS.filter(t => t.length <= 6) : TOKENS;
    } else {
      const min = level < 5 ? 3 : 4, max = level < 3 ? 4 : level < 5 ? 6 : 10;
      pool = CL.words.filter(w => w.length >= min && w.length <= max);
    }
    // distinct first letters keep target locking unambiguous
    const free = pool.filter(t => !used.has(t[0]));
    return CL.pick(free.length ? free : pool);
  }

  function spawn() {
    if (!W || !H) return;
    const text = pickText();
    g.font = `500 ${fontSize()}px "JetBrains Mono", monospace`;
    const width = g.measureText(text).width;
    let x = 0, tries = 0;
    do { x = 14 + Math.random() * Math.max(1, W - width - 28); tries++; }
    while (tries < 12 && items.some(i => i.y < 0.2 && Math.abs(i.x - x) < Math.max(width, i.width) + 14));
    const fall = Math.max(4.5, 13 - (level - 1) * 0.85);
    items.push({ text, x, y: 0, width, typed: 0, speed: (0.9 + Math.random() * 0.2) / fall });
  }

  function burst(item) {
    const cx = item.x + item.width / 2, cy = screenY(item.y);
    for (let i = 0; i < 34; i++) {
      const a = Math.random() * Math.PI * 2, v = 60 + Math.random() * 220, shard = i % 3 === 0;
      bits.push({ x: cx + (Math.random() - 0.5) * item.width, y: cy, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0.3 + Math.random() * 0.3, s: 2 + Math.floor(Math.random() * 3), shard, color: [colors.accent, colors.ok, colors.fg][i % 3] });
    }
    tracers.push({ ring: true, x: cx, y: cy, life: 0.25 });
  }

  const screenY = y => 20 + y * (H - 40);

  function step(dt) {
    if (state === 'playing') {
      playTime += dt;
      spawnIn -= dt;
      if (spawnIn <= 0 || !items.length) {
        if (items.length < Math.min(8, 3 + Math.floor(level / 2))) spawn();
        spawnIn = Math.max(0.8, 2.3 - (level - 1) * 0.15);
      }
      for (let i = items.length - 1; i >= 0; i--) {
        const it = items[i];
        it.y += it.speed * dt;
        if (it.y >= 1) {
          items.splice(i, 1);
          if (locked === it) locked = null;
          lives--;
          combo = 0;
          shake = 0.3;
          CL.audio.play('error');
          hud();
          if (lives <= 0) { over(); break; }
        }
      }
      publish();
    }
    if (state !== 'paused') {
      bits.forEach(b => { b.x += b.vx * dt; b.y += b.vy * dt; b.vy += 220 * dt; b.life -= dt; });
      bits = bits.filter(b => b.life > 0);
      shake = Math.max(0, shake - dt);
      tracers.forEach(t => { t.life -= dt; });
      tracers = tracers.filter(t => t.life > 0);
    }
  }

  function draw() {
    if (!g || !W) return;
    g.clearRect(0, 0, W, H);
    g.save();
    if (shake > 0) g.translate((Math.random() - 0.5) * shake * 22, 0);
    const line = screenY(1) + 4;
    g.strokeStyle = colors.err;
    g.setLineDash([8, 7]);
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(0, line);
    g.lineTo(W, line);
    g.stroke();
    g.setLineDash([]);
    const size = fontSize();
    g.font = `500 ${size}px "JetBrains Mono", monospace`;
    g.textBaseline = 'middle';
    items.forEach(it => {
      const y = screenY(it.y);
      if (it === locked) {
        const x0 = it.x - 9, x1 = it.x + it.width + 9, y0 = y - size * 0.85, y1 = y + size * 0.85, k = 6;
        g.strokeStyle = colors.accent;
        g.lineWidth = 1.5;
        g.beginPath();
        [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]].forEach(([cx, cy, sx, sy]) => {
          g.moveTo(cx + sx * k, cy); g.lineTo(cx, cy); g.lineTo(cx, cy + sy * k);
        });
        g.stroke();
        g.fillStyle = colors.accent;
        g.fillText('>', x0 - size * 0.9, y);
        g.fillText('<', x1 + size * 0.3, y);
      }
      const head = it.text.slice(0, it.typed);
      g.fillStyle = colors.accent;
      g.fillText(head, it.x, y);
      g.fillStyle = it.y > 0.75 ? colors.err : colors.fg;
      g.fillText(it.text.slice(it.typed), it.x + g.measureText(head).width, y);
    });
    tracers.forEach(t => {
      g.globalAlpha = Math.min(1, t.life * 5);
      g.strokeStyle = colors.ok;
      if (t.ring) {
        const r = (0.25 - t.life) * 160;
        g.lineWidth = 2;
        g.strokeRect(t.x - r, t.y - r * 0.5, r * 2, r);
      } else {
        g.lineWidth = 1.5;
        g.shadowColor = colors.ok;
        g.shadowBlur = 8;
        g.beginPath(); g.moveTo(t.x1, t.y1); g.lineTo(t.x2, t.y2); g.stroke();
        g.shadowBlur = 0;
      }
    });
    bits.forEach(b => {
      g.globalAlpha = Math.min(1, b.life * 2.5);
      g.fillStyle = g.strokeStyle = b.color;
      if (b.shard) { g.lineWidth = 1.5; g.beginPath(); g.moveTo(b.x, b.y); g.lineTo(b.x - b.vx * 0.04, b.y - b.vy * 0.04); g.stroke(); }
      else g.fillRect(b.x - b.s / 2, b.y - b.s / 2, b.s, b.s);
    });
    g.globalAlpha = 1;
    g.restore();
  }

  function run() {
    cancelAnimationFrame(frame);
    prev = performance.now();
    const loop = now => {
      step(Math.min(0.05, Math.max(0, (now - prev) / 1000)));
      prev = now;
      draw();
      if (state === 'playing' || bits.length || tracers.length || shake > 0) frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
  }

  const lowest = list => list.reduce((a, b) => !a || b.y > a.y ? b : a, null);
  function publish() {
    const t = locked || lowest(items);
    CL.kb.setNext(state === 'playing' && t ? t.text[t.typed] : null);
  }

  function type(ch) {
    const target = locked || lowest(items.filter(i => i.text[0] === ch));
    const now = performance.now();
    const ok = !!target && target.text[target.typed] === ch;
    const dt = lastOk ? now - last : 0;
    last = now;
    lastOk = ok;
    typedAll++;
    if (!ok) {
      combo = 0;
      streak = 0;
      if (target) CL.kb.stroke(target.text[target.typed], ch, false, 0);
      else { CL.kb.flash(ch, false); CL.audio.play('error'); }
      hud();
      return;
    }
    typedGood++;
    streak++;
    CL.kb.stroke(ch, ch, true, dt);
    locked = target;
    target.typed++;
    const o = CL.kb.origin(ch), fr = $('#rainField').getBoundingClientRect();
    const z = innerWidth > 768 ? (CL.prefs.zUi || 1) : 1;
    const tx = o ? (o.x - fr.left) / z : W / 2;
    const ty = o ? (o.y - fr.top) / z : H - 4;
    tracers.push({ x1: tx, y1: ty, x2: target.x + target.width / 2, y2: screenY(target.y), life: 0.14 });
    if (target.typed >= target.text.length) {
      score += target.text.length * 10 * mult();
      combo++;
      destroyed++;
      level = 1 + Math.floor(destroyed / 8);
      burst(target);
      items.splice(items.indexOf(target), 1);
      locked = null;
      lastOk = false;
      CL.audio.play('burst');
      if (!items.length) {
        spawn();
        spawnIn = Math.max(0.8, 2.3 - (level - 1) * 0.15);
      }
      hud();
    }
    publish();
    draw();
  }

  function readColors() {
    const s = getComputedStyle(document.documentElement);
    ['fg', 'accent', 'err', 'ok', 'panel2'].forEach(k => { colors[k] = s.getPropertyValue('--' + k).trim(); });
  }

  function resize() {
    const box = $('#rainField'), z = innerWidth > 768 ? (CL.prefs.zUi || 1) : 1, dpr = (window.devicePixelRatio || 1) * z;
    W = box.clientWidth;
    H = box.clientHeight;
    if (!W || !H) return;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.font = `500 ${fontSize()}px "JetBrains Mono", monospace`;
    items.forEach(i => { i.width = g.measureText(i.text).width; i.x = Math.min(i.x, Math.max(0, W - i.width - 14)); });
    readColors();
    draw();
  }

  return {
    init() {
      canvas = $('#rainCanvas');
      g = canvas.getContext('2d');
      const seg = $('#rainSet');
      const mark = () => [...seg.children].forEach(b => b.classList.toggle('on', b.dataset.v === CL.prefs.rainSet));
      seg.onclick = e => {
        const b = e.target.closest('button');
        if (!b) return;
        CL.prefs.rainSet = b.dataset.v;
        CL.savePrefs();
        mark();
        ready();
      };
      const pBtn = $('#btnRainPause');
      if (pBtn) pBtn.onclick = togglePause;
      mark();
    },
    enter() { resize(); ready(); },
    leave() { state = 'ready'; cancelAnimationFrame(frame); syncControls(); },
    pause,
    togglePause,
    resize,
    key(k) {
      if (state === 'playing') {
        if (k === 'Escape') {
          if (locked) { locked.typed = 0; locked = null; publish(); } else pause();
        } else if (k === 'Backspace') {
          if (locked) { locked.typed = 0; locked = null; publish(); CL.kb.flash('Backspace', true); }
        } else if (k.length === 1 && k !== ' ') type(k);
      } else if (state === 'paused') {
        if (k === 'Enter' || k === ' ' || k === 'Escape') resume();
      } else if (k === 'Enter' || (k === ' ' && state === 'ready')) start();
    },
    live() {
      return {
        wpm: playTime > 1 ? Math.round(typedGood / 5 / (playTime / 60)) : 0,
        acc: typedAll ? Math.round(typedGood / typedAll * 100) : 100,
        third: score, label: 'score'
      };
    }
  };
})();
