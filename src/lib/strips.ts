// Horizontal strips that feel alive: they move by themselves while visible, can be dragged with the mouse,
// and stop whenever the visitor takes over (hover, focus, touch, wheel, drag). Nothing moves with
// prefers-reduced-motion; dragging still works.

type Mode = 'drift' | 'step' | 'none';

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const lightboxOpen = () => {
  const lb = document.querySelector<HTMLElement>('[data-lb]');
  return !!lb && lb.style.display !== 'none';
};

export function liven(el: HTMLElement | null, mode: Mode) {
  if (!el) return;
  let visible = false;
  let hover = false;
  let focus = false;
  let dragging = false;
  let resumeAt = 0;
  const hold = (ms = 5000) => { resumeAt = performance.now() + ms; };
  const idle = () => visible && !hover && !focus && !dragging && !lightboxOpen() && performance.now() > resumeAt && !reduced();

  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.35 }).observe(el);
  el.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hover = true; });
  el.addEventListener('pointerleave', () => { hover = false; });
  el.addEventListener('focusin', () => { focus = true; });
  el.addEventListener('focusout', () => { focus = false; });
  el.addEventListener('touchstart', () => hold(), { passive: true });
  el.addEventListener('wheel', () => hold(), { passive: true });
  el.addEventListener('strip:hold', () => hold());   // arrow buttons outside the strip

  // ---- mouse drag (touch already scrolls natively)
  let startX = 0, startLeft = 0, moved = 0;
  const snap = el.style.scrollSnapType;
  el.style.cursor = 'grab';
  el.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    dragging = true; moved = 0; startX = e.clientX; startLeft = el.scrollLeft;
    el.style.scrollSnapType = 'none';
    el.style.cursor = 'grabbing';
  });
  addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    moved = Math.max(moved, Math.abs(dx));
    el.scrollLeft = startLeft - dx;
    if (moved > 4) e.preventDefault();
  });
  addEventListener('pointerup', () => {
    if (!dragging) return;
    dragging = false;
    el.style.cursor = 'grab';
    el.style.scrollSnapType = snap;
    hold();
  });
  // a drag is not a click on the screenshot under the pointer
  el.addEventListener('click', (e) => { if (moved > 4) { e.preventDefault(); e.stopPropagation(); moved = 0; } }, true);
  el.addEventListener('dragstart', (e) => e.preventDefault());

  const max = () => el.scrollWidth - el.clientWidth;

  // the browser scrollbar is hidden (it jumped around while the strip moves); a thin gold progress line
  // under the strip shows where you are instead
  el.classList.add('strip-live');
  const track = document.createElement('div');
  track.className = 'strip-progress';
  track.setAttribute('aria-hidden', 'true');
  const bar = document.createElement('span');
  track.append(bar);
  el.after(track);
  const paint = () => {
    const m = max();
    const view = el.clientWidth / el.scrollWidth;
    bar.style.width = `${Math.max(8, view * 100)}%`;
    bar.style.transform = `translateX(${m > 0 ? (el.scrollLeft / m) * (100 / Math.max(view, 0.08) - 100) : 0}%)`;
    track.style.visibility = m > 4 ? 'visible' : 'hidden';
  };
  el.addEventListener('scroll', paint, { passive: true });
  addEventListener('resize', paint);
  paint();

  if (mode === 'drift') {
    // slow continuous pan, bouncing at the ends
    let dir = 1, pos = el.scrollLeft, last = performance.now();
    const tick = (t: number) => {
      const dt = Math.min(64, t - last); last = t;
      if (idle() && max() > 0) {
        if (Math.abs(pos - el.scrollLeft) > 2) pos = el.scrollLeft;   // the visitor scrolled: continue from there
        pos += dir * dt * 0.045;                                       // ~45 px/s
        if (pos >= max()) { pos = max(); dir = -1; hold(1500); }
        if (pos <= 0) { pos = 0; dir = 1; hold(1500); }
        el.scrollLeft = pos;
      } else pos = el.scrollLeft;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  } else if (mode === 'step') {
    // one slide every few seconds, back to the start after the last
    setInterval(() => {
      if (!idle()) return;
      const items = Array.from(el.children) as HTMLElement[];
      const pad = items[0]?.offsetLeft ?? 0;
      const next = items.find((it) => it.offsetLeft - pad > el.scrollLeft + 8);
      if (!next || el.scrollLeft >= max() - 8) el.scrollTo({ left: 0, behavior: 'smooth' });
      else el.scrollTo({ left: Math.min(max(), next.offsetLeft - pad), behavior: 'smooth' });
    }, 4500);
  }
}
