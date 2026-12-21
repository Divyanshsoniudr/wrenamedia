/**
 * "Watch one fix" as a scroll story (Wrena Media homepage).
 *
 * The ink panel becomes tall and its stage (copy + phone) stays pinned. Scrolling through
 * the panel plays the fix in three steps, and scrolling back rewinds it:
 *   0 Before   long description pushes the buy button below the fold; photo: the bottle
 *   1 The fix  the description folds away and the button rises above the fold; photo: the texture
 *   2 After    the fold line turns green and the result counts up; photo: the range
 * The active step is highlighted beside the phone (only the active one shows on phones).
 *
 * With reduced motion nothing is pinned or moved: the section shows its finished state.
 * Without this script (the design canvas), the section keeps its short looping animation.
 */
const DESC = 166;                       // description height before the fix (px)
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (k) => k * k * (3 - 2 * k);

export function mount(demo) {
  if (!demo) return () => {};
  const steps = [...demo.querySelectorAll('[data-step]')];
  const imgs = [...demo.querySelectorAll('.phone__gal .phone__img')];
  const dots = [...demo.querySelectorAll('.phone__dots i')];
  const count = demo.querySelector('[data-count]');
  const stage = demo.querySelector('.demo__stage');
  const target = Number(count?.dataset.count || 0);

  const show = (step) => {
    steps.forEach((li, i) => li.classList.toggle('is-on', i === step));
    imgs.forEach((im, i) => im.classList.toggle('is-on', i === step));
    dots.forEach((d, i) => d.classList.toggle('is-on', i === step));
  };

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // finished state, no pinning
    demo.style.setProperty('--fix', '1');
    show(2);
    steps.forEach((li) => li.classList.add('is-on'));
    return () => {};
  }

  demo.classList.add('is-scroll');
  let step = -1, raf = 0, counted = false, countRaf = 0;

  const countUp = () => {
    if (!count || counted) return;
    counted = true;
    const t0 = performance.now();
    const tick = (now) => {
      const k = clamp((now - t0) / 900);
      count.textContent = `${Math.round(target * ease(k))}%`;
      if (k < 1) countRaf = requestAnimationFrame(tick);
    };
    countRaf = requestAnimationFrame(tick);
  };

  const update = () => {
    raf = 0;
    const r = demo.getBoundingClientRect();
    const run = demo.offsetHeight - (stage?.offsetHeight || 0);
    const p = run > 0 ? clamp(-r.top / run) : 0;
    // the fix itself happens across the middle third
    const fix = ease(clamp((p - 0.3) / 0.3));
    demo.style.setProperty('--fix', fix.toFixed(3));
    demo.style.setProperty('--desc', `${(DESC * (1 - fix)).toFixed(1)}px`);
    const s = p < 0.33 ? 0 : p < 0.66 ? 1 : 2;
    if (s !== step) {
      step = s; show(s);
      if (s === 2) countUp();
      if (s < 2 && counted) { counted = false; cancelAnimationFrame(countRaf); if (count) count.textContent = `${target}%`; }
    }
  };
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  update();

  return () => {
    removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll);
    cancelAnimationFrame(raf); cancelAnimationFrame(countRaf);
    demo.classList.remove('is-scroll');
  };
}
