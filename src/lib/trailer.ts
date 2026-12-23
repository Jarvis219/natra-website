// Click-to-load YouTube player: no third-party request until the visitor presses play.
// A button with data-into="<id>" (the small cards under the trailer) plays in that element (the big frame)
// instead of in its own place: YouTube's controls cover a player as small as a card.
export function wireTrailer() {
  document.querySelectorAll<HTMLButtonElement>('button.facade[data-yt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.yt;
      if (!id) return;
      const f = document.createElement('iframe');
      f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&playsinline=1`;
      f.title = btn.getAttribute('aria-label') ?? 'Trailer';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      f.style.cssText = 'display:block;width:100%;aspect-ratio:16/9;border:0';
      const into = btn.dataset.into ? document.getElementById(btn.dataset.into) : null;
      if (into) {
        into.replaceChildren(f);
        document.querySelectorAll('button.facade[data-into]').forEach((b) => b.removeAttribute('aria-current'));
        btn.setAttribute('aria-current', 'true');
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        into.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
      } else {
        btn.replaceWith(f);
      }
    });
  });
}
