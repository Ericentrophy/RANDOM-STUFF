CL.code = (() => {
  const $ = CL.$, r = String.raw;
  /* Freeplay files, in the order they appear in the language bar. Medium uses `snippets`; the other levels are in LEVELS. */
  const FILES = [
    { name: 'index.html', lang: 'html', label: 'HTML', path: ['web', 'public'], snippets: [
r`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>Typing Lab</title>
</head>
<body>
    <h1>Hello</h1>
</body>
</html>`,
r`<nav class="menu">
    <ul>
        <li><a href="/">Home</a></li>
        <li><a href="/docs">Docs</a></li>
        <li><a href="/about">About</a></li>
    </ul>
</nav>`] },
    { name: 'style.css', lang: 'css', label: 'CSS', path: ['web', 'public'], snippets: [
r`.card {
    display: flex;
    gap: 12px;
    padding: 16px;
    border-radius: 8px;
    background: #1a202b;
}`,
r`a:hover {
    color: tomato;
    text-decoration: underline;
}

@media (max-width: 600px) {
    .card {
        flex-direction: column;
    }
}`] },
    { name: 'app.js', lang: 'js', label: 'JavaScript', path: ['web'], snippets: [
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
    { name: 'index.php', lang: 'php', label: 'PHP', path: ['web', 'public'], snippets: [
r`<?php
function greet(string $name): string {
    return "Hello, " . $name . "!";
}

$people = ["Ada", "Linus", "Grace"];
foreach ($people as $person) {
    echo greet($person) . "\n";
}`,
r`<?php
$scores = ["Ada" => 82, "Linus" => 75];
arsort($scores);

foreach ($scores as $name => $wpm) {
    echo "$name: $wpm WPM\n";
}`] },
    { name: 'script.py', lang: 'py', label: 'Python', path: ['tools'], snippets: [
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
    { name: 'Main.java', lang: 'java', label: 'Java', path: ['app', 'src', 'main'], snippets: [
r`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> names = new ArrayList<>();
        names.add("Ada");
        names.add("Linus");
        for (String name : names) {
            System.out.println("Hi " + name);
        }
    }
}`,
r`public class Account {
    private double balance;

    public void deposit(double amount) {
        if (amount > 0) {
            balance += amount;
        }
    }

    public double getBalance() {
        return balance;
    }
}`] },
    { name: 'Program.cs', lang: 'cs', label: 'C#', path: ['src', 'App'], snippets: [
r`using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        var names = new List<string> { "Ada", "Linus" };
        foreach (var name in names)
        {
            Console.WriteLine($"Hi {name}");
        }
    }
}`,
r`public class Player
{
    public string Name { get; set; }
    public int Wpm { get; private set; }

    public void Record(int wpm)
    {
        if (wpm > Wpm) Wpm = wpm;
    }
}`] },
    { name: 'main.c', lang: 'c', label: 'C', path: ['src'], snippets: [
r`#include <stdio.h>

int main(void) {
    int nums[5] = {3, 1, 4, 1, 5};
    int total = 0;
    for (int i = 0; i < 5; i++) {
        total += nums[i];
    }
    printf("%d\n", total);
    return 0;
}`,
r`#include <stdio.h>

struct Point {
    int x;
    int y;
};

int dist2(struct Point a) {
    return a.x * a.x + a.y * a.y;
}`] },
    { name: 'main.cpp', lang: 'cpp', label: 'C++', path: ['src', 'game'], snippets: [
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
    { name: 'main.swift', lang: 'swift', label: 'Swift', path: ['Sources', 'App'], snippets: [
r`struct Player {
    var name: String
    var wpm: Int

    var isFast: Bool {
        return wpm >= 60
    }
}

let ada = Player(name: "Ada", wpm: 82)
print("\(ada.name): \(ada.isFast)")`,
r`func average(of values: [Int]) -> Double {
    guard !values.isEmpty else { return 0 }
    let total = values.reduce(0, +)
    return Double(total) / Double(values.count)
}

print(average(of: [3, 4, 5]))`] },
    { name: 'index.ts', lang: 'ts', label: 'TypeScript', path: ['web', 'src'], snippets: [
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
    { name: 'lib.rs', lang: 'rs', label: 'Rust', path: ['crate', 'src'], snippets: [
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
    html: {
      beginner: [r`<h1>Hello World</h1>
<p>Type this line.</p>`],
      easy: [r`<ul>
    <li>Coffee</li>
    <li>Tea</li>
</ul>`],
      hard: [r`<section id="stats" class="panel">
    <h2>Stats</h2>
    <button onclick="start()">Start</button>
    <script>
        function start() {
            document.title = "Running";
        }
    </scr${'ipt'}>
</section>`]
    },
    css: {
      beginner: [r`h1 {
    color: tomato;
}`],
      easy: [r`body {
    margin: 0;
    font-family: sans-serif;
}`],
      hard: [r`:root {
    --accent: #ccff00;
}

.grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
    transition: transform 0.2s ease-in-out;
}

.grid > .tile:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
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
    php: {
      beginner: [r`<?php
$name = "Ada";
echo "Hi " . $name;`],
      easy: [r`<?php
$total = 0;
for ($i = 1; $i <= 5; $i++) {
    $total += $i;
}
echo $total;`],
      hard: [r`<?php
class Counter {
    private int $count = 0;

    public function __construct(private string $label) {}

    public function add(int $step = 1): static {
        $this->count += $step;
        return $this;
    }

    public function __toString(): string {
        return "{$this->label}: {$this->count}";
    }
}`]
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
    java: {
      beginner: [r`int x = 5;
int y = 10;
int sum = x + y;`],
      easy: [r`public class Main {
    public static void main(String[] args) {
        System.out.println("Hello");
    }
}`],
      hard: [r`import java.util.HashMap;
import java.util.Map;

public class WordCount {
    static Map<String, Integer> count(String[] words) {
        Map<String, Integer> map = new HashMap<>();
        for (String w : words) {
            map.merge(w, 1, Integer::sum);
        }
        return map;
    }
}`]
    },
    cs: {
      beginner: [r`int x = 5;
int y = 10;
int sum = x + y;`],
      easy: [r`using System;

class Program
{
    static void Main()
    {
        Console.WriteLine("Hello");
    }
}`],
      hard: [r`using System.Linq;

public static class Stats
{
    public static double Average(IEnumerable<int> values)
    {
        return values.Any() ? values.Average() : 0;
    }

    public static int[] Top(int[] values, int count)
    {
        return values.OrderByDescending(v => v).Take(count).ToArray();
    }
}`]
    },
    c: {
      beginner: [r`int x = 5;
int y = 10;
int sum = x + y;`],
      easy: [r`#include <stdio.h>

int main(void) {
    printf("Hello\n");
    return 0;
}`],
      hard: [r`#include <stdlib.h>
#include <string.h>

char *copy(const char *src) {
    size_t n = strlen(src) + 1;
    char *out = malloc(n);
    if (out == NULL) return NULL;
    memcpy(out, src, n);
    return out;
}`]
    },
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
    swift: {
      beginner: [r`let name = "Ada"
var age = 36
print(name, age)`],
      easy: [r`let numbers = [3, 1, 4, 1, 5]
var total = 0
for n in numbers {
    total += n
}
print(total)`],
      hard: [r`enum Shape {
    case circle(radius: Double)
    case rect(width: Double, height: Double)

    var area: Double {
        switch self {
        case .circle(let r):
            return Double.pi * r * r
        case .rect(let w, let h):
            return w * h
        }
    }
}`]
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
  const LEVEL_KEYS = Object.keys(LEVEL_NAMES);
  const RAND_MODES = ['off', 'lang', 'all'];
  const RAND_LABELS = { off: 'Shuffle: off', lang: 'Shuffle: lang', all: 'Shuffle: all' };
  const randMode = () => RAND_LABELS[CL.prefs.codeRand] ? CL.prefs.codeRand : 'off';
  const level = () => LEVEL_NAMES[CL.prefs.level] ? CL.prefs.level : 'medium';
  const snippetsFor = f => level() === 'medium' || !LEVELS[f.lang] ? f.snippets : LEVELS[f.lang][level()] || f.snippets;

  /* ---------- Dynamic code randomizer (procedural templates + Academy pool) ---------- */
  const R_NAMES = ['Ada', 'Nova', 'Kai', 'Zara', 'Milo', 'Tess', 'Ryo', 'Maya', 'Sora', 'Linus', 'Grace', 'Kenji'];
  const R_VARS = ['score', 'total', 'limit', 'bonus', 'speed', 'count', 'level', 'delta', 'quota', 'rank'];
  const R_FNS = ['compute', 'filterTop', 'clampVal', 'summarize', 'evaluate', 'rankItems', 'scaleUp', 'nextStep'];
  const R_ITEMS = ['alpha', 'pulse', 'vector', 'spark', 'matrix', 'signal', 'orbit', 'cipher'];
  const R_COLORS = ['#00f0ff', '#ccff00', '#ff9900', '#ff2a55', '#4fd18b', '#8a7ff0', '#3b82f6'];
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick2 = arr => {
    const a = CL.pick(arr);
    let b = CL.pick(arr);
    while (b === a) b = CL.pick(arr);
    return [a, b];
  };

  function genDynamic(lang, lvl) {
    const [n1, n2] = pick2(R_NAMES);
    const [v1, v2] = pick2(R_VARS);
    const fn = CL.pick(R_FNS);
    const [it1, it2] = pick2(R_ITEMS);
    const col = CL.pick(R_COLORS);
    const a = ri(3, 19), b = ri(20, 95), step = ri(2, 9);
    const simple = lvl === 'beginner' || lvl === 'easy';

    switch (lang) {
      case 'html':
        return simple
          ? `<section class="${it1}">\n    <h2>${n1} Dashboard</h2>\n    <p>${v1}: ${b}</p>\n    <button type="button">${it2}</button>\n</section>`
          : `<article id="${it1}" data-rank="${a}">\n    <header>\n        <h3>${n1} // ${it2}</h3>\n        <span>${b} WPM</span>\n    </header>\n    <ul>\n        <li><a href="/${it1}">${n1}</a></li>\n        <li><a href="/${it2}">${n2}</a></li>\n    </ul>\n</article>`;
      case 'css':
        return simple
          ? `.${it1} {\n    color: ${col};\n    padding: ${a}px ${a * 2}px;\n    border-radius: ${step}px;\n}`
          : `.${it1} {\n    display: grid;\n    grid-template-columns: repeat(${ri(2, 4)}, 1fr);\n    gap: ${a}px;\n    background: #11131a;\n    border: 1px solid ${col};\n}\n\n.${it1}:hover {\n    transform: translateY(-${step}px);\n}`;
      case 'js':
        return simple
          ? `const ${v1} = ${a};\nconst ${v2} = ${b};\nconst result = (${v1} + ${v2}) * ${step};\nconsole.log("${n1}:", result);`
          : `function ${fn}(items, min = ${a}) {\n    return items\n        .filter(x => x.${v1} >= min)\n        .map(x => x.${v1} + ${step})\n        .reduce((sum, n) => sum + n, 0);\n}\n\nconsole.log(${fn}([{ ${v1}: ${b} }, { ${v1}: ${a} }]));`;
      case 'php':
        return simple
          ? `<?php\n$${v1} = ${a};\n$${v2} = ${b};\necho "${n1}: " . ($${v1} + $${v2});`
          : `<?php\nfunction ${fn}(array $list, int $min = ${a}): int {\n    $${v1} = 0;\n    foreach ($list as $val) {\n        if ($val >= $min) $${v1} += $val;\n    }\n    return $${v1};\n}\n\necho ${fn}([${a}, ${b}, ${a + step}]);`;
      case 'py':
        return simple
          ? `${v1} = ${a}\n${v2} = ${b}\nfor i in range(${step}):\n    ${v1} += i\nprint(f"${n1}: {${v1} + ${v2}}")`
          : `def ${fn}(values, floor=${a}):\n    picked = [v * ${step} for v in values if v >= floor]\n    return sum(picked) / len(picked) if picked else 0\n\nscores = [${a}, ${b}, ${b + step}, ${a + 2}]\nprint(f"${n1}: {${fn}(scores):.1f}")`;
      case 'java':
        return simple
          ? `int ${v1} = ${a};\nint ${v2} = ${b};\nint sum = ${v1} + ${v2} * ${step};\nSystem.out.println("${n1}: " + sum);`
          : `public class Main {\n    static int ${fn}(int[] nums, int min) {\n        int ${v1} = 0;\n        for (int n : nums) {\n            if (n >= min) ${v1} += n;\n        }\n        return ${v1};\n    }\n\n    public static void main(String[] args) {\n        System.out.println(${fn}(new int[]{${a}, ${b}, ${step}}, ${a}));\n    }\n}`;
      case 'cs':
        return simple
          ? `int ${v1} = ${a};\nint ${v2} = ${b};\nConsole.WriteLine($"${n1}: {${v1} + ${v2}}");`
          : `using System;\n\nclass Program\n{\n    static int ${fn}(int[] data, int min = ${a})\n    {\n        int ${v1} = 0;\n        foreach (var n in data)\n            if (n >= min) ${v1} += n;\n        return ${v1};\n    }\n\n    static void Main() => Console.WriteLine(${fn}(new[] { ${a}, ${b}, ${step} }));\n}`;
      case 'c':
        return simple
          ? `int ${v1} = ${a};\nint ${v2} = ${b};\nint out = (${v1} + ${v2}) * ${step};\nprintf("%d\\n", out);`
          : `#include <stdio.h>\n\nint ${fn}(const int *arr, int len) {\n    int ${v1} = 0;\n    for (int i = 0; i < len; i++) {\n        if (arr[i] >= ${a}) ${v1} += arr[i];\n    }\n    return ${v1};\n}\n\nint main(void) {\n    int nums[3] = {${a}, ${b}, ${step}};\n    printf("%d\\n", ${fn}(nums, 3));\n    return 0;\n}`;
      case 'cpp':
        return simple
          ? `int ${v1} = ${a};\nint ${v2} = ${b};\nstd::cout << "${n1}: " << (${v1} + ${v2}) << "\\n";`
          : `#include <vector>\n#include <iostream>\n\nint ${fn}(const std::vector<int>& xs) {\n    int ${v1} = 0;\n    for (int x : xs) {\n        if (x >= ${a}) ${v1} += x;\n    }\n    return ${v1};\n}\n\nint main() {\n    std::cout << ${fn}({${a}, ${b}, ${a + step}});\n}`;
      case 'swift':
        return simple
          ? `let ${v1} = ${a}\nvar ${v2} = ${b}\n${v2} += ${v1} * ${step}\nprint("${n1}: \\(${v2})")`
          : `func ${fn}(_ values: [Int], min: Int = ${a}) -> Int {\n    return values.filter { $0 >= min }.reduce(0, +)\n}\n\nlet ${v1} = [${a}, ${b}, ${step}, ${b + a}]\nprint("${n1}: \\(${fn}(${v1}))")`;
      case 'ts':
        return simple
          ? `const ${v1}: number = ${a};\nconst ${v2}: string = "${n1}";\nconsole.log(\`\${${v2}} => \${${v1} * ${step}}\`);`
          : `interface Entry {\n    name: string;\n    ${v1}: number;\n}\n\nexport function ${fn}(rows: Entry[], min = ${a}): Entry[] {\n    return rows\n        .filter(r => r.${v1} >= min)\n        .sort((x, y) => y.${v1} - x.${v1});\n}\n\nconst top = ${fn}([{ name: "${n1}", ${v1}: ${b} }, { name: "${n2}", ${v1}: ${a} }]);`;
      case 'rs':
        return simple
          ? `let ${v1}: i32 = ${a};\nlet mut ${v2}: i32 = ${b};\n${v2} += ${v1} * ${step};\nprintln!("${n1}: {}", ${v2});`
          : `fn ${fn}(nums: &[i32], min: i32) -> i32 {\n    nums.iter()\n        .copied()\n        .filter(|&n| n >= min)\n        .map(|n| n + ${step})\n        .sum()\n}\n\nfn main() {\n    let data = [${a}, ${b}, ${step}, ${a + b}];\n    println!("${n1}: {}", ${fn}(&data, ${a}));\n}`;
      default:
        return `const ${v1} = ${a + b};`;
    }
  }

  function sylSnippets(lang, lvl) {
    const track = CL.syl && CL.syl[lang];
    if (!track || !track.S) return [];
    const allow = { beginner: new Set(['B']), easy: new Set(['B', 'I']), medium: new Set(['I', 'A']), hard: new Set(['A', 'P', 'C']) }[lvl];
    const all = [], matched = [];
    track.S.forEach(([, d, items]) => {
      items.forEach(([, , code]) => {
        if (!code) return;
        const nLines = code.split('\n').length;
        all.push(code);
        if (allow && allow.has(d) && (lvl !== 'beginner' || nLines <= 6) && (lvl !== 'easy' || nLines <= 10)) {
          matched.push(code);
        }
      });
    });
    return matched.length ? matched : all;
  }

  /* the saved file was once an index into [cpp, py, ts, js, rs]; it is now the language key */
  const OLD_ORDER = ['cpp', 'py', 'ts', 'js', 'rs'];
  const fileIdx = () => {
    let i = FILES.findIndex(f => f.lang === CL.prefs.flang);
    if (i < 0) i = FILES.findIndex(f => f.lang === OLD_ORDER[CL.prefs.file]);
    return Math.max(0, i);
  };
  const slot = () => fileIdx() + ':' + level();
  const acad = () => CL.acad && CL.acad.on();

  /* ---------- syntax highlighting: one scanner per language family, result is a CSS class per character ---------- */
  const set = s => new Set(s.split(' '));
  const CONTROL = set('return for while if else elif switch case break continue do try catch finally throw throws raise except yield await default foreach guard defer match endif endforeach endfor');
  const C_KW = 'int char float double void long short unsigned signed struct union enum typedef static const extern sizeof NULL true false';
  const KEYWORDS = {
    c: set(C_KW + ' size_t'),
    cpp: set(C_KW + ' class public private protected explicit namespace using template typename auto bool new delete nullptr this virtual override operator inline constexpr noexcept final mutable friend'),
    java: set('public private protected static final abstract class interface enum extends implements new this super void int long short byte char float double boolean true false null import package var record instanceof synchronized volatile transient native throws'),
    cs: set('public private protected internal static readonly abstract sealed virtual override class struct interface enum namespace using new this base void int long short byte char float double decimal bool string object var true false null get set value is as in out ref params const async delegate event'),
    swift: set('let var func class struct enum protocol extension init deinit self super import true false nil static private public internal fileprivate open override final lazy weak unowned mutating inout is as in where associatedtype typealias subscript some any async await case'),
    js: set('function const let var null true false new class extends this super typeof instanceof void delete import export from as of in async static get set undefined'),
    ts: set('function const let var null true false new class extends this super typeof instanceof void delete import export from as of in async static interface type enum implements public private protected readonly abstract namespace declare keyof string number boolean any unknown never'),
    rs: set('use pub fn let mut enum struct impl self Self str usize isize f64 f32 i32 i64 u8 u32 u64 bool char const static mod crate trait where in as ref move dyn true false loop'),
    py: set('def from import with as in is not and or class lambda None True False self pass global nonlocal del assert'),
    php: set('php function class public private protected static new extends implements interface abstract final const var echo print array list isset empty unset use namespace true false null self parent this int string float bool void mixed readonly fn as instanceof'),
    sql: set('SELECT FROM WHERE AND OR NOT ORDER BY GROUP LIMIT INSERT INTO VALUES UPDATE SET DELETE CREATE TABLE ALTER DROP INNER LEFT RIGHT JOIN ON AS DESC ASC DISTINCT HAVING COUNT SUM AVG MIN MAX NULL IS IN LIKE BETWEEN PRIMARY KEY INT VARCHAR TEXT UNION')
  };
  const NAMES_FN = set('def function func fn');
  const NAMES_TYPE = set('class struct enum interface trait protocol extends implements new namespace record');

  const LC = r`//[^\n]*`, BC = r`/\*[\s\S]*?\*/`, HC = r`#[^\n]*`, DC = r`--[^\n]*`;
  const DQ = r`"(?:\\.|[^"\\\n])*"`, SQ = r`'(?:\\.|[^'\\\n])*'`, CH = r`'(?:\\.|[^'\\\n])'`, BT = r`\`(?:\\.|[^\`\\])*\``;
  const TRIPLE = r`"""[\s\S]*?"""`;
  const NUM = r`\b(?:0[xX][\da-fA-F_]+|\d[\d_]*(?:\.\d+)?(?:[eE][+-]?\d+)?)[fFlLuUdDmM]*\b`;
  const PREPROC = r`^[ \t]*#[ \t]*\w+(?:[ \t]*<[^>\n]+>|[ \t]*"[^"\n]*")?`;
  const FAMILY = {
    c:     { com: [LC, BC], str: [DQ, CH], pre: PREPROC },
    cpp:   { com: [LC, BC], str: [DQ, CH], pre: PREPROC },
    java:  { com: [LC, BC], str: [TRIPLE, DQ, CH], sig: r`@\w+` },
    cs:    { com: [LC, BC], str: [r`[$@]{1,2}"(?:\\.|""|[^"\\\n])*"`, DQ, CH] },
    swift: { com: [LC, BC], str: [TRIPLE, DQ], sig: r`@\w+|\$\d+|#\w+` },
    js:    { com: [LC, BC], str: [DQ, SQ, BT], id: r`[A-Za-z_$][\w$]*` },
    ts:    { com: [LC, BC], str: [DQ, SQ, BT], id: r`[A-Za-z_$][\w$]*`, sig: r`@\w+` },
    rs:    { com: [LC, BC], str: [DQ, CH], sig: r`#!?\[[^\]\n]*\]|'[A-Za-z_]\w*\b(?!')` },
    py:    { com: [HC], str: [r`(?:[fFrRbB]{1,2})?(?:"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')`], sig: r`@\w+` },
    php:   { com: [LC, BC, HC], str: [DQ, SQ], sig: r`<\?php|<\?=|\?>|\$\w+` },
    sql:   { com: [DC, BC], str: [SQ, DQ], ci: true }
  };
  const NEVER = '((?!x)x)';
  const SCAN = {};
  Object.keys(FAMILY).forEach(k => {
    const f = FAMILY[k];
    SCAN[k] = new RegExp([
      '(' + f.com.join('|') + ')', '(' + f.str.join('|') + ')', f.pre ? '(' + f.pre + ')' : NEVER,
      '(' + NUM + ')', f.sig ? '(' + f.sig + ')' : NEVER, '(' + (f.id || r`[A-Za-z_]\w*`) + ')', r`(\s+)`, '(.)'
    ].join('|'), 'gm');
  });

  function codeCls(text, lang) {
    const cls = new Array(text.length).fill('t-op'), kw = KEYWORDS[lang] || new Set(), fam = FAMILY[lang];
    const re = new RegExp(SCAN[lang].source, 'gm');
    let m, prev = '';
    while ((m = re.exec(text))) {
      const tok = m[0];
      let c = 't-op';
      if (m[1]) c = 't-com';
      else if (m[2]) c = 't-str';
      else if (m[3]) c = 't-pre';
      else if (m[4]) c = 't-num';
      else if (m[5]) c = tok[0] === '$' ? 't-var' : tok[0] === "'" ? 't-type' : 't-pre';
      else if (m[6]) {
        const key = fam.ci ? tok.toUpperCase() : tok;
        if (CONTROL.has(tok)) c = 't-ctl';
        else if (NAMES_FN.has(prev)) c = 't-fn';
        else if (NAMES_TYPE.has(prev)) c = 't-type';
        else if (kw.has(key)) c = 't-kw';
        else if (/^[A-Z]/.test(tok)) c = 't-type';
        else if (text[re.lastIndex] === '(') c = 't-fn';
        else c = 't-var';
        prev = tok;
      }
      if (!m[7] && !m[6]) prev = '';
      if (c !== 't-op') for (let i = m.index; i < m.index + tok.length; i++) cls[i] = c;
    }
    return cls;
  }

  function paint(cls, from, to, c) { for (let i = from; i < to; i++) cls[i] = c; }

  function htmlCls(text) {
    const cls = new Array(text.length).fill('t-op');
    const re = /(<!--[\s\S]*?-->)|(<![A-Za-z][^>]*>)|(<\/?)([A-Za-z][\w:-]*)|(\/?>)|([A-Za-z_:@][\w:.-]*)|("[^"]*"|'[^']*')|(&#?\w+;)|(=)/g;
    let m, inTag = false, raw = '', closing = false;
    while ((m = re.exec(text))) {
      const at = m.index, end = at + m[0].length;
      if (m[1]) paint(cls, at, end, 't-com');
      else if (m[2]) paint(cls, at, end, 't-pre');
      else if (m[3]) {
        paint(cls, at, at + m[3].length, 't-pun');
        paint(cls, at + m[3].length, end, 't-kw');
        inTag = true;
        closing = m[3] === '</';
        raw = !closing && /^(script|style)$/i.test(m[4]) ? m[4].toLowerCase() : '';
      } else if (m[5]) {
        if (inTag) {
          paint(cls, at, end, 't-pun');
          inTag = false;
          if (raw && m[5] === '>') {
            const stop = text.toLowerCase().indexOf('</' + raw, end), to = stop < 0 ? text.length : stop;
            const sub = highlight(text.slice(end, to), raw === 'script' ? 'js' : 'css');
            sub.forEach((c, i) => { cls[end + i] = c; });
            re.lastIndex = to;
          }
          raw = '';
        }
      } else if (inTag && m[6]) paint(cls, at, end, 't-var');
      else if (inTag && m[7]) paint(cls, at, end, 't-str');
      else if (inTag && m[9]) paint(cls, at, end, 't-pun');
      else if (m[8]) paint(cls, at, end, 't-kw');
    }
    return cls;
  }

  function cssCls(text) {
    const cls = new Array(text.length).fill('t-op');
    const re = /(\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(@[\w-]+)|(#[\w-]+)|(\.[A-Za-z_][\w-]*)|(::?[A-Za-z-]+)|(-?(?:\d+\.?\d*|\.\d+)[A-Za-z%]*)|(-{0,2}[A-Za-z_][\w-]*)|(\s+)|([\s\S])/g;
    const stack = [];
    let m, inValue = false, atRule = false, prelude = '';
    while ((m = re.exec(text))) {
      const tok = m[0], at = m.index, end = at + tok.length, decl = stack[stack.length - 1] === 'decl';
      let c = null;
      if (m[1]) c = 't-com';
      else if (m[2]) c = 't-str';
      else if (m[3]) { c = 't-pre'; if (!decl) { atRule = true; prelude += tok; } }
      else if (m[4]) c = decl ? 't-num' : 't-fn';
      else if (m[5]) c = decl ? null : 't-type';
      else if (m[6]) {
        if (decl && !inValue) { inValue = true; re.lastIndex = at + 1; }
        else c = 't-pre';
      } else if (m[7]) c = 't-num';
      else if (m[8]) {
        if (decl) c = !inValue ? 't-var' : text[end] === '(' ? 't-fn' : text[at - 1] === '!' ? 't-kw' : 't-str';
        else c = atRule ? 't-var' : 't-kw';
        if (!decl) prelude += tok;
      } else if (m[10]) {
        if (tok === '{') {
          stack.push(/^@(media|supports|keyframes|layer|container|-webkit-keyframes)/.test(prelude.trim()) ? 'nest' : 'decl');
          prelude = ''; atRule = false; inValue = false;
        } else if (tok === '}') { stack.pop(); inValue = false; prelude = ''; atRule = false; }
        else if (tok === ';') { inValue = false; atRule = false; prelude = ''; }
        else if (tok === ':' && decl && !inValue) inValue = true;
      }
      if (c) paint(cls, at, end, c);
    }
    return cls;
  }

  function highlight(text, lang) {
    if (lang === 'html') return htmlCls(text);
    if (lang === 'css') return cssCls(text);
    return SCAN[lang] ? codeCls(text, lang) : new Array(text.length).fill('t-op');
  }

  /* ---------- typing state ---------- */
  let file, text, cls, spans, lineOf, colOf, lines, status, pos, started, last, lastOk, total, good, streak, done, indented, caret, finalWpm, mapFrame;
  let customText = null, isRandomRun = false;
  const which = {}, recent = [];

  function syncRandUI() {
    const rm = randMode(), btn = $('#btnShuffle');
    if (btn) {
      btn.textContent = RAND_LABELS[rm];
      btn.classList.toggle('on', rm !== 'off');
    }
    const nextBtn = $('#btnSnippet');
    if (nextBtn) {
      if (acad()) nextBtn.textContent = rm !== 'off' ? 'Random lesson >>' : 'Next lesson >>';
      else nextBtn.textContent = rm !== 'off' ? 'Next random' : 'Next snippet';
    }
  }

  function pickRandom(scope = 'all', keepLevel = false, silent = false) {
    let f = FILES[fileIdx()];
    let lvl = level();
    if (scope === 'all') {
      const otherFiles = FILES.filter(x => x.lang !== f.lang);
      f = CL.pick(otherFiles.length ? otherFiles : FILES);
      if (!keepLevel) lvl = CL.pick(LEVEL_KEYS);
      CL.prefs.flang = f.lang;
      CL.prefs.level = lvl;
      CL.savePrefs();
    } else if (!keepLevel) {
      lvl = level();
    }
    const base = lvl === 'medium' || !LEVELS[f.lang] ? f.snippets : LEVELS[f.lang][lvl] || f.snippets;
    const pool = [...base, ...sylSnippets(f.lang, lvl)];
    for (let i = 0; i < 4; i++) pool.push(genDynamic(f.lang, lvl));
    const fresh = pool.filter(s => s !== text && !recent.includes(s));
    const chosen = CL.pick(fresh.length ? fresh : pool);
    recent.push(chosen);
    if (recent.length > 10) recent.shift();
    customText = chosen;
    isRandomRun = true;
    load();
    if (!silent) CL.toast && CL.toast(`Random // ${f.label} · ${LEVEL_NAMES[lvl]}`);
  }

  function randomize() {
    const scope = randMode() === 'lang' ? 'lang' : 'all';
    if (acad()) {
      CL.acad.random(scope);
      load();
      return;
    }
    pickRandom(scope);
  }

  const bestOf = lang => {
    const b = CL.store.get('bests', {});
    const key = 'code-' + lang + (level() === 'medium' ? '' : '-' + level());
    return b[key] || 0;
  };

  function langBar() {
    const bar = $('#langBar'), a = acad();
    const items = a ? CL.acad.langs() : FILES.map((f, i) => ({ l: f.lang, active: i === fileIdx(), best: bestOf(f.lang) }));
    bar.textContent = '';
    items.forEach(it => {
      const m = CL.lang.meta(it.l), b = CL.el('button', it.active ? 'on' : '');
      b.dataset.l = it.l;
      b.title = a ? `${m.name} // ${it.done}/${it.total} lessons cleared` : `${m.name}${it.best ? ' // best ' + it.best + ' WPM' : ''}`;
      b.setAttribute('aria-pressed', it.active ? 'true' : 'false');
      b.append(CL.lang.logo(it.l, 22), CL.el('span', '', m.name));
      b.append(CL.el('em', '', a ? `${it.done}/${it.total}` : it.best ? String(it.best) : ''));
      if (a) {
        const pg = CL.el('i', 'pg');
        pg.style.setProperty('--p', Math.round(it.done / it.total * 100) + '%');
        pg.style.setProperty('--c', m.dot);
        b.appendChild(pg);
      }
      bar.appendChild(b);
    });
    const on = bar.querySelector('.on');
    if (on) bar.scrollLeft = Math.max(0, on.offsetLeft - bar.clientWidth / 2 + on.offsetWidth / 2);
  }

  function load() {
    if (acad()) { file = CL.acad.file(); text = CL.acad.text(); customText = null; isRandomRun = false; }
    else {
      file = FILES[fileIdx()];
      if (customText !== null) {
        text = customText;
      } else {
        const list = snippetsFor(file);
        text = list[(which[slot()] || 0) % list.length];
      }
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

    langBar();
    CL.lang.tag($('#crumbs'), file.lang, [...file.path, file.name].join('  ›  '), 14);
    CL.lang.tag($('#sbLang'), file.lang, `${file.label} · ${LEVEL_NAMES[level()]}`, 14);
    if (!acad()) {
      const rm = randMode(), n = snippetsFor(file).length;
      $('#sbHint').textContent = rm !== 'off'
        ? `Esc restarts · ${RAND_LABELS[rm]}`
        : isRandomRun
          ? 'Esc restarts · randomized'
          : `Esc restarts · snippet ${((which[slot()] || 0) % n) + 1}/${n}`;
    }
    [...$('#ideLevel').children].forEach(b => b.classList.toggle('on', b.dataset.v === level()));
    $('#btnIndent').textContent = `Auto-indent: ${CL.prefs.autoIndent ? 'on' : 'off'}`;
    syncRandUI();
    update();
    CL.acad && CL.acad.sync();
  }

  function paintAt(i) {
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

  let colorCache = {}, colorSkin = '';
  function minimap() {
    const c = $('#minimap');
    const w = c.clientWidth, h = c.clientHeight;
    if (!w || !h) return;
    const dpr = (window.devicePixelRatio || 1) * (innerWidth > 768 ? (CL.prefs.zUi || 1) : 1);
    const tw = Math.round(w * dpr), th = Math.round(h * dpr);
    if (c.width !== tw || c.height !== th) { c.width = tw; c.height = th; }
    const g = c.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, w, h);
    const skin = document.documentElement.dataset.skin || '';
    if (skin !== colorSkin) { colorCache = {}; colorSkin = skin; }
    const row = Math.min(5, h / lines.length);
    g.fillStyle = 'rgba(255,255,255,0.1)';
    g.fillRect(0, (pos >= text.length ? lines.length - 1 : lineOf[pos]) * row + 4, w, row);
    for (let i = 0; i < text.length; i++) {
      if (text[i] === ' ' || text[i] === '\n') continue;
      const key = cls[i];
      if (!colorCache[key]) colorCache[key] = getComputedStyle(spans[i]).color;
      g.fillStyle = status[i] === 'no' ? '#ff6b6b' : colorCache[key];
      g.globalAlpha = i < pos ? 1 : 0.35;
      g.fillRect(6 + colOf[i] * 1.2, lineOf[i] * row + 4, 1.1, Math.max(1, row * 0.6));
    }
    g.globalAlpha = 1;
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
    const errs = status.reduce((n, s) => n + (s === 'no' ? 1 : 0), 0), e = $('#sbErr');
    e.textContent = `ERR ${errs} // ACC ${accuracy()}%`;
    e.classList.toggle('bad', errs > 0);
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
        paintAt(pos);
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
      while (n-- && text[pos] === ' ') { status[pos] = 'ok'; paintAt(pos); pos++; }
      return;
    }
    // line breaks must match: a wrong key there holds the cursor in place
    if (exp === '\n' || ch === '\n') {
      if (exp !== ch) return count(exp, ch, false);
    }
    const ok = ch === exp;
    count(exp, ch, ok);
    status[pos] = ok ? 'ok' : 'no';
    paintAt(pos);
    pos++;
    if (ch === '\n' && CL.prefs.autoIndent) {
      while (text[pos] === ' ') { status[pos] = 'auto'; paintAt(pos); pos++; indented = true; }
    }
  }

  function finish() {
    finalWpm = wpm();
    const seconds = Math.round(elapsed());
    done = true;
    if (acad()) { CL.acad.finish(finalWpm, accuracy(), seconds, nextSnippet); langBar(); return; }
    const bests = CL.store.get('bests', {});
    const id = 'code-' + file.lang + (level() === 'medium' ? '' : '-' + level());
    const isBest = finalWpm > (bests[id] || 0);
    if (isBest) { bests[id] = finalWpm; CL.store.set('bests', bests); }
    CL.saveKeys();
    const panel = $('#codeDone');
    panel.textContent = '';
    const left = status.filter(s => s === 'no').length;
    const btn = CL.el('button', 'primary', randMode() !== 'off' ? 'Next random (Enter)' : 'Next snippet (Enter)');
    btn.onclick = nextSnippet;
    const rbtn = CL.el('button', 'chip', 'Randomize');
    rbtn.onclick = randomize;
    const actions = CL.el('div', 'done-actions');
    actions.append(btn, rbtn);
    const mark = CL.lang.logo(file.lang, 48);
    mark.classList.add('done-logo');
    panel.append(
      mark,
      CL.el('b', '', `${finalWpm} WPM`),
      CL.el('div', '', `${accuracy()}% accuracy · ${seconds}s · ${left} uncorrected · ${isBest ? 'new best' : 'best ' + (bests[id] || 0)} for ${file.label} ${LEVEL_NAMES[level()]}`),
      actions
    );
    panel.hidden = false;
    langBar();
  }

  function nextSnippet() {
    const rm = randMode();
    if (acad()) {
      if (rm !== 'off') CL.acad.random(rm);
      else CL.acad.next();
      load();
      return;
    }
    if (rm !== 'off') {
      pickRandom(rm);
      return;
    }
    customText = null;
    isRandomRun = false;
    which[slot()] = ((which[slot()] || 0) + 1) % snippetsFor(file).length;
    load();
  }

  let ticker;
  return {
    init() {
      $('#langBar').onclick = e => {
        const b = e.target.closest('button');
        if (!b) return;
        if (acad()) CL.acad.jump(b.dataset.l);
        else {
          CL.prefs.flang = b.dataset.l;
          CL.savePrefs();
          if (randMode() !== 'off') pickRandom('lang', true);
          else { customText = null; isRandomRun = false; load(); }
        }
      };
      const lv = $('#ideLevel');
      Object.keys(LEVEL_NAMES).forEach(v => lv.appendChild(CL.el('button', '', LEVEL_NAMES[v])).dataset.v = v);
      lv.onclick = e => {
        const b = e.target.closest('button');
        if (!b) return;
        CL.prefs.level = b.dataset.v;
        CL.savePrefs();
        if (randMode() !== 'off') pickRandom('lang', true);
        else { customText = null; isRandomRun = false; load(); }
      };
      $('#btnShuffle').onclick = () => {
        const next = RAND_MODES[(RAND_MODES.indexOf(randMode()) + 1) % RAND_MODES.length];
        CL.prefs.codeRand = next;
        CL.savePrefs();
        syncRandUI();
        if (next !== 'off') randomize();
        else {
          customText = null;
          isRandomRun = false;
          load();
          CL.toast && CL.toast('Shuffle off // sequential order');
        }
      };
      $('#btnRand').onclick = randomize;
      $('#btnSnippet').onclick = nextSnippet;
      $('#btnIndent').onclick = () => { CL.prefs.autoIndent = !CL.prefs.autoIndent; CL.savePrefs(); load(); };
      syncRandUI();
    },
    enter() {
      clearInterval(ticker);
      if (!acad() && randMode() !== 'off' && customText === null) pickRandom(randMode(), false, true);
      else load();
      ticker = setInterval(() => { if (started && !done && !document.hidden) statusLive(); }, 300);
    },
    leave() { clearInterval(ticker); ticker = null; },
    key(k, mod) {
      if (k === 'Escape') return load();
      if (done) { if (k === 'Enter' || (k === 'Tab' && acad())) nextSnippet(); return; }
      if (acad() && pos >= text.length && k !== 'Backspace') {
        if (status.includes('no')) CL.toast('Uncorrected errors // Backspace to fix');
        return;
      }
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
    resize() {
      if (acad() && CL.acad && CL.acad.layout) CL.acad.layout();
      update();
    },
    reload: load,
    randomize,
    highlight,
    live() { return { wpm: wpm(), acc: accuracy(), third: streak, label: 'streak' }; }
  };
})();
