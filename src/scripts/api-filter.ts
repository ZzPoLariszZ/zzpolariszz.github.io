/**
 * Filters the API reference by text and access level. Operations that match
 * stay; groups with none left hide, and so do their links in the sidebar.
 * Following a link to an operation opens it.
 */
const refRoot = document.querySelector<HTMLElement>('[data-api-ref]');

if (refRoot) {
  const query = refRoot.querySelector<HTMLInputElement>('[data-api-query]');
  const chips = Array.from(refRoot.querySelectorAll<HTMLButtonElement>('[data-api-access]'));
  const ops = Array.from(refRoot.querySelectorAll<HTMLElement>('[data-api-op]'));
  const tags = Array.from(refRoot.querySelectorAll<HTMLElement>('[data-api-tag]'));
  const empty = refRoot.querySelector<HTMLElement>('[data-api-empty]');
  let access = '';

  const apply = () => {
    const words = (query?.value ?? '').toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    for (const op of ops) {
      const text = op.dataset.search ?? '';
      const ok = (!access || op.dataset.access === access) && words.every((w) => text.includes(w));
      op.hidden = !ok;
      if (ok) shown++;
    }
    for (const tag of tags) {
      const any = tag.querySelector('[data-api-op]:not([hidden])') !== null;
      tag.hidden = !any;
      const link = refRoot.querySelector<HTMLElement>(`[data-tag-link="${tag.dataset.apiTag}"]`);
      if (link) link.hidden = !any;
    }
    if (empty) empty.hidden = shown > 0;
  };

  query?.addEventListener('input', apply);
  for (const chip of chips) {
    chip.addEventListener('click', () => {
      access = chip.dataset.apiAccess ?? '';
      for (const c of chips) c.setAttribute('aria-pressed', String(c === chip));
      apply();
    });
  }

  const openFromHash = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    const target = id ? document.getElementById(id) : null;
    const details = target?.matches('[data-api-op]') ? target.querySelector('details') : null;
    if (details) {
      details.open = true;
      target!.scrollIntoView({ block: 'start' });
    }
  };
  addEventListener('hashchange', openFromHash);
  openFromHash();
}
