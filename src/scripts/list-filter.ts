/**
 * Filters a grouped list (GroupedIndex.astro) as you type: rows that match
 * every word stay; parts and sections with none left hide, and so do their
 * links in the sidebar.
 */
const indexRoot = document.querySelector<HTMLElement>('[data-index]');

if (indexRoot) {
  const query = indexRoot.querySelector<HTMLInputElement>('[data-index-query]');
  const rows = Array.from(indexRoot.querySelectorAll<HTMLElement>('[data-index-row]'));
  const parts = Array.from(indexRoot.querySelectorAll<HTMLElement>('[data-index-part]'));
  const sections = Array.from(indexRoot.querySelectorAll<HTMLElement>('[data-index-section]'));
  const empty = indexRoot.querySelector<HTMLElement>('[data-index-empty]');

  const apply = () => {
    const words = (query?.value ?? '').toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    for (const row of rows) {
      const text = row.dataset.search ?? '';
      const ok = words.every((word) => text.includes(word));
      row.hidden = !ok;
      if (ok) shown++;
    }
    for (const part of parts) part.hidden = part.querySelector('[data-index-row]:not([hidden])') === null;
    for (const section of sections) {
      const any = section.querySelector('[data-index-row]:not([hidden])') !== null;
      section.hidden = !any;
      const link = indexRoot.querySelector<HTMLElement>(`[data-index-link="${section.dataset.indexSection}"]`);
      if (link) link.hidden = !any;
    }
    if (empty) empty.hidden = shown > 0;
  };

  query?.addEventListener('input', apply);
}
