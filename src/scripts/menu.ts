/** Mobile navigation sheet: open/close, Escape, outside click, focus return. */
const button = document.querySelector<HTMLButtonElement>('[data-menu-button]');
const sheet = document.getElementById('site-menu');

if (button && sheet) {
  const isOpen = () => button.getAttribute('aria-expanded') === 'true';

  const onKey = (event: KeyboardEvent) => {
    if (event.key === 'Escape') close();
  };

  const onPointer = (event: Event) => {
    const target = event.target as Node;
    if (!sheet.contains(target) && !button.contains(target)) close(false);
  };

  function open() {
    sheet!.hidden = false;
    button!.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => sheet!.classList.add('is-open'));
    sheet!.querySelector<HTMLAnchorElement>('a')?.focus({ preventScroll: true });
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer, true);
  }

  function close(returnFocus = true) {
    sheet!.classList.remove('is-open');
    sheet!.hidden = true;
    button!.setAttribute('aria-expanded', 'false');
    if (returnFocus) button!.focus({ preventScroll: true });
    document.removeEventListener('keydown', onKey);
    document.removeEventListener('pointerdown', onPointer, true);
  }

  button.addEventListener('click', () => (isOpen() ? close() : open()));
  matchMedia('(min-width: 834px)').addEventListener('change', (event) => {
    if (event.matches && isOpen()) close(false);
  });
}
