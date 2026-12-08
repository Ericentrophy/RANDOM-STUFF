const CL = window.CL = {};
CL.$ = (s, root = document) => root.querySelector(s);
CL.el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
};
CL.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
CL.pick = a => a[Math.floor(Math.random() * a.length)];

CL.store = {
  get(key, fallback) {
    try {
      const v = localStorage.getItem('caretline.' + key);
      return v === null ? fallback : JSON.parse(v);
    } catch (e) { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem('caretline.' + key, JSON.stringify(value)); } catch (e) { /* storage blocked: keep in memory */ }
  }
};

CL.prefs = Object.assign({
  skin: 'volt', sound: true, heat: false, hands: true, mode: 'classic',
  kind: 'time', time: 30, count: 25, punct: false, nums: false,
  target: 35, unlocked: 26, autoIndent: true, file: 0, rainSet: 'words', profile: 'tactile', level: 'medium',
  kbShow: 'auto', codeRand: 'off'
}, CL.store.get('prefs', {}));
CL.savePrefs = () => CL.store.set('prefs', CL.prefs);
CL.prefs.unlocked = 26; // open access: every letter is available
// key colouring: 'solid' (full finger colour, default), 'soft' (tint), 'heat' (heatmap)
if (!['solid', 'soft', 'heat'].includes(CL.prefs.kstyle)) CL.prefs.kstyle = CL.prefs.heat ? 'heat' : 'solid';
CL.prefs.heat = CL.prefs.kstyle === 'heat';

/* Per-key rolling statistics */
CL.keys = CL.store.get('keys', {});
let saveTimer = null;
CL.saveKeys = () => { clearTimeout(saveTimer); saveTimer = null; CL.store.set('keys', CL.keys); };

CL.record = (id, ok, dt) => {
  const s = CL.keys[id] || (CL.keys[id] = { n: 0, miss: 0, acc: 1, ms: null, tn: 0, mastered: 0 });
  s.n++;
  if (!ok) s.miss++;
  s.acc += ((ok ? 1 : 0) - s.acc) * Math.max(0.06, 1 / s.n);
  if (ok && dt > 20 && dt < 2000) {
    s.tn++;
    // plain mean for the first samples, then an exponential moving average
    s.ms = s.ms === null ? dt : s.ms + (dt - s.ms) * Math.max(0.12, 1 / s.tn);
  }
  if (CL.confidence(id) >= 0.999) s.mastered = Math.max(s.mastered, CL.prefs.target);
  if (!saveTimer) saveTimer = setTimeout(CL.saveKeys, 800);
};

CL.confidence = id => {
  const s = CL.keys[id];
  if (!s || !s.n || (s.ms === null && !s.miss)) return null;
  const targetMs = 60000 / (CL.prefs.target * 5);
  const speed = s.ms === null ? 0 : Math.min(1, targetMs / s.ms);
  const accuracy = CL.clamp((s.acc - 0.75) / 0.2, 0, 1);
  const sample = Math.min(1, s.n / 10);
  return speed * (0.25 + 0.75 * accuracy) * (0.5 + 0.5 * sample);
};
CL.heatColor = c => `hsl(${Math.round(c * c * 130)} 68% 52%)`;

