/**
 * Stop the skeleton pulse once an image has actually loaded (or failed).
 * Images are never hidden; the skeleton only sits behind them.
 */
for (const frame of document.querySelectorAll<HTMLElement>('.skeleton')) {
  const img = frame.querySelector('img');
  if (!img) continue;
  const done = () => frame.classList.add('is-loaded');
  if (img.complete) done();
  else {
    img.addEventListener('load', done, { once: true });
    img.addEventListener('error', done, { once: true });
  }
}
