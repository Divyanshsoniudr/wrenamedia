/**
 * "Not ready yet? Pick your reason." — tabs for the five reasons visitors don't buy,
 * plus the small calculator the first two answers share.
 *
 * Markup contract (inside the root element):
 *   [role=tab][aria-controls=<panel id>]   the five reasons
 *   [role=tabpanel][id]                    one answer each
 *   input[data-calc=visitors|rate|aov]     calculator inputs
 *   [data-out=leave|orders|rev|week|m1|m3|m6]  calculator outputs
 */
const LIFT = 0.3; // percentage points: an example lift, labelled as such on the page

export function mount(root) {
  const tabs = [...root.querySelectorAll('[role="tab"]')];
  const panels = tabs.map((t) => root.querySelector('#' + t.getAttribute('aria-controls')));

  function select(i, focus) {
    tabs.forEach((t, k) => {
      const on = k === i;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      if (panels[k]) panels[k].hidden = !on;
    });
    if (focus) tabs[i].focus();
  }
  const onClick = (e) => { const i = tabs.indexOf(e.currentTarget); if (i >= 0) select(i, false); };
  const onKey = (e) => {
    const i = tabs.indexOf(e.currentTarget);
    const next = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (next) { e.preventDefault(); select((i + next + tabs.length) % tabs.length, true); }
    if (e.key === 'Home') { e.preventDefault(); select(0, true); }
    if (e.key === 'End') { e.preventDefault(); select(tabs.length - 1, true); }
  };
  tabs.forEach((t) => { t.addEventListener('click', onClick); t.addEventListener('keydown', onKey); });
  select(Math.max(0, tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true')), false);

  // Calculator
  const inputs = Object.fromEntries([...root.querySelectorAll('[data-calc]')].map((el) => [el.dataset.calc, el]));
  const outs = [...root.querySelectorAll('[data-out]')];
  const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
  const whole = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
  const num = (el, fallback) => { const v = parseFloat(String(el?.value ?? '').replace(/[^0-9.]/g, '')); return Number.isFinite(v) && v >= 0 ? v : fallback; };

  function calc() {
    const visitors = num(inputs.visitors, 10000);
    const rate = Math.min(num(inputs.rate, 1.8), 100);
    const aov = num(inputs.aov, 45);
    const leave = Math.max(0, visitors * (1 - rate / 100));
    const orders = visitors * (LIFT / 100);
    const rev = orders * aov;
    const vals = {
      leave: whole.format(leave), visitors: whole.format(visitors), orders: whole.format(orders),
      rev: money.format(rev), week: money.format((rev * 12) / 52),
      m1: money.format(rev), m3: money.format(rev * 3), m6: money.format(rev * 6),
    };
    outs.forEach((el) => { const v = vals[el.dataset.out]; if (v !== undefined) el.textContent = v; });
  }
  Object.values(inputs).forEach((el) => el.addEventListener('input', calc));
  calc();

  return () => {
    tabs.forEach((t) => { t.removeEventListener('click', onClick); t.removeEventListener('keydown', onKey); });
    Object.values(inputs).forEach((el) => el.removeEventListener('input', calc));
  };
}
