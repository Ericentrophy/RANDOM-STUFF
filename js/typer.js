/* Word-stream typing engine shared by Classic and Adaptive modes */
/* position of el inside box, summed along the offsetParent chain (works whether or not .word is positioned) */
const rel = (el, box) => {
  let x = 0, y = 0;
  while (el && el !== box) { x += el.offsetLeft; y += el.offsetTop; el = el.offsetParent; }
  return [x, y];
};

CL.Typer = class {
  constructor(box, hooks) {
    this.box = box;
    this.hooks = hooks;
    this.words = [];
  }

  load(words) {
    this.words = [];
    this.typed = [''];
    this.wi = 0;
    this.started = 0;
    this.last = 0;
    this.done = false;
    this.total = 0;
    this.good = 0;
    this.streak = 0;
    this.errors = 0;
    this.missed = {};
    this.box.textContent = '';
    this.inner = CL.el('div', 'words');
    this.caret = CL.el('div', 'caret idle');
    this.inner.appendChild(this.caret);
    this.box.appendChild(this.inner);
    this.nodes = [];
    this.append(words);
    this.layout();
    this.publish();
  }

  append(words) {
    const frag = document.createDocumentFragment();
    words.forEach(w => {
      const d = CL.el('div', 'word');
      for (const c of w) d.appendChild(CL.el('span', '', c));
      this.nodes.push(d);
      this.words.push(w);
      frag.appendChild(d);
    });
    this.inner.appendChild(frag);
  }

  expected() {
    const w = this.words[this.wi];
    if (w === undefined) return null;
    const pos = this.typed[this.wi].length;
    return pos < w.length ? w[pos] : ' ';
  }

  count(expected, ch, ok) {
    const now = performance.now();
    if (!this.started) { this.started = now; this.hooks.start && this.hooks.start(); }
    const dt = this.lastOk ? now - this.last : 0;
    this.last = now;
    this.lastOk = ok;
    this.total++;
    if (ok) { this.good++; this.streak++; }
    else {
      this.errors++;
      this.streak = 0;
      const k = expected === ' ' ? 'space' : expected;
      this.missed[k] = (this.missed[k] || 0) + 1;
    }
    this.caret.classList.remove('idle');
    clearTimeout(this.idle);
    this.idle = setTimeout(() => this.caret.classList.add('idle'), 600);
    CL.kb.stroke(expected, ch, ok, dt);
  }

  key(k, mod) {
    if (this.done) return;
    const w = this.words[this.wi];
    if (k === 'Backspace') {
      if (this.typed[this.wi].length) {
        this.typed[this.wi] = mod.ctrl ? '' : this.typed[this.wi].slice(0, -1);
      } else if (this.wi > 0 && this.typed[this.wi - 1] !== this.words[this.wi - 1]) {
        this.nodes[--this.wi].classList.remove('bad');
        if (mod.ctrl) this.typed[this.wi] = '';
      }
      CL.kb.flash('Backspace', true);
      CL.audio.play('key');
      this.lastOk = false;
      this.paint(this.wi);
    } else if (k === ' ') {
      const t = this.typed[this.wi];
      if (!t.length) return;
      this.count(' ', ' ', t.length >= w.length);
      this.nodes[this.wi].classList.toggle('bad', t !== w);
      this.wi++;
      if (this.typed[this.wi] === undefined) this.typed[this.wi] = '';
      this.hooks.word && this.hooks.word();
      if (this.wi >= this.words.length) return this.finish();
    } else if (k.length === 1) {
      const t = this.typed[this.wi];
      if (t.length >= w.length + 8) return;
      const exp = t.length < w.length ? w[t.length] : ' ';
      this.count(exp, k, k === w[t.length]);
      this.typed[this.wi] = t + k;
      this.paint(this.wi);
      if (this.hooks.endOnLast && this.wi === this.words.length - 1 && this.typed[this.wi] === w) return this.finish();
    } else return;
    this.layout();
    this.publish();
  }

  finish() {
    if (this.done) return;
    this.done = true;
    this.publish();
    this.hooks.finish && this.hooks.finish();
  }

  paint(i) {
    const w = this.words[i], t = this.typed[i], node = this.nodes[i];
    while (node.children.length > w.length) node.lastChild.remove();
    for (let j = w.length; j < t.length; j++) node.appendChild(CL.el('span', 'extra', t[j]));
    for (let j = 0; j < w.length; j++) {
      node.children[j].className = j >= t.length ? '' : t[j] === w[j] ? 'ok' : 'no';
    }
  }

  layout() {
    const node = this.nodes[this.wi];
    if (!node || !node.offsetParent) return;
    if (this.cur !== node) { if (this.cur) this.cur.classList.remove('cur'); node.classList.add('cur'); this.cur = node; }
    const pos = this.typed[this.wi].length;
    const span = node.children[pos];
    const [nx, ny] = rel(node, this.inner);
    const x = span ? rel(span, this.inner)[0] : nx + node.offsetWidth;
    const lineH = node.offsetHeight;
    this.caret.style.transform = `translate(${x - 1}px, ${ny + lineH * 0.13}px)`;
    // keep the active line second from the top
    const shift = Math.max(0, ny - lineH);
    this.inner.style.transform = `translateY(${-shift}px)`;
  }

  publish() { CL.kb.setNext(this.done ? null : this.expected()); }

  elapsed() { return this.started ? (performance.now() - this.started) / 1000 : 0; }

  chars() {
    const c = { correct: 0, incorrect: 0, extra: 0, missed: 0, net: 0 };
    for (let i = 0; i <= this.wi && i < this.words.length; i++) {
      const w = this.words[i], t = this.typed[i] || '';
      for (let j = 0; j < t.length; j++) {
        if (j >= w.length) c.extra++;
        else if (t[j] === w[j]) c.correct++;
        else c.incorrect++;
      }
      if (i < this.wi) {
        c.missed += Math.max(0, w.length - t.length);
        if (t === w) c.net += w.length + 1;
      } else if (w.startsWith(t)) c.net += t.length;
    }
    return c;
  }

  wpm(seconds = this.elapsed()) {
    return seconds > 0.5 ? Math.round(this.chars().net / 5 / (seconds / 60)) : 0;
  }
  accuracy() { return this.total ? Math.round(this.good / this.total * 100) : 100; }
};
