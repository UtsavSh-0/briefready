import { findQuote, findVague } from './shared/core.js';

export const $ = (id) => document.getElementById(id);

// Text is only ever set as text or a form value, never parsed as HTML.
export function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
    else if (key in node) node[key] = value;
    else node.setAttribute(key, value);
  }
  node.append(...children.filter((c) => c !== null && c !== undefined && c !== false));
  return node;
}

/** The request with quoted phrases highlighted and vague words underlined. */
export function highlight(out, text, items, onMark) {
  const quotes = items.filter((i) => i.quote)
    .map((i) => ({ id: i.id, range: findQuote(text, i.quote) })).filter((q) => q.range);
  const vague = findVague(text);
  const cuts = new Set([0, text.length]);
  for (const { range } of quotes) cuts.add(range.start).add(range.end);
  for (const v of vague) cuts.add(v.start).add(v.end);
  const points = [...cuts].sort((a, b) => a - b);

  out.replaceChildren();
  for (let k = 0; k < points.length - 1; k++) {
    const [a, b] = [points[k], points[k + 1]];
    const ids = quotes.filter((q) => q.range.start <= a && q.range.end >= b).map((q) => q.id);
    const isVague = vague.some((v) => v.start <= a && v.end >= b);
    const piece = text.slice(a, b);
    if (ids.length) {
      const mark = el('mark', { textContent: piece, className: isVague ? 'vague' : '', 'data-items': ids.join(' ') });
      if (onMark) Object.assign(mark, { title: 'Show the matching item', onclick: () => onMark(ids[0]) });
      out.append(mark);
    } else if (isVague) {
      out.append(el('span', { textContent: piece, className: 'vague', title: 'Vague wording' }));
    } else out.append(piece);
  }
}
