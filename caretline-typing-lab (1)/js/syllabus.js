/* Syllabus data: CL.syl[lang].S = [[section, difficulty, [[title, intel, code, out, preview]...], default preview]...] */
(() => {
const r = String.raw;
CL.syl = {
    html: { label: 'HTML', ext: 'html', dot: '#e8683a', S: [['HTML Tutorial', 'B', [
      ['Document Structure', 'Every page opens with `<!DOCTYPE html>`. `<html>` wraps the page and `<body>` holds what users see.', r`<!DOCTYPE html>
<html>
<body>
    <p>Hello World!</p>
</body>
</html>`],
      ['Headings & Paragraphs', 'Use `<h1>` to `<h6>` for titles, largest first. `<p>` is one paragraph of text.', r`<h1>Main Title</h1>
<h2>Sub Title</h2>
<p>This is a paragraph.</p>`],
      ['Links & Images', '`href` is where a link goes. `src` is the image file and `alt` is its fallback text.', r`<a href="about.html">About us</a>
<img src="logo.png" alt="Logo" width="80">`],
      ['Lists', '`<ul>` makes bullets, `<ol>` numbers them, and each item lives in an `<li>`.', r`<ul>
    <li>Coffee</li>
    <li>Tea</li>
</ul>
<ol>
    <li>Wake up</li>
    <li>Type fast</li>
</ol>`],
      ['Tables', '`<tr>` is a row, `<th>` a header cell and `<td>` a data cell.', r`<table border="1">
    <tr><th>Name</th><th>WPM</th></tr>
    <tr><td>Ada</td><td>82</td></tr>
</table>`],
      ['Forms & Inputs', '`<form>` collects data. `<input type="...">` picks the kind of field.', r`<form>
    <label>Name:</label>
    <input type="text" name="name">
    <input type="submit" value="Send">
</form>`]]]] },
    css: { label: 'CSS', ext: 'css', dot: '#4c9df3', S: [['CSS Tutorial', 'B', [
      ['Selectors & Colors', 'A selector picks elements, then `{ property: value; }` styles them.', r`h1 {
    color: tomato;
}

p {
    background-color: lightblue;
}`, '', '<h1>Hello CSS</h1><p>Styled paragraph</p>'],
      ['Box Model', 'Every box has `margin` outside, `border` around and `padding` inside.', r`.box {
    margin: 10px;
    padding: 20px;
    border: 2px solid navy;
}`, '', '<div class="box">Box model</div>'],
      ['Typography & Display', '`font-size` and `text-align` shape text. `display: block` stacks an element on its own line.', r`p {
    font-family: Arial;
    font-size: 18px;
    text-align: center;
}
span {
    display: block;
}`, '', '<p>Centered text</p><span>Block span</span><span>Another block</span>'],
      ['Flexbox Layout', '`display: flex` lines children up in a row. `justify-content` spreads them out.', r`.row {
    display: flex;
    justify-content: space-between;
}`, '', '<div class="row"><b>A</b><b>B</b><b>C</b></div>'],
      ['CSS Grid', '`display: grid` builds rows and columns. `1fr` is one equal share of space.', r`.grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
}`, '', '<div class="grid"><div>1</div><div>2</div><div>3</div><div>4</div></div>'],
      ['Hover Transitions', '`:hover` applies when the pointer is over an element. `transition` smooths the change.', r`button {
    background: gray;
    transition: 0.3s;
}
button:hover {
    background: green;
}`, '', '<button>Hover me</button>']]]] },
    js: { label: 'JavaScript', ext: 'js', dot: '#e8d44d', S: [['JavaScript Tutorial', 'B', [
      ['Variables & Types', '`let` can change, `const` cannot. Values are strings, numbers or booleans.', r`let age = 25;
const name = "Ada";
let isTyping = true;
console.log(name, age, isTyping);`, 'Ada 25 true'],
      ['Functions & Arrows', '`function` names a reusable block. `=>` is the short arrow form.', r`function add(a, b) {
    return a + b;
}
const double = n => n * 2;
console.log(add(2, 3), double(4));`, '5 8'],
      ['Conditionals', '`if` runs a block when its test is true. `else if` and `else` cover the rest.', r`const score = 72;
if (score >= 90) {
    console.log("A");
} else if (score >= 70) {
    console.log("B");
} else {
    console.log("C");
}`, 'B'],
      ['Loops', '`for` repeats a fixed number of times. `while` repeats as long as its test is true.', r`for (let i = 1; i <= 3; i++) {
    console.log("Round " + i);
}
let n = 0;
while (n < 2) {
    n++;
}
console.log(n);`, 'Round 1\nRound 2\nRound 3\n2'],
      ['Array Methods', '`.map()` transforms every item. `.filter()` keeps the items that pass a test.', r`const nums = [1, 2, 3, 4];
const sq = nums.map(n => n * n);
const even = nums.filter(n => n % 2 === 0);
console.log(sq, even);`, '[ 1, 4, 9, 16 ] [ 2, 4 ]'],
      ['DOM Manipulation', '`document.querySelector()` finds an element. Then change its `textContent` or `style`.', r`const title = document.querySelector("h1");
title.textContent = "Hello DOM";
title.style.color = "tomato";`, '', '<h1 style="color:tomato">Hello DOM</h1>']]]] },
    sql: { label: 'SQL', ext: 'sql', dot: '#d9a441', S: [['SQL Tutorial', 'B', [
      ['SELECT & FROM', '`SELECT` names the columns. `FROM` names the table.', r`SELECT name, country
FROM customers;`, r`name  | country
------+--------
Ada   | UK
Linus | Finland
Grace | USA
Alan  | UK`],
      ['WHERE Filtering', '`WHERE` filters rows. Combine tests with `AND`, `OR` and operators like `>`.', r`SELECT name FROM customers
WHERE country = 'UK' AND age > 30;`, r`name
-----
Ada
Alan`],
      ['ORDER BY & LIMIT', '`ORDER BY` sorts rows, `DESC` reverses. `LIMIT` caps how many come back.', r`SELECT name, age FROM customers
ORDER BY age DESC
LIMIT 2;`, r`name | age
-----+----
Alan | 41
Ada  | 36`],
      ['INSERT INTO', '`INSERT INTO` adds a row. `VALUES` lines up with the column list.', r`INSERT INTO customers (name, country, age)
VALUES ('Zoe', 'USA', 24);`, '1 row inserted.'],
      ['UPDATE & DELETE', '`UPDATE ... SET` edits rows and `DELETE FROM` removes them. Always add `WHERE`.', r`UPDATE customers SET age = 37
WHERE name = 'Ada';
DELETE FROM customers
WHERE name = 'Linus';`, '1 row updated.\n1 row deleted.'],
      ['INNER JOIN & GROUP BY', '`INNER JOIN` matches rows across tables. `GROUP BY` collapses them so `COUNT(*)` can tally.', r`SELECT c.country, COUNT(*) AS total
FROM customers c
INNER JOIN orders o ON o.cid = c.id
GROUP BY c.country;`, r`country | total
--------+------
UK      | 3
USA     | 1`]]]] },
    py: { label: 'Python', ext: 'py', dot: '#f0c94d', S: [['Python Tutorial', 'B', [
      ['Print & Variables', '`print()` shows output. A variable is created the moment you use `=`.', r`name = "Ada"
age = 36
print("Hello", name)
print(age + 1)`, 'Hello Ada\n37'],
      ['Lists & Dictionaries', '`[ ]` makes a list. `{ "key": value }` makes a dictionary.', r`fruits = ["apple", "kiwi"]
fruits.append("plum")
user = {"name": "Ada", "wpm": 82}
print(fruits[0], user["wpm"], len(fruits))`, 'apple 82 3'],
      ['if / elif / else', 'Python uses a `:` and 4-space indentation instead of braces.', r`score = 72
if score >= 90:
    print("A")
elif score >= 70:
    print("B")
else:
    print("C")`, 'B'],
      ['for & while Loops', '`for` walks through a sequence. `while` repeats until its test fails.', r`for i in range(3):
    print("Round", i)
n = 0
while n < 2:
    n += 1
print(n)`, 'Round 0\nRound 1\nRound 2\n2'],
      ['Functions (def)', '`def` defines a function. `return` hands a value back.', r`def greet(name, punct="!"):
    return "Hi " + name + punct

print(greet("Ada"))`, 'Hi Ada!'],
      ['List Comprehensions', '`[expr for x in list if test]` builds a new list in one line.', r`nums = [1, 2, 3, 4, 5]
squares = [n * n for n in nums]
evens = [n for n in nums if n % 2 == 0]
print(squares, evens)`, '[1, 4, 9, 16, 25] [2, 4]']]]] },
    php: { label: 'PHP', ext: 'php', dot: '#8a7ff0', S: [['PHP Tutorial', 'B', [
      ['PHP Tags & echo', 'PHP code lives between `<?php` and `?>`. `echo` prints text.', r`<?php
echo "Hello World!";
?>`, 'Hello World!'],
      ['Variables & Concat', 'Every variable starts with `$`. The `.` operator joins strings.', r`<?php
$name = "Ada";
$age = 36;
echo "Name: " . $name . ", age " . $age;
?>`, 'Name: Ada, age 36'],
      ['Arrays', '`[ ]` makes an array. Use `=>` to pair a key with a value.', r`<?php
$langs = ["PHP", "SQL"];
$user = ["name" => "Ada", "wpm" => 82];
echo $langs[0] . " " . $user["wpm"];
?>`, 'PHP 82'],
      ['Conditionals', '`if`, `elseif` and `else` pick one branch. Tests go inside `( )`.', r`<?php
$hour = 14;
if ($hour < 12) {
    echo "Morning";
} elseif ($hour < 18) {
    echo "Afternoon";
} else {
    echo "Evening";
}
?>`, 'Afternoon'],
      ['foreach Loops', '`foreach ($list as $item)` visits every element of an array.', r`<?php
$colors = ["red", "green", "blue"];
foreach ($colors as $c) {
    echo $c . "\n";
}
?>`, 'red\ngreen\nblue'],
      ['Functions', '`function` defines a block you can call by name and `return` a value from.', r`<?php
function square($n) {
    return $n * $n;
}
echo square(7);
?>`, '49']]]] },
    c: { label: 'C', ext: 'c', dot: '#6c8ebf', S: [['C Tutorial', 'B', [
      ['include & main()', '`#include <stdio.h>` loads printing. Every program starts at `main()`.', r`#include <stdio.h>

int main() {
    printf("Hello World!");
    return 0;
}`, 'Hello World!'],
      ['Variables & printf', '`%d` prints an int, `%s` a string and `%c` a char.', r`#include <stdio.h>

int main() {
    int age = 20;
    char name[] = "Ada";
    printf("%s is %d", name, age);
    return 0;
}`, 'Ada is 20'],
      ['scanf Input', '`scanf` reads input. The `&` hands it the address to store into.', r`#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    printf("Double: %d", n * 2);
    return 0;
}`, '7          <- keyboard input\nDouble: 14'],
      ['if / else & switch', '`if` and `else` choose by condition. `switch` jumps to a matching `case`.', r`#include <stdio.h>

int main() {
    int day = 2;
    if (day > 5) printf("Weekend\n");
    else printf("Weekday\n");
    switch (day) {
        case 2: printf("Tuesday"); break;
    }
    return 0;
}`, 'Weekday\nTuesday'],
      ['for Loops', 'A `for` header holds start, test and step: `for (init; test; step)`.', r`#include <stdio.h>

int main() {
    for (int i = 1; i <= 3; i++) {
        printf("%d ", i);
    }
    return 0;
}`, '1 2 3 '],
      ['Pointers Basics', '`&x` is the address of `x`. `*p` reads the value stored at pointer `p`.', r`#include <stdio.h>

int main() {
    int x = 10;
    int *p = &x;
    printf("%d %d", x, *p);
    return 0;
}`, '10 10']]]] },
    cpp: { label: 'C++', ext: 'cpp', dot: '#4c9df3', S: [['C++ Tutorial', 'B', [
      ['iostream & cout', '`#include <iostream>` unlocks `std::cout`. `<<` pushes values into the stream.', r`#include <iostream>

int main() {
    std::cout << "Hello World!" << std::endl;
    return 0;
}`, 'Hello World!'],
      ['Variables & cin', '`std::cin >> x` reads input into `x`. The arrows point the way the data flows.', r`#include <iostream>

int main() {
    int age;
    std::cin >> age;
    std::cout << "Age: " << age;
    return 0;
}`, '25          <- keyboard input\nAge: 25'],
      ['Conditionals & Loops', 'Put an `if` inside a `for` to filter each pass. `%` gives the remainder.', r`#include <iostream>

int main() {
    for (int i = 0; i < 6; i++) {
        if (i % 2 == 0) std::cout << i << " ";
    }
    return 0;
}`, '0 2 4 '],
      ['Functions', 'A function states its return type first: `int add(int a, int b)`.', r`#include <iostream>

int add(int a, int b) {
    return a + b;
}

int main() {
    std::cout << add(3, 4);
    return 0;
}`, '7'],
      ['std::vector', '`std::vector<int>` is a resizable array. `push_back` appends and `size()` counts.', r`#include <iostream>
#include <vector>

int main() {
    std::vector<int> v = {3, 1, 2};
    v.push_back(9);
    std::cout << v.size() << " " << v[3];
    return 0;
}`, '4 9'],
      ['Classes & Objects', 'A `class` bundles data and functions. `public:` opens members to the outside.', r`#include <iostream>

class Car {
public:
    int speed = 90;
    void honk() { std::cout << "Beep!"; }
};

int main() {
    Car c;
    c.honk();
    std::cout << " " << c.speed;
    return 0;
}`, 'Beep! 90']]]] }
};
/* compact rows: title ¦ intel (~token~ highlights) ¦ code ¦ output ¦ preview, with ¶ as line break */
const rows = t => t.trim().split('\n').map(l => { const f = l.split(' ¦ ').map(x => x.replace(/¶/g, '\n')); f[1] = (f[1] || '').replace(/~/g, '`'); return f; });
const more = (l, t) => CL.syl[l].S[0][2].push(...(Array.isArray(t) ? t : rows(t)));
const sec = (l, name, d, t, view) => CL.syl[l].S.push([name, d, rows(t), view]);

/* ---- HTML ---- */
more('html', r`
Elements ¦ An element is a start tag, content and an end tag: ~<p>text</p>~. ¦ <h1>Title</h1>¶<p>Hello</p>¶<br>
Attributes ¦ Attributes sit in the start tag as ~name="value"~. ¦ <p style="color:red" title="Tip">Red text</p>¶<a href="home.html" target="_blank">Home</a>
Text Formatting ¦ ~<b>~ is bold, ~<i>~ italic and ~<mark>~ highlights. ¦ <b>Bold</b> <i>Italic</i>¶<mark>Marked</mark> <small>Small</small>
Block & Inline ¦ ~<div>~ is a block box. ~<span>~ stays inline. ¦ <div>Block element</div>¶<span>Inline</span> <span>text</span>
Classes & ID ¦ ~class~ groups elements. ~id~ names exactly one. ¦ <p class="note">Note</p>¶<p id="intro">Intro</p>
Iframes ¦ ~<iframe>~ embeds another page inside this one. ¦ <iframe src="page.html" width="200" height="100"></iframe>
Head & Meta ¦ ~<head>~ holds metadata such as ~<title>~ and ~<meta>~. ¦ <head>¶    <meta charset="UTF-8">¶    <title>My Page</title>¶</head>
Semantic HTML ¦ Tags like ~<header>~, ~<nav>~ and ~<main>~ describe their purpose. ¦ <header>Top</header>¶<nav>Menu</nav>¶<main>Content</main>¶<footer>End</footer>`);
sec('html', 'HTML Forms', 'I', r`
Form Elements ¦ ~<select>~ with ~<option>~ makes a dropdown. ~<textarea>~ takes long text. ¦ <select name="car">¶    <option>Volvo</option>¶    <option>Audi</option>¶</select>¶<textarea rows="2"></textarea>
Input Types ¦ The ~type~ attribute picks the control. ¦ <input type="email">¶<input type="number">¶<input type="checkbox">¶<input type="date">
Input Attributes ¦ ~placeholder~ hints at the value. ~required~ forces one. ¦ <input type="text" placeholder="Name" required>¶<input type="number" min="1" max="5" value="3">`);
sec('html', 'HTML Graphics & Media', 'I', r`
SVG ¦ ~<svg>~ draws vector shapes right in the page. ¦ <svg width="100" height="100">¶    <circle cx="50" cy="50" r="40" fill="tomato" />¶</svg>
Video ¦ ~<video>~ plays a file. ~controls~ adds the buttons. ¦ <video width="240" controls>¶    <source src="clip.mp4" type="video/mp4">¶</video>
Audio ¦ ~<audio>~ works like video, without a picture. ¦ <audio controls>¶    <source src="song.mp3" type="audio/mpeg">¶</audio>`);
sec('html', 'HTML APIs & References', 'R', r`
Entities ¦ Entities such as ~&lt;~ print reserved symbols. ¦ <p>5 &lt; 8 &amp; 9 &gt; 2</p>¶<p>&copy; 2026</p>
Responsive Viewport ¦ The viewport meta tag makes pages fit phones. ¦ <meta name="viewport" content="width=device-width, initial-scale=1.0">`);
sec('html', 'HTML Challenges', 'C', r`
Challenge: Profile Page ¦ Combine headings, images and lists into one page. ¦ <body>¶    <h1>Ada Lovelace</h1>¶    <img src="ada.png" alt="Ada">¶    <p>First programmer.</p>¶    <ul>¶        <li>Math</li>¶        <li>Code</li>¶    </ul>¶</body>`);

/* ---- CSS ---- */
const V1 = '<h1>Heading</h1><p>A paragraph with a <a href="#">link</a>.</p><div class="box">Box</div><ul><li>One</li><li>Two</li></ul><button>Button</button>';
CL.syl.css.S[0][3] = V1;
more('css', r`
Introduction ¦ CSS styles HTML. A rule is a ~selector~ plus ~{ declarations }~. ¦ body {¶    background: black;¶    color: white;¶}
Syntax ¦ Each declaration is ~property: value;~. ¦ p {¶    color: red;¶    font-size: 20px;¶}
Comments ¦ Comments sit between ~/*~ and ~*/~ and are ignored. ¦ /* page title */¶h1 {¶    color: teal;¶}
Backgrounds ¦ ~background-color~ fills the box behind the content. ¦ .box {¶    background-color: gold;¶    padding: 20px;¶}
Borders ¦ ~border~ takes width, style and color. ¦ .box {¶    border: 3px dashed red;¶    border-radius: 6px;¶}
Margins ¦ ~margin: 20px auto~ adds outside space and centers a fixed-width box. ¦ .box {¶    margin: 20px auto;¶    width: 120px;¶}
Padding ¦ Two values mean vertical then horizontal. ¦ .box {¶    padding: 10px 30px;¶    background: pink;¶}
Height & Width ¦ Percent sizes follow the parent box. ¦ .box {¶    width: 50%;¶    height: 60px;¶    background: skyblue;¶}
Outline ¦ ~outline~ draws outside the border and takes no space. ¦ button {¶    outline: 2px solid blue;¶    outline-offset: 4px;¶}
Text ¦ ~text-transform~ and ~letter-spacing~ restyle letters. ¦ h1 {¶    text-transform: uppercase;¶    letter-spacing: 3px;¶    text-decoration: underline;¶}
Fonts ¦ List fallbacks after ~font-family~. ¦ p {¶    font-family: Georgia, serif;¶    font-weight: bold;¶    font-style: italic;¶}
Links ¦ Style link states with ~:hover~. ¦ a {¶    color: green;¶    text-decoration: none;¶}¶a:hover {¶    color: red;¶}
Lists ¦ ~list-style-type~ picks the marker. ¦ ul {¶    list-style-type: square;¶    padding-left: 30px;¶}
Tables ¦ ~border-collapse: collapse~ merges cell borders. ¦ table {¶    border-collapse: collapse;¶}¶td, th {¶    border: 1px solid gray;¶    padding: 6px;¶}¶¶<table><tr><th>Name</th><th>WPM</th></tr><tr><td>Ada</td><td>82</td></tr></table>
Max-width ¦ ~max-width~ caps a box but lets it shrink. ¦ .box {¶    max-width: 200px;¶    margin: 0 auto;¶}
Position ¦ ~relative~ shifts a box from its normal spot. ¦ .box {¶    position: relative;¶    top: 10px;¶    left: 20px;¶}
Z-index ¦ A higher ~z-index~ stacks on top. ¦ .box {¶    position: relative;¶    z-index: 5;¶    background: orange;¶}
Overflow ¦ ~overflow: auto~ adds scrollbars when content spills. ¦ .box {¶    width: 80px;¶    height: 30px;¶    overflow: auto;¶}
Float ¦ ~float~ pushes a box to one side. ¦ .box {¶    float: right;¶    width: 80px;¶}
Combinators ¦ ~>~ selects children and ~+~ the next sibling. ¦ ul > li {¶    color: red;¶}¶h1 + p {¶    color: blue;¶}
Pseudo-classes ¦ ~:first-child~ and ~:hover~ select by state or position. ¦ li:first-child {¶    color: red;¶}¶button:hover {¶    background: lime;¶}
Pseudo-elements ¦ ~::after~ adds generated content. ¦ p::first-line {¶    color: blue;¶}¶h1::after {¶    content: "!";¶}
Opacity ¦ ~opacity~ runs from 0 (clear) to 1 (solid). ¦ .box {¶    background: gold;¶    opacity: 0.5;¶}
Navigation Bars ¦ A flex list with no markers makes a nav bar. ¦ ul {¶    display: flex;¶    gap: 16px;¶    list-style: none;¶    background: #333;¶    color: white;¶}
Dropdowns ¦ Hide the menu, then reveal it on ~:hover~. ¦ .menu {¶    display: none;¶}¶.drop:hover .menu {¶    display: block;¶}¶¶<div class="drop">Menu<div class="menu">Item</div></div>
Attribute Selectors ¦ ~[attr="value"]~ matches by attribute. ¦ input[type="text"] {¶    border: 2px solid blue;¶}¶¶<input type="text" value="Ada"><input type="number">
Forms ¦ Size inputs with ~width~, ~padding~ and ~border~. ¦ input {¶    width: 100%;¶    padding: 8px;¶    border: 1px solid gray;¶}¶¶<input type="text" value="Ada">
Units ¦ ~rem~ follows the root size and ~vw~ the viewport width. ¦ h1 {¶    font-size: 2rem;¶}¶p {¶    width: 50vw;¶    font-size: 1.2em;¶}
Specificity ¦ An ~#id~ beats a ~.class~, which beats a tag. ¦ p {¶    color: blue;¶}¶.note {¶    color: green;¶}¶#top {¶    color: red;¶}¶¶<p>a</p><p class="note">b</p><p class="note" id="top">c</p>
!important ¦ ~!important~ overrides normal specificity. ¦ p {¶    color: blue !important;¶}¶#top {¶    color: red;¶}¶¶<p id="top">Still blue</p>
Math Functions ¦ ~calc()~ mixes units. ~min()~ picks the smaller value. ¦ .box {¶    width: calc(100% - 40px);¶    height: min(80px, 20vh);¶}
Website Layout ¦ Stack ~header~, ~main~ and ~footer~ blocks. ¦ body {¶    margin: 0;¶}¶header {¶    background: #333;¶    color: white;¶}¶main {¶    padding: 16px;¶}¶¶<header>Header</header><main>Main</main>`);
sec('css', 'CSS Advanced', 'A', r`
Rounded Corners ¦ ~border-radius~ rounds the corners. ¦ .box {¶    border-radius: 20px;¶    background: coral;¶}
Gradients ¦ ~linear-gradient()~ blends colors along a direction. ¦ .box {¶    background: linear-gradient(to right, red, blue);¶    height: 50px;¶}
Shadows ¦ ~box-shadow~ takes x, y, blur and color. ¦ .box {¶    box-shadow: 4px 4px 8px gray;¶}¶h1 {¶    text-shadow: 2px 2px red;¶}
2D Transforms ¦ ~transform~ can chain ~rotate()~ and ~scale()~. ¦ .box {¶    transform: rotate(10deg) scale(1.2);¶}
Animations ¦ ~@keyframes~ defines the steps. ~animation~ plays them. ¦ .box {¶    animation: slide 2s infinite;¶}¶@keyframes slide {¶    from { margin-left: 0; }¶    to { margin-left: 100px; }¶}
Tooltips ¦ Show ~::after~ content on hover. ¦ .tip:hover::after {¶    content: " Hint";¶    background: black;¶    color: white;¶}¶¶<span class="tip">Hover me</span>
Image Filters ¦ ~filter~ applies effects such as ~grayscale()~. ¦ div {¶    filter: grayscale(100%);¶    background: tomato;¶}
object-fit ¦ ~object-fit: cover~ crops an image to fill its box. ¦ img {¶    width: 100px;¶    height: 60px;¶    object-fit: cover;¶}
Buttons ¦ Pad, round and color a ~button~. ¦ button {¶    padding: 10px 24px;¶    border: none;¶    border-radius: 4px;¶    background: green;¶    color: white;¶}
Multiple Columns ¦ ~column-count~ splits text into columns. ¦ .box {¶    column-count: 2;¶    column-gap: 20px;¶}
CSS Variables ¦ Declare ~--name~ on ~:root~ and read it with ~var()~. ¦ :root {¶    --main: tomato;¶}¶h1 {¶    color: var(--main);¶}
@property ¦ ~@property~ gives a custom property a type and default. ¦ @property --angle {¶    syntax: "<angle>";¶    inherits: false;¶    initial-value: 0deg;¶}
Box Sizing ¦ ~border-box~ counts padding inside the width. ¦ .box {¶    box-sizing: border-box;¶    width: 100%;¶    padding: 20px;¶}
Media Queries ¦ ~@media~ applies rules only when its test passes. ¦ @media (max-width: 600px) {¶    h1 {¶        font-size: 16px;¶    }¶}`, V1);
sec('css', 'CSS Flexbox, Grid & Responsive', 'I', r`
Flex Container ¦ ~flex-direction~, ~flex-wrap~ and ~gap~ shape the row. ¦ .row {¶    display: flex;¶    flex-wrap: wrap;¶    gap: 10px;¶}
Flex Items ¦ ~flex: 1~ lets each item share the space equally. ¦ .row div {¶    flex: 1;¶    align-self: center;¶}
Responsive Flex ¦ Switch to a column on small screens. ¦ @media (max-width: 600px) {¶    .row {¶        flex-direction: column;¶    }¶}
Grid Container ¦ ~repeat(3, 1fr)~ makes three equal columns. ¦ .grid {¶    display: grid;¶    grid-template-columns: repeat(3, 1fr);¶    gap: 8px;¶}
Grid Items ¦ ~grid-column: 1 / 3~ spans two columns. ¦ .a {¶    grid-column: 1 / 3;¶}
12-Column Layout ¦ Each column is a share of 12, like ~25%~ for 3. ¦ .col-6 {¶    width: 50%;¶    float: left;¶}¶.col-3 {¶    width: 25%;¶    float: left;¶}
@supports ¦ ~@supports~ tests for a feature first. ¦ @supports (display: grid) {¶    .grid {¶        display: grid;¶    }¶}
Responsive Images ¦ ~max-width: 100%~ keeps images inside their box. ¦ img {¶    max-width: 100%;¶    height: auto;¶}
SASS Basics ¦ SASS adds ~$variables~ and nesting. ¦ $main: tomato;¶.nav {¶    a {¶        color: $main;¶    }¶}`, '<div class="row grid"><div class="a">1</div><div>2</div><div>3</div></div>');
sec('css', 'CSS Projects', 'P', r`
Project I: Profile Card ¦ Build a bordered card with a title. ¦ .card {¶    width: 240px;¶    padding: 16px;¶    border: 1px solid gray;¶    border-radius: 8px;¶}¶.card h2 {¶    color: navy;¶}¶¶¶<div class="card"><h2>Ada</h2><p>Programmer</p></div>
Project II: Navbar ¦ Flex links with a hover state. ¦ .nav {¶    display: flex;¶    background: #222;¶}¶.nav a {¶    color: white;¶    padding: 10px;¶    text-decoration: none;¶}¶.nav a:hover {¶    background: #555;¶}¶¶¶<div class="nav"><a href="#">Home</a><a href="#">News</a><a href="#">About</a></div>
Project III: Pill Buttons ¦ Round, padded and animated buttons. ¦ .pill {¶    padding: 8px 20px;¶    border: 0;¶    border-radius: 999px;¶    background: teal;¶    color: white;¶    transition: 0.3s;¶}¶.pill:hover {¶    background: coral;¶}¶¶¶<button class="pill">Save</button> <button class="pill">Share</button>
Project IV: Styled List ¦ Turn a list into a striped menu. ¦ ul {¶    list-style: none;¶    padding: 0;¶    width: 160px;¶}¶li {¶    padding: 8px;¶    border-bottom: 1px solid #ccc;¶}¶li:nth-child(even) {¶    background: #eee;¶}¶¶¶<ul><li>Inbox</li><li>Sent</li><li>Drafts</li></ul>
Project V: Pricing Table ¦ A centered, shadowed price box. ¦ .price {¶    width: 180px;¶    margin: 0 auto;¶    padding: 20px;¶    text-align: center;¶    box-shadow: 0 2px 10px gray;¶}¶.price b {¶    font-size: 32px;¶    color: green;¶}¶¶¶<div class="price">Pro<br><b>$9</b><br>per month</div>
Project VI: Hover Overlay ¦ Reveal a caption on hover. ¦ .pic {¶    position: relative;¶    width: 200px;¶    height: 100px;¶    background: slateblue;¶}¶.pic span {¶    position: absolute;¶    inset: 0;¶    background: rgba(0, 0, 0, 0.6);¶    color: white;¶    opacity: 0;¶}¶.pic:hover span {¶    opacity: 1;¶}¶¶¶<div class="pic"><span>Caption</span></div>
Project VII: Login Form ¦ A stacked form with full-width fields. ¦ form {¶    width: 220px;¶    display: grid;¶    gap: 8px;¶}¶input {¶    padding: 8px;¶    border: 1px solid gray;¶}¶button {¶    padding: 8px;¶    background: navy;¶    color: white;¶}¶¶¶<form><input placeholder="User"><input type="password" placeholder="Pass"><button>Login</button></form>
Project VIII: Responsive Card Grid ¦ Auto-fit columns that wrap on small screens. ¦ .cards {¶    display: grid;¶    grid-template-columns: repeat(auto-fit, minmax(90px, 1fr));¶    gap: 10px;¶}¶.cards div {¶    padding: 20px;¶    background: #ddd;¶    border-radius: 6px;¶}¶@media (max-width: 400px) {¶    .cards {¶        gap: 4px;¶    }¶}¶¶¶<div class="cards"><div>1</div><div>2</div><div>3</div><div>4</div></div>`);
sec('css', 'CSS References', 'R', r`
Selectors Sheet ¦ The core selector forms. ¦ * { margin: 0; }¶.class { color: red; }¶#id { color: blue; }¶div p { color: green; }¶a:hover { color: pink; }
At-rules Sheet ¦ The at-rules you will meet most. ¦ @media (min-width: 600px) { }¶@keyframes spin { }¶@font-face { }¶@import "theme.css";
Functions Sheet ¦ Common CSS functions. ¦ calc(10px + 5px)¶var(--main)¶rgb(255, 0, 0)¶min(10px, 5vw)¶clamp(1rem, 2vw, 3rem)
Units Sheet ¦ Absolute and relative units. ¦ 10px 2em 1.5rem¶50% 100vh 50vw
Color Values Sheet ¦ Four ways to write red. ¦ color: red;¶color: #ff0000;¶color: rgb(255, 0, 0);¶color: hsl(0, 100%, 50%);`);

/* ---- JavaScript ---- */
more('js', r`
Operators ¦ ~%~ is the remainder and ~**~ is the power. ¦ let a = 10;¶let b = 3;¶console.log(a + b, a % b, a ** 2);¶13 1 100
Objects ¦ An object stores ~key: value~ pairs. ¦ const car = { brand: "Volvo", year: 2020 };¶car.year = 2024;¶console.log(car.brand, car["year"]);¶Volvo 2024
Strings ¦ Strings have ~.length~ and methods like ~.slice()~. ¦ const s = "Typing Lab";¶console.log(s.length, s.toUpperCase(), s.slice(0, 6));¶10 TYPING LAB Typing
Math ¦ The ~Math~ object rounds and compares. ¦ console.log(Math.max(3, 9), Math.round(2.6), Math.floor(4.9));¶9 3 4
Sets & Maps ¦ A ~Set~ keeps unique values. A ~Map~ holds key-value pairs. ¦ const set = new Set([1, 2, 2, 3]);¶const map = new Map([["a", 1]]);¶console.log(set.size, map.get("a"));¶3 1
Classes ¦ A ~class~ needs a ~constructor~ and can have methods. ¦ class Dog {¶    constructor(name) {¶        this.name = name;¶    }¶    bark() {¶        return this.name + " woofs";¶    }¶}¶console.log(new Dog("Rex").bark());¶Rex woofs
JSON ¦ ~JSON.parse~ reads text into an object. ~JSON.stringify~ goes back. ¦ const text = '{"name":"Ada","wpm":82}';¶const obj = JSON.parse(text);¶console.log(obj.wpm, JSON.stringify(obj));¶82 {"name":"Ada","wpm":82}
Errors ¦ ~try~ runs risky code and ~catch~ handles the failure. ¦ try {¶    JSON.parse("{bad");¶} catch (err) {¶    console.log("Caught");¶}¶Caught`);
CL.syl.js.S[0][2].slice(-8).forEach(it => { const p = it[2].split('\n'), n = it[0] === 'Classes' ? 1 : 1; it[3] = p.slice(-n).join('\n'); it[2] = p.slice(0, -n).join('\n'); });
sec('js', 'JS Async', 'A', r`
Callbacks ¦ ~setTimeout~ runs a function later. ¦ setTimeout(() => {¶    console.log("later");¶}, 1000);¶console.log("now");¶now¶later
Promises ¦ A ~Promise~ delivers a value that ~.then()~ receives. ¦ const p = new Promise(resolve => resolve(42));¶p.then(v => console.log(v));¶42
async / await ¦ ~await~ pauses an ~async~ function until the promise settles. ¦ async function load() {¶    const v = await Promise.resolve(7);¶    console.log(v);¶}¶load();¶7`);
CL.syl.js.S[1][2].forEach(it => { const p = it[2].split('\n'), n = it[0] === 'Callbacks' ? 2 : 1; it[3] = p.slice(-n).join('\n'); it[2] = p.slice(0, -n).join('\n'); });
sec('js', 'JS HTML DOM & BOM', 'I', r`
Events ¦ ~addEventListener~ runs code when something happens. ¦ const btn = document.querySelector("button");¶btn.addEventListener("click", () => {¶    btn.textContent = "Clicked";¶});¶ ¦  ¦ <button>Clicked</button>
Create Elements ¦ ~createElement~ builds a node and ~append~ adds it. ¦ const li = document.createElement("li");¶li.textContent = "New";¶document.querySelector("ul").append(li);¶ ¦  ¦ <ul><li>One</li><li>New</li></ul>`);
CL.syl.js.S[2][2].forEach(it => { const p = it[2].split('\n'); it[2] = p.slice(0, -1).join('\n'); it[3] = ''; });
sec('js', 'JS Projects & Code Challenges', 'C', r`
Challenge: FizzBuzz ¦ Print Fizz for 3, Buzz for 5 and the number otherwise. ¦ for (let i = 1; i <= 5; i++) {¶    if (i % 15 === 0) console.log("FizzBuzz");¶    else if (i % 5 === 0) console.log("Buzz");¶    else if (i % 3 === 0) console.log("Fizz");¶    else console.log(i);¶}¶1¶2¶Fizz¶4¶Buzz
Project: Counter ¦ A tiny counter with state and a function. ¦ let count = 0;¶function inc() {¶    count++;¶    return count;¶}¶inc();¶inc();¶console.log(count);¶2`);
CL.syl.js.S[3][2].forEach(it => { const p = it[2].split('\n'), n = it[0] === 'Challenge: FizzBuzz' ? 5 : 1; it[3] = p.slice(-n).join('\n'); it[2] = p.slice(0, -n).join('\n'); });

/* CSS rows carry their preview after a blank line: split it off */
CL.syl.css.S.forEach(s => s[2].forEach(it => { const i = it[2].indexOf('\n\n<'); if (i > 0) { it[4] = it[2].slice(i).trim(); it[2] = it[2].slice(0, i).trimEnd(); } }));

/* ---- SQL ---- */
more('sql', r`
DISTINCT ¦ ~DISTINCT~ drops duplicate rows. ¦ SELECT DISTINCT country¶FROM customers; ¦ country¶-------¶UK¶Finland¶USA
AND, OR, NOT ¦ ~NOT~ negates a test. ~OR~ widens the match. ¦ SELECT name FROM customers¶WHERE NOT country = 'UK'¶OR age < 30; ¦ name¶-----¶Linus¶Grace
NULL Values ¦ Test for missing data with ~IS NULL~, never ~= NULL~. ¦ SELECT name FROM customers¶WHERE age IS NULL; ¦ (0 rows)
MIN & MAX ¦ ~MIN()~ and ~MAX()~ return the smallest and largest value. ¦ SELECT MIN(age), MAX(age)¶FROM customers; ¦ MIN(age) | MAX(age)¶---------+---------¶28       | 41
COUNT, AVG, SUM ¦ Aggregates collapse many rows into one. ¦ SELECT COUNT(*), AVG(age)¶FROM customers; ¦ COUNT(*) | AVG(age)¶---------+---------¶4        | 34.5
LIKE & Wildcards ¦ ~%~ matches any run of characters. ¦ SELECT name FROM customers¶WHERE name LIKE 'A%'; ¦ name¶----¶Ada¶Alan
IN & BETWEEN ¦ ~IN~ checks a list. ~BETWEEN~ checks a range. ¦ SELECT name FROM customers¶WHERE country IN ('UK', 'USA')¶AND age BETWEEN 30 AND 40; ¦ name¶-----¶Ada¶Grace
Aliases ¦ ~AS~ renames a column in the result. ¦ SELECT name AS who, age AS years¶FROM customers; ¦ who   | years¶------+------¶Ada   | 36¶Linus | 28¶Grace | 33¶Alan  | 41
UNION ¦ ~UNION~ stacks two results and removes duplicates. ¦ SELECT country FROM customers¶UNION¶SELECT country FROM suppliers; ¦ country¶-------¶UK¶Finland¶USA¶Japan
HAVING ¦ ~HAVING~ filters groups after ~GROUP BY~. ¦ SELECT country, COUNT(*) AS n¶FROM customers¶GROUP BY country¶HAVING COUNT(*) > 1; ¦ country | n¶--------+--¶UK      | 2
CASE ¦ ~CASE WHEN~ builds if/else logic inside a query. ¦ SELECT name,¶    CASE WHEN age > 35 THEN 'senior' ELSE 'junior' END AS tier¶FROM customers; ¦ name  | tier¶------+-------¶Ada   | senior¶Linus | junior¶Grace | junior¶Alan  | senior`);
sec('sql', 'SQL Database', 'I', r`
CREATE TABLE ¦ ~CREATE TABLE~ lists columns, types and constraints. ¦ CREATE TABLE users (¶    id INT PRIMARY KEY,¶    name VARCHAR(50) NOT NULL¶); ¦ Table created.
ALTER TABLE ¦ ~ALTER TABLE~ changes an existing table. ¦ ALTER TABLE users¶ADD email VARCHAR(80); ¦ Table altered.
Foreign Key ¦ ~FOREIGN KEY~ links a column to another table's key. ¦ CREATE TABLE orders (¶    id INT PRIMARY KEY,¶    user_id INT,¶    FOREIGN KEY (user_id) REFERENCES users(id)¶); ¦ Table created.
CREATE INDEX ¦ An index speeds up lookups on a column. ¦ CREATE INDEX idx_name¶ON users (name); ¦ Index created.
CREATE VIEW ¦ A view saves a query under a name. ¦ CREATE VIEW uk_customers AS¶SELECT name FROM customers¶WHERE country = 'UK'; ¦ View created.
DROP TABLE ¦ ~DROP TABLE~ deletes a table and all its rows. ¦ DROP TABLE users; ¦ Table dropped.`);
sec('sql', 'SQL Challenges', 'C', r`
Challenge: Top Buyers ¦ Join, group, sort and limit in one query. ¦ SELECT c.name, COUNT(*) AS orders¶FROM customers c¶INNER JOIN orders o ON o.cid = c.id¶GROUP BY c.name¶ORDER BY orders DESC¶LIMIT 3; ¦ name  | orders¶------+-------¶Ada   | 2¶Alan  | 1¶Grace | 1`);

/* ---- Python ---- */
more('py', r`
Tuples & Sets ¦ A tuple is fixed. A set keeps unique values. ¦ point = (3, 4)¶tags = {"a", "b", "a"}¶print(point[0], len(tags)) ¦ 3 2
match ¦ ~match~ and ~case~ pick a branch by pattern. ¦ cmd = "go"¶match cmd:¶    case "go":¶        print("Moving")¶    case _:¶        print("Unknown") ¦ Moving
Lambda ¦ ~lambda~ writes a tiny anonymous function. ¦ double = lambda n: n * 2¶print(double(4)) ¦ 8
Classes & Objects ¦ ~__init__~ sets up the object. ~self~ is the object itself. ¦ class Dog:¶    def __init__(self, name):¶        self.name = name¶    def bark(self):¶        return self.name + " woofs"¶print(Dog("Rex").bark()) ¦ Rex woofs
Inheritance ¦ A child class lists its parent in ~( )~. ¦ class Animal:¶    def speak(self):¶        return "..."¶class Cat(Animal):¶    def speak(self):¶        return "Meow"¶print(Cat().speak()) ¦ Meow
try...except ¦ ~except~ catches an error instead of crashing. ¦ try:¶    n = int("abc")¶except ValueError:¶    print("Not a number") ¦ Not a number
String Formatting ¦ An ~f"..."~ string fills ~{values}~ in place. ¦ name = "Ada"¶wpm = 82.456¶print(f"{name}: {wpm:.1f} WPM") ¦ Ada: 82.5 WPM
JSON ¦ ~json.loads~ turns text into a dictionary. ¦ import json¶data = json.loads('{"wpm": 82}')¶print(data["wpm"]) ¦ 82`);
sec('py', 'Python File Handling', 'I', r`
Write & Read Files ¦ ~with open()~ closes the file for you. ¦ with open("notes.txt", "w") as f:¶    f.write("Hello")¶with open("notes.txt") as f:¶    print(f.read()) ¦ Hello`);
sec('py', 'Python Challenges', 'C', r`
Challenge: FizzBuzz ¦ Fizz for 3, Buzz for 5, FizzBuzz for both. ¦ for i in range(1, 6):¶    if i % 15 == 0:¶        print("FizzBuzz")¶    elif i % 5 == 0:¶        print("Buzz")¶    elif i % 3 == 0:¶        print("Fizz")¶    else:¶        print(i) ¦ 1¶2¶Fizz¶4¶Buzz
Challenge: Word Count ¦ Tally words with a dictionary. ¦ text = "the cat the dog"¶counts = {}¶for w in text.split():¶    counts[w] = counts.get(w, 0) + 1¶print(counts) ¦ {'the': 2, 'cat': 1, 'dog': 1}`);

/* ---- PHP ---- */
more('php', r`
Constants ¦ ~define()~ makes a value that never changes. ¦ <?php¶define("SITE", "Caretline");¶echo SITE;¶?> ¦ Caretline
switch ¦ ~switch~ compares one value against several ~case~ labels. ¦ <?php¶$d = 2;¶switch ($d) {¶    case 1:¶        echo "Mon";¶        break;¶    case 2:¶        echo "Tue";¶        break;¶}¶?> ¦ Tue
for Loops ¦ ~for ($i = 1; $i <= 3; $i++)~ counts up. ¦ <?php¶for ($i = 1; $i <= 3; $i++) {¶    echo $i;¶}¶?> ¦ 123
Superglobals ¦ ~$_GET~ holds values from the URL. ¦ <?php¶$name = $_GET["name"];¶echo "Hi " . $name;¶?> ¦ Hi Ada   (url: ?name=Ada)`);
sec('php', 'PHP Forms', 'I', r`
Form Handling ¦ ~$_POST~ holds values from a submitted form. ¦ <?php¶$user = $_POST["user"];¶echo "Hello " . $user;¶?> ¦ Hello Ada   (form field user = Ada)
Form Validation ¦ ~filter_var~ checks a value against a rule. ¦ <?php¶$mail = $_POST["mail"];¶if (!filter_var($mail, FILTER_VALIDATE_EMAIL)) {¶    echo "Invalid email";¶}¶?> ¦ Invalid email`);
sec('php', 'PHP Advanced & OOP', 'A', r`
Date & Time ¦ ~date()~ formats the current time. ¦ <?php¶echo date("Y-m-d");¶?> ¦ 2026-12-06
Sessions ¦ ~$_SESSION~ remembers values across page loads. ¦ <?php¶session_start();¶$_SESSION["user"] = "Ada";¶echo $_SESSION["user"];¶?> ¦ Ada
Classes & Objects ¦ ~new~ creates an object and ~->~ reaches its members. ¦ <?php¶class Car {¶    public $speed = 90;¶}¶$c = new Car();¶echo $c->speed;¶?> ¦ 90
Constructors & Inheritance ¦ ~__construct~ runs on ~new~. ~extends~ inherits. ¦ <?php¶class Pet {¶    function __construct($n) {¶        $this->name = $n;¶    }¶}¶class Dog extends Pet {}¶$d = new Dog("Rex");¶echo $d->name;¶?> ¦ Rex`);
sec('php', 'PHP MySQL', 'A', r`
MySQL Connect ¦ ~new mysqli()~ opens a database connection. ¦ <?php¶$db = new mysqli("localhost", "root", "", "shop");¶if ($db->connect_error) {¶    die("Failed");¶}¶echo "Connected";¶?> ¦ Connected
MySQL Select ¦ ~fetch_assoc()~ returns one row at a time. ¦ <?php¶$res = $db->query("SELECT name FROM users");¶while ($row = $res->fetch_assoc()) {¶    echo $row["name"] . " ";¶}¶?> ¦ Ada Linus`);

/* ---- C ---- */
const cmain = b => '#include <stdio.h>¶¶int main() {¶' + b.split('|').map(x => '    ' + x).join('¶') + '¶    return 0;¶}';
more('c', [
  ['Data Types & Constants', 'Pick the type by value: ~int~, ~float~, ~char~. ~const~ locks it.', 'float pi = 3.14;|const int max = 5;|printf("%.2f %d", pi, max);', '3.14 5'],
  ['Operators', '~%~ is the remainder. ~++~ adds one.', 'int a = 7;|a++;|printf("%d %d", a, a % 3);', '8 2'],
  ['while Loops', '~while~ repeats until its test fails.', 'int n = 3;|while (n > 0) {|    printf("%d ", n);|    n--;|}', '3 2 1 '],
  ['break & continue', '~continue~ skips one pass. ~break~ leaves the loop.', 'for (int i = 1; i <= 5; i++) {|    if (i == 2) continue;|    if (i == 4) break;|    printf("%d ", i);|}', '1 3 '],
  ['Arrays', 'An array holds several values, counted from ~[0]~.', 'int nums[3] = {4, 8, 15};|printf("%d %d", nums[0], nums[2]);', '4 15'],
  ['Strings', 'A string is a ~char~ array ending in a zero byte.', 'char s[] = "Hi!";|printf("%s %c", s, s[1]);', 'Hi! i']
].map(([t, i, b, o]) => [t, i.replace(/~/g, '`'), cmain(b).replace(/¶/g, '\n'), o]));
sec('c', 'C Functions', 'I', r`
Function Parameters ¦ Declare a return type, a name and typed ~( )~ parameters. ¦ #include <stdio.h>¶¶int add(int a, int b) {¶    return a + b;¶}¶¶int main() {¶    printf("%d", add(2, 3));¶    return 0;¶} ¦ 5
Recursion ¦ A function may call itself until a base case stops it. ¦ #include <stdio.h>¶¶int fact(int n) {¶    if (n <= 1) return 1;¶    return n * fact(n - 1);¶}¶¶int main() {¶    printf("%d", fact(4));¶    return 0;¶} ¦ 24`);
sec('c', 'C Structures, Enums & Files', 'A', r`
Structures ¦ A ~struct~ groups related variables. ¦ #include <stdio.h>¶¶struct Player {¶    int wpm;¶};¶¶int main() {¶    struct Player p = {82};¶    printf("%d", p.wpm);¶    return 0;¶} ¦ 82
Enums ¦ An ~enum~ names a set of integer constants. ¦ #include <stdio.h>¶¶enum Level { LOW, MID, HIGH };¶¶int main() {¶    enum Level l = HIGH;¶    printf("%d", l);¶    return 0;¶} ¦ 2
File Handling ¦ ~fopen~ opens a file. ~fprintf~ writes. ~fclose~ closes. ¦ #include <stdio.h>¶¶int main() {¶    FILE *f = fopen("a.txt", "w");¶    fprintf(f, "Hello");¶    fclose(f);¶    return 0;¶} ¦ (a.txt now contains: Hello)`);
sec('c', 'C Memory & Challenges', 'C', r`
Memory Management ¦ ~malloc~ reserves memory. ~free~ gives it back. ¦ #include <stdio.h>¶#include <stdlib.h>¶¶int main() {¶    int *p = malloc(sizeof(int));¶    *p = 9;¶    printf("%d", *p);¶    free(p);¶    return 0;¶} ¦ 9
Challenge: Sum Array ¦ Loop through an array and add as you go. ¦ #include <stdio.h>¶¶int main() {¶    int a[4] = {1, 2, 3, 4};¶    int sum = 0;¶    for (int i = 0; i < 4; i++) {¶        sum += a[i];¶    }¶    printf("%d", sum);¶    return 0;¶} ¦ 10`);

/* ---- C++ ---- */
const cpp = b => '#include <iostream>¶¶int main() {¶' + b.split('|').map(x => '    ' + x).join('¶') + '¶    return 0;¶}';
more('cpp', [
  ['Strings', '~std::string~ needs ~#include <string>~ and has ~.length()~.', '#include <string>|std::string s = "Hello";|s += " C++";|std::cout << s << " " << s.length();', 'Hello C++ 9'],
  ['Arrays', 'Arrays count from ~[0]~. A range ~for~ visits each item.', 'int a[3] = {5, 6, 7};|for (int x : a) std::cout << x << " ";', '5 6 7 '],
  ['References', '~int& r = x~ makes ~r~ another name for ~x~.', 'int x = 1;|int& r = x;|r = 5;|std::cout << x;', '5'],
  ['switch & while', '~switch~ picks a ~case~. ~while~ repeats on a test.', 'int n = 2;|switch (n) {|    case 2: std::cout << "two "; break;|}|while (n < 4) n++;|std::cout << n;', 'two 4'],
  ['Structures', 'A ~struct~ groups fields under one name.', 'struct P { int wpm; };|P p{82};|std::cout << p.wpm;', '82']
].map(([t, i, b, o]) => { const lines = b.split('|'), inc = lines[0].startsWith('#include') ? lines.shift() : null; return [t, i.replace(/~/g, '`'), (inc ? inc + '\n' : '') + cpp(lines.join('|')).replace(/¶/g, '\n'), o]; }).map(r => [r[0], r[1], r[2].replace(/\n/g, '\n'), r[3]]));
sec('cpp', 'C++ Functions', 'I', r`
Function Overloading ¦ Same name, different parameter types. ¦ #include <iostream>¶¶int twice(int n) { return n * 2; }¶double twice(double n) { return n * 2.0; }¶¶int main() {¶    std::cout << twice(4) << " " << twice(1.5);¶    return 0;¶} ¦ 8 3
Recursion ¦ A function that calls itself needs a base case. ¦ #include <iostream>¶¶int fact(int n) {¶    return n <= 1 ? 1 : n * fact(n - 1);¶}¶¶int main() {¶    std::cout << fact(4);¶    return 0;¶} ¦ 24`);
sec('cpp', 'C++ Classes & OOP', 'A', r`
Constructors ¦ A constructor shares the class name and runs on creation. ¦ #include <iostream>¶¶class Car {¶public:¶    int speed;¶    Car(int s) { speed = s; }¶};¶¶int main() {¶    Car c(120);¶    std::cout << c.speed;¶    return 0;¶} ¦ 120
Inheritance ¦ ~class Child : public Parent~ inherits its members. ¦ #include <iostream>¶¶class Animal {¶public:¶    void eat() { std::cout << "Eating "; }¶};¶class Dog : public Animal {};¶¶int main() {¶    Dog d;¶    d.eat();¶    return 0;¶} ¦ Eating
Polymorphism ¦ ~virtual~ lets a child override a parent method. ¦ #include <iostream>¶¶class Animal {¶public:¶    virtual void speak() { std::cout << "..."; }¶};¶class Cat : public Animal {¶public:¶    void speak() { std::cout << "Meow"; }¶};¶¶int main() {¶    Animal* a = new Cat();¶    a->speak();¶    return 0;¶} ¦ Meow
Templates ¦ ~template <typename T>~ writes one function for many types. ¦ #include <iostream>¶¶template <typename T>¶T bigger(T a, T b) {¶    return a > b ? a : b;¶}¶¶int main() {¶    std::cout << bigger(3, 9);¶    return 0;¶} ¦ 9`);
sec('cpp', 'C++ STL & Challenges', 'C', r`
map ¦ A ~std::map~ stores sorted key-value pairs. ¦ #include <iostream>¶#include <map>¶¶int main() {¶    std::map<std::string, int> m;¶    m["Ada"] = 82;¶    std::cout << m["Ada"];¶    return 0;¶} ¦ 82
stack & queue ¦ A stack pops the newest item. A queue pops the oldest. ¦ #include <iostream>¶#include <stack>¶¶int main() {¶    std::stack<int> s;¶    s.push(1);¶    s.push(2);¶    std::cout << s.top();¶    return 0;¶} ¦ 2
Algorithms: sort ¦ ~std::sort~ orders a range from ~begin()~ to ~end()~. ¦ #include <iostream>¶#include <vector>¶#include <algorithm>¶¶int main() {¶    std::vector<int> v = {3, 1, 2};¶    std::sort(v.begin(), v.end());¶    std::cout << v[0] << v[2];¶    return 0;¶} ¦ 13
Challenge: Player Class ¦ Build a class with data, a constructor and a method. ¦ #include <iostream>¶¶class Player {¶public:¶    int wpm;¶    Player(int w) : wpm(w) {}¶    bool fast() { return wpm > 60; }¶};¶¶int main() {¶    Player p(82);¶    std::cout << p.fast();¶    return 0;¶} ¦ 1`);


/* ===== batch 3: more W3Schools chapters ===== */
const add = (l, si, t) => CL.syl[l].S[si][2].push(...rows(t));
const cm = (t, i, b, o) => [t, i.replace(/~/g, '`'), cmain(b).replace(/¶/g, '\n'), o];
const cx = (t, i, b, o) => [t, i.replace(/~/g, '`'), cpp(b).replace(/¶/g, '\n'), o];

add('html', 0, r`
Styles ¦ The ~style~ attribute adds CSS to one element. ¦ <p style="color:blue; font-size:20px;">Blue text</p>
Colors ¦ Use names, ~rgb()~ or hex codes. ¦ <h1 style="background-color:tomato">Tomato</h1>¶<p style="color:rgb(0, 128, 0)">Green</p>
Comments ¦ ~<!-- -->~ hides a note from the page. ¦ <!-- This is a comment -->¶<p>Visible</p>`);
add('html', 3, r`
Web Storage ¦ ~localStorage~ keeps small data in the browser. ¦ <script>¶    localStorage.setItem("name", "Ada");¶<\/script>¶ ¦  ¦ <p>Saved: Ada</p>`);
CL.syl.html.S[3][2].forEach(it => { if (it[0] === 'Web Storage') it[2] = it[2].trimEnd().replace('<\\/script>', '<' + '/script>'); });

add('css', 0, r`
How To ¦ Link a file, or write a ~<style>~ block in the page. ¦ <link rel="stylesheet" href="style.css">¶<style>¶    p { color: red; }¶</style>
Errors ¦ Invalid values are skipped and the rest still apply. ¦ p {¶    color: red;¶    font-size: big;¶    margin: 10px;¶}
Colors ¦ Names, hex, ~rgb()~ and ~hsl()~ all work. ¦ h1 { color: rgb(255, 99, 71); }¶p { color: #3a7bd5; }¶div { color: hsl(120, 60%, 40%); }
Icons ¦ Symbols are text, so color and size them like text. ¦ .icon {¶    font-size: 24px;¶    color: gold;¶}¶¶<span class="icon">★ ☎ ✉</span>
Position Offsets ¦ ~top~, ~right~, ~bottom~ and ~left~ move a positioned box. ¦ .box {¶    position: absolute;¶    top: 0;¶    right: 0;¶}
Inline-block ¦ ~inline-block~ sits in a line but accepts a width. ¦ .box {¶    display: inline-block;¶    width: 80px;¶    height: 40px;¶    background: skyblue;¶}¶¶<div class="box">A</div><div class="box">B</div>
Align ¦ ~text-align~ and ~line-height~ center text in a box. ¦ .box {¶    text-align: center;¶    line-height: 60px;¶    background: #ddd;¶}
Image Gallery ¦ Floated tiles make a quick gallery. ¦ .gal div {¶    float: left;¶    width: 60px;¶    height: 60px;¶    margin: 4px;¶    background: slateblue;¶}¶¶<div class="gal"><div></div><div></div><div></div></div>
Image Sprites ¦ One image, shifted with ~background-position~. ¦ .sprite {¶    width: 40px;¶    height: 40px;¶    background: url("icons.png") 0 -40px;¶}¶¶<div class="sprite"></div>
Counters ¦ ~counter-increment~ numbers elements automatically. ¦ ol {¶    counter-reset: step;¶}¶li::before {¶    counter-increment: step;¶    content: counter(step) ". ";¶}¶¶<ol><li>One</li><li>Two</li></ol>
Inheritance ¦ ~inherit~ copies the parent's value. ¦ body {¶    color: teal;¶}¶p {¶    color: inherit;¶}
Optimization ¦ Short, shared rules keep CSS small. ¦ * {¶    box-sizing: border-box;¶}¶img {¶    max-width: 100%;¶}
Accessibility ¦ Keep focus visible and respect reduced motion. ¦ a:focus-visible {¶    outline: 3px solid orange;¶}¶@media (prefers-reduced-motion: reduce) {¶    * { animation: none; }¶}`);
add('css', 1, r`
Border Images ¦ ~border-image~ paints the border from an image or gradient. ¦ .box {¶    border: 10px solid;¶    border-image: linear-gradient(red, blue) 1;¶}
Advanced Backgrounds ¦ Layer backgrounds with commas. ¦ .box {¶    background: url("tile.png") repeat-x, gold;¶    background-size: cover;¶}
3D Transforms ¦ ~perspective()~ adds depth to a rotation. ¦ .box {¶    transform: perspective(300px) rotateY(30deg);¶}
Custom Fonts ¦ ~@font-face~ loads a font file under a name. ¦ @font-face {¶    font-family: "Brand";¶    src: url("brand.woff2");¶}¶h1 {¶    font-family: "Brand", sans-serif;¶}
Image Centering ¦ Block plus ~margin: 0 auto~ centers a box. ¦ .pic {¶    display: block;¶    margin: 0 auto;¶    width: 100px;¶    height: 40px;¶    background: coral;¶}¶¶<div class="pic"></div>
Image Modal ¦ A fixed, full-screen overlay is the modal backdrop. ¦ .modal {¶    position: fixed;¶    inset: 0;¶    background: rgba(0, 0, 0, 0.8);¶}
Masking ¦ ~mask-image~ fades parts of an element out. ¦ .box {¶    mask-image: linear-gradient(black, transparent);¶    background: tomato;¶    height: 50px;¶}
Pagination ¦ Style the active page link differently. ¦ .pg a {¶    padding: 6px 12px;¶    border: 1px solid #ccc;¶}¶.pg a.on {¶    background: navy;¶    color: white;¶}¶¶<div class="pg"><a>1</a><a class="on">2</a><a>3</a></div>
User Interface ¦ ~resize~ and ~cursor~ change how controls behave. ¦ textarea {¶    resize: vertical;¶}¶button {¶    cursor: pointer;¶}
CSS Functions ¦ ~clamp()~ sets a minimum, preferred and maximum. ¦ .box {¶    width: clamp(100px, 50%, 300px);¶    color: rgb(0 128 0 / 50%);¶}
Shapes ¦ ~shape-outside~ wraps text around a shape. ¦ .box {¶    shape-outside: circle(50%);¶    float: left;¶    width: 80px;¶    height: 80px;¶}`);
add('css', 2, r`
Grid View ¦ Floated columns with percent widths build a grid. ¦ .col {¶    float: left;¶    width: 33.3%;¶    padding: 8px;¶}
Grid Areas ¦ Name areas, then place items into them. ¦ .grid {¶    display: grid;¶    grid-template-areas: "head head" "side main";¶}¶.head { grid-area: head; }
Responsive Videos ¦ Same trick as images. ¦ video {¶    max-width: 100%;¶    height: auto;¶}
Responsive Frameworks ¦ A centered container plus a clearfix. ¦ .container {¶    max-width: 960px;¶    margin: 0 auto;¶}¶.row::after {¶    content: "";¶    display: table;¶    clear: both;¶}
Responsive Templates ¦ Hide or restack parts on narrow screens. ¦ @media (max-width: 768px) {¶    .sidebar {¶        display: none;¶    }¶}`);

add('js', 0, r`
Dates ¦ Months count from 0. ¦ const d = new Date(2026, 0, 15);¶console.log(d.getFullYear(), d.getMonth()); ¦ 2026 0
Numbers ¦ ~.toFixed()~ rounds for display. Floats can surprise you. ¦ const n = 3.14159;¶console.log(n.toFixed(2), Number("42") + 1, 0.1 + 0.2); ¦ 3.14 43 0.30000000000000004
RegExp ¦ ~/pattern/~ matches text. ~g~ means every match. ¦ const re = /\d+/;¶console.log(re.test("abc 42"), "a1b22".replace(/\d/g, "#")); ¦ true a#b##
Scope ¦ ~let~ lives inside its own block or function. ¦ let x = "global";¶function f() {¶    let x = "local";¶    return x;¶}¶console.log(f(), x); ¦ local global
Hoisting ¦ Function declarations are available before they appear. ¦ console.log(typeof hello);¶function hello() {} ¦ function
Modules ¦ ~export~ shares a value. ~import~ takes it in another file. ¦ export const PI = 3.14;¶import { PI } from "./math.js";¶console.log(PI); ¦ 3.14   (when run as modules)
Array Reduce ¦ ~.reduce()~ folds a list into one value. ¦ const total = [1, 2, 3].reduce((a, b) => a + b, 0);¶console.log(total); ¦ 6
Destructuring ¦ Unpack arrays and objects into variables. ¦ const [a, b] = [1, 2];¶const { x } = { x: 9 };¶console.log(a, b, x); ¦ 1 2 9
Spread ¦ ~...~ expands a list in place. ¦ const a = [1, 2];¶const b = [...a, 3];¶console.log(b); ¦ [ 1, 2, 3 ]
Ternary ¦ ~test ? yes : no~ is a one-line if. ¦ const age = 20;¶console.log(age >= 18 ? "adult" : "minor"); ¦ adult`);

add('sql', 0, r`
Wildcards ¦ ~_~ matches one character and ~%~ matches many. ¦ SELECT name FROM customers¶WHERE name LIKE '_l%'; ¦ name¶----¶Alan
EXISTS ¦ ~EXISTS~ is true when the subquery returns a row. ¦ SELECT name FROM customers c¶WHERE EXISTS (¶    SELECT 1 FROM orders o¶    WHERE o.cid = c.id¶); ¦ name¶-----¶Ada¶Grace¶Alan
LEFT JOIN ¦ ~LEFT JOIN~ keeps every left row, even without a match. ¦ SELECT c.name, o.id¶FROM customers c¶LEFT JOIN orders o ON o.cid = c.id; ¦ name  | id¶------+-----¶Ada   | 1¶Ada   | 2¶Linus | NULL¶Grace | 3¶Alan  | 4`);
add('sql', 1, r`
Constraints ¦ ~UNIQUE~, ~CHECK~ and ~DEFAULT~ guard your data. ¦ CREATE TABLE items (¶    id INT PRIMARY KEY,¶    sku VARCHAR(10) UNIQUE,¶    qty INT CHECK (qty >= 0),¶    price DECIMAL DEFAULT 0¶); ¦ Table created.
AUTO_INCREMENT ¦ The database numbers new rows for you. ¦ CREATE TABLE logs (¶    id INT AUTO_INCREMENT PRIMARY KEY,¶    msg TEXT¶); ¦ Table created.
TRUNCATE ¦ ~TRUNCATE~ empties a table but keeps its shape. ¦ TRUNCATE TABLE logs; ¦ Table truncated.`);
add('sql', 2, r`
Challenge: Average by Country ¦ Group, average and sort. ¦ SELECT country, AVG(age) AS avg_age¶FROM customers¶GROUP BY country¶ORDER BY avg_age DESC; ¦ country | avg_age¶--------+--------¶UK      | 38.5¶USA     | 33¶Finland | 28`);

add('py', 0, r`
Comments ¦ ~#~ starts a comment. ¦ # one line¶print("Hi") ¦ Hi
Numbers & Casting ¦ ~int()~, ~float()~ and ~str()~ convert types. ¦ x = int("7") + 1¶y = float(3)¶print(x, y, type(x).__name__) ¦ 8 3.0 int
Booleans & Operators ¦ ~and~, ~or~ and ~not~ combine tests. ¦ a = 5¶print(a > 3 and a < 10, not a == 5) ¦ True False
Strings ¦ Slice with ~[start:stop]~. ¦ s = "Typing Lab"¶print(s.upper(), s[0:6], len(s)) ¦ TYPING LAB Typing 10
Iterators ¦ ~iter()~ and ~next()~ step through items one by one. ¦ it = iter([1, 2])¶print(next(it), next(it)) ¦ 1 2
Scope ¦ A variable made inside a function stays inside. ¦ x = 1¶def f():¶    x = 2¶    return x¶print(f(), x) ¦ 2 1
Modules ¦ ~import~ brings in ready-made code. ¦ import math¶print(math.sqrt(16), math.pi) ¦ 4.0 3.141592653589793
Dates ¦ ~strftime~ formats a date as text. ¦ from datetime import date¶print(date(2026, 12, 6).strftime("%Y/%m/%d")) ¦ 2026/12/06
RegExp ¦ ~re.findall~ returns every match. ¦ import re¶print(re.findall(r"\d+", "a1b22c333")) ¦ ['1', '22', '333']`);

add('php', 0, r`
Comments ¦ ~//~ starts a one-line comment. ¦ <?php¶// one line¶echo "Hi";¶?> ¦ Hi
echo & print ¦ ~echo~ can take several values. ~print~ takes one. ¦ <?php¶print "A";¶echo "B", "C";¶?> ¦ ABC
Data Types ¦ ~var_dump~ shows a value and its type. ¦ <?php¶$a = 5;¶$b = 2.5;¶var_dump($a, $b);¶?> ¦ int(5)¶float(2.5)
Strings ¦ ~strlen~ counts and ~strtoupper~ shouts. ¦ <?php¶$s = "Typing Lab";¶echo strlen($s) . " " . strtoupper($s);¶?> ¦ 10 TYPING LAB
Math ¦ ~max~, ~round~ and ~sqrt~ are built in. ¦ <?php¶echo max(3, 9) . " " . round(2.6) . " " . sqrt(16);¶?> ¦ 9 3 4
Operators ¦ ~<=>~ compares two values: -1, 0 or 1. ¦ <?php¶$a = 7;¶echo $a % 3 . " " . ($a <=> 9);¶?> ¦ 1 -1
while Loops ¦ ~while~ repeats until its test fails. ¦ <?php¶$n = 3;¶while ($n > 0) {¶    echo $n--;¶}¶?> ¦ 321
RegExp ¦ ~preg_match~ returns 1 when the pattern matches. ¦ <?php¶echo preg_match("/\d+/", "abc42");¶?> ¦ 1`);
add('php', 2, r`
Include ¦ ~include~ pulls another file into this one. ¦ <?php¶include "header.php";¶echo "Body";¶?> ¦ (header.php output) Body
Cookies ¦ ~setcookie~ stores a small value in the browser. ¦ <?php¶setcookie("user", "Ada", time() + 3600);¶echo $_COOKIE["user"];¶?> ¦ Ada
JSON ¦ ~json_encode~ turns an array into JSON text. ¦ <?php¶$j = json_encode(["wpm" => 82]);¶echo $j;¶?> ¦ {"wpm":82}
Exceptions ¦ ~throw~ raises an error and ~catch~ handles it. ¦ <?php¶try {¶    throw new Exception("Oops");¶} catch (Exception $e) {¶    echo $e->getMessage();¶}¶?> ¦ Oops
File Handling ¦ ~file_put_contents~ writes and ~file_get_contents~ reads. ¦ <?php¶file_put_contents("a.txt", "Hello");¶echo file_get_contents("a.txt");¶?> ¦ Hello`);

more('c', [
  cm('Comments', '~//~ starts a comment the compiler ignores.', '// one line|printf("Hi");', 'Hi'),
  cm('Booleans', 'A true test is ~1~ and a false one is ~0~.', 'int a = 5;|printf("%d %d", a > 3, a == 4);', '1 0'),
  cm('Memory Address', '~&x~ is where ~x~ lives. ~%p~ prints an address.', 'int x = 5;|printf("%d %p", x, (void*)&x);', '5 0x7ffc1a2b'),
  cm('Pointers & Arrays', 'An array name is a pointer to its first item.', 'int a[2] = {1, 2};|int *p = a;|printf("%d", *(p + 1));', '2')
]);
add('c', 1, r`
Function Declaration ¦ Declare a function first, define it later. ¦ #include <stdio.h>¶¶void hi();¶¶int main() {¶    hi();¶    return 0;¶}¶¶void hi() {¶    printf("Hi");¶} ¦ Hi
Math Functions ¦ ~math.h~ gives ~sqrt~ and ~pow~. ¦ #include <stdio.h>¶#include <math.h>¶¶int main() {¶    printf("%.0f %.0f", sqrt(16), pow(2, 3));¶    return 0;¶} ¦ 4 8`);
add('c', 3, r`
Challenge: Reverse String ¦ Walk the string from the end. ¦ #include <stdio.h>¶#include <string.h>¶¶int main() {¶    char s[] = "abc";¶    for (int i = strlen(s) - 1; i >= 0; i--) {¶        printf("%c", s[i]);¶    }¶    return 0;¶} ¦ cba`);

more('cpp', [
  cx('Comments', '~//~ comments out one line.', '// one line|std::cout << "Hi";', 'Hi'),
  cx('Data Types', '~double~ holds decimals and ~char~ one letter.', "double d = 2.5;|char c = 'A';|std::cout << d << c << sizeof(int);", '2.5A4'),
  cx('Operators', '~%~ is the remainder.', 'int a = 7;|std::cout << a % 3 << " " << (a > 3);', '1 1'),
  cx('Booleans', '~bool~ holds true or false.', 'bool ok = true;|std::cout << ok << " " << std::boolalpha << !ok;', '1 false'),
  cx('break & continue', '~continue~ skips a pass and ~break~ ends the loop.', 'for (int i = 1; i <= 5; i++) {|    if (i == 2) continue;|    if (i == 4) break;|    std::cout << i << " ";|}', '1 3 '),
  cx('Pointers', '~*p~ reads the value and ~&x~ is the address.', 'int x = 5;|int* p = &x;|std::cout << *p << " " << (p == &x);', '5 1')
]);
add('cpp', 1, r`
Math Functions ¦ ~cmath~ gives ~sqrt~ and ~pow~. ¦ #include <iostream>¶#include <cmath>¶¶int main() {¶    std::cout << std::sqrt(16) << " " << std::pow(2, 3);¶    return 0;¶} ¦ 4 8`);
add('cpp', 2, r`
Encapsulation ¦ ~private~ hides data. Public methods control access. ¦ #include <iostream>¶¶class Box {¶    int w = 3;¶public:¶    int get() { return w; }¶    void set(int v) { w = v; }¶};¶¶int main() {¶    Box b;¶    b.set(7);¶    std::cout << b.get();¶    return 0;¶} ¦ 7
Exceptions ¦ ~throw~ raises a value and ~catch~ handles it. ¦ #include <iostream>¶¶int main() {¶    try {¶        throw 404;¶    } catch (int e) {¶        std::cout << e;¶    }¶    return 0;¶} ¦ 404
Files ¦ ~std::ofstream~ writes to a file. ¦ #include <fstream>¶¶int main() {¶    std::ofstream f("a.txt");¶    f << "Hello";¶    f.close();¶    return 0;¶} ¦ (a.txt now contains: Hello)`);
add('cpp', 3, r`
list ¦ ~std::list~ is a linked list. ~push_front~ adds at the start. ¦ #include <iostream>¶#include <list>¶¶int main() {¶    std::list<int> l = {2, 3};¶    l.push_front(1);¶    std::cout << l.front() << l.size();¶    return 0;¶} ¦ 13
set ¦ A ~std::set~ keeps unique values in order. ¦ #include <iostream>¶#include <set>¶¶int main() {¶    std::set<int> s = {3, 1, 3};¶    std::cout << s.size() << *s.begin();¶    return 0;¶} ¦ 21`);

/* new CSS rows may carry a preview after a blank line */
CL.syl.css.S.forEach(s => s[2].forEach(it => { const i = it[2].indexOf('\n\n<'); if (i > 0) { it[4] = it[2].slice(i).trim(); it[2] = it[2].slice(0, i).trimEnd(); } }));

})();