/* Synthesised mechanical-switch click */
CL.audio = (() => {
  let ctx, noise;
  const PROFILES = {
    linear: { label: 'Thocky Linear', f: 1300, q: 0.7, g: 0.2, td: [95, 45, 0.13, 0.08], click: null },
    tactile: { label: 'Crisp Tactile', f: 3200, q: 1.1, g: 0.35, td: [190, 60, 0.09, 0.04], click: null },
    clicky: { label: 'Clicky Blue', f: 5200, q: 2.4, g: 0.5, td: [240, 70, 0.08, 0.04], click: [2600, 1700, 0.05, 0.03] }
  };
  function init() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    noise = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.05), ctx.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
    return true;
  }
  function tone(type, from, to, vol, len, delay = 0) {
    const t = ctx.currentTime + delay, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(from, t);
    o.frequency.exponentialRampToValueAtTime(to, t + len);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + len);
    o.connect(g).connect(ctx.destination);
    o.start(t); o.stop(t + len);
  }
  function crack(freq, q, vol) {
    const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    src.buffer = noise;
    f.type = 'bandpass';
    f.frequency.value = freq * (0.9 + Math.random() * 0.2);
    f.Q.value = q;
    g.gain.value = vol;
    src.connect(f).connect(g).connect(ctx.destination);
    src.start();
  }
  return {
    profiles: PROFILES,
    play(kind, n = 1) {
      if (!CL.prefs.sound || (!ctx && !init())) return;
      if (ctx.state === 'suspended') ctx.resume();
      if (kind === 'error') { tone('sawtooth', 150, 70, 0.07, 0.12); tone('square', 110, 55, 0.05, 0.12, 0.05); return; }
      if (kind === 'burst') { crack(2400, 0.8, 0.5); tone('triangle', 360, 1500, 0.09, 0.16); tone('sine', 90, 40, 0.12, 0.12); return; }
      if (kind === 'tier') {
        [523, 659, 784, 1047].slice(0, n + 1).forEach((f, i) => tone('square', f, f * 1.01, 0.045, 0.1, i * 0.055));
        return;
      }
      const p = PROFILES[CL.prefs.profile] || PROFILES.tactile, sp = kind === 'space';
      crack(sp ? p.f * 0.45 : p.f, p.q, p.g);
      tone('sine', p.td[0] * (sp ? 0.7 : 1), p.td[1], 0.09, p.td[3] + (p.td[2] - p.td[3]) * 0.5);
      if (p.click) tone('square', p.click[0], p.click[1], 0.03, p.click[3]);
    }
  };
})();

CL.words = ('the be to of and a in that have it for not on with he as you do at this but his by from they we say her she or an will my one all would there their what so up out if about who get which go me when make can like time no just him know take people into year your good some could them see other than then now look only come its over think also back after use two how our work first well way even new want because any these give day most us ' +
'is are was were been has had did made said each tell does set three air play small end put home read hand port large spell add land here must big high such follow act why ask men change went light kind off need house picture try again animal point mother world near build self earth father head stand own page should country found answer school grow study still learn plant cover food sun four between state keep eye never last let thought city tree cross farm hard start might story saw far sea draw left late run while press close night real life few north open seem together next white children begin got walk example ease paper group always music those both mark often letter until mile river car feet care second book carry took science eat room friend began idea fish mountain stop once base hear horse cut sure watch color face wood main enough plain girl usual young ready above ever red list though feel talk bird soon body dog family direct pose leave song measure door product black short numeral class wind question happen complete ship area half rock order fire south problem piece told knew pass since top whole king space heard best hour better true during hundred five remember step early hold west ground interest reach fast verb sing listen six table travel less morning ten simple several vowel toward war lay against pattern slow center love person money serve appear road map rain rule govern pull cold notice voice unit power town fine certain fly fall lead cry dark machine note wait plan figure star box noun field rest correct able pound done beauty drive stood contain front teach week final gave green oh quick develop ocean warm free minute strong special mind behind clear tail produce fact street inch multiply nothing course stay wheel full force blue object decide surface deep moon island foot system busy test record boat common gold possible plane stead dry wonder laugh thousand ago ran check game shape equate hot miss brought heat snow tire bring yes distant fill east paint language among ' +
'earn near line liner alien nail rail ear lean ill nine linear rear arena learner earlier lane real renal inner airline realize trail train retain learn entire retire terrain relation station lotion nation ration orient senior stolen tonsil lesson reason season salon solar roller teller seller reader leader dealer sender render tender lender dinner winner runner rudder sudden suddenly study sturdy lucky yearly daily reply apply happy copy puppy magic cargo garden gather mighty height hungry hunger bumpy jumpy pump bulb back pack black brick kind knife make milk wave vivid river seven fever wizard frozen zero zone lazy crazy puzzle fizzy box next text exit extra quiet queen quite quick equal squad join joke jump major enjoy object subject').split(' ');
CL.words = [...new Set(CL.words)];
