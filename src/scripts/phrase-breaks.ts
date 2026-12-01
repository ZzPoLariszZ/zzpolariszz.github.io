/**
 * A text the browser sets in two lines breaks after a comma or a full stop
 * when that evens the two lines out, as a typesetter would set it by hand:
 * "Install Snowflake Method from Obsidian’s community plugins. / It is free,
 * works offline and keeps every word in your vault."
 *
 * Only blocks of exactly two lines are touched, only at punctuation, and only
 * when both lines still fit and the second keeps at least five words (or five
 * Chinese characters). It runs once the fonts are in and again when the width
 * changes, so it holds on every screen. Without it the text simply wraps.
 */
const ROOTS = 'main, footer';
/** Text in these is never broken: code, controls, tables and anything marked so. */
const SKIP = 'pre, code, kbd, svg, table, button, select, textarea, nav, [data-no-phrase-break]';
const MARK = 'data-phrase-break';
const CJK = /\p{Script=Han}/u;
/**
 * Marks that end a phrase: followed by a space in English. The Chinese list
 * comma (、) is not one: it sits inside a list, which must stay whole.
 */
const LATIN_STOP = /[,.;:!?](?=\s)/g;
const CJK_STOP = /[，。；：！？]/g;
/** A full stop ends a sentence, the best place of all for a break. */
const SENTENCE_END = /[.!?。！？]$/;

type Line = { mid: number; left: number; right: number; text: string };

const isInline = (el: Element) => {
  const display = getComputedStyle(el).display;
  return display === 'inline' || display === 'contents';
};

/** The lines a block's own text sits on, from the boxes of its text. */
function lines(block: Element): Line[] {
  const size = parseFloat(getComputedStyle(block).fontSize) || 16;
  const found: Line[] = [];
  const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const text = node as Text;
    if (!text.data.trim() || text.parentElement?.closest('svg')) continue;
    range.selectNodeContents(text);
    for (const rect of range.getClientRects()) {
      if (!rect.width || !rect.height) continue;
      const mid = (rect.top + rect.bottom) / 2;
      const line = found.find((l) => Math.abs(l.mid - mid) < size * 0.6);
      if (line) {
        line.left = Math.min(line.left, rect.left);
        line.right = Math.max(line.right, rect.right);
      } else found.push({ mid, left: rect.left, right: rect.right, text: '' });
    }
  }
  return found.sort((a, b) => a.mid - b.mid);
}

const width = (line: Line) => line.right - line.left;
const balance = (two: Line[]) => Math.min(width(two[0]), width(two[1])) / Math.max(width(two[0]), width(two[1]));

/** Words (English) or characters (Chinese) in a piece of text. */
function units(text: string) {
  if (CJK.test(text)) return (text.match(/\p{Script=Han}/gu) ?? []).length + (text.match(/[A-Za-z0-9]+/g) ?? []).length;
  return text.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
}

/** Blocks with text of their own (not nested blocks) inside the roots. */
function blocks(): Element[] {
  const found = new Set<Element>();
  for (const root of document.querySelectorAll(ROOTS)) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const text = node as Text;
      if (!text.data.trim()) continue;
      let el = text.parentElement;
      if (!el || el.closest(SKIP)) continue;
      while (el && el !== root && isInline(el)) el = el.parentElement;
      if (el && el !== root) found.add(el);
    }
  }
  return [...found];
}

function remove(block: Element) {
  for (const br of block.querySelectorAll(`br[${MARK}]`)) {
    const parent = br.parentNode;
    br.remove();
    parent?.normalize();
  }
}

/** The phrase between two stops is a real phrase, not one item of a short list. */
function phraseLength(text: string) {
  return CJK.test(text) ? (text.match(/\p{Script=Han}/gu) ?? []).length : units(text);
}

/** Every place in the block where a phrase ends, as [text node, offset after the mark]. */
function stops(block: Element): [Text, number][] {
  const found: [Text, number][] = [];
  const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const text = node as Text;
    if (text.parentElement?.closest(SKIP)) continue;
    for (const pattern of [LATIN_STOP, CJK_STOP]) {
      for (const match of text.data.matchAll(pattern)) found.push([text, match.index! + 1]);
    }
  }
  return found;
}

function breakAt(text: Text, offset: number): HTMLBRElement {
  const rest = text.splitText(offset);
  const br = document.createElement('br');
  br.setAttribute(MARK, '');
  rest.before(br);
  return br;
}

function textBefore(block: Element, br: Element) {
  const range = document.createRange();
  range.setStart(block, 0);
  range.setEndBefore(br);
  return range.toString();
}

function textAfter(block: Element, br: Element) {
  const range = document.createRange();
  range.setStartAfter(br);
  range.setEnd(block, block.childNodes.length);
  return range.toString();
}

function place(block: Element) {
  if (block.querySelector('br')) return;
  const natural = lines(block);
  if (natural.length !== 2 || !block.getClientRects().length) return;
  const before = balance(natural);
  if (before >= 0.8) return;

  let best: { text: Text; offset: number; score: number; even: number } | undefined;
  const whole = block.textContent ?? '';
  for (const [text, offset] of stops(block)) {
    // A stop at the very end of the block is no break at all.
    if (!text.data.slice(offset).trim() && !text.nextSibling && text.parentNode === block) continue;
    const br = breakAt(text, offset);
    const head = textBefore(block, br).trim();
    const tail = textAfter(block, br).trim();
    // The phrases on either side of a comma must be phrases, not single items of a list.
    const sentence = SENTENCE_END.test(head);
    const marks = /[,.;:!?，。；：！？]/;
    const around = [head.slice(0, -1).split(marks).pop() ?? '', tail.split(marks)[0] ?? ''];
    const phrases = sentence || around.every((part) => phraseLength(part) >= (CJK.test(whole) ? 4 : 3));
    const set = lines(block);
    const ok = phrases && set.length === 2 && units(tail) >= 5;
    const even = ok ? balance(set) : 0;
    // A sentence's end is worth a little less evenness than a comma.
    const score = even + (sentence ? 0.15 : 0);
    const parent = br.parentNode;
    br.remove();
    parent?.normalize();
    if (ok && (!best || score > best.score)) best = { text, offset, score, even };
  }
  // Each trial break was undone with normalize(), which keeps the first text node, so the stop still stands.
  if (best && best.even >= 0.5 && best.even > before + 0.1) breakAt(best.text, best.offset);
}

function run() {
  for (const block of blocks()) remove(block);
  for (const block of blocks()) place(block);
}

let width0 = innerWidth;
let timer = 0;
document.fonts.ready.then(() => {
  run();
  addEventListener('resize', () => {
    if (innerWidth === width0) return;
    width0 = innerWidth;
    clearTimeout(timer);
    timer = window.setTimeout(run, 150);
  });
  // Text in a closed <details> has no lines until it opens.
  document.addEventListener(
    'toggle',
    (event) => {
      const details = event.target as HTMLDetailsElement;
      if (details.open) for (const block of blocks()) if (details.contains(block)) place(block);
    },
    true,
  );
});
