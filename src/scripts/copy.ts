/**
 * Copy buttons: `data-copy="<element id>"` copies that element's text;
 * `data-copy-url` copies the page URL. Falls back to selecting the text.
 */
async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

function selectContents(el: Element) {
  const range = document.createRange();
  range.selectNodeContents(el);
  const selection = getSelection();
  selection?.removeAllRanges();
  selection?.addRange(range);
}

function confirm(button: HTMLElement, ok: boolean) {
  const label = button.querySelector<HTMLElement>('[data-copy-label]');
  const original = label?.dataset.original ?? label?.textContent ?? '';
  if (label) {
    label.dataset.original = original;
    label.textContent = ok ? 'Copied' : 'Selected';
  }
  button.classList.toggle('is-copied', ok);
  window.setTimeout(() => {
    if (label) label.textContent = original;
    button.classList.remove('is-copied');
  }, 2000);
}

if (!(window as unknown as { __copyBound?: boolean }).__copyBound) {
  (window as unknown as { __copyBound?: boolean }).__copyBound = true;
  document.addEventListener('click', async (event) => {
    const button = (event.target as Element | null)?.closest<HTMLElement>('[data-copy], [data-copy-url]');
    if (!button) return;
    if (button.hasAttribute('data-copy-url')) {
      confirm(button, await copyText(location.href.split('#')[0]));
      return;
    }
    const target = document.getElementById(button.dataset.copy ?? '');
    if (!target) return;
    const ok = await copyText(target.textContent ?? '');
    if (!ok) selectContents(target);
    confirm(button, ok);
  });
}
