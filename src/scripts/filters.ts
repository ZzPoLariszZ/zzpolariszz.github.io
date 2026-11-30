/**
 * Publication filters (topic × year × authorship × ranking). Progressive enhancement: the
 * full list is server-rendered; this script only hides non-matching items and
 * keeps the state in the URL (?topic=…&year=…&authorship=…&rank=…) so filtered views can be
 * shared. Ranking tokens cover both schemes, e.g. "ccf-a" and "icore-a*".
 */
const KEYS = ['topic', 'year', 'authorship', 'rank'] as const;
type Key = (typeof KEYS)[number];
/** Filters behind "More filters" (topic is always visible). */
const MORE: Key[] = ['year', 'authorship', 'rank'];

/** Each item's values for a filter (topics and rankings hold several, space-separated). */
const valuesOf = (item: HTMLElement, key: Key) =>
  (key === 'topic' ? (item.dataset.topics ?? '') : (item.dataset[key] ?? '')).split(' ');

const root = document.querySelector<HTMLElement>('[data-filters]');

if (root) {
  const items = Array.from(document.querySelectorAll<HTMLElement>('[data-pub]'));
  const groups = Array.from(document.querySelectorAll<HTMLElement>('[data-year-group]'));
  const chips = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-filter]'));
  const status = root.querySelector<HTMLElement>('[data-filter-status]');
  const empty = document.querySelector<HTMLElement>('[data-filter-empty]');
  const resets = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-filter-reset]'));
  const toggle = root.querySelector<HTMLButtonElement>('[data-filters-toggle]');
  const more = root.querySelector<HTMLElement>('[data-filters-more]');
  const moreCount = root.querySelector<HTMLElement>('[data-filters-count]');
  const total = items.length;

  const setOpen = (open: boolean) => {
    if (!toggle || !more) return;
    toggle.setAttribute('aria-expanded', String(open));
    more.toggleAttribute('data-open', open);
    more.inert = !open;
  };
  toggle?.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));

  const isValid = (key: Key, value: string) =>
    value === '' || chips.some((chip) => chip.dataset.filter === key && chip.dataset.value === value);

  const params = new URLSearchParams(location.search);
  const state = {} as Record<Key, string>;
  for (const key of KEYS) {
    const value = params.get(key) ?? '';
    state[key] = isValid(key, value) ? value : '';
  }

  const apply = () => {
    let shown = 0;
    for (const item of items) {
      const match = KEYS.every((key) => !state[key] || valuesOf(item, key).includes(state[key]));
      item.hidden = !match;
      if (match) shown += 1;
    }
    for (const group of groups) group.hidden = !group.querySelector('[data-pub]:not([hidden])');
    for (const chip of chips) {
      const key = chip.dataset.filter as Key;
      chip.setAttribute('aria-pressed', String(state[key] === chip.dataset.value));
    }
    const filtered = KEYS.some((key) => state[key]);
    if (status) {
      status.textContent = filtered
        ? `Showing ${shown} of ${total} publication${total === 1 ? '' : 's'}`
        : `Showing all ${total} publication${total === 1 ? '' : 's'}`;
    }
    if (empty) empty.hidden = shown > 0;
    if (moreCount) {
      const active = MORE.filter((key) => state[key]).length;
      moreCount.hidden = active === 0;
      moreCount.textContent = String(active);
    }
    for (const reset of resets) if (!reset.closest('[data-filter-empty]')) reset.hidden = !filtered;

    const url = new URL(location.href);
    for (const key of KEYS) {
      if (state[key]) url.searchParams.set(key, state[key]);
      else url.searchParams.delete(key);
    }
    history.replaceState(history.state, '', url);
  };

  root.addEventListener('click', (event) => {
    const chip = (event.target as Element).closest<HTMLButtonElement>('[data-filter]');
    if (!chip) return;
    state[chip.dataset.filter as Key] = chip.dataset.value ?? '';
    apply();
  });

  for (const reset of resets) {
    reset.addEventListener('click', () => {
      for (const key of KEYS) state[key] = '';
      apply();
      chips[0]?.focus({ preventScroll: true });
    });
  }

  // A shared link that filters by a hidden facet opens the section, so the choice is visible.
  setOpen(MORE.some((key) => state[key]));
  apply();
}
