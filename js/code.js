CL.code = (() => {
  const $ = CL.$;
  const FILES = [
    { name: 'main.cpp', lang: 'cpp', label: 'C++', dot: '#4c9df3', path: ['src', 'game'], snippets: [
`#include <vector>

struct Vec2 { float x, y; };

void integrate(std::vector<Vec2>& pos, Vec2 vel, float dt) {
    for (auto& p : pos) {
        p.x += vel.x * dt;
        p.y += vel.y * dt;
    }
}`,
`class Health {
public:
    explicit Health(int max) : hp_(max), max_(max) {}

    bool damage(int amount) {
        hp_ = std::max(0, hp_ - amount);
        return hp_ == 0;
    }

private:
    int hp_;
    int max_;
};`] },
    { name: 'script.py', lang: 'py', label: 'Python', dot: '#f0c94d', path: ['tools'], snippets: [
`from collections import Counter

def top_words(path, limit=10):
    with open(path, encoding="utf-8") as handle:
        words = handle.read().lower().split()
    return Counter(words).most_common(limit)

for word, count in top_words("notes.txt"):
    print(f"{word}: {count}")`,
`def binary_search(items, target):
    low, high = 0, len(items) - 1
    while low <= high:
        mid = (low + high) // 2
        if items[mid] == target:
            return mid
        if items[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return None`] },
    { name: 'index.ts', lang: 'ts', label: 'TypeScript', dot: '#3b82c4', path: ['web', 'src'], snippets: [
`interface Score {
    player: string;
    wpm: number;
}

export function ranking(scores: Score[]): Score[] {
    return [...scores]
        .sort((a, b) => b.wpm - a.wpm)
        .slice(0, 5);
}`,
`type Result<T> = { ok: true; data: T } | { ok: false; error: string };

async function load<T>(url: string): Promise<Result<T>> {
    const response = await fetch(url);
    if (!response.ok) {
        return { ok: false, error: response.statusText };
    }
    return { ok: true, data: await response.json() };
}`] },
    { name: 'app.js', lang: 'js', label: 'JavaScript', dot: '#e8d44d', path: ['web'], snippets: [
`function debounce(fn, delay = 200) {
    let timer = null;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), delay);
    };
}

window.addEventListener("resize", debounce(() => {
    console.log(window.innerWidth);
}));`,
`const totals = orders
    .filter(order => order.paid)
    .reduce((map, { user, price }) => {
        map[user] = (map[user] || 0) + price;
        return map;
    }, {});`] },
    { name: 'lib.rs', lang: 'rs', label: 'Rust', dot: '#e0794a', path: ['crate', 'src'], snippets: [
`use std::collections::HashMap;

pub fn frequencies(text: &str) -> HashMap<char, usize> {
    let mut map = HashMap::new();
    for c in text.chars().filter(|c| c.is_alphabetic()) {
        *map.entry(c).or_insert(0) += 1;
    }
    map
}`,
`enum Shape {
    Circle { r: f64 },
    Rect { w: f64, h: f64 },
}

fn area(shape: &Shape) -> f64 {
    match shape {
        Shape::Circle { r } => 3.14159 * r * r,
        Shape::Rect { w, h } => w * h,
    }
}`] }
  ];


  /* Difficulty ladders: Medium uses each file's own snippets above */
  const LEVELS = {
    cpp: {
      beginner: [`int x = 5;
int y = 10;
int sum = x + y;`],
      easy: [`#include <iostream>

int main() {
    std::cout << "Hello";
    return 0;
}`],
      hard: [`template <typename T>
class Ring {
    std::array<T, 8> buf_{};
    size_t head_ = 0, size_ = 0;
public:
    bool push(T&& v) noexcept {
        if (size_ == buf_.size()) return false;
        buf_[(head_ + size_++) % buf_.size()] = std::move(v);
        return true;
    }
};`]
    },
    py: {
      beginner: [`name = "Ada"
age = 36
print(name, age)`],
      easy: [`numbers = [3, 1, 4, 1, 5]
total = 0
for n in numbers:
    total += n
print(total)`],
      hard: [`from functools import lru_cache

@lru_cache(maxsize=None)
def edit_distance(a, b):
    if not a or not b:
        return len(a) + len(b)
    cost = 0 if a[-1] == b[-1] else 1
    return min(edit_distance(a[:-1], b) + 1,
               edit_distance(a, b[:-1]) + 1,
               edit_distance(a[:-1], b[:-1]) + cost)`]
    },
    ts: {
      beginner: [`let count: number = 0;
const name: string = "Ada";`],
      easy: [`function add(a: number, b: number): number {
    return a + b;
}

console.log(add(2, 3));`],
      hard: [`type Handler<E extends string> = (payload: Record<E, unknown>) => void;

class Bus<E extends string> {
    private map = new Map<E, Set<Handler<E>>>();
    on(name: E, fn: Handler<E>): () => void {
        const set = this.map.get(name) ?? new Set();
        set.add(fn);
        this.map.set(name, set);
        return () => set.delete(fn);
    }
}`]
    },
    js: {
      beginner: [`const a = 4;
const b = 7;
console.log(a * b);`],
      easy: [`const names = ["Ada", "Linus", "Grace"];

for (const name of names) {
    console.log("Hi " + name);
}`],
      hard: [`function memoize(fn) {
    const cache = new Map();
    return function (...args) {
        const key = JSON.stringify(args);
        if (cache.has(key)) return cache.get(key);
        const value = fn.apply(this, args);
        cache.set(key, value);
        return value;
    };
}`]
    },
    rs: {
      beginner: [`let x = 5;
let mut y = 10;
y += x;`],
      easy: [`fn main() {
    let name = "Ferris";
    println!("Hello, {}!", name);
}`],
      hard: [`use std::collections::BTreeMap;

fn group<'a>(words: &[&'a str]) -> BTreeMap<usize, Vec<&'a str>> {
    let mut out: BTreeMap<usize, Vec<&'a str>> = BTreeMap::new();
    for &w in words {
        out.entry(w.len()).or_default().push(w);
    }
    out
}`]
    }
  };
  const LEVEL_NAMES = { beginner: 'Beginner', easy: 'Easy', medium: 'Medium', hard: 'Hard' };
  const level = () => LEVEL_NAMES[CL.prefs.level] ? CL.prefs.level : 'medium';
  const snippetsFor = f => level() === 'medium' ? f.snippets : LEVELS[f.lang][level()];
  const slot = () => CL.prefs.file + ':' + level();

  const acad = () => CL.acad && CL.acad.on();
  const set = s => new Set(s.split(' '));
  const CONTROL = set('return for while if else match break continue await yield switch case try catch');
  const KEYWORDS = {
    cpp: set('struct class public private explicit void float int bool auto const static namespace using true false'),
    py: set('def from import with as in None True False class lambda and or not'),
    ts: set('interface type export function const let async string number boolean true false null new'),
    js: set('function const let var null true false new'),
    rs: set('use pub fn let mut enum struct impl self str usize f64'),
    html: set('html head body title h1 h2 p a img ul ol li table tr th td form input label button div span'),
    css: set('color background background-color margin padding border font family size text align display flex grid justify content gap transition hover solid none block'),
    sql: set('SELECT FROM WHERE AND OR ORDER BY LIMIT INSERT INTO VALUES UPDATE SET DELETE INNER JOIN ON GROUP COUNT AS DESC ASC'),
    php: set('php echo function foreach as elseif true false null'),
    c: set('int char float void struct printf scanf puts include')
  };
  const QUOTE = set('sql php py');
  const TOKEN = /(\/\/[^\n]*)|(f?"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])')|(^#\w+(?: <[^>\n]+>)?)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)|(\s+)|(.)/gm;

  const TOKEN_Q = /(\/\/[^\n]*)|(f?"(?:\\.|[^"\\\n])*"|'[^'\n]*')|(^#\w+(?: <[^>\n]+>)?)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)|(\s+)|(.)/gm;

  function highlight(text, lang) {
    const cls = new Array(text.length).fill('t-op');
    const tk = QUOTE.has(lang) ? TOKEN_Q : TOKEN;
    const re = new RegExp(tk.source, tk.flags);
    let m;
    while ((m = re.exec(text))) {
      let c = 't-op';
      const tok = m[0];
      if (m[1] && lang !== 'py') c = 't-com';
      else if (m[2]) c = 't-str';
      else if (m[3]) c = lang === 'py' ? 't-com' : 't-pre';
      else if (m[4]) c = 't-num';
      else if (m[5]) {
        if (CONTROL.has(tok)) c = 't-ctl';
        else if (KEYWORDS[lang].has(tok)) c = 't-kw';
        else if (/^[A-Z]/.test(tok)) c = 't-type';
        else if (text[re.lastIndex] === '(') c = 't-fn';
        else c = 't-var';
      }
      for (let i = m.index; i < m.index + tok.length; i++) cls[i] = c;
    }
    return cls;
  }

  let file, text, cls, spans, lineOf, colOf, lines, status, pos, started, last, lastOk, total, good, streak, done, indented, caret, finalWpm, mapFrame;
  const which = {};

  function load() {
    if (acad()) { file = CL.acad.file(); text = CL.acad.text(); }
    else {
      file = FILES[CL.prefs.file] || FILES[0];
      const list = snippetsFor(file);
      text = list[(which[slot()] || 0) % list.length];
    }
    cls = highlight(text, file.lang);
    status = new Array(text.length).fill('');
    pos = total = good = streak = started = last = finalWpm = 0;
    done = indented = lastOk = false;
    spans = [];
    lineOf = [];
    colOf = [];
    lines = [];

    const code = $('#code');
    code.textContent = '';
    let line, body, col = 0;
    const newLine = () => {
      line = CL.el('div', 'line');
      body = CL.el('span');
      line.append(CL.el('span', 'ln', lines.length + 1), body);
      lines.push(line);
      code.appendChild(line);
      col = 0;
    };
    newLine();
    for (let i = 0; i < text.length; i++) {
      const nl = text[i] === '\n';
      const s = CL.el('span', nl ? 'nl' : 'c ' + cls[i], nl ? '⏎' : text[i]);
      spans.push(s);
      lineOf.push(lines.length - 1);
      colOf.push(col++);
      body.appendChild(s);
      if (nl) newLine();
    }
    caret = CL.el('div', 'code-caret');
    code.appendChild(caret);
    $('#codeScroll').scrollTo(0, 0);
    $('#codeDone').hidden = true;

    const tabs = $('#ideTabs');
    [...tabs.children].forEach((t, i) => t.classList.toggle('on', i === CL.prefs.file));
    const crumbs = [...file.path, file.name].join('  ›  ');
    $('#crumbs').textContent = crumbs;
    $('#sbLang').textContent = `${file.label} · ${LEVEL_NAMES[level()]}`;
    [...$('#ideLevel').children].forEach(b => b.classList.toggle('on', b.dataset.v === level()));
    $('#btnIndent').textContent = `Auto-indent: ${CL.prefs.autoIndent ? 'on' : 'off'}`;
    update();
    CL.acad && CL.acad.sync();
  }

  function paint(i) {
    const nl = text[i] === '\n';
    spans[i].className = (nl ? 'nl ' : 'c ' + cls[i] + ' ') + status[i];
  }

  let currentLine = 0, currentNl = -1;
  function update() {
    const atEnd = pos >= text.length;
    const li = atEnd ? lines.length - 1 : lineOf[pos];
    lines[currentLine] && lines[currentLine].classList.remove('cur');
    lines[li].classList.add('cur');
    currentLine = li;
    if (currentNl >= 0 && spans[currentNl]) spans[currentNl].classList.remove('at');
    currentNl = !atEnd && text[pos] === '\n' ? pos : -1;
    if (currentNl >= 0) spans[currentNl].classList.add('at');

    const ref = atEnd ? spans[text.length - 1] : spans[pos];
    const code = $('#code'), scroll = $('#codeScroll');
    if (ref.offsetParent) {
      const a = ref.getBoundingClientRect(), b = code.getBoundingClientRect();
      const k = code.offsetWidth ? b.width / code.offsetWidth : 1; // page zoom: rects are scaled, layout is not
      const x = (a.left - b.left + (atEnd ? a.width : 0)) / k, y = (a.top - b.top) / k;
      caret.style.transform = `translate(${x - 1}px, ${y}px)`;
      const h = a.height / k;
      if (y < scroll.scrollTop + h) scroll.scrollTop = Math.max(0, y - h * 2);
      else if (y > scroll.scrollTop + scroll.clientHeight - h * 3) scroll.scrollTop = y - scroll.clientHeight + h * 3;
      if (x > scroll.scrollLeft + scroll.clientWidth - 60) scroll.scrollLeft = x - scroll.clientWidth + 60;
      else if (x < scroll.scrollLeft + 60) scroll.scrollLeft = Math.max(0, x - 60);
    }
    const col = atEnd ? colOf[text.length - 1] + 2 : colOf[pos] + 1;
    $('#sbPos').textContent = `Ln ${li + 1}, Col ${col}`;
    statusLive();
    CL.acad && CL.acad.prog(pos, text.length);
    CL.kb.setNext(done || atEnd ? null : text[pos]);
    cancelAnimationFrame(mapFrame);
    mapFrame = requestAnimationFrame(minimap);
  }

  function minimap() {
    const c = $('#minimap');
    const w = c.clientWidth, h = c.clientHeight, dpr = (window.devicePixelRatio || 1) * (CL.prefs.zUi || 1);
    if (!w || !h) return;
    c.width = w * dpr;
    c.height = h * dpr;
    const g = c.getContext('2d');
    g.scale(dpr, dpr);
    const row = Math.min(5, h / lines.length);
    const colors = {};
    g.fillStyle = 'rgba(255,255,255,0.1)';
    g.fillRect(0, (pos >= text.length ? lines.length - 1 : lineOf[pos]) * row + 4, w, row);
    for (let i = 0; i < text.length; i++) {
      if (text[i] === ' ' || text[i] === '\n') continue;
      const key = cls[i];
      if (!colors[key]) colors[key] = getComputedStyle(spans[i]).color;
      g.fillStyle = status[i] === 'no' ? '#ff6b6b' : colors[key];
      g.globalAlpha = i < pos ? 1 : 0.35;
      g.fillRect(6 + colOf[i] * 1.2, lineOf[i] * row + 4, 1.1, Math.max(1, row * 0.6));
    }
  }

  const elapsed = () => started ? (performance.now() - started) / 1000 : 0;
  function wpm() {
    if (done) return finalWpm;
    const t = elapsed();
    return t > 0.5 ? Math.round(status.filter(s => s === 'ok').length / 5 / (t / 60)) : 0;
  }
  const accuracy = () => total ? Math.round(good / total * 100) : 100;
  function statusLive() {
    const t = elapsed(), apm = t > 0.5 ? Math.round(total / (t / 60)) : 0;
    $('#sbLive').textContent = `APM ${apm} // WPM ${wpm()}`;
  }

  function count(expected, typed, ok) {
    const now = performance.now();
    if (!started) started = now;
    const dt = lastOk ? now - last : 0;
    last = now;
    lastOk = ok;
    total++;
    if (ok) { good++; streak++; } else streak = 0;
    CL.kb.stroke(expected, typed, ok, dt);
    CL.acad && CL.acad.sym(expected, ok, dt, text[pos - 1]);
  }

  function back(word) {
    if (!pos) return;
    const step = () => {
      let was;
      do {
        pos--;
        was = status[pos];
        status[pos] = '';
        paint(pos);
      } while (was === 'auto' && pos > 0);
    };
    step();
    if (word) while (pos > 0 && /\w/.test(text[pos - 1]) && /\w/.test(text[pos])) step();
    indented = false;
    lastOk = false;
    CL.kb.flash('Backspace', true);
    CL.audio.play('key');
  }

  function put(ch) {
    const exp = text[pos];
    const blank = ch === ' ' || ch === '\t';
    if (indented && blank && exp !== ' ') return;
    indented = false;

    if (ch === '\t') {
      if (exp !== ' ') return count(exp, '\t', false);
      let n = 4 - (colOf[pos] % 4);
      count(' ', '\t', true);
      while (n-- && text[pos] === ' ') { status[pos] = 'ok'; paint(pos); pos++; }
      return;
    }
    // line breaks must match: a wrong key there holds the cursor in place
    if (exp === '\n' || ch === '\n') {
      if (exp !== ch) return count(exp, ch, false);
    }
    const ok = ch === exp;
    count(exp, ch, ok);
    status[pos] = ok ? 'ok' : 'no';
    paint(pos);
    pos++;
    if (ch === '\n' && CL.prefs.autoIndent) {
      while (text[pos] === ' ') { status[pos] = 'auto'; paint(pos); pos++; indented = true; }
    }
  }

  function finish() {
    finalWpm = wpm();
    const seconds = Math.round(elapsed());
    done = true;
    if (acad()) return CL.acad.finish(finalWpm, accuracy(), seconds, nextSnippet);
    const bests = CL.store.get('bests', {});
    const id = 'code-' + file.lang + (level() === 'medium' ? '' : '-' + level());
    const isBest = finalWpm > (bests[id] || 0);
    if (isBest) { bests[id] = finalWpm; CL.store.set('bests', bests); }
    CL.saveKeys();
    const panel = $('#codeDone');
    panel.textContent = '';
    const left = status.filter(s => s === 'no').length;
    const btn = CL.el('button', 'primary', 'Next snippet (Enter)');
    btn.onclick = nextSnippet;
    panel.append(
      CL.el('b', '', `${finalWpm} WPM`),
      CL.el('div', '', `${accuracy()}% accuracy · ${seconds}s · ${left} uncorrected · ${isBest ? 'new best' : 'best ' + bests[id]} for ${file.label} ${LEVEL_NAMES[level()]}`),
      btn
    );
    panel.hidden = false;
  }

  function nextSnippet() {
    if (acad()) CL.acad.next();
    else which[slot()] = ((which[slot()] || 0) + 1) % snippetsFor(file).length;
    load();
  }

  let ticker;
  return {
    init() {
      const tabs = $('#ideTabs');
      FILES.forEach((f, i) => {
        const b = CL.el('button', 'ide-tab');
        const dot = CL.el('i');
        dot.style.background = f.dot;
        b.append(dot, f.name);
        b.onclick = () => { CL.prefs.file = i; CL.savePrefs(); load(); };
        tabs.appendChild(b);
      });
      const lv = $('#ideLevel');
      Object.keys(LEVEL_NAMES).forEach(v => lv.appendChild(CL.el('button', '', LEVEL_NAMES[v])).dataset.v = v);
      lv.onclick = e => {
        const b = e.target.closest('button');
        if (!b) return;
        CL.prefs.level = b.dataset.v;
        CL.savePrefs();
        load();
      };
      $('#btnSnippet').onclick = nextSnippet;
      $('#btnIndent').onclick = () => { CL.prefs.autoIndent = !CL.prefs.autoIndent; CL.savePrefs(); load(); };
    },
    enter() { load(); ticker = setInterval(() => { if (started && !done) statusLive(); }, 300); },
    leave() { clearInterval(ticker); },
    key(k, mod) {
      if (k === 'Escape') return load();
      if (done) { if (k === 'Enter' || (k === 'Tab' && acad())) nextSnippet(); return; }
      if (acad() && pos >= text.length && k !== 'Backspace') return;
      if (k === 'Backspace') back(mod.ctrl);
      else if (k === 'Enter') put('\n');
      else if (k === 'Tab') put('\t');
      else if (k.length === 1) put(k);
      if (pos >= text.length) {
        if (acad() && status.includes('no')) CL.toast('Uncorrected errors // Backspace to fix');
        else finish();
      }
      update();
    },
    resize() { update(); },
    reload: load,
    live() { return { wpm: wpm(), acc: accuracy(), third: streak, label: 'streak' }; }
  };
})();
