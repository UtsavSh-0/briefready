// A large corner rabbit that holds the progress board in its paws.
// Static SVG markup only; all changing text is set with textContent.
const STEPS = [
  ['reading', 'Reading request'], ['extracting', 'AI extracting'], ['checking', 'Checking quotes'],
  ['gaps', 'Finding gaps'], ['building', 'Building brief'],
];
const SAY = {
  idle: 'Ready when you are', listen: 'I’m listening…', sleep: 'Napping…', pet: 'That tickles!',
  reading: 'Reading it…', extracting: 'Thinking hard…', checking: 'Checking quotes…',
  gaps: 'Sniffing out gaps…', building: 'Writing it up…', done: 'All done!', error: 'Oh no, it stopped',
};

const row = ([key, label], i) => `
  <g class="step" data-row="${key}">
    <circle cx="50" cy="${189 + i * 14}" r="4.5"/>
    <path d="M47.5 ${189 + i * 14}l2 2 3.5-4"/>
    <text x="60" y="${192.5 + i * 14}">${label}</text>
  </g>`;

const SVG = `
<svg viewBox="0 0 220 292" aria-hidden="true">
<g class="bunny">
  <g class="body" fill="#fff" stroke="#172033" stroke-width="3" stroke-linejoin="round">
    <circle class="tail" cx="176" cy="242" r="17"/>
    <ellipse cx="110" cy="208" rx="66" ry="68"/>
    <ellipse class="foot l" cx="72" cy="274" rx="27" ry="13"/><ellipse class="foot r" cx="148" cy="274" rx="27" ry="13"/>
  </g>
  <g class="head">
    <g stroke="#172033" stroke-width="3" stroke-linejoin="round" fill="#fff">
      <g class="ear l"><path d="M82 72C60 56 52 6 70 4s36 34 32 64z"/><path fill="#f4b8c4" stroke="none" d="M81 57C69 42 64 16 71 15s19 24 18 47z"/></g>
      <g class="ear r"><path d="M138 72c22-16 30-66 12-68s-36 34-32 64z"/><path fill="#f4b8c4" stroke="none" d="M139 57c12-15 17-41 10-42s-19 24-18 47z"/></g>
      <ellipse cx="110" cy="107" rx="58" ry="47"/>
    </g>
    <ellipse cx="72" cy="122" rx="10" ry="6" fill="#f4b8c4" opacity=".6"/><ellipse cx="148" cy="122" rx="10" ry="6" fill="#f4b8c4" opacity=".6"/>
    <g class="eyes">
      <circle cx="88" cy="99" r="11" fill="#edf0f6"/><circle cx="132" cy="99" r="11" fill="#edf0f6"/>
      <g class="pupil"><g fill="#172033"><circle cx="88" cy="99" r="7"/><circle cx="132" cy="99" r="7"/></g>
        <g fill="#fff"><circle cx="90.5" cy="96.5" r="2.3"/><circle cx="134.5" cy="96.5" r="2.3"/></g></g>
    </g>
    <path class="lids" d="M77 100q11 8 22 0M121 100q11 8 22 0" fill="none" stroke="#172033" stroke-width="3" stroke-linecap="round"/>
    <path class="nose" d="M103 116h14l-7 8z" fill="#e47f96"/>
    <g class="mouth" fill="none" stroke="#172033" stroke-width="2.5" stroke-linecap="round">
      <path d="M110 124q-5 10-13 5M110 124q5 10 13 5"/></g>
    <path class="smile" d="M96 129q14 18 28 0z" fill="#e47f96" stroke="#172033" stroke-width="2.5"/>
    <ellipse class="yawn" cx="110" cy="134" rx="8" ry="10" fill="#e47f96" stroke="#172033" stroke-width="2.5"/>
    <g class="whiskers" stroke="#172033" stroke-width="1.5" stroke-linecap="round">
      <path d="M82 118l-36-6M82 125l-34 4M138 118l36-6M138 125l34 4"/></g>
  </g>
  <g class="board">
    <rect x="30" y="148" width="160" height="112" rx="10" fill="#fff" stroke="#172033" stroke-width="3"/>
    <text class="say" x="42" y="167"></text>
    <text class="pct" x="178" y="167" text-anchor="end"></text>
    <rect x="42" y="172" width="136" height="6" rx="3" fill="#d5dbe8"/>
    <rect class="fill" x="42" y="172" width="0" height="6" rx="3"/>
    ${STEPS.map(row).join('')}
  </g>
  <g class="paws" fill="#fff" stroke="#172033" stroke-width="3" stroke-linecap="round">
    <g class="paw l"><ellipse cx="31" cy="196" rx="14" ry="17"/><path fill="none" d="M38 190h8M39 197h8M38 204h7"/></g>
    <g class="paw r"><ellipse cx="189" cy="196" rx="14" ry="17"/><path fill="none" d="M182 190h-8M181 197h-8M182 204h-7"/></g>
  </g>
  <path class="carrot" d="M150 138l34-14-22 30zM182 124l8-14M184 126l18-4" fill="#f28c28" stroke="#172033" stroke-width="2.5" stroke-linejoin="round"/>
  <text class="zzz" x="170" y="50">z z z</text>
  <path class="heart" d="M180 60c-8-14-28-2-16 12l16 14 16-14c12-14-8-26-16-12z" fill="#e4567a"/>
</g>
</svg>`;

