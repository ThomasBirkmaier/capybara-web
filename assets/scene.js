/* Capybara in context: one isometric scene of soft, lit solids on a 2D canvas, no library. */
(() => {
  const cv = document.getElementById('scene');
  if (!cv || !cv.getContext) return;
  const ctx = cv.getContext('2d');
  const stage = cv.parentElement;
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const R2 = Math.SQRT1_2, D2R = Math.PI / 180;
  let W = 0, H = 0, DPR = 1, wide = true;
  const col = {}, tones = {};
  let dark = false, bgRgb = [0, 0, 0];
  let fontSans = 'sans-serif', fontMono = 'monospace';

  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  // A tone under light h (0 shade … 1 lit), faded toward the page for points that are not in focus.
  function shade(tone, h, a) { const T = tones[tone] || tones.base, c = mix(bgRgb, mix(T[0], T[1], h), 0.22 + 0.78 * a); return `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`; }
  function readTheme() {
    const s = getComputedStyle(root);
    for (const k of ['bg', 'fg', 'muted', 'accent', 'warm']) col[k] = s.getPropertyValue('--' + k).trim();
    const hex = c => { const m = /^#?([0-9a-f]{6})$/i.exec(c.trim()); const v = m ? parseInt(m[1], 16) : 0x808080; return [v >> 16, v >> 8 & 255, v & 255]; };
    bgRgb = hex(col.bg); dark = bgRgb[0] + bgRgb[1] + bgRgb[2] < 384;
    col.screen = dark ? '#0f0e14' : s.getPropertyValue('--raise').trim() || col.bg;
    tones.base = dark ? [[0x23, 0x21, 0x2e], [0x45, 0x41, 0x56]] : [[0xc4, 0xbe, 0xd4], [0xff, 0xff, 0xff]];
    tones.ink = dark ? [[0x2c, 0x2a, 0x3a], [0x5a, 0x55, 0x72]] : [[0x23, 0x21, 0x2c], [0x4a, 0x46, 0x5a]];
    for (const k of ['accent', 'warm']) { const c = hex(col[k]); tones[k] = [mix(c, tones.ink[0], 0.4), mix(c, [255, 255, 255], dark ? 0.2 : 0.3)]; }
    fontSans = s.getPropertyValue('--sans').trim() || fontSans;
    fontMono = s.getPropertyValue('--mono').trim() || fontMono;
  }

  /* ---------- geometry helpers (world: x east, y up, z south) ---------- */
  // Screen-aligned placement at the resting yaw of 45°: u runs right, v runs toward the viewer.
  const uv = (u, v, y = 0) => [(u + v) * R2, y, (v - u) * R2];
  // Light from the upper left, behind the viewer: tops bright, one side mid, one side in shade.
  const LIGHT = [-0.4, 0.85, 0.34];
  const lit = n => Math.min(1, Math.max(0, (n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2]) * 0.5 + 0.5));
  const face = (pts, n, tone = 'base') => ({ pts, n, tone, h: lit(n) });
  // A footprint is a closed list of [x, z, nx, nz]: the point and its outward normal.
  function roundRect(x0, z0, x1, z1, r, seg = 4) {
    r = Math.min(r, (x1 - x0) / 2, (z1 - z0) / 2);
    const cs = [[x1 - r, z1 - r], [x0 + r, z1 - r], [x0 + r, z0 + r], [x1 - r, z0 + r]], out = [];
    cs.forEach(([cx, cz], i) => { for (let k = 0; k <= seg; k++) { const a = (i + k / seg) * Math.PI / 2, c = Math.cos(a), s = Math.sin(a); out.push([cx + c * r, cz + s * r, c, s]); } });
    return out;
  }
  function circle(cx, cz, r, n = 24) {
    const out = [];
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); out.push([cx + c * r, cz + s * r, c, s]); }
    return out;
  }
  // Extrude a footprint into a solid with a small bevel under its top face.
  let feet = [];
  function solid(fp, y0, y1, tone, bevel = 0.07) {
    const b = Math.min(bevel, (y1 - y0) * 0.45), out = [], n = fp.length;
    if (y0 === 0) feet.push(fp);
    for (let i = 0; i < n; i++) {
      const p = fp[i], q = fp[(i + 1) % n];
      let nx = p[2] + q[2], nz = p[3] + q[3]; const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l;
      out.push(face([[p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1 - b, q[1]], [p[0], y1 - b, p[1]]], [nx, 0, nz], tone));
      out.push(face([[p[0], y1 - b, p[1]], [q[0], y1 - b, q[1]], [q[0] - q[2] * b, y1, q[1] - q[3] * b], [p[0] - p[2] * b, y1, p[1] - p[3] * b]], [nx * R2, R2, nz * R2], tone));
    }
    out.push(face(fp.map(p => [p[0] - p[2] * b, y1, p[1] - p[3] * b]), [0, 1, 0], tone));
    return out;
  }
  const rbox = (x0, y0, z0, x1, y1, z1, r = 0.22, tone) => solid(roundRect(x0, z0, x1, z1, r), y0, y1, tone);
  const slab = (w, d, h = 0.2, y = 0, dx = 0, dz = 0, r = 0.3, tone) => rbox(dx - w / 2, y, dz - d / 2, dx + w / 2, y + h, dz + d / 2, r, tone);
  const puck = (cx, cz, r, h, tone) => solid(circle(cx, cz, r), 0, h, tone);
  const line = (pts, o = {}) => ({ pts, ...o });
  const pill = (x0, z0, x1, z1, y, r, fill, fa = 1) => ({ pts: roundRect(x0, z0, x1, z1, r, 3).map(p => [p[0], y, p[1]]), fill, fa, stroke: false });
  function ring(c, a, b, r, n = 30) { // circle in the plane spanned by unit vectors a and b
    const pts = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n * Math.PI * 2, ca = Math.cos(t) * r, sb = Math.sin(t) * r;
      pts.push([c[0] + a[0] * ca + b[0] * sb, c[1] + a[1] * ca + b[1] * sb, c[2] + a[2] * ca + b[2] * sb]);
    }
    return pts;
  }

  /* ---------- the scene ---------- */
  const UP = [0, 1, 0];
  const nodes = [];
  function node(id, group, pos, title, sub, faces, lines, o = {}) {
    nodes.push({ id, group, pos, title, sub, faces, lines, feet, a: 0.85, labelDy: 18, ...o });
    feet = [];
  }

  // The phone on its plinth (the on-device store).
  (() => {
    const y = 0.53, l = [];
    l.push(pill(-1.17, -2.43, 1.17, 2.43, y, 0.32, 'screen'));
    l.push(pill(-0.9, -2.1, 0.05, -1.93, y, 0.08, 'fg', 0.55));
    const hs = [0.22, 0.4, 0.4, 0.62, 0.3, 0.62, 0.3, 0.18];
    hs.forEach((h, i) => { const x = -0.9 + i * 0.232; l.push(pill(x, -1.05 - h, x + 0.17, -1.05, y, 0.05, i === 3 ? 'accent' : 'muted', i === 3 ? 1 : 0.5)); });
    [-0.5, 0.05, 0.6, 1.15].forEach((z, i) => l.push(pill(-0.9, z, 0.9, z + 0.38, y, 0.11, i === 1 ? 'accent' : 'fg', i === 1 ? 0.95 : 0.1)));
    l.push(pill(-0.34, 2.12, 0.34, 2.2, y, 0.04, 'fg', 0.4));
    node('app', 'app', [0, 0, 0], 'Capybara', 'on-device store', [...rbox(-1.9, 0, -3.1, 1.9, 0.24, 3.1, 0.62), ...rbox(-1.32, 0.24, -2.58, 1.32, 0.52, 2.58, 0.44, 'ink')], l, { labelDy: 0, hideLabel: true });
  })();

  // Athlete: a barbell and a wheel on a trainer, drawn as round stock.
  node('athlete', 'athlete', uv(-4.2, 8.6), 'Athlete', 'lifts, rides, logs', [], [], {
    labelDy: 26, feet: [roundRect(-2.3, -0.5, 2.3, 0.5, 0.45), roundRect(-1.0, -2.95, 1.4, -2.45, 0.22)],
    draw(n, a) {
      const at = q => P(add(q, n.pos)), w = k => Math.max(1, k * sc), bar = 1.05, wc = [0.2, 1.12, -2.7], X = [1, 0, 0], Z = [0, 0, 1];
      const disc = (c, ax, r, tone, h) => { const pts = ring(c, ax, UP, r, 28).map(at); ctx.beginPath(); pts.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.globalAlpha = 1; ctx.fillStyle = shade(tone, h, a); ctx.fill(); };
      // trainer and wheel
      stroke([[wc[0] - 1.2, 0.06, wc[2]], [wc[0] + 1.2, 0.06, wc[2]]].map(at), shade('base', 0.3, a), 1, w(0.17));
      stroke([[wc[0] - 0.9, 0.06, wc[2]], wc, [wc[0] + 0.9, 0.06, wc[2]]].map(at), shade('base', 0.55, a), 1, w(0.12));
      for (let i = 0; i < 8; i++) { const t = i / 8 * Math.PI * 2; stroke([wc, [wc[0] + Math.cos(t) * 1.05, wc[1] + Math.sin(t) * 1.05, wc[2]]].map(at), shade('base', 0.2, a), 0.7, 1); }
      stroke(ring(wc, X, UP, 1.1, 40).map(at), shade('ink', 0.35, a), 1, w(0.2));
      stroke(ring(wc, X, UP, 0.95, 40).map(at), shade('base', 0.85, a), 1, w(0.05));
      disc(wc, X, 0.17, 'accent', 0.7);
      // barbell: far plates, bar, near plates, near sleeve
      const plate = t => { const r = Math.abs(t) > 1.6 ? 0.7 : 0.95; disc([t - 0.1, bar, 0], Z, r, 'ink', 0.15); disc([t, bar, 0], Z, r, 'ink', 0.2); disc([t + 0.1, bar, 0], Z, r, 'ink', 0.75); disc([t + 0.1, bar, 0], Z, r * 0.3, 'base', 0.6); };
      plate(-1.85); plate(-1.5);
      stroke([[-2.5, bar, 0], [1.5, bar, 0]].map(at), shade('base', 0.5, a), 1, w(0.1));
      plate(1.5); plate(1.85);
      stroke([[1.95, bar, 0], [2.5, bar, 0]].map(at), shade('base', 0.7, a), 1, w(0.13));
    },
  });

  node('sensors', 'in', uv(-10.4, 2.4), 'Bluetooth sensors', 'trainer · pedals · HR strap',
    [...puck(-1.05, 0.1, 0.56, 0.36), ...puck(0.15, -0.75, 0.4, 0.24), ...puck(0.5, 0.75, 0.4, 0.24)],
    [{ pts: ring([-1.05, 0.37, 0.1], [1, 0, 0], [0, 0, 1], 0.2, 16), fill: 'accent', stroke: false }]);
  // A bike computer lying on its back: body, screen with a ride trace, two buttons.
  node('edge', 'in', uv(-8.6, 7.6), 'Garmin Edge', 'rides over Bluetooth',
    [...rbox(-0.68, 0, -0.98, 0.68, 0.34, 0.98, 0.3, 'ink'), ...rbox(-0.5, 0.34, 1.04, -0.18, 0.4, 1.16, 0.05), ...rbox(0.18, 0.34, 1.04, 0.5, 0.4, 1.16, 0.05)],
    [pill(-0.52, -0.78, 0.52, 0.66, 0.35, 0.12, 'screen'),
      line([[-0.4, 0.36, 0.45], [-0.15, 0.36, 0.05], [0.08, 0.36, 0.25], [0.38, 0.36, -0.5]], { accent: true }),
      line([[-0.4, 0.36, -0.6], [0.1, 0.36, -0.6]], { dim: 0.5 })]);
  node('files', 'in', uv(-10, -3.2), 'Activity files', 'FIT · GPX · TCX · Strava archive',
    [...slab(1.5, 1.9, 0.14, 0, 0, 0, 0.22), ...slab(1.5, 1.9, 0.14, 0.2, 0.14, 0.1, 0.22), ...slab(1.5, 1.9, 0.14, 0.4, 0.28, 0.2, 0.22)],
    [line([[-0.25, 0.55, -0.4], [0.8, 0.55, -0.4]], { accent: true }), line([[-0.25, 0.55, 0.0], [0.8, 0.55, 0.0]], { dim: 0.5 }), line([[-0.25, 0.55, 0.4], [0.4, 0.55, 0.4]], { dim: 0.5 })]);
  node('maps', 'in', uv(-6.8, -8), 'Apple Maps', 'tiles for an imported ride',
    slab(2.0, 2.0),
    [line([[0, 0.21, -0.8], [0, 0.21, 0.8]], { dim: 0.3 }), line([[-0.8, 0.21, 0], [0.8, 0.21, 0]], { dim: 0.3 }),
      line([[-0.65, 0.21, 0.55], [-0.3, 0.21, -0.1], [0.25, 0.21, 0.2], [0.65, 0.21, -0.6]], { warm: true })], { kind: 'auto' });

  node('calendar', 'out', uv(7.4, -6.8), 'Calendar', 'sessions as events', slab(1.9, 1.9),
    [pill(-0.78, -0.78, 0.78, -0.52, 0.21, 0.08, 'accent'), line([[-0.26, 0.21, -0.3], [-0.26, 0.21, 0.75]], { dim: 0.3 }), line([[0.26, 0.21, -0.3], [0.26, 0.21, 0.75]], { dim: 0.3 }),
      line([[-0.75, 0.21, 0.22], [0.75, 0.21, 0.22]], { dim: 0.3 }), pill(-0.18, -0.26, 0.18, 0.12, 0.21, 0.07, 'accent')]);
  node('strava', 'out', uv(10.4, -3), 'Strava', 'a FIT file, via the share sheet', slab(1.5, 1.95),
    [line([[-0.45, 0.21, 0.45], [-0.2, 0.21, -0.15], [0.1, 0.21, 0.25], [0.45, 0.21, -0.55]], { accent: true }), line([[-0.45, 0.21, 0.7], [0.45, 0.21, 0.7]], { dim: 0.4 })]);
  node('photos', 'out', uv(11.2, 2.8), 'Photos', 'a ride summary as an image', slab(1.95, 1.5),
    [pill(-0.72, -0.5, 0.72, 0.5, 0.21, 0.12, 'fg', 0.08), line([[-0.6, 0.21, 0.32], [-0.2, 0.21, -0.15], [0.15, 0.21, 0.18], [0.4, 0.21, -0.05], [0.6, 0.21, 0.28]], { accent: true })]);
  node('pdf', 'out', uv(8, 6.4), 'PDF', 'block plan and report', slab(1.5, 1.95),
    [line([[-0.45, 0.21, -0.6], [0.2, 0.21, -0.6]], { accent: true }), line([[-0.45, 0.21, -0.25], [0.45, 0.21, -0.25]], { dim: 0.4 }), line([[-0.45, 0.21, 0.05], [0.45, 0.21, 0.05]], { dim: 0.4 }), line([[-0.45, 0.21, 0.35], [0.3, 0.21, 0.35]], { dim: 0.4 })]);
  node('backup', 'auto', uv(3.2, 9.8), 'Backup folder', 'written after every session',
    [...rbox(-1, 0, -0.62, 1, 0.8, 0.62, 0.2), ...rbox(-0.72, 0.8, -0.22, 0.72, 1.04, 0.22, 0.16, 'warm')], [], { kind: 'auto' });
  node('folder', 'claude', uv(1.4, -8.6), 'Exchange folder', 'export out · checked plan files in',
    [...rbox(-1, 0, -0.62, 1, 0.8, 0.62, 0.2), ...rbox(-0.72, 0.8, -0.22, 0.72, 1.04, 0.22, 0.16, 'accent')], []);
  node('claude', 'claude', uv(2, -12.8, 2.7), 'Claude', 'plans with you, outside the app', [], [], { spin: true, labelDy: -34, float: true });
  // What each point says when it is selected.
  const PITCH = {
    app: ['On the phone', 'Capybara', 'Plan a block, train it set by set, ride it and review it. Everything is kept in a store on the phone, with no account and no server.'],
    athlete: ['You', 'Athlete', 'Log each set as you lift it. Loads come from your 1RM and target RPE, and the rest timer runs on the lock screen.'],
    sensors: ['Comes in', 'Bluetooth sensors', 'Pair a smart trainer, power pedals and a heart-rate strap. In ERG mode the trainer holds the planned watts while the app records power, cadence and heart rate.'],
    edge: ['Comes in', 'Garmin Edge', 'Pair your Edge and load the rides Capybara doesn\u2019t have yet, over Bluetooth, also the ones Garmin Connect already synced. Nothing on the Edge changes.'],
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
  route('edge', 'zx', 'in', 'in');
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
  const mag = { x: 0, y: 0, tx: 0, ty: 0, live: false };

  function setCam(t) {
    const yaw = (cam.yaw + (reduce.matches ? 0 : Math.sin(t * 0.22) * 2.2) + pmx * 5) * D2R;
    const pitch = (33 + pmy * 3) * D2R;
    cy = Math.cos(yaw); sy = Math.sin(yaw); sp = Math.sin(pitch); cp = Math.cos(pitch);
    const base = wide ? Math.min(W * 0.55 / 25, H / 19.5) : Math.min(W / 25.5, H / 17.5);
    sc = base * cam.zoom;
    ox = wide ? W * 0.69 : W * 0.5; oy = wide ? H * 0.5 : H * 0.53;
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
    // A magnet bends it: the pointer where there is one, otherwise a slow orbit around the phone.
    const N = 17, near = new Map(), R = wide ? 150 : 96;
    if (!mag.live) { const o = P([Math.cos(t * 0.31) * 6.5, 0, Math.sin(t * 0.23) * 6.5]); mag.tx = o[0]; mag.ty = o[1]; }
    const force = reduce.matches ? 0 : mag.live ? 1 : 0.7;
    ctx.fillStyle = col.fg;
    for (let i = -N; i <= N; i++) for (let j = -N; j <= N; j++) {
      const d = Math.hypot(i, j); if (d > N) continue;
      const p = P([i, 0, j]);
      if (p[0] < -4 || p[0] > W + 4 || p[1] < -4 || p[1] > H + 4) continue;
      const fall = Math.pow(1 - d / N, 1.3);
      const wave = reduce.matches ? 0.75 : 0.62 + 0.38 * Math.sin(d * 0.75 - t * 1.1);
      const dx = mag.x - p[0], dy = mag.y - p[1], dm = Math.hypot(dx, dy);
      if (force && dm < R) {
        const f = (1 - dm / R) ** 2 * force, x = p[0] + dx * f * 0.42, y = p[1] + dy * f * 0.42;
        near.set(i * 64 + j, [x, y, f * Math.min(1, fall * 3)]);
        continue;
      }
      ctx.globalAlpha = 0.5 * fall * wave;
      ctx.fillRect(p[0] - 0.6, p[1] - 0.6, 1.2, 1.2);
    }
    // the dots inside the magnet's reach are pulled toward it and tie into a mesh,
    // drawn as hairlines like the page's rules: one device pixel, faint, only the knots stay solid
    ctx.strokeStyle = ctx.fillStyle = col.accent; ctx.lineWidth = 1 / DPR;
    for (const [k, a] of near) {
      for (const o of [1, 64]) { const b = near.get(k + o); if (!b) continue; ctx.globalAlpha = Math.min(0.32, Math.min(a[2], b[2]) * 0.55 + 0.03); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
      const s = 1.3 + a[2] * 0.9; ctx.globalAlpha = 0.3 + a[2] * 0.7; ctx.beginPath(); ctx.arc(a[0], a[1], s / 2, 0, 7); ctx.fill();
    }
    // crosshair through the phone and the device boundary
    stroke([P([-N, 0, 0]), P([N, 0, 0])], col.fg, 0.1);
    stroke([P([0, 0, -N]), P([0, 0, N])], col.fg, 0.1);
    ctx.setLineDash([3, 5]);
    stroke(ring([0, 0, 0], [1, 0, 0], [0, 0, 1], 4.5, 64).map(P), col.fg, 0.34);
    ctx.setLineDash([]);

    // soft contact shadows under everything that stands on the ground
    ctx.fillStyle = '#000';
    for (const n of nodes) {
      const al = (dark ? 0.13 : 0.032) * (0.15 + 0.85 * n.a);
      const fs = n.spin ? [circle(0, 0, 0.55, 16)] : n.feet;
      for (const fp of fs) for (const e of [0.04, 0.14, 0.26, 0.4, 0.56]) {
        ctx.beginPath(); fp.forEach((q, i) => { const s = P([n.pos[0] + q[0] + q[2] * e, 0, n.pos[2] + q[1] + q[3] * e]); i ? ctx.lineTo(s[0], s[1]) : ctx.moveTo(s[0], s[1]); });
        ctx.globalAlpha = al; ctx.fill();
      }
    }
    // routes
    for (const r of paths) {
      const a = r.n.a, pts = r.pts.map(P);
      const c = r.kind === 'request' ? col.accent : r.kind === 'auto' ? col.warm : col.fg;
      if (r.dashed) ctx.setLineDash([2, 4]);
      stroke(pts, c, 0.12 + 0.3 * a, 1.4);
      ctx.setLineDash([]);
      let len = 0; for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      if (len < 8 || a < 0.5) continue;
      const dash = Math.max(10, len * 0.09), speed = reduce.matches ? 0 : t * 46;
      const period = len + dash;
      const run = (sign, phase) => {
        const pos = (speed + phase * period) % period;
        ctx.setLineDash([dash, period]);
        ctx.lineDashOffset = -(sign < 0 ? pos - dash : len - pos);
        stroke(pts, c, a, 2.6);
        ctx.setLineDash([]); ctx.lineDashOffset = 0;
      };
      if (r.dir === 'out' || r.dir === 'both') run(-1, 0.15);
      if (r.dir === 'in' || r.dir === 'both') run(1, 0.6);
    }

    // nodes back to front
    const order = nodes.map(n => ({ n, p: P(n.pos) })).sort((a, b) => a.p[2] - b.p[2]);
    for (const { n, p } of order) {
      const a = n.a, al = 0.15 + 0.85 * a;
      for (const f of n.faces) {
        if (!visible(f.n)) continue;
        const pts = f.pts.map(q => P(add(q, n.pos))), c = shade(f.tone, f.h, a);
        ctx.beginPath(); pts.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.closePath();
        ctx.globalAlpha = 1; ctx.fillStyle = c; ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 0.7; ctx.stroke();
      }
      for (const l of n.lines) {
        const pts = l.pts.map(q => P(add(q, n.pos)));
        const c = l.warm ? col.warm : l.accent ? col.accent : col.fg;
        if (l.fill) { ctx.beginPath(); pts.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.globalAlpha = (l.fa || 1) * al; ctx.fillStyle = col[l.fill]; ctx.fill(); }
        if (l.stroke !== false) stroke(pts, c, al * (l.dim || 1), Math.max(1.3, 0.055 * sc));
      }
      if (n.draw) n.draw(n, a);
      if (n.spin) { // Claude: a floating gem that turns slowly
        const r = 1.05, w = reduce.matches ? 0.6 : t * 0.5, c0 = add(n.pos, [0, reduce.matches ? 0 : Math.sin(t * 1.1) * 0.14, 0]);
        const tips = [add(c0, [0, r * 1.25, 0]), add(c0, [0, -r * 1.25, 0])], eq = [];
        for (let i = 0; i < 4; i++) eq.push(add(c0, [Math.cos(w + i * Math.PI / 2) * r, 0, Math.sin(w + i * Math.PI / 2) * r]));
        const g = [n.pos[0], 0, n.pos[2]];
        ctx.setLineDash([2, 4]); stroke([P(tips[1]), P(g)], col.fg, 0.25 * a + 0.08); ctx.setLineDash([]);
        for (const tip of tips) for (let i = 0; i < 4; i++) {
          const e1 = eq[i], e2 = eq[(i + 1) % 4], m = [(tip[0] + e1[0] + e2[0]) / 3 - c0[0], (tip[1] + e1[1] + e2[1]) / 3 - c0[1], (tip[2] + e1[2] + e2[2]) / 3 - c0[2]];
          const ml = Math.hypot(m[0], m[1], m[2]), nn = [m[0] / ml, m[1] / ml, m[2] / ml];
          if (!visible(nn)) continue;
          const pts = [tip, e1, e2].map(P), c = shade('accent', lit(nn), a);
          ctx.beginPath(); pts.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.closePath();
          ctx.globalAlpha = 1; ctx.fillStyle = c; ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 0.7; ctx.stroke();
        }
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
    const km = 1 - Math.exp(-dt * (mag.live ? 9 : 2.5)); mag.x += (mag.tx - mag.x) * km; mag.y += (mag.ty - mag.y) * km;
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
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5;
    const r = stage.getBoundingClientRect(); mag.tx = e.clientX - r.left; mag.ty = e.clientY - r.top;
    mag.live = mag.tx >= 0 && mag.tx <= r.width && mag.ty >= 0 && mag.ty <= r.height;
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { mag.live = false; });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { readTheme(); kick(); });
  new MutationObserver(() => { readTheme(); kick(); }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  reduce.addEventListener('change', kick);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(kick);
  root.classList.add('js');
  running = true; resize(); pick();
})();
