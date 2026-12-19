export function smoothScrollTo(targetY, reduce = false) {
  const top = Math.max(0, targetY);
  if (reduce || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo(0, top);
    return;
  }
  const start = window.scrollY;
  const dist = top - start;
  if (Math.abs(dist) < 2) return;
  const duration = Math.min(1400, Math.max(750, Math.abs(dist) * 0.55));
  let t0 = null;
  // smoother easeInOutQuint-ish
  const ease = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));
  const step = (ts) => {
    if (!t0) t0 = ts;
    const p = Math.min((ts - t0) / duration, 1);
    window.scrollTo(0, start + dist * ease(p));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export function scrollToHash(href, offset = 84) {
  const el = document.querySelector(href);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  smoothScrollTo(top);
}
