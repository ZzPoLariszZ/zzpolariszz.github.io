/**
 * Scroll reveal, modelled on claude.com: content below the fold fades up as it
 * enters the viewport. Safety rules:
 * - CSS never hides anything; this script hides only elements that start below
 *   the fold, so if it never runs, everything is simply visible.
 * - Skipped entirely for reduced motion or without IntersectionObserver.
 */
const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (elements.length > 0 && !calm && 'IntersectionObserver' in window) {
  const fold = window.innerHeight * 0.94;
  // Measure everything first, then write, to avoid layout thrashing.
  const below = elements.filter((el) => el.getBoundingClientRect().top > fold);

  let queue: HTMLElement[] = [];
  let scheduled = false;

  const flush = () => {
    scheduled = false;
    queue.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
    queue.forEach((el, i) => {
      el.style.transitionDelay = `${Math.min(i, 5) * 100}ms`;
      el.classList.remove('is-pending');
      el.addEventListener('transitionend', () => el.style.removeProperty('transition-delay'), { once: true });
    });
    queue = [];
  };

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        queue.push(entry.target as HTMLElement);
      }
      if (queue.length > 0 && !scheduled) {
        scheduled = true;
        requestAnimationFrame(flush);
      }
    },
    { rootMargin: '0px 0px -12% 0px' },
  );

  for (const el of below) {
    el.classList.add('is-pending');
    observer.observe(el);
  }
}
