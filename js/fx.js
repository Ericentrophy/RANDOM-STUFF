/* Combo counter and heat gauge: error-free keystrokes charge it, any error drains it */
CL.fx = (() => {
  const TIERS = [{ at: 0, label: '1x' }, { at: 10, label: '2x' }, { at: 30, label: '4x' }, { at: 60, label: 'OVERDRIVE' }];
  let combo = 0, tier = 0;

  function render() {
    const base = TIERS[tier].at, next = TIERS[tier + 1];
    const f = next ? (combo - base) / (next.at - base) : 1;
    CL.$('#heatFill').style.width = Math.round(f * 100) + '%';
    CL.$('#heatLbl').textContent = TIERS[tier].label;
    CL.$('#lvCombo').textContent = combo;
    CL.$('#app').dataset.tier = tier;
  }

  function marker() {
    const box = CL.$('.view:not([hidden]) .typebox, .view:not([hidden]) .code-wrap');
    if (!box) return;
    box.classList.remove('hm');
    void box.offsetWidth;
    box.classList.add('hm');
  }

  function hit(ok, typed) {
    if (!ok) combo = 0;
    else combo++;
    let t = 0;
    TIERS.forEach((x, i) => { if (combo >= x.at) t = i; });
    if (ok && t > tier) CL.audio.play('tier', t);
    tier = t;
    if (ok && (typed === ' ' || typed === '\n')) marker();
    render();
  }

  const stroke = CL.kb.stroke;
  CL.kb.stroke = (expected, typed, ok, dt) => { stroke(expected, typed, ok, dt); hit(ok, typed); };

  return { reset() { combo = 0; tier = 0; render(); }, render };
})();
