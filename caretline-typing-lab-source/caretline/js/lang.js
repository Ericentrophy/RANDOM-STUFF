/* Language registry: the supplied logos (js/logos.js), names, colours, and a monogram for languages without a logo */
CL.lang = (() => {
  const META = {
    html:  { name: 'HTML',       kind: 'Markup language',      dot: '#e8683a' },
    css:   { name: 'CSS',        kind: 'Stylesheet language',  dot: '#4c9df3' },
    js:    { name: 'JavaScript', kind: 'Programming language', dot: '#e8d44d' },
    php:   { name: 'PHP',        kind: 'Programming language', dot: '#8a7ff0' },
    py:    { name: 'Python',     kind: 'Programming language', dot: '#f0c94d' },
    java:  { name: 'Java',       kind: 'Programming language', dot: '#d6382c' },
    cs:    { name: 'C#',         kind: 'Programming language', dot: '#9b4f96' },
    c:     { name: 'C',          kind: 'Programming language', dot: '#6c8ebf' },
    cpp:   { name: 'C++',        kind: 'Programming language', dot: '#4c9df3' },
    swift: { name: 'Swift',      kind: 'Programming language', dot: '#fa7343' },
    sql:   { name: 'SQL',        kind: 'Query language',       dot: '#d9a441', mono: 'SQL' },
    ts:    { name: 'TypeScript', kind: 'Programming language', dot: '#3b82c4', mono: 'TS' },
    rs:    { name: 'Rust',       kind: 'Programming language', dot: '#e0794a', mono: 'RS' }
  };
  const order = Object.keys(META);
  const meta = key => META[key] || { name: key, kind: '', dot: '#8c95ad', mono: key.slice(0, 3).toUpperCase() };

  /* an <img> cut from the supplied artwork, or a coloured monogram when a language has no logo */
  function logo(key, px = 20) {
    const m = meta(key), src = CL.logoData && CL.logoData[key];
    let n;
    if (src) {
      n = CL.el('img', 'lg');
      n.src = src;
      n.alt = '';
      n.draggable = false;
    } else {
      n = CL.el('span', 'lg lg-m', m.mono || m.name.slice(0, 2).toUpperCase());
      n.style.setProperty('--c', m.dot);
    }
    n.style.setProperty('--lg', px + 'px');
    return n;
  }

  /* fill an element with a logo followed by text */
  const tag = (el, key, text, px = 14) => { el.replaceChildren(logo(key, px), text); return el; };

  return { order, meta, logo, tag };
})();
