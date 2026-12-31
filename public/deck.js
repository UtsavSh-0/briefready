// Sections behave like a deck of cards: each one stays put while the next
// slides over it. A card taller than the screen only sticks once its bottom
// has been seen, so nothing is ever unreachable.
const still = matchMedia('(prefers-reduced-motion: reduce)');

export function createDeck(root) {
  const cards = [...root.querySelectorAll('.card')];
  const visible = () => cards.filter((c) => c.offsetParent !== null || c.getClientRects().length);
  let frame = 0;

  function layout() {
    frame = 0;
    const list = visible();
    const height = innerHeight;
    // Keep cards clear of the section bar while it is showing.
    const bar = root.querySelector('.sectionbar');
    const offset = bar && !bar.hidden && bar.offsetHeight ? bar.offsetHeight + 8 : 0;
    list.forEach((card, i) => {
      const top = Math.min(offset + 10 + Math.min(i, 5) * 10, height - card.offsetHeight - 16);
      card.style.top = `${top}px`;
      card.style.scrollMarginTop = `${offset + 10}px`;
    });
    const rects = list.map((c) => c.getBoundingClientRect());
    list.forEach((card, i) => {
      const next = rects[i + 1];
      const overlap = next ? rects[i].bottom - next.top : 0;
      const covered = Math.max(0, Math.min(1, overlap / Math.min(rects[i].height, height * 0.7)));
      card.style.setProperty('--covered', still.matches ? 0 : covered.toFixed(3));
    });
  }
  const queue = () => { if (!frame) frame = requestAnimationFrame(layout); };

  // Scrolls to something even if a later card is currently lying on top of it.
  function reveal(node, block = 'start') {
    root.classList.add('flat'); // measure from the unstacked positions
    node.scrollIntoView({ behavior: still.matches ? 'auto' : 'smooth', block });
    root.classList.remove('flat');
    queue();
  }
  root.addEventListener('focusin', (event) => {
    const own = event.target.closest('.card');
    if (!own) return;
    const box = event.target.getBoundingClientRect();
    const later = visible().slice(visible().indexOf(own) + 1);
    if (later.some((c) => c.getBoundingClientRect().top < box.bottom)) reveal(event.target, 'center');
  });

  const resize = new ResizeObserver(queue);
  cards.forEach((c) => resize.observe(c));
  const bar = root.querySelector('.sectionbar');
  if (bar) resize.observe(bar);
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  queue();
  return { reveal };
}
