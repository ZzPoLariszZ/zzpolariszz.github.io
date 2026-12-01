/**
 * Header menus of the product site (disclosure pattern): a button opens its
 * panel; Escape, a click outside or moving focus away closes it. With a mouse,
 * hovering opens a menu too, with a short grace period on the way out.
 */
const items = Array.from(document.querySelectorAll<HTMLElement>('[data-dropdown]'));

const buttonOf = (item: HTMLElement) => item.querySelector<HTMLButtonElement>('[data-dropdown-button]');
const isOpen = (item: HTMLElement) => item.classList.contains('is-open');
const timers = new WeakMap<HTMLElement, number>();
/** When hover last opened each menu: a click that follows straight after should not close it again. */
const hoverOpened = new WeakMap<HTMLElement, number>();

function open(item: HTMLElement) {
  for (const other of items) if (other !== item) close(other);
  window.clearTimeout(timers.get(item));
  item.classList.add('is-open');
  buttonOf(item)?.setAttribute('aria-expanded', 'true');
}

function close(item: HTMLElement, returnFocus = false) {
  window.clearTimeout(timers.get(item));
  if (!isOpen(item)) return;
  item.classList.remove('is-open');
  const button = buttonOf(item);
  button?.setAttribute('aria-expanded', 'false');
  if (returnFocus) button?.focus({ preventScroll: true });
}

const hover = matchMedia('(hover: hover) and (pointer: fine)');

for (const item of items) {
  const button = buttonOf(item);
  if (!button) continue;

  button.addEventListener('click', () => {
    const recent = performance.now() - (hoverOpened.get(item) ?? -Infinity) < 600;
    if (!isOpen(item)) open(item);
    else if (!recent) close(item);
  });

  item.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen(item)) {
      event.stopPropagation();
      close(item, true);
    }
  });

  item.addEventListener('focusout', (event) => {
    const next = event.relatedTarget as Node | null;
    if (next && !item.contains(next)) close(item);
  });

  item.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'mouse' || !hover.matches) return;
    window.clearTimeout(timers.get(item));
    timers.set(
      item,
      window.setTimeout(() => {
        if (!isOpen(item)) hoverOpened.set(item, performance.now());
        open(item);
      }, 60),
    );
  });

  item.addEventListener('pointerleave', (event) => {
    if (event.pointerType !== 'mouse' || !hover.matches) return;
    window.clearTimeout(timers.get(item));
    timers.set(item, window.setTimeout(() => close(item), 220));
  });
}

document.addEventListener('pointerdown', (event) => {
  for (const item of items) if (!item.contains(event.target as Node)) close(item);
});

// Closing on page hide keeps a restored (bfcache) page from showing an open menu.
addEventListener('pagehide', () => items.forEach((item) => close(item)));
