/* Fig. 2 (how the estimates adapt) and the phones that rise from the ground. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const NS = 'http://www.w3.org/2000/svg';
  const el = (name, attrs, parent) => { const n = document.createElementNS(NS, name); for (const k in attrs) n.setAttribute(k, attrs[k]); parent.appendChild(n); return n; };

  /* ---------- Fig. 2 ---------- */
  const lab = document.getElementById('lab');
  if (lab) {
    // The app's RPE table: share of the 1RM by reps until failure.
    const TABLE = [1, .955, .922, .892, .863, .837, .811, .786, .762, .739, .716, .694, .672, .65, .628];
    const SLOPE = -0.08, DAYS = 60, TRUE0 = 128, TRUE1 = 137;
    const table = e => { const i = Math.min(13, Math.floor(e) - 1), f = e - 1 - i; return TABLE[i] + (TABLE[i + 1] - TABLE[i]) * f; };
    const share = (e, s) => table(e) * Math.exp(s * (e - 1) / 10);
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    // One rated set per training day, read the way the app reads it: a running estimate in log
    // space whose variance shrinks with every set and grows a little with every day.
    const sets = [], est = [];
    let m = 0, v = 0;
    for (let d = 1; d <= DAYS; d++) {
      const k = d % 10, reps = [8, 5, 6, 3, 10, 6, 4, 8, 2, 12][k], rpe = [8, 8, 8.5, 9, 7.5, 8, 9, 8.5, 9.5, 8][k], e = reps + 10 - rpe;
      const truth = TRUE0 + (TRUE1 - TRUE0) * (d / DAYS), noise = 1 + (rnd() - .5) * .07;
      const err = .02 + .01 * (10 - rpe) + .004 * (reps - 1), value = Math.log(truth * noise);
      sets.push({ e: e + (rnd() - .5) * .5, y: share(e, SLOPE) * noise });
      if (d === 1) { m = value; v = err * err; } else { v += .004 * .004; const g = v / (v + err * err); m += g * (value - m); v *= 1 - g; }
      est.push({ m: Math.exp(m), band: Math.exp(m) * Math.sqrt(v) * 1.3 });
    }
    const A = document.getElementById('lab-a'), B = document.getElementById('lab-b');
    const X0 = 26, X1 = 314, Y0 = 8, Y1 = 148;
    const frame = (svg, ys, xs, fy, fx) => {
      for (const y of ys) { el('path', { d: `M${X0} ${fy(y)}H${X1}`, stroke: 'var(--line)', fill: 'none' }, svg); el('text', { x: X0 - 5, y: fy(y) + 3, 'text-anchor': 'end' }, svg).textContent = y; }
      for (const [x, t] of xs) el('text', { x: fx(x), y: Y1 + 14, 'text-anchor': 'middle' }, svg).textContent = t;
    };
    const ax = d => X0 + (X1 - X0) * d / DAYS, ay = kg => Y1 - (Y1 - Y0) * (kg - 120) / 25;
    el('rect', { x: X0, y: Y0 - 6, width: X1 - X0 + 6, height: Y1 - Y0 + 6 }, el('clipPath', { id: 'lab-clip' }, A));
    frame(A, [120, 130, 140], [[1, 'day 1'], [20, '20'], [40, '40'], [60, '60']], ay, ax);
    const band = el('path', { fill: 'var(--accent)', opacity: .16, 'clip-path': 'url(#lab-clip)' }, A), line = el('path', { fill: 'none', stroke: 'var(--accent)', 'stroke-width': 1.4, 'stroke-linejoin': 'round' }, A);
    const tip = el('circle', { r: 3, fill: 'var(--accent)' }, A);
    const bx = e => X0 + (X1 - X0) * (e - 1) / 14, by = s => Y1 - (Y1 - Y0) * (s * 100 - 50) / 55;
    frame(B, [60, 80, 100], [[1, '1'], [5, '5'], [10, '10'], [15, '15']], y => by(y / 100), bx);
    el('text', { x: X1, y: Y1 + 26, 'text-anchor': 'end' }, B).textContent = 'reps until failure';
    el('path', { d: TABLE.map((s, i) => `${i ? 'L' : 'M'}${bx(i + 1)} ${by(s)}`).join(''), fill: 'none', stroke: 'var(--muted)', 'stroke-dasharray': '3 3' }, B);
    const dots = sets.map(s => el('circle', { cx: bx(s.e), cy: by(s.y), r: 1.8, fill: 'var(--fg)', opacity: .45 }, B));
    const mine = el('path', { fill: 'none', stroke: 'var(--accent)', 'stroke-width': 1.4 }, B);
    const mark = el('path', { fill: 'none', stroke: 'var(--fg)', 'stroke-dasharray': '1 3' }, B), pin = el('circle', { r: 3, fill: 'var(--accent)' }, B);
    el('text', { x: bx(11), y: by(TABLE[10]) - 12 }, B).textContent = 'RPE table';
    el('text', { x: X0 - 5, y: Y0 - 2, 'text-anchor': 'end' }, B).textContent = '% 1RM';

    const out = document.getElementById('lab-out'), input = document.getElementById('lab-day');
    const txt = { est: document.getElementById('lab-est'), band: document.getElementById('lab-band'), kg: document.getElementById('lab-kg'), src: document.getElementById('lab-src') };
    function show(day) {
      const d = Math.max(1, Math.round(day)), n = est.slice(0, d);
      line.setAttribute('d', n.map((p, i) => `${i ? 'L' : 'M'}${ax(i + 1)} ${ay(p.m)}`).join(''));
      band.setAttribute('d', n.map((p, i) => `${i ? 'L' : 'M'}${ax(i + 1)} ${ay(p.m + p.band)}`).join('') + n.map((p, i) => `L${ax(d - i)} ${ay(n[d - 1 - i].m - n[d - 1 - i].band)}`).join('') + 'Z');
      const now = n[d - 1]; tip.setAttribute('cx', ax(d)); tip.setAttribute('cy', ay(now.m));
      // The personal curve takes effect at 20 measured days and settles as more arrive.
      const s = day < 20 ? 0 : SLOPE * (1 - Math.exp(-(day - 19) / 9));
      mine.setAttribute('d', TABLE.map((_, i) => `${i ? 'L' : 'M'}${bx(i + 1)} ${by(share(i + 1, s))}`).join(''));
      dots.forEach((c, i) => c.setAttribute('visibility', i < d ? 'visible' : 'hidden'));
      const y = by(share(10, s)); pin.setAttribute('cx', bx(10)); pin.setAttribute('cy', y); mark.setAttribute('d', `M${bx(10)} ${Y1}V${y}`);
      txt.est.textContent = now.m.toFixed(1) + ' kg'; txt.band.textContent = '± ' + now.band.toFixed(1);
      txt.kg.textContent = (Math.round(now.m * share(10, s) / 2.5) * 2.5).toFixed(1) + ' kg';
      txt.src.textContent = day < 20 ? 'general table' : 'your curve';
      out.textContent = Math.round(day);
    }
    input.addEventListener('input', () => { playing = false; show(+input.value); });
    let playing = false, played = false;
    function play() {
      if (played || reduce.matches) return; played = playing = true;
      const t0 = performance.now(), run = t => { if (!playing) return; const k = Math.min(1, (t - t0) / 6500), day = 1 + 59 * (k * k * (3 - 2 * k)); input.value = Math.round(day); show(day); k < 1 ? requestAnimationFrame(run) : playing = false; };
      requestAnimationFrame(run);
    }
    show(60);
    new IntersectionObserver((es, io) => { if (es[0].isIntersecting) { io.disconnect(); play(); } }, { threshold: .45 }).observe(lab);
  }

  /* ---------- phones ---------- */
  const row = document.getElementById('phones');
  if (row) {
    const glass = [...row.querySelectorAll('.glass')], wide = matchMedia('(min-width: 900px)');
    let queued = false;
    function pose() {
      queued = false;
      if (!wide.matches || reduce.matches) { glass.forEach(g => g.style.transform = ''); return; }
      const r = row.getBoundingClientRect(), vh = innerHeight;
      const raw = Math.min(1, Math.max(0, (vh * .98 - r.top) / (vh * .62))), p = raw * raw * (3 - 2 * raw), q = 1 - p;
      const mid = r.left + r.width / 2;
      glass.forEach((g, i) => {
        const b = g.parentElement.getBoundingClientRect(), dx = (mid - (b.left + b.width / 2)) * .5 * q, off = i - (glass.length - 1) / 2;
        g.style.transform = `translate3d(${dx}px,${-q * 40 * i}px,${-q * 60 * i}px) rotateX(${q * 58}deg) rotateZ(${q * -38}deg) rotateY(${p * off * -7}deg)`;
      });
    }
    const ask = () => { if (!queued) { queued = true; requestAnimationFrame(pose); } };
    addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); wide.addEventListener('change', ask);
    pose();
  }
})();
