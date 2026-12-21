/**
 * Store check: a six-question quiz for store owners who are not ready for the audit yet.
 *
 * One question at a time, tap to answer. The result names the store's top three leaks
 * (from the eight areas the work covers), each with why it costs orders and the usual fix,
 * shown in full with no email needed. The answers are kept for this visit
 * (sessionStorage "wm-quiz") so the audit form on the same page sends them along.
 *
 * Markup: <store-check class="sc"> ... </store-check>. Whatever is inside is replaced;
 * the design canvas shows the first question as static markup.
 */
const QUESTIONS = [
  {
    q: 'On a phone, how far does a shopper scroll on a product page before seeing Add to cart?',
    area: 'Product pages',
    a: [['It is on the first screen', 0], ['One scroll', 1], ['Two scrolls or more', 3], ['Not sure', 2]],
  },
  {
    q: 'When does a shopper first see the full shipping cost?',
    area: 'Cart and checkout',
    a: [['On the product page', 0], ['In the cart', 1], ['Only at checkout', 3], ['Not sure', 2]],
  },
  {
    q: 'Where do reviews appear on your product pages?',
    area: 'Trust and proof',
    a: [['Next to the price, with photos', 0], ['Further down the page', 2], ['We have no reviews yet', 3]],
  },
  {
    q: 'What does the cart offer once something is in it?',
    area: 'Order value',
    a: [['A bundle or a related add-on', 0], ['A free-shipping bar', 1], ['Nothing', 3]],
  },
  {
    q: 'What happens when someone leaves with a full cart?',
    area: 'Email and retention',
    a: [['An email series goes out', 0], ['One reminder email', 1], ['Nothing, or not sure', 3]],
  },
  {
    q: 'How does your store feel on a phone, on mobile data?',
    area: 'Speed and merchandising',
    a: [['Fast', 0], ['Fine, sometimes slow', 1], ['Slow', 3], ['Never checked', 2]],
  },
];

const LEAKS = {
  'Product pages': ['Shoppers who have to scroll to find the button often leave first.', 'Move the button, price and delivery date into the first screen.'],
  'Cart and checkout': ['A shipping cost that appears late is a common reason carts are left at checkout.', 'Show shipping early, or a free-shipping threshold in the cart.'],
  'Trust and proof': ['Without reviews near the price, a first-time buyer has only your word to go on.', 'Put a review summary, with photos, beside the price.'],
  'Order value': ['A cart with nothing to add leaves easy order value on the table.', 'Offer one relevant add-on or bundle in the cart.'],
  'Email and retention': ['Many carts are left on purpose. A reminder brings some of them back.', 'Set up a short abandoned-cart email series.'],
  'Speed and merchandising': ['Slow pages lose phone shoppers before anything else loads.', 'Cut heavy apps and images from the first screen.'],
};

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const track = (name) => { try { window.umami?.track(name); } catch { /* analytics is optional */ } };

export function mount(root) {
  if (!root) return () => {};
  const answers = [];
  let step = 0, started = false;

  const progress = (i) => `<div class="sc__bar" role="progressbar" aria-label="Progress" aria-valuemin="1" aria-valuemax="${QUESTIONS.length}" aria-valuenow="${i + 1}"><span style="width:${((i + 1) / QUESTIONS.length) * 100}%"></span></div>`;

  function renderQuestion(focus = true) {
    const Q = QUESTIONS[step];
    root.innerHTML = `
      <div class="sc__top">${progress(step)}<p class="sc__count">Question ${step + 1} of ${QUESTIONS.length}</p></div>
      <fieldset class="sc__q">
        <legend class="h">${esc(Q.q)}</legend>
        <div class="sc__opts">${Q.a.map(([label], i) => `<button type="button" class="sc__opt" data-i="${i}">${esc(label)}</button>`).join('')}</div>
      </fieldset>
      ${step > 0 ? '<button type="button" class="sc__back">Back</button>' : ''}`;
    if (focus) root.querySelector('.sc__opt')?.focus({ preventScroll: true });
  }

  function renderResult() {
    const scores = {};
    answers.forEach((ai, qi) => { const Q = QUESTIONS[qi]; scores[Q.area] = (scores[Q.area] || 0) + Q.a[ai][1]; });
    const top = Object.entries(scores).filter(([, s]) => s > 0).sort((a, b) => b[1] - a[1]).slice(0, 3);
    const summary = QUESTIONS.map((Q, i) => `${Q.area}: ${Q.a[answers[i]][0]}`).join('; ');
    try { sessionStorage.setItem('wm-quiz', summary); } catch { /* private mode */ }
    document.querySelectorAll('input[name="quiz"]').forEach((el) => { el.value = summary; });
    track('Store check: finished');
    const list = top.length
      ? `<ol class="sc__leaks">${top.map(([area], i) => `<li><span class="sc__n">${i + 1}</span><div><h3 class="h">${esc(area)}</h3><p>${esc(LEAKS[area][0])}</p><p class="sc__fix"><b>The usual fix:</b> ${esc(LEAKS[area][1])}</p></div></li>`).join('')}</ol>`
      : '<p class="sc__ok">Your basics look solid. The leaks that are left are less obvious, and that is what the audit looks for.</p>';
    root.innerHTML = `
      <div class="sc__result" tabindex="-1">
        <h2 class="h">${top.length ? `Your top ${top.length === 1 ? 'leak' : `${top.length} leaks`}.` : 'No obvious leaks.'}</h2>
        <p class="sc__lede">Based on your answers. The audit checks these on your actual store, ranks every stop it finds and says what each fix is worth.</p>
        ${list}
        <div class="sc__act"><a class="btn" href="#audit-form">Get my full audit, free</a><button type="button" class="sc__again">Start again</button></div>
      </div>`;
    root.querySelector('.sc__result')?.focus({ preventScroll: true });
  }

  const onClick = (e) => {
    const t = e.target;
    if (!(t instanceof Element)) return;
    const opt = t.closest('.sc__opt');
    if (opt) {
      if (!started) { started = true; track('Store check: started'); }
      answers[step] = Number(opt.getAttribute('data-i'));
      step += 1;
      if (step < QUESTIONS.length) renderQuestion(); else renderResult();
      return;
    }
    if (t.closest('.sc__back')) { step = Math.max(0, step - 1); renderQuestion(); return; }
    if (t.closest('.sc__again')) { answers.length = 0; step = 0; renderQuestion(); }
  };
  root.addEventListener('click', onClick);
  renderQuestion(false);
  return () => root.removeEventListener('click', onClick);
}

export { QUESTIONS };
