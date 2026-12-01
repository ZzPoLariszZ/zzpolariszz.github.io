/**
 * A copy button on every command block of the Local API pages: each `pre`
 * inside an element with `data-copy-code` gets one, and a click puts its
 * command on the clipboard. The labels come from that element's
 * `data-copy-code` and `data-copy-done`, in the page's language. Without a
 * script there is no button, and the command can still be selected by hand.
 */
const ICON = {
  copy: 'M9 9h11v11H9zM5 15H4V4h11v1',
  check: 'M5 12.5 9.5 17 19 7',
};
const svg = (path: string) =>
  `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;

/** Copies the text; where the clipboard is out of reach, selects it for the reader to copy instead. */
async function copy(text: string, element: Element): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const range = document.createRange();
    range.selectNodeContents(element);
    getSelection()?.removeAllRanges();
    getSelection()?.addRange(range);
    return false;
  }
}

for (const root of document.querySelectorAll<HTMLElement>('[data-copy-code]')) {
  const label = root.dataset.copyCode ?? 'Copy';
  const done = root.dataset.copyDone ?? 'Copied';
  for (const pre of root.querySelectorAll<HTMLPreElement>('pre')) {
    if (pre.parentElement?.classList.contains('copyable')) continue;
    const wrap = document.createElement('div');
    wrap.className = 'copyable';
    pre.replaceWith(wrap);
    wrap.append(pre);

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'copyable__button';
    const text = document.createElement('span');
    text.textContent = label;
    button.innerHTML = svg(ICON.copy);
    button.append(text);
    wrap.append(button);

    let timer = 0;
    button.addEventListener('click', async () => {
      const code = pre.querySelector('code') ?? pre;
      if (!(await copy(code.textContent?.replace(/\n+$/, '') ?? '', code))) return;
      button.classList.add('is-done');
      button.querySelector('svg')!.outerHTML = svg(ICON.check);
      text.textContent = done;
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        button.classList.remove('is-done');
        button.querySelector('svg')!.outerHTML = svg(ICON.copy);
        text.textContent = label;
      }, 1600);
    });
  }
}
