// Click-to-load YouTube player: no third-party request until the visitor presses play.
export function wireTrailer() {
  document.querySelectorAll<HTMLButtonElement>('button.facade[data-yt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.yt;
      if (!id) return;
      const f = document.createElement('iframe');
      f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`;
      f.title = btn.getAttribute('aria-label') ?? 'Trailer';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      f.style.cssText = 'display:block;width:100%;aspect-ratio:16/9;border:0';
      btn.replaceWith(f);
    });
  });
}
