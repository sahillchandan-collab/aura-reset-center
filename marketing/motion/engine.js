// Botany Properties motion-graphics engine (isometric data-explainer style).
// An episode page calls MG.init({...}) with cues (voice-over lines + durations) and shots (what to draw).
// Every frame is a pure function of time, so the same page previews live and renders frame by frame:
//   MG.renderAt(seconds)   draw that moment       MG.total()  episode length in seconds
//   MG.setDurations([...]) re-time cues to recorded voice-over, one duration per cue
(function () {
  const W = 1080, H = 1920;
  const C = {
    dark: '#0d160c', dark2: '#16241a', light: '#eef2e8', light2: '#dfe7d6', ink: '#14200f', paper: '#ffffff',
    green: '#283718', sage: '#8AAE5F', leaf: '#3fbf5f', gold: '#E2B865', red: '#d9473f', water: '#4aa3d8',
    block: '#e8ece2', mut: '#7d8a72'
  };

  // ---------- time helpers ----------
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const ease = (x) => { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  const out = (x) => 1 - Math.pow(1 - clamp(x), 3);
  const back = (x) => { x = clamp(x); if (x <= 0) return 0; const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const prog = (t, a, d) => clamp((t - a) / d);
  const vis = (t, a, b, fi = .35, fo = .35) => Math.min(out(prog(t, a, fi)), 1 - ease(prog(t, b - fo, fo)));
  const lerp = (a, b, k) => a + (b - a) * k;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, '');

  let cues = [], total = 0; const byId = {};
  const layout = () => { let t = 0; cues.forEach((c) => { c.t = t; t += c.d; }); total = t; };
  const at = (id, dt = 0) => (byId[id] ? byId[id].t : 0) + dt;
  const end = (id, dt = 0) => (byId[id] ? byId[id].t + byId[id].d : 0) + dt;
  const cueAt = (t) => { let c = cues[0]; for (const k of cues) if (t >= k.t) c = k; return c; };

  // ---------- colour ----------
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const rgb = (a) => '#' + a.map((v) => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('');
  const shade = (h, f) => { const c = hex(h); return rgb(c.map((v) => f > 0 ? v + (255 - v) * f : v * (1 + f))); };
  const mix = (a, b, k) => { const x = hex(a), y = hex(b); return rgb(x.map((v, i) => lerp(v, y[i], k))); };

  // ---------- isometric drawing ----------
  // A view maps grid units to the 1080x1920 frame: origin (ox, oy) and unit size u.
  const iso = (v, x, y, z = 0) => [v.ox + (x - y) * v.u * .866, v.oy + (x + y) * v.u * .5 - z * v.u];
  const pts = (a) => a.map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
  function box(v, x, y, w, d, h, col, z = 0, o = {}) {
    if (h <= 0.001 && !o.flat) return '';
    const P = (a, b, c) => iso(v, a, b, c);
    const top = [P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)];
    const right = [P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h)];
    const left = [P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)];
    const op = o.opacity != null ? ` opacity="${o.opacity.toFixed(3)}"` : '';
    const st = o.stroke ? ` stroke="${o.stroke}" stroke-width="${o.sw || 1}"` : '';
    const glow = o.glow ? ` filter="url(#glow)"` : '';
    return `<g${op}${glow}><polygon points="${pts(left)}" fill="${shade(col, -.18)}"${st}/><polygon points="${pts(right)}" fill="${shade(col, -.36)}"${st}/><polygon points="${pts(top)}" fill="${shade(col, .12)}"${st}/></g>`;
  }
  const tile = (v, x, y, w, d, col, z = 0, extra = '') => `<polygon points="${pts([iso(v, x, y, z), iso(v, x + w, y, z), iso(v, x + w, y + d, z), iso(v, x, y + d, z)])}" fill="${col}" ${extra}/>`;
  // building pieces
  function tower(v, x, y, h, col, lit = 0) {
    let s = box(v, x, y, 1, 1, h, col);
    if (lit > 0) for (let f = .4; f < h - .2; f += .35) for (let i = 0; i < 3; i++) {
      const on = ((Math.sin((x * 13 + y * 7 + f * 31 + i * 5)) + 1) / 2) < lit;
      if (!on) continue; const a = iso(v, x + .2 + i * .27, y + 1, f), b = iso(v, x + .34 + i * .27, y + 1, f + .16);
      s += `<rect x="${a[0].toFixed(1)}" y="${b[1].toFixed(1)}" width="${(b[0] - a[0]).toFixed(1)}" height="${(a[1] - b[1]).toFixed(1)}" fill="${C.gold}" opacity=".9"/>`;
    }
    return s;
  }
  function spire(v, x, y, z, h, col) { const a = iso(v, x, y, z), b = iso(v, x, y, z + h); return `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${col}" stroke-width="${v.u * .12}" stroke-linecap="round"/>`; }
  function house(v, x, y, col, roof = '#c9683f', z = 0, s = 1) {
    const w = .8 * s, d = .8 * s, h = .45 * s; let o = box(v, x, y, w, d, h, col, z);
    const r = [iso(v, x, y + d, z + h), iso(v, x + w, y + d, z + h), iso(v, x + w, y + d / 2, z + h + .35 * s), iso(v, x, y + d / 2, z + h + .35 * s)];
    const r2 = [iso(v, x + w, y, z + h), iso(v, x + w, y + d, z + h), iso(v, x + w, y + d / 2, z + h + .35 * s)];
    return o + `<polygon points="${pts(r2)}" fill="${shade(roof, -.3)}"/><polygon points="${pts(r)}" fill="${roof}"/>`;
  }
  function tree(v, x, y, z = 0, s = 1) { const a = iso(v, x, y, z), b = iso(v, x, y, z + .5 * s); return `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#6b4b2a" stroke-width="${v.u * .08}"/><circle cx="${b[0]}" cy="${b[1] - v.u * .12 * s}" r="${v.u * .24 * s}" fill="${C.leaf}"/><circle cx="${b[0] - v.u * .07}" cy="${b[1] - v.u * .2 * s}" r="${v.u * .1 * s}" fill="${shade(C.leaf, .3)}"/>`; }
  // a palm island drawn flat in the plane z, centred at (cx, cy), radius r in grid units
  function palm(v, cx, cy, z, r, col = '#f1e2b8', k = 1) {
    let s = ''; const fr = 8;
    const P = (a, b) => iso(v, cx + a, cy + b, z);
    const trunk = [P(r * .15, r * .95), P(-r * .15, r * .95), P(-r * .15, -r * .1), P(r * .15, -r * .1)];
    s += `<polygon points="${pts(trunk)}" fill="${col}"/>`;
    for (let i = 0; i < fr; i++) {
      const a = Math.PI + (i / (fr - 1)) * Math.PI, len = r * .75 * clamp(k * fr - i);
      if (len <= 0) continue;
      const tip = P(Math.cos(a) * len, -r * .1 + Math.sin(a) * len * .95), base1 = P(-.08 * r, -r * .1), base2 = P(.08 * r, -r * .1);
      s += `<polygon points="${pts([base1, tip, base2])}" fill="${col}" stroke="${col}" stroke-width="${v.u * r * .22}" stroke-linejoin="round"/>`;
    }
    const arc = []; for (let i = 0; i <= 24; i++) { const a = Math.PI * .92 + (i / 24) * Math.PI * 1.16; arc.push(P(Math.cos(a) * r * 1.05, -r * .1 + Math.sin(a) * r)); }
    s += `<polyline points="${pts(arc)}" fill="none" stroke="${col}" stroke-width="${v.u * r * .2}" stroke-linecap="round" stroke-dasharray="${(v.u * r * 3.2 * k).toFixed(1)} 9999"/>`;
    return s;
  }
  function dome(v, x, y, z, r, col = '#cfe9ff') {
    const c = iso(v, x, y, z), rx = r * v.u * .866 * 1.414 * .72, ry = rx * .5;
    return `<ellipse cx="${c[0]}" cy="${c[1]}" rx="${rx}" ry="${ry}" fill="${shade(col, -.25)}"/><path d="M${c[0] - rx} ${c[1]} A${rx} ${rx * 1.05} 0 0 1 ${c[0] + rx} ${c[1]} A${rx} ${ry} 0 0 1 ${c[0] - rx} ${c[1]}" fill="${col}" opacity=".9"/>
      ${[-.55, 0, .55].map((f) => `<path d="M${c[0] + rx * f} ${c[1] + ry * Math.sqrt(1 - f * f) * .2} Q${c[0] + rx * f * .6} ${c[1] - rx * .9} ${c[0]} ${c[1] - rx * 1.02}" fill="none" stroke="#ffffff" stroke-width="2" opacity=".7"/>`).join('')}`;
  }
  function plane(v, x, y, z, s = 1, col = '#ffffff') {
    const P = (a, b) => iso(v, x + a * s, y + b * s, z);
    return `<polygon points="${pts([P(0, -1.1), P(.12, -.8), P(.12, -.2), P(.9, .25), P(.9, .4), P(.12, .15), P(.1, .75), P(.35, .95), P(.35, 1.05), P(0, .95), P(-.35, 1.05), P(-.35, .95), P(-.1, .75), P(-.12, .15), P(-.9, .4), P(-.9, .25), P(-.12, -.2), P(-.12, -.8)])}" fill="${col}"/>`;
  }
  function runway(v, x, y, z, len) {
    let s = tile(v, x, y, .9, len, '#3d4446', z);
    for (let i = .3; i < len - .3; i += .7) s += tile(v, x + .42, y + i, .06, .35, '#ffffff', z + .001);
    return s;
  }

  // ---------- frame + overlays ----------
  const NS = 'http://www.w3.org/2000/svg';
  let root, bgDark, bgLight, stage, ov = {};
  function mount(opts) {
    root = document.getElementById('frame');
    root.innerHTML = `<svg id="mg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
      <defs><radialGradient id="gd" cx="50%" cy="38%" r="75%"><stop offset="0" stop-color="${C.dark2}"/><stop offset="1" stop-color="${C.dark}"/></radialGradient>
      <radialGradient id="gl" cx="50%" cy="35%" r="80%"><stop offset="0" stop-color="#f7f9f3"/><stop offset="1" stop-color="${C.light2}"/></radialGradient>
      <pattern id="grid" width="54" height="54" patternUnits="userSpaceOnUse"><path d="M54 0H0V54" fill="none" stroke="#c9d4bd" stroke-width="1"/></pattern>
      <pattern id="gridD" width="54" height="54" patternUnits="userSpaceOnUse"><path d="M54 0H0V54" fill="none" stroke="#1f3122" stroke-width="1"/></pattern>
      <filter id="glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="7" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      <filter id="soft"><feGaussianBlur stdDeviation="18"/></filter></defs>
      <g id="bgD"><rect width="${W}" height="${H}" fill="url(#gd)"/><rect width="${W}" height="${H}" fill="url(#gridD)" opacity=".55"/><ellipse cx="540" cy="160" rx="420" ry="520" fill="#2c4a2a" opacity=".25" filter="url(#soft)"/></g>
      <g id="bgL"><rect width="${W}" height="${H}" fill="url(#gl)"/><rect width="${W}" height="${H}" fill="url(#grid)" opacity=".5"/></g>
      <g id="stage"></g></svg>
      <div class="ov"><div id="o-head"></div><div id="o-pills"></div><div id="o-stamp"></div><div id="o-card"></div><div id="o-extra"></div><div id="o-brand"></div></div>`;
    bgDark = root.querySelector('#bgD'); bgLight = root.querySelector('#bgL'); stage = root.querySelector('#stage');
    ['head', 'pills', 'stamp', 'card', 'extra', 'brand'].forEach((k) => { ov[k] = root.querySelector('#o-' + k); });
  }

  // Kinetic headline: words of the current cue appear one by one; words in cue.em get a highlight box.
  function headline(t, theme) {
    const c = cueAt(t); const lt = t - c.t;
    if (!c.vo) { ov.head.innerHTML = ''; return; }
    const words = c.vo.split(' '); const span = c.d * .86;
    const n = Math.min(words.length, Math.floor(lt / span * words.length) + 1);
    // emphasis is a phrase: box the first run of words that matches it
    const emIdx = new Set(); const ph = (c.em || '').split(' ').map(norm).filter(Boolean);
    if (ph.length) for (let i = 0; i + ph.length <= words.length; i++) { if (ph.every((p, j) => norm(words[i + j]) === p)) { ph.forEach((_, j) => emIdx.add(i + j)); break; } }
    // split long lines into balanced chunks of at most 10 words, so no chunk is a lone word
    const chunks = Math.ceil(words.length / 10), size = Math.ceil(words.length / chunks);
    const start = Math.floor((n - 1) / size) * size;
    let html = '', inBox = false;
    words.slice(start, n).forEach((w, i) => {
      const idx = start + i, isEm = emIdx.has(idx);
      const age = lt - (idx / words.length) * span;
      const a = out(age / .18);
      if (isEm && !inBox) { html += `<span class="hl">`; inBox = true; }
      if (!isEm && inBox) { html += `</span> `; inBox = false; }
      html += `<span class="w" style="opacity:${a.toFixed(2)};transform:translateY(${((1 - a) * 18).toFixed(1)}px)">${esc(w)}</span> `;
    });
    if (inBox) html += '</span>';
    ov.head.className = theme; ov.head.innerHTML = `<div>${html}</div>`;
  }

  // ---------- public API ----------
  let shots = [], opts0 = {};
  window.MG = {
    C, W, H, clamp, ease, out, back, prog, vis, lerp, esc, shade, mix, iso, box, tile, tower, spire, house, tree, palm, dome, plane, runway, at, end,
    init(opts) {
      opts0 = opts; cues = opts.cues; cues.forEach((c) => { byId[c.id] = c; }); layout(); shots = opts.shots; mount(opts);
      ov.brand.innerHTML = opts.brand || '';
    },
    cues: () => cues, total: () => total,
    setDurations(ds) { ds.forEach((d, i) => { if (cues[i] && d > 0) cues[i].d = d; }); layout(); },
    renderAt(t) {
      t = clamp(t, 0, total - 1e-6);
      const shot = shots.filter((s) => t >= at(s.from)).pop() || shots[0];
      const a = at(shot.from), b = end(shot.to || shot.from), lt = t - a;
      // background crossfade between dark and light scenes
      const prev = shots[shots.indexOf(shot) - 1];
      const k = prev && prev.theme !== shot.theme ? out(prog(t, a, .45)) : 1;
      const lightAmt = shot.theme === 'light' ? k : 1 - k;
      bgLight.setAttribute('opacity', lightAmt.toFixed(3));
      const fadeIn = out(prog(t, a, .35));
      const api = { t, lt, a, b, len: b - a, at, end, theme: shot.theme };
      const res = shot.draw(api) || {};
      stage.innerHTML = res.svg || ''; stage.setAttribute('opacity', fadeIn.toFixed(3));
      ov.pills.innerHTML = res.pills || ''; ov.stamp.innerHTML = res.stamp || ''; ov.card.innerHTML = res.card || ''; ov.extra.innerHTML = res.extra || '';
      ov.card.style.opacity = fadeIn; ov.pills.style.opacity = fadeIn;
      headline(t, shot.theme);
      ov.brand.className = shot.theme;
      ov.brand.style.opacity = res.hideBrand ? 0 : 1;
    }
  };
})();