export function createRabbit(host) {
  host.innerHTML = `<button type="button" class="pet" aria-label="Pet the rabbit">${SVG}</button>
    <button type="button" class="tuck" aria-label="Hide the rabbit">✕</button>`;
  const q = (s) => host.querySelector(s);
  const pupils = q('.pupil');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const timers = {};
  let frame = 0;
  const after = (name, ms, fn) => { clearTimeout(timers[name]); timers[name] = setTimeout(fn, ms); };
  const busy = () => STEPS.some(([key]) => key === host.dataset.state);
  const say = (key) => { q('.say').textContent = SAY[key] || SAY.idle; };

  function set(state) {
    host.dataset.state = state;
    delete host.dataset.act;
    say(state);
    host.classList.toggle('busy', busy() || state === 'done' || state === 'error');
    // On small screens the board goes away a little after finishing.
    after('settle', 7000, () => { if (!busy()) host.classList.remove('busy'); });
  }
  function reset() {
    host.querySelectorAll('.step').forEach((s) => s.classList.remove('active', 'done', 'failed'));
    progress(0);
    q('.pct').textContent = '';
  }
  function step({ step: name, state }) {
    const node = q(`[data-row="${name}"]`);
    if (!node) return;
    node.classList.remove('active', 'done', 'failed');
    node.classList.add(state);
    if (state === 'active') set(name);
  }
  function progress(value) {
    q('.fill').setAttribute('width', (136 * value) / 100);
    q('.pct').textContent = `${value}%`;
  }
  function fail() {
    host.querySelectorAll('.step.active').forEach((s) => s.classList.replace('active', 'failed'));
    set('error');
  }

  // Any sign of life wakes the rabbit and restarts the nap countdown.
  function wake() {
    if (host.dataset.state === 'sleep') set('idle');
    after('nap', 30000, () => { if (host.dataset.state === 'idle') set('sleep'); });
  }
  function typing() {
    wake();
    if (busy()) return;
    if (host.dataset.state !== 'listen') set('listen');
    host.classList.add('thump');
    after('thump', 450, () => host.classList.remove('thump'));
    after('listen', 1600, () => { if (host.dataset.state === 'listen') set('idle'); });
  }

  // Now and then, while idle, do something a rabbit would do.
  function fidget() {
    after('fidget', 2500 + Math.random() * 3500, () => {
      if (!still.matches && !document.hidden && ['idle', 'done'].includes(host.dataset.state)) {
        const acts = ['flick', 'hop', 'wash', 'look', 'sniff', 'yawn'];
        host.dataset.act = acts[Math.floor(Math.random() * acts.length)];
        after('act', 1400, () => { delete host.dataset.act; });
      }
      fidget();
    });
  }

  q('.pet').addEventListener('click', () => {
    wake();
    host.classList.remove('petted');
    void host.offsetWidth;
    host.classList.add('petted');
    say('pet');
    after('pet', 1200, () => { host.classList.remove('petted'); say(host.dataset.state); });
  });
  q('.tuck').addEventListener('click', () => {
    const tucked = host.classList.toggle('tucked');
    q('.tuck').textContent = tucked ? 'Show rabbit' : '✕';
    q('.tuck').setAttribute('aria-label', tucked ? 'Show the rabbit' : 'Hide the rabbit');
    try { localStorage.setItem('briefready.rabbit', tucked ? 'hidden' : 'shown'); } catch { /* not essential */ }
  });
  try { if (localStorage.getItem('briefready.rabbit') === 'hidden') q('.tuck').click(); } catch { /* not essential */ }

  addEventListener('pointermove', (event) => {
    wake();
    if (still.matches || frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const box = host.getBoundingClientRect();
      const dx = event.clientX - (box.left + box.width / 2);
      const dy = event.clientY - (box.top + box.height / 3);
      const length = Math.hypot(dx, dy) || 1;
      pupils.style.transform = `translate(${(dx / length) * 4}px, ${(dy / length) * 4}px)`;
    });
  }, { passive: true });
  addEventListener('keydown', wake);

  set('idle');
  wake();
  fidget();
  return { set, typing, step, reset, progress, fail };
}
