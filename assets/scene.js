/* Capybara in context: one isometric line scene on a 2D canvas, no library. */
(() => {
  const cv = document.getElementById('scene');
  if (!cv || !cv.getContext) return;
  const ctx = cv.getContext('2d');
  const stage = cv.parentElement;
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const R2 = Math.SQRT1_2, D2R = Math.PI / 180;
  let W = 0, H = 0, DPR = 1, wide = true;
  const col = {};
  let fontSans = 'sans-serif', fontMono = 'monospace';

  function readTheme() {
    const s = getComputedStyle(root);
    for (const k of ['bg', 'fg', 'muted', 'accent', 'warm']) col[k] = s.getPropertyValue('--' + k).trim();
    fontSans = s.getPropertyValue('--sans').trim() || fontSans;
    fontMono = s.getPropertyValue('--mono').trim() || fontMono;
  }

  /* ---------- geometry helpers (world: x east, y up, z south) ---------- */
  // Screen-aligned placement at the resting yaw of 45°: u runs right, v runs toward the viewer.
  const uv = (u, v, y = 0) => [(u + v) * R2, y, (v - u) * R2];
  const face = (pts, n) => ({ pts, n });
  function box(x0, y0, z0, x1, y1, z1) {
    const a = [x0, y0, z0], b = [x1, y0, z0], c = [x1, y0, z1], d = [x0, y0, z1];
    const e = [x0, y1, z0], f = [x1, y1, z0], g = [x1, y1, z1], h = [x0, y1, z1];
    return [face([a, b, f, e], [0, 0, -1]), face([b, c, g, f], [1, 0, 0]), face([c, d, h, g], [0, 0, 1]),
      face([d, a, e, h], [-1, 0, 0]), face([e, f, g, h], [0, 1, 0])];
  }
  const slab = (w, d, h = 0.16, y = 0, dx = 0, dz = 0) => box(dx - w / 2, y, dz - d / 2, dx + w / 2, y + h, dz + d / 2);
  function prism(cx, cz, r, h, sides = 6) {
    const top = [], out = [];
    for (let i = 0; i < sides; i++) { const a = i / sides * Math.PI * 2; top.push([cx + Math.cos(a) * r, h, cz + Math.sin(a) * r]); }
    for (let i = 0; i < sides; i++) {
      const p = top[i], q = top[(i + 1) % sides], am = (i + 0.5) / sides * Math.PI * 2;
      out.push(face([[p[0], 0, p[2]], [q[0], 0, q[2]], q, p], [Math.cos(am), 0, Math.sin(am)]));
    }
    out.push(face(top, [0, 1, 0]));
    return out;
  }
  const line = (pts, o = {}) => ({ pts, ...o });
  function ring(c, a, b, r, n = 30) { // circle in the plane spanned by unit vectors a and b
    const pts = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n * Math.PI * 2, ca = Math.cos(t) * r, sb = Math.sin(t) * r;
      pts.push([c[0] + a[0] * ca + b[0] * sb, c[1] + a[1] * ca + b[1] * sb, c[2] + a[2] * ca + b[2] * sb]);
    }
    return pts;
  }
  const rectTop = (x0, z0, x1, z1, y) => [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], [x0, y, z0]];

  /* ---------- the scene ---------- */
  const U = [R2, 0, -R2], V = [R2, 0, R2], UP = [0, 1, 0];
  const nodes = [];
  function node(id, group, pos, title, sub, faces, lines, o = {}) {
    nodes.push({ id, group, pos, title, sub, faces, lines, a: 0.85, labelDy: 18, ...o });
  }

  // The phone on its plinth (the on-device store).
  (() => {
    const y = 0.56, l = [];
    l.push(line(rectTop(-1.12, -2.38, 1.12, 2.38, y)));
    l.push(line([[-0.9, y, -2.0], [0.0, y, -2.0]]));
    const hs = [0.22, 0.4, 0.4, 0.62, 0.3, 0.62, 0.3, 0.18];
    hs.forEach((h, i) => { const x = -0.9 + i * 0.232; l.push(line(rectTop(x, -1.05 - h, x + 0.17, -1.05, y), { fill: i === 3 ? 'accent' : null })); });
    [-0.5, 0.05, 0.6, 1.15].forEach((z, i) => l.push(line(rectTop(-0.9, z, 0.9, z + 0.36, y), { fill: i === 1 ? 'accent' : null, accent: i === 1 })));
    [-0.6, -0.2, 0.2, 0.6].forEach(x => l.push(line([[x - 0.08, y, 1.98], [x + 0.08, y, 1.98]])));
    node('app', 'app', [0, 0, 0], 'Capybara', 'on-device store', [...box(-1.9, 0, -3.1, 1.9, 0.22, 3.1), ...box(-1.34, 0.22, -2.6, 1.34, 0.55, 2.6)], l, { labelDy: 0, hideLabel: true });
  })();

  // Athlete: a barbell and a wheel on a trainer.
  (() => {
    const l = [], bar = 1.05;
    const along = (t, y) => [t, y, 0];
    l.push(line([along(-2.5, bar), along(2.5, bar)]));
    for (const t of [-1.85, -1.5, 1.5, 1.85]) l.push(line(ring(along(t, bar), [0, 0, 1], UP, Math.abs(t) > 1.6 ? 0.7 : 0.95)));
    const wc = [0.2, 1.12, -2.7], Z = [1, 0, 0];
    l.push(line(ring(wc, Z, UP, 1.12, 36)));
    l.push(line(ring(wc, Z, UP, 0.14, 10)));
    for (let i = 0; i < 6; i++) { const t = i / 6 * Math.PI * 2; l.push(line([wc, [wc[0] + Math.cos(t) * 1.12, wc[1] + Math.sin(t) * 1.12, wc[2]]], { dim: 0.5 })); }
    l.push(line([[wc[0] - 0.9, 0, wc[2]], wc, [wc[0] + 0.9, 0, wc[2]]]));
    l.push(line([[wc[0] - 1.2, 0, wc[2]], [wc[0] + 1.2, 0, wc[2]]]));
    node('athlete', 'athlete', uv(-4.2, 8.6), 'Athlete', 'lifts, rides, logs', [], l, { labelDy: 26 });
  })();

  node('sensors', 'in', uv(-10.4, 2.4), 'Bluetooth sensors', 'trainer · pedals · HR strap',
    [...prism(-1.05, 0.1, 0.5, 0.34), ...prism(0.15, -0.75, 0.38, 0.22), ...prism(0.5, 0.75, 0.38, 0.22)], []);
  node('files', 'in', uv(-10, -3.2), 'Activity files', 'FIT · GPX · TCX · Strava archive',
    [...slab(1.5, 1.9, 0.1, 0), ...slab(1.5, 1.9, 0.1, 0.2, 0.14, 0.1), ...slab(1.5, 1.9, 0.1, 0.4, 0.28, 0.2)],
    [line([[-0.25, 0.51, -0.4], [0.8, 0.51, -0.4]]), line([[-0.25, 0.51, 0.0], [0.8, 0.51, 0.0]]), line([[-0.25, 0.51, 0.4], [0.4, 0.51, 0.4]])]);
  node('maps', 'in', uv(-6.8, -8), 'Apple Maps', 'tiles for an imported ride',
    slab(2.0, 2.0, 0.12),
    [line([[0, 0.13, -1], [0, 0.13, 1]], { dim: 0.6 }), line([[-1, 0.13, 0], [1, 0.13, 0]], { dim: 0.6 }),
      line([[-0.7, 0.13, 0.6], [-0.3, 0.13, -0.1], [0.25, 0.13, 0.2], [0.7, 0.13, -0.65]], { warm: true })], { kind: 'auto' });

  node('calendar', 'out', uv(7.4, -6.8), 'Calendar', 'sessions as events', slab(1.9, 1.9),
    [line([[-0.95, 0.17, -0.5], [0.95, 0.17, -0.5]]), line([[-0.32, 0.17, -0.5], [-0.32, 0.17, 0.95]], { dim: 0.6 }), line([[0.32, 0.17, -0.5], [0.32, 0.17, 0.95]], { dim: 0.6 }),
      line([[-0.95, 0.17, 0.22], [0.95, 0.17, 0.22]], { dim: 0.6 }), line(rectTop(-0.2, -0.38, 0.2, 0.1, 0.17), { fill: 'accent', accent: true })]);
  node('strava', 'out', uv(10.4, -3), 'Strava', 'a FIT file, via the share sheet', slab(1.5, 1.95),
    [line([[-0.5, 0.17, 0.55], [-0.2, 0.17, -0.15], [0.1, 0.17, 0.3], [0.5, 0.17, -0.6]], { accent: true }), line([[-0.5, 0.17, 0.75], [0.5, 0.17, 0.75]], { dim: 0.6 })]);
  node('photos', 'out', uv(11.2, 2.8), 'Photos', 'a ride summary as an image', slab(1.95, 1.5),
    [line(rectTop(-0.75, -0.52, 0.75, 0.52, 0.17), { dim: 0.6 }), line([[-0.75, 0.17, 0.4], [-0.2, 0.17, -0.15], [0.15, 0.17, 0.2], [0.45, 0.17, -0.05], [0.75, 0.17, 0.35]], { accent: true })]);
  node('pdf', 'out', uv(8, 6.4), 'PDF', 'block plan and report', slab(1.5, 1.95),
    [line([[-0.5, 0.17, -0.6], [0.2, 0.17, -0.6]], { accent: true }), line([[-0.5, 0.17, -0.25], [0.5, 0.17, -0.25]], { dim: 0.6 }), line([[-0.5, 0.17, 0.05], [0.5, 0.17, 0.05]], { dim: 0.6 }), line([[-0.5, 0.17, 0.35], [0.3, 0.17, 0.35]], { dim: 0.6 })]);
  node('backup', 'auto', uv(3.2, 9.8), 'Backup folder', 'written after every session',
    [...box(-1, 0, -0.62, 1, 0.8, 0.62), ...box(-0.72, 0.8, -0.1, 0.72, 1.12, 0.0)], [], { kind: 'auto' });
  node('folder', 'claude', uv(1.4, -8.6), 'Exchange folder', 'export out · checked plan files in',
    [...box(-1, 0, -0.62, 1, 0.8, 0.62), ...box(-0.72, 0.8, -0.1, 0.72, 1.12, 0.0)], []);
  node('claude', 'claude', uv(2, -12.8, 2.7), 'Claude', 'plans with you, outside the app', [], [], { spin: true, labelDy: -34, float: true });

  // What each point says when it is selected.
  const PITCH = {
    app: ['On the phone', 'Capybara', 'Plan a block, train it set by set, ride it and review it. Everything is kept in a store on the phone, with no account and no server.'],
    athlete: ['You', 'Athlete', 'Log each set as you lift it. Loads come from your 1RM and target RPE, and the rest timer runs on the lock screen.'],
    sensors: ['Comes in', 'Bluetooth sensors', 'Pair a smart trainer, power pedals and a heart-rate strap. In ERG mode the trainer holds the planned watts while the app records power, cadence and heart rate.'],
    files: ['Comes in', 'Activity files', 'Bring in earlier rides as FIT, GPX or TCX, or a whole Strava archive. They count toward your training load and power profile.'],
    maps: ['Runs by itself', 'Apple Maps', 'An imported ride shows its route on a map. The app loads Apple\u2019s map tiles for that area. The route itself stays on the phone.'],
    calendar: ['On request', 'Calendar', 'Add a day or a whole week to your calendar. The events are kept in step when a session moves.'],
    strava: ['On request', 'Strava', 'A finished session or ride becomes a FIT file that you hand to Strava through the share sheet.'],
    photos: ['On request', 'Photos', 'Save a ride\u2019s summary as an image, or share it.'],
    pdf: ['On request', 'PDF', 'Export the block plan and its report as a PDF, to print or to pass on.'],
    backup: ['Runs by itself', 'Backup folder', 'Pick a folder, for example in iCloud Drive, and the app writes a complete backup after every session. After a reinstall you restore from it.'],
    folder: ['On request', 'Exchange folder', 'Your export goes into a folder you pick. Plan files that come back are checked and previewed before anything is imported.'],
    claude: ['Outside the app', 'Claude', 'Claude reads the export and plans with you: a new block, a week, or a change to the running one. It never reaches into the app.'],
  };

  // Ground routes from the phone to each node: axis-aligned, so they read as isometric rules.
  const paths = [];
  function route(id, order, dir, kind) {
    const n = nodes.find(q => q.id === id), [x, , z] = n.pos;
    const mid = order === 'xz' ? [x, 0, 0] : [0, 0, z];
    paths.push({ n, pts: [[0, 0, 0], mid, [x, 0, z]], dir, kind });
  }
  route('athlete', 'zx', 'both', 'in');
  route('sensors', 'zx', 'in', 'in');
  route('files', 'xz', 'in', 'in');
  route('maps', 'xz', 'in', 'auto');
  route('calendar', 'zx', 'out', 'request');
  route('strava', 'zx', 'out', 'request');
  route('photos', 'xz', 'out', 'request');
  route('pdf', 'xz', 'out', 'request');
  route('backup', 'zx', 'out', 'auto');
  route('folder', 'xz', 'both', 'request');
  (() => { const f = nodes.find(q => q.id === 'folder'), c = nodes.find(q => q.id === 'claude'); paths.push({ n: c, pts: [[f.pos[0], 0.9, f.pos[2]], c.pos], dir: 'both', kind: 'request', dashed: true }); })();

  /* ---------- camera and steps ---------- */
  const ALL = ['app', 'athlete', 'in', 'out', 'auto', 'claude'];
  const steps = [
    { on: ALL, yaw: 45, zoom: 1, at: uv(0.2, -1), level: 0.9, plain: true },
    { on: ['app', 'athlete', 'in'], yaw: 58, zoom: 1.28, at: uv(-4.6, -0.5) },
    { on: ['app', 'athlete'], yaw: 36, zoom: 2.5, at: uv(-0.6, 1.4) },
    { on: ['app', 'out', 'auto'], yaw: 30, zoom: 1.25, at: uv(5.2, 1.2) },
    { on: ['app', 'claude'], yaw: 50, zoom: 1.5, at: uv(0.4, -7.2) },
  ];
  let active = 0, sel = null, hot = null;
  const cam = { yaw: 45, zoom: 1, ax: steps[0].at[0], az: steps[0].at[2] };
  let cy = 1, sy = 0, sp = 0, cp = 1, sc = 1, ox = 0, oy = 0;
  let mx = 0, my = 0, pmx = 0, pmy = 0;

  function setCam(t) {
    const yaw = (cam.yaw + (reduce.matches ? 0 : Math.sin(t * 0.22) * 2.2) + pmx * 5) * D2R;
    const pitch = (33 + pmy * 3) * D2R;
    cy = Math.cos(yaw); sy = Math.sin(yaw); sp = Math.sin(pitch); cp = Math.cos(pitch);
    const base = wide ? Math.min(W * 0.55 / 25, H / 19.5) : Math.min(W / 25.5, H / 17.5);
    sc = base * cam.zoom;
    ox = wide ? W * 0.69 : W * 0.5; oy = wide ? H * 0.52 : H * 0.53;
  }
  function P(p) {
    const x = p[0] - cam.ax, z = p[2] - cam.az;
    const xr = x * cy - z * sy, zr = x * sy + z * cy;
    return [ox + xr * sc, oy + (zr * sp - p[1] * cp) * sc, zr * cp + p[1] * sp];
  }
  const add = (p, o) => [p[0] + o[0], p[1] + o[1], p[2] + o[2]];
  const visible = n => n[1] * sp + (n[0] * sy + n[2] * cy) * cp > 0.001;

  function stroke(pts, color, alpha, width = 1, close = false) {
    ctx.beginPath();
    pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    if (close) ctx.closePath();
    ctx.globalAlpha = alpha; ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
  }

  /* ---------- drawing ---------- */
  function draw(t) {
    setCam(t);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';

    // ground lattice, with a slow ripple leaving the phone
    ctx.fillStyle = col.fg;
    const N = 17;
    for (let i = -N; i <= N; i++) for (let j = -N; j <= N; j++) {
      const d = Math.hypot(i, j); if (d > N) continue;
      const p = P([i, 0, j]);
      if (p[0] < -4 || p[0] > W + 4 || p[1] < -4 || p[1] > H + 4) continue;
      const fall = Math.pow(1 - d / N, 1.3);
      const wave = reduce.matches ? 0.75 : 0.62 + 0.38 * Math.sin(d * 0.75 - t * 1.1);
      ctx.globalAlpha = 0.5 * fall * wave;
      ctx.fillRect(p[0] - 0.6, p[1] - 0.6, 1.2, 1.2);
    }
    // crosshair through the phone and the device boundary
    stroke([P([-N, 0, 0]), P([N, 0, 0])], col.fg, 0.1);
    stroke([P([0, 0, -N]), P([0, 0, N])], col.fg, 0.1);
    ctx.setLineDash([3, 5]);
    stroke(ring([0, 0, 0], [1, 0, 0], [0, 0, 1], 4.5, 64).map(P), col.fg, 0.34);
    ctx.setLineDash([]);

    // routes
    for (const r of paths) {
      const a = r.n.a, pts = r.pts.map(P);
      const c = r.kind === 'request' ? col.accent : r.kind === 'auto' ? col.warm : col.fg;
      if (r.dashed) ctx.setLineDash([2, 4]);
      stroke(pts, c, 0.12 + 0.3 * a);
      ctx.setLineDash([]);
      let len = 0; for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      if (len < 8 || a < 0.5) continue;
      const dash = Math.max(10, len * 0.09), speed = reduce.matches ? 0 : t * 46;
      const period = len + dash;
      const run = (sign, phase) => {
        const pos = (speed + phase * period) % period;
        ctx.setLineDash([dash, period]);
        ctx.lineDashOffset = -(sign < 0 ? pos - dash : len - pos);
        stroke(pts, c, a, 1.6);
        ctx.setLineDash([]); ctx.lineDashOffset = 0;
      };
      if (r.dir === 'out' || r.dir === 'both') run(-1, 0.15);
      if (r.dir === 'in' || r.dir === 'both') run(1, 0.6);
    }

    // nodes back to front
    const order = nodes.map(n => ({ n, p: P(n.pos) })).sort((a, b) => a.p[2] - b.p[2]);
    for (const { n, p } of order) {
      const a = n.a;
      for (const f of n.faces) {
        if (!visible(f.n)) continue;
        const pts = f.pts.map(q => P(add(q, n.pos)));
        ctx.beginPath(); pts.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.closePath();
        ctx.globalAlpha = 1; ctx.fillStyle = col.bg; ctx.fill();
        stroke(pts, col.fg, 0.18 + 0.62 * a, 1, true);
      }
      for (const l of n.lines) {
        const pts = l.pts.map(q => P(add(q, n.pos)));
        const c = l.warm ? col.warm : l.accent ? col.accent : col.fg;
        if (l.fill) { ctx.beginPath(); pts.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.globalAlpha = 0.75 * a; ctx.fillStyle = col[l.fill]; ctx.fill(); }
        stroke(pts, c, (0.16 + 0.64 * a) * (l.dim || 1));
      }
      if (n.spin) { // Claude: a floating octahedron that turns slowly
        const r = 1.05, w = reduce.matches ? 0.6 : t * 0.5, top = add(n.pos, [0, r * 1.25, 0]), bot = add(n.pos, [0, -r * 1.25, 0]), eq = [];
        for (let i = 0; i < 4; i++) eq.push(add(n.pos, [Math.cos(w + i * Math.PI / 2) * r, 0, Math.sin(w + i * Math.PI / 2) * r]));
        const al = 0.2 + 0.7 * a;
        stroke([...eq, eq[0]].map(P), col.accent, al);
        for (const e of eq) { stroke([P(top), P(e)], col.accent, al); stroke([P(bot), P(e)], col.accent, al * 0.7); }
        ctx.setLineDash([2, 4]); stroke([P(bot), P([n.pos[0], 0, n.pos[2]])], col.fg, 0.25 * a + 0.08); ctx.setLineDash([]);
        const g = P([n.pos[0], 0, n.pos[2]]);
        stroke([[g[0] - 5, g[1]], [g[0] + 5, g[1]]], col.fg, 0.4 * a + 0.1); stroke([[g[0], g[1] - 5], [g[0], g[1] + 5]], col.fg, 0.4 * a + 0.1);
      }
    }
    for (const { n, p } of order) {
      const a = n.a;
      if (n.hideLabel) continue;
      const small = W < 560, la = Math.max(0, (a - 0.12) / 0.88);
      if (small && (la < 0.6 || (steps[active].plain && n !== sel))) continue;
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      const ly = p[1] + (n.labelDy < 0 ? n.labelDy - 1.3 * sc : n.labelDy + 0.75 * sc);
      ctx.globalAlpha = 0.25 + 0.75 * la; ctx.fillStyle = col.fg;
      ctx.font = `500 ${small ? 11 : 12.5}px ${fontSans}`;
      ctx.lineWidth = 4; ctx.strokeStyle = col.bg; ctx.strokeText(n.title, p[0], ly);
      ctx.fillText(n.title, p[0], ly);
      if (!small && la > 0.4 && !steps[active].plain && !sel) {
        ctx.globalAlpha = 0.85 * la; ctx.fillStyle = col.muted;
        ctx.font = `400 9.5px ${fontMono}`;
        ctx.strokeText(n.sub, p[0], ly + 17); ctx.fillText(n.sub, p[0], ly + 17);
      }
    }
    // selectable points: real buttons ride on top of the canvas, brackets mark hover and selection
    for (const { n, p } of order) {
      const cx = p[0], cyy = p[1] - (n.float ? 0 : 0.35 * sc), inView = cx > (wide ? W * 0.3 : 0) && cx < W && cyy > 0 && cyy < H;
      n.btn.style.transform = `translate(${cx - 24}px,${cyy - 24}px)`;
      n.btn.style.visibility = inView ? 'visible' : 'hidden';
      if (n !== sel && n !== hot) continue;
      const r = Math.max(24, (n.id === 'app' ? 3.4 : 1.5) * sc), q = 7, c = n === sel ? col.accent : col.fg;
      for (const [dx, dy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) stroke([[cx + dx * r, cyy + dy * (r - q)], [cx + dx * r, cyy + dy * r], [cx + dx * (r - q), cyy + dy * r]], c, 0.95, 1.2);
    }
    // boundary caption
    const b = P([4.5 * Math.cos(2.2), 0, 4.5 * Math.sin(2.2)]);
    ctx.globalAlpha = 0.8; ctx.fillStyle = col.muted; ctx.font = `400 9.5px ${fontMono}`; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    ctx.fillText('ON DEVICE', b[0] - 8, b[1]);
    ctx.globalAlpha = 1;
  }

  /* ---------- loop, sizing, scroll ---------- */
  let running = false, raf = 0, last = 0, t0 = performance.now();
  function frame(now) {
    raf = 0;
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now;
    const s0 = steps[active], s = sel ? { on: ['app'], yaw: s0.yaw, zoom: Math.max(s0.zoom, sel.id === 'app' ? 2.2 : 1.7), at: sel.pos } : s0, k = reduce.matches ? 1 : 1 - Math.exp(-dt * 3.2);
    cam.yaw += (s.yaw - cam.yaw) * k; cam.zoom += (s.zoom - cam.zoom) * k;
    cam.ax += (s.at[0] - cam.ax) * k; cam.az += (s.at[2] - cam.az) * k;
    pmx += (mx - pmx) * k; pmy += (my - pmy) * k;
    for (const n of nodes) { const goal = n === sel ? 1 : s.on.includes(n.group) ? (sel ? 0.55 : s.level || 1) : 0.14; n.a += (goal - n.a) * (reduce.matches ? 1 : 1 - Math.exp(-dt * 5)); }
    draw((now - t0) / 1000);
    if (running && !reduce.matches) raf = requestAnimationFrame(frame);
  }
  const kick = () => { if (!raf && running) raf = requestAnimationFrame(frame); };

  function resize() {
    const r = stage.getBoundingClientRect();
    W = Math.round(r.width); H = Math.round(r.height);
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    wide = W >= 900;
    cv.width = W * DPR; cv.height = H * DPR;
    kick();
  }
  const stepEls = [...document.querySelectorAll('[data-step]')];
  function pick() {
    const mid = wide ? innerHeight * 0.5 : innerHeight * 0.72;
    let best = 0, bd = 1e9;
    stepEls.forEach((el, i) => { const r = el.getBoundingClientRect(), d = Math.abs((r.top + r.bottom) / 2 - mid); if (d < bd) { bd = d; best = i; } });
    if (best !== active || !stepEls[best].classList.contains('on')) {
      if (best !== active && sel) select(sel);
      active = best;
      stepEls.forEach((el, i) => el.classList.toggle('on', i === best));
    }
    kick();
  }

  /* ---------- selectable points ---------- */
  const hots = document.getElementById('hots'), card = document.getElementById('pitch');
  function select(n) {
    sel = n === sel ? null : n;
    for (const q of nodes) q.btn.setAttribute('aria-pressed', q === sel);
    if (sel) { const [k, t, x] = PITCH[sel.id]; card.querySelector('.pk').textContent = k; card.querySelector('.pt').textContent = t; card.querySelector('.px').textContent = x; }
    card.hidden = !sel;
    kick();
  }
  for (const n of nodes) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'hot'; b.setAttribute('aria-label', PITCH[n.id][1]); b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', () => select(n));
    const on = () => { hot = n; kick(); }, off = () => { if (hot === n) hot = null; kick(); };
    b.addEventListener('pointerenter', on); b.addEventListener('pointerleave', off); b.addEventListener('focus', on); b.addEventListener('blur', off);
    n.btn = b; hots.appendChild(b);
  }
  card.querySelector('button').addEventListener('click', () => select(sel));
  addEventListener('keydown', e => { if (e.key === 'Escape' && sel) select(sel); });
  cv.addEventListener('click', () => { if (sel) select(sel); });

  readTheme();
  new ResizeObserver(resize).observe(stage);
  new IntersectionObserver(es => { running = es[0].isIntersecting && !document.hidden; kick(); }).observe(stage);
  document.addEventListener('visibilitychange', () => { running = !document.hidden; last = performance.now(); kick(); });
  addEventListener('scroll', pick, { passive: true });
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; } }, { passive: true });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { readTheme(); kick(); });
  new MutationObserver(() => { readTheme(); kick(); }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  reduce.addEventListener('change', kick);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(kick);
  root.classList.add('js');
  running = true; resize(); pick();
})();
