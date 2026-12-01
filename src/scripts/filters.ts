/**
 * Publication filters (topic × year × authorship × ranking). Progressive enhancement: the
 * full list is server-rendered; this script only hides non-matching items and
 * keeps the state in the URL (?topic=…&year=…&authorship=…&rank=…) so filtered views can be
 * shared. Ranking tokens cover both schemes, e.g. "ccf-a" and "icore-a*".
 *
 * Several values can be chosen in each filter: an item matches when it has any of
 * them, and the filters combine (an item must match every one in use). Clicking a
 * chosen chip again clears it; "All" clears its whole filter. In the URL, a filter
 * with several values repeats its key (?topic=a&topic=b).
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
  const state = {} as Record<Key, Set<string>>;
  for (const key of KEYS) {
    // Repeated keys, and comma-separated lists for good measure.
    const values = params.getAll(key).flatMap((value) => value.split(','));
    state[key] = new Set(values.map((value) => value.trim()).filter((value) => value && isValid(key, value)));
  }

  const apply = () => {
    let shown = 0;
    for (const item of items) {
      const match = KEYS.every((key) => state[key].size === 0 || valuesOf(item, key).some((value) => state[key].has(value)));
      item.hidden = !match;
      if (match) shown += 1;
    }
    for (const group of groups) group.hidden = !group.querySelector('[data-pub]:not([hidden])');
    for (const chip of chips) {
      const key = chip.dataset.filter as Key;
      const value = chip.dataset.value ?? '';
      // "All" is on while nothing in its filter is chosen.
      chip.setAttribute('aria-pressed', String(value === '' ? state[key].size === 0 : state[key].has(value)));
    }
    const filtered = KEYS.some((key) => state[key].size > 0);
    if (status) {
      status.textContent = filtered
        ? `Showing ${shown} of ${total} publication${total === 1 ? '' : 's'}`
        : `Showing all ${total} publication${total === 1 ? '' : 's'}`;
    }
    if (empty) empty.hidden = shown > 0;
    if (moreCount) {
      const active = MORE.reduce((count, key) => count + state[key].size, 0);
      moreCount.hidden = active === 0;
      moreCount.textContent = String(active);
    }
    for (const reset of resets) if (!reset.closest('[data-filter-empty]')) reset.hidden = !filtered;

    const url = new URL(location.href);
    for (const key of KEYS) {
      url.searchParams.delete(key);
      for (const value of state[key]) url.searchParams.append(key, value);
    }
    history.replaceState(history.state, '', url);
  };

  root.addEventListener('click', (event) => {
    const chip = (event.target as Element).closest<HTMLButtonElement>('[data-filter]');
    if (!chip) return;
    const chosen = state[chip.dataset.filter as Key];
    const value = chip.dataset.value ?? '';
    if (value === '') chosen.clear();
    else if (chosen.has(value)) chosen.delete(value);
    else chosen.add(value);
    apply();
  });

  for (const reset of resets) {
    reset.addEventListener('click', () => {
      for (const key of KEYS) state[key].clear();
      apply();
      chips[0]?.focus({ preventScroll: true });
    });
  }

  // A shared link that filters by a hidden facet opens the section, so the choice is visible.
  setOpen(MORE.some((key) => state[key].size > 0));
  apply();
}
