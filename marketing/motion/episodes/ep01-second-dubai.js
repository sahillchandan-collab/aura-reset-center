// Episode 1 · Dubai is building a second Dubai · Yasir Saleh, Botany Properties
(function () {
// Episode 1 for Yasir Saleh · Botany Properties.
// Voice-over lines (vo) are what Yasir records, one audio file per cue. em = phrase boxed in the headline.
// Facts: Dubai Media Office (Al Maktoum AED 128bn, 260m passengers, operations move within 10 years, Apr 2024;
// housing demand for 1m people; Palm Jebel Ali 2x Palm Jumeirah and ~110 km coastline, May 2023;
// Expo City one of five Dubai 2040 urban centres, Oct 2024; DXB 95.2m passengers in 2025, Feb 2026).
const cues = [
  { id: 'hook', d: 3.2, vo: 'Dubai is building a second Dubai.', em: 'a second Dubai.' },
  { id: 'stare', d: 3.4, vo: 'And most investors are still staring at the first one.', em: 'the first one.' },
  { id: 'first', d: 2.8, vo: 'Up here is the Dubai everyone knows.', em: 'everyone knows.' },
  { id: 'palm', d: 2.6, vo: 'Palm Jumeirah, started in 2001.', em: '2001.' },
  { id: 'burj', d: 2.6, vo: 'The Burj Khalifa, opened in 2010.', em: '2010.' },
  { id: 'dxb', d: 3.4, vo: 'And DXB, the world’s busiest international airport.', em: 'busiest international airport.' },
  { id: 'priced', d: 3.6, vo: 'Three anchors. And everything around them is already priced in.', em: 'already priced in.' },
  { id: 'early', d: 3.4, vo: 'Great places. But the early money was made years ago.', em: 'years ago.' },
  { id: 'south', d: 2.6, vo: 'Now look south, towards Abu Dhabi.', em: 'south,' },
  { id: 'mirror', d: 3.4, vo: 'The same three anchors are being built all over again.', em: 'all over again.' },
  { id: 'expo', d: 5.0, vo: 'Expo City. Built for Expo 2020, now one of five urban centres in Dubai’s 2040 plan.', em: 'one of five' },
  { id: 'pja', d: 5.2, vo: 'Palm Jebel Ali. Twice the size of Palm Jumeirah, with about 110 kilometres of new coastline.', em: 'Twice the size' },
  { id: 'dwc', d: 3.8, vo: 'And Al Maktoum International. A 128 billion dirham terminal.', em: '128 billion dirham' },
  { id: 'cap', d: 5.0, vo: 'Built for up to 260 million passengers a year. DXB handled 95 million last year.', em: '260 million' },
  { id: 'move', d: 3.8, vo: 'And over the next ten years, Dubai’s airport operations move here.', em: 'move here.' },
  { id: 'demand', d: 5.0, vo: 'An airport that size needs staff, hotels and offices. And all those people need homes.', em: 'need homes.' },
  { id: 'million', d: 3.8, vo: 'Dubai says housing demand for a million people will follow.', em: 'a million people' },
  { id: 'triangle', d: 5.0, vo: 'Palm Jebel Ali, Expo City, Al Maktoum. That triangle is where the next growth lands.', em: 'next growth lands.' },
  { id: 'botany', d: 4.4, vo: 'At Botany Properties, we already manage homes for investors across new Dubai.', em: 'Botany Properties,' },
  { id: 'cta', d: 4.4, vo: 'Want our Dubai South shortlist? Comment SOUTH and we’ll send it to you.', em: 'Comment SOUTH' },
  { id: 'endcard', d: 3.2, vo: '' }
];

const { C, iso, box, tile, tower, spire, house, tree, palm, dome, plane, runway, out, back, prog, vis, ease, clamp, lerp, mix, shade, at, end } = MG;
const seeded = (s) => () => (s = s * 16807 % 2147483647) / 2147483647;
const byDepth = (a) => a.sort((p, q) => (p.x + p.y) - (q.x + q.y));
const appear = (t, a, d = .45) => back(prog(t, a, d));

// ---------- A: the city (hook, stare) ----------
const NA = 14, vA = { ox: 540, oy: 545, u: 40 };
const cityCells = (() => { const r = seeded(11), c = []; for (let x = 0; x < NA; x++) for (let y = 0; y < NA; y++) { const d = Math.hypot(x - 6.5, y - 6.5); c.push({ x, y, h: .25 + Math.pow(r(), 2.2) * 3.2 * (1.15 - d / 11) }); } return byDepth(c); })();
function shotCity(s) {
  const t = s.t, tS = at('stare'); let svg = tile(vA, -.4, -.4, NA + .8, NA + .8, '#16261a');
  cityCells.forEach((c) => {
    const k = back(prog(t, at('hook') + (c.x + c.y) * .03, .5)); if (k <= 0) return;
    const north = c.x + c.y < 11, south = c.x + c.y > 15;
    const g = out(prog(t, tS + .2 + (c.x + c.y) * .02, .4));
    const col = north ? mix(C.block, C.gold, g) : mix(C.block, '#3b4b39', g * (south ? .85 : .6));
    svg += box(vA, c.x + .1, c.y + .1, .8, .8, Math.max(.05, c.h * k), col, 0, { glow: north && g > .5 });
  });
  const pa = out(prog(t, tS + .5, .4));
  return { svg, pills: UI.pill(vA, 3, 3, 3.4, 'The first Dubai', 'dark', { a: pa, kind: 'g' }) + UI.pill(vA, 11, 11, 1.6, 'Everything else', 'dark', { a: pa * .9 }) };
}

// ---------- B: the first Dubai, three anchors ----------
const vB = { ox: 540, oy: 556, u: 66 };
const PB = [{ id: 'palm', x: 1.9, y: 6.1, top: '#4aa3d8', label: 'Palm Jumeirah', z: 1 }, { id: 'burj', x: 4, y: 4, top: '#8AAE5F', label: 'Burj Khalifa', z: 3.2, dx: 150 }, { id: 'dxb', x: 6.1, y: 1.9, top: '#9aa49a', label: 'DXB', z: 1.9 }];
function pedestals(v, list, t, t0, size = 2, h = .45) {
  return list.map((p, i) => box(v, p.x - size / 2, p.y - size / 2, size, size, h * appear(t, t0 + i * .15), p.top)).join('');
}
function shotFirst(s) {
  const t = s.t; let svg = pedestals(vB, PB, t, at('first'));
  const kp = out(prog(t, at('palm'), 1.3)); if (kp > 0) svg += palm(vB, 1.9, 6.0, .46, .82, '#f6ead0', kp);
  const kb = out(prog(t, at('burj'), 1.1));
  if (kb > 0) { svg += box(vB, 4.6, 3.3, .45, .45, 1.3 * kb, '#d5dde6', .45) + box(vB, 3.2, 4.5, .45, .45, .9 * kb, '#d5dde6', .45) + box(vB, 3.75, 3.75, .5, .5, 3.6 * kb, '#e6edf4', .45) + spire(vB, 4, 4, .45 + 3.6 * kb, 1.0 * kb, '#e6edf4'); }
  const kd = out(prog(t, at('dxb'), .6));
  if (kd > 0) { svg += runway(vB, 6.1 - .45, 1.9 - .95, .46, 1.9 * kd); const fl = out(prog(t, at('dxb', .5), 2)); svg += plane(vB, 6.1, 2.6 - fl * 2.4, .5 + fl * 1.6, .42); }
  const pills = PB.map((p) => UI.pill(vB, p.x, p.y, p.z, p.label, 'light', { a: out(prog(t, at(p.id, .2), .3)), dx: p.dx || 0 })).join('');
  const on = (id) => t >= at(id, .3) ? 'on' : 'off';
  const card = UI.card({ theme: 'light', a: out(prog(t, at('first'), .5)), src: 'Dubai Media Office', srcMark: 'DM', eb: 'The first Dubai', ti: 'Three anchors',
    rows: [{ label: 'Palm Jumeirah', v: 'since 2001', state: on('palm') }, { label: 'Burj Khalifa', v: 'opened 2010', state: on('burj') }, { label: 'DXB', v: '95.2M flyers, 2025', state: on('dxb') }] });
  const stamp = UI.stamp(t, at('priced', 1.6), 'Priced in', 540, 760, -8, 'lightred');
  return { svg, pills, card, stamp };
}

// ---------- C: the early money (calendars) ----------
function shotEarly(s) {
  const t = s.t, a = at('early');
  const cal = (i, yr, sub, grey) => { const k = back(prog(t, a + i * .25, .45)); return k <= 0 ? '' : `<div class="cal ${grey ? 'grey' : ''}" style="left:${120 + i * 300}px;top:${560 - 30 * k}px;opacity:${clamp(k).toFixed(2)}"><b>YEAR</b><span>${yr}</span><small>${sub}</small></div>`; };
  const extra = cal(0, '2001', 'Palm Jumeirah') + cal(1, '2010', 'Burj Khalifa') + cal(2, '2026', 'You, today', true);
  const card = UI.card({ theme: 'light', a: out(prog(t, a + .4, .5)), eb: 'Early-entry window', ti: 'Where the early money was made',
    rows: [{ label: 'Bought around 2001 – 2010', v: 'early', state: 'on' }, { label: 'Buying the same places today', v: 'priced in', state: 'off' }] });
  return { extra, card, stamp: UI.stamp(t, a + 2.1, 'Window closed', 540, 1040, -6, 'lightred') };
}

// ---------- D: look south, the mirror ----------
const vD = { ox: 540, oy: 540, u: 56 };
const north3 = [{ x: 1.4, y: 4.6, k: 'palm' }, { x: 3, y: 3, k: 'tower' }, { x: 4.6, y: 1.4, k: 'air' }];
const south3 = [{ x: 4.4, y: 9.6, k: 'palm' }, { x: 6, y: 8, k: 'dome' }, { x: 7.6, y: 6.4, k: 'air' }];
function mini(v, p, k, col, glow) {
  if (k <= .01) return '';
  let s = box(v, p.x - .65, p.y - .65, 1.3, 1.3, .3 * k, col, 0, { glow });
  if (p.k === 'palm') s += palm(v, p.x, p.y - .05, .31, .5, '#f6ead0', k);
  if (p.k === 'tower') s += box(v, p.x - .2, p.y - .2, .4, .4, 2.4 * k, '#e6edf4', .3) + spire(v, p.x, p.y, .3 + 2.4 * k, .7 * k, '#e6edf4');
  if (p.k === 'air') s += runway(v, p.x - .3, p.y - .55, .31, 1.1 * k);
  if (p.k === 'dome') s += dome(v, p.x, p.y, .31, .55 * k, '#f3e1b0');
  return s;
}
function shotMirror(s) {
  const t = s.t; let svg = tile(vD, -1, -1, 12, 13, '#132015');
  for (let i = 0; i <= 12; i++) svg += `<polyline points="${[iso(vD, -1, i - 1), iso(vD, 11, i - 1)].map((p) => p.join(',')).join(' ')}" stroke="#1f3122" stroke-width="1.5" fill="none"/>`;
  north3.forEach((p, i) => { svg += mini(vD, p, out(prog(t, at('south') + i * .1, .4)), '#5b6a58'); });
  // dashed route sweeping south-west towards Abu Dhabi
  const kr = ease(prog(t, at('south', .6), 1.4));
  if (kr > 0) { const a = iso(vD, 3, 3, .4), b = iso(vD, 6, 8, .4); svg += `<path d="M${a[0]} ${a[1]} Q${a[0] - 260} ${(a[1] + b[1]) / 2} ${b[0]} ${b[1]}" stroke="${C.gold}" stroke-width="5" fill="none" stroke-dasharray="14 12" pathLength="100" stroke-dashoffset="0" opacity="${kr.toFixed(2)}" style="stroke-dasharray:${(100 * kr).toFixed(1)} 100"/>`; }
  south3.forEach((p, i) => { svg += mini(vD, p, back(prog(t, at('mirror', .5) + i * .45, .5)), C.gold, true); });
  const pills = UI.pill(vD, 3, 3, 3.2, 'The first Dubai', 'dark', { a: out(prog(t, at('south'), .4)) }) +
    UI.pill(vD, 6, 8, 2.2, 'The second Dubai', 'dark', { a: out(prog(t, at('mirror', 1.6), .4)), kind: 'g' }) +
    UI.pill(vD, 2.5, 11.5, .2, '↙ Abu Dhabi', 'dark', { a: out(prog(t, at('south', 1), .4)) });
  const on = (i) => t >= at('mirror', .7 + i * .45) ? 'on' : 'off';
  const card = UI.card({ theme: 'dark', a: out(prog(t, at('mirror'), .5)), eb: 'The second Dubai', ti: 'The same three anchors',
    rows: [{ label: 'Palm Jumeirah → Palm Jebel Ali', state: on(0) }, { label: 'Downtown → Expo City', state: on(1) }, { label: 'DXB → Al Maktoum (DWC)', state: on(2) }] });
  return { svg, pills, card };
}

// ---------- E: Expo City ----------
const vE = { ox: 540, oy: 540, u: 70 };
function shotExpo(s) {
  const t = s.t, a = at('expo'); const k = appear(t, a, .5);
  let svg = box(vE, 2.4, 2.4, 3.2, 3.2, .45 * k, '#8AAE5F');
  const kd = out(prog(t, a + .4, .8));
  if (kd > 0) {
    svg += box(vE, 2.6, 2.7, .5, .5, 1.5 * kd, '#dfe7ef', .45) + box(vE, 3.3, 2.6, .45, .45, 2.1 * kd, '#e6edf4', .45);
    svg += tree(vE, 5.2, 2.8, .45) + tree(vE, 2.8, 5.1, .45) + tree(vE, 5.25, 5.0, .45);
    svg += dome(vE, 4.1, 4.1, .46, 1.15 * kd, '#f3e1b0');
  }
  const lit = t >= a + 1.6 ? 1 : 0;
  const card = UI.card({ theme: 'light', a: out(prog(t, a + .3, .5)), src: 'Dubai Media Office · Oct 2024', srcMark: 'DM', eb: 'Dubai 2040 Urban Master Plan', ti: 'Expo City is one of the urban centres',
    num: lit ? '1 of 5' : '', numSmall: lit ? 'urban centres' : '', dots: { n: 5, on: lit } });
  return { svg, pills: UI.pill(vE, 4.1, 4.1, 2.5, 'Expo City', 'light', { a: out(prog(t, a + .6, .3)), kind: 'g' }), card };
}

// ---------- F: Palm Jebel Ali vs Palm Jumeirah ----------
const vF = { ox: 540, oy: 470, u: 64 };
function shotPJA(s) {
  const t = s.t, a = at('pja');
  let svg = tile(vF, -.5, -.5, 10.5, 10, '#123049');
  const r2 = seeded(5); for (let i = 0; i < 26; i++) { const x = r2() * 10, y = r2() * 9.5; svg += tile(vF, x, y, .6, .04, '#2a5f86'); }
  svg += palm(vF, 2.4, 6.9, .01, 1.25, '#f6ead0', out(prog(t, a, 1)));
  svg += palm(vF, 6.9, 3.0, .01, 1.25 * 1.41, C.gold, out(prog(t, a + .5, 1.4)));
  const pills = UI.pill(vF, 2.4, 7.3, .3, 'Palm Jumeirah', 'dark', { a: out(prog(t, a + .3, .3)) }) + UI.pill(vF, 6.9, 3.6, .3, 'Palm Jebel Ali', 'dark', { a: out(prog(t, a + .8, .3)), kind: 'g' });
  const card = UI.card({ theme: 'dark', a: out(prog(t, a + .4, .5)), src: 'Dubai Media Office · May 2023', srcMark: 'DM', eb: 'Palm Jebel Ali', ti: 'New coastline, about',
    num: UI.count(t, a + 2.6, 1.6, 0, 110) + ' km', rows: [{ label: 'Size vs Palm Jumeirah', v: '×2', state: t > a + 1.4 ? 'on' : 'off' }] });
  return { svg, pills, card, stamp: UI.stamp(t, a + 1.5, '2× the size', 540, 1060, -7, 'green') };
}

// ---------- G: Al Maktoum International ----------
const vG = { ox: 540, oy: 470, u: 60 };
function airport(v, x, y, s, k, t) {
  let o = box(v, x, y, 5 * s, 5 * s, .4 * k, '#5d6a63');
  if (k < .3) return o;
  o += runway(v, x + .5 * s, y + .3 * s, .41, 4.4 * s * k) + runway(v, x + 3.5 * s, y + .3 * s, .41, 4.4 * s * k);
  o += box(v, x + 1.7 * s, y + .8 * s, 1.4 * s, 3.4 * s, .45 * k, '#e6edf4', .4);
  const f = ((t * .25) % 1); o += plane(v, x + 3.95 * s, y + (4.4 - 4 * f) * s, .45 + Math.max(0, f - .55) * 2.5, .42 * s);
  return o;
}
function shotDWC(s) {
  const t = s.t, a = at('dwc'), c = at('cap');
  const svg = airport(vG, 1.5, 1.5, 1.2, appear(t, a, .6), t);
  const pills = UI.pill(vG, 4.5, 4.5, 1.4, 'Al Maktoum International', 'dark', { a: out(prog(t, a + .4, .3)), kind: 'g' });
  let card;
  if (t < c) card = UI.card({ theme: 'dark', a: out(prog(t, a + .3, .5)), src: 'Dubai Media Office · Apr 2024', srcMark: 'DM', eb: 'New passenger terminal', ti: 'Al Maktoum International (DWC)', num: 'AED ' + UI.count(t, a + 1.6, 1.4, 0, 128) + 'B' });
  else {
    const kb = out(prog(t, c + .3, 1.6));
    card = UI.card({ theme: 'dark', src: 'Dubai Media Office', srcMark: 'DM', eb: 'Passengers a year', ti: 'Today vs the new airport',
      rows: [{ label: 'DXB · 2025', check: false, bar: kb * 95.2 / 260, v: '95.2M' }, { label: 'DWC · full build', check: false, bar: kb, barCls: 'gold', v: '260M' }] });
  }
  return { svg, pills, card, stamp: UI.stamp(t, c + 2.6, '2.7× DXB', 760, 980, -7, 'gold') };
}

// ---------- H: operations move south ----------
const vH = { ox: 540, oy: 500, u: 56 };
function shotMove(s) {
  const t = s.t, a = at('move'); let svg = tile(vH, -1, -1, 12, 13, '#132015');
  svg += box(vH, 1, 1, 2, 2, .35, '#5b6a58') + runway(vH, 1.55, 1.2, .36, 1.6);
  svg += airport(vH, 5.2, 6.2, .9, 1, t);
  const k = ease(prog(t, a + .3, 2.6));
  const A = iso(vH, 2, 2, .6), B = iso(vH, 7.4, 8.4, .6), mx = (A[0] + B[0]) / 2 - 220, my = (A[1] + B[1]) / 2 - 120;
  svg += `<path d="M${A[0]} ${A[1]} Q${mx} ${my} ${B[0]} ${B[1]}" stroke="${C.gold}" stroke-width="5" fill="none" stroke-dasharray="14 12" opacity=".9"/>`;
  const q = (p0, p1, p2, u) => (1 - u) * (1 - u) * p0 + 2 * (1 - u) * u * p1 + u * u * p2;
  const px = q(A[0], mx, B[0], k), py = q(A[1], my, B[1], k) - Math.sin(k * Math.PI) * 30;
  svg += `<g transform="translate(${px} ${py}) rotate(${(lerp(-70, 30, k)).toFixed(1)})"><path d="M-30 0 L26 0 L34 5 L26 10 L-30 10 Z M-4 0 L-18 -20 L-8 -20 L12 0 M-4 10 L-18 30 L-8 30 L12 10" fill="#fff"/></g>`;
  const pills = UI.pill(vH, 2, 2, 1.2, 'DXB', 'dark', { a: 1 }) + UI.pill(vH, 7.4, 8.4, 1.4, 'DWC', 'dark', { a: 1, kind: 'g' });
  const card = UI.card({ theme: 'dark', a: out(prog(t, a + .3, .5)), src: 'Dubai Media Office · Apr 2024', srcMark: 'DM', eb: 'Within 10 years', ti: 'DXB operations move to DWC',
    rows: [{ label: 'DXB', check: false, bar: 1 - k * .85, v: '' }, { label: 'DWC', check: false, bar: .15 + k * .85, barCls: 'gold', v: '' }] });
  return { svg, pills, card, stamp: UI.stamp(t, a + 2.4, 'DXB → DWC', 540, 1050, -6, 'gold') };
}

// ---------- I: what an airport needs ----------
const vI = { ox: 540, oy: 556, u: 58 };
const needs = [{ x: 1.2, y: 7.2, k: 'staff', label: 'Staff', d: 1.1 }, { x: 3.2, y: 5.2, k: 'hotel', label: 'Hotels', d: 1.7 }, { x: 5.2, y: 3.2, k: 'office', label: 'Offices', d: 2.3 }, { x: 7.2, y: 1.2, k: 'homes', label: 'Homes', d: 3.6 }];
function shotDemand(s) {
  const t = s.t, a = at('demand'); let svg = '';
  needs.forEach((n) => {
    const k = appear(t, a + n.d - .5, .5); if (k <= 0) return;
    const hot = n.k === 'homes';
    svg += box(vI, n.x - .8, n.y - .8, 1.6, 1.6, .35 * k, hot ? '#8AAE5F' : '#c9d2bf');
    const z = .36;
    if (n.k === 'staff') for (let i = 0; i < 6; i++) svg += box(vI, n.x - .6 + (i % 3) * .45, n.y - .5 + Math.floor(i / 3) * .55, .22, .22, .5 * k, ['#c9683f', '#4aa3d8', '#2f9e4b'][i % 3], z);
    if (n.k === 'hotel') svg += tower(vI, n.x - .5, n.y - .5, 3.2 * k, '#dfe7ef', .7);
    if (n.k === 'office') svg += box(vI, n.x - .7, n.y - .2, .5, .5, 2.2 * k, '#9fd0f0', z) + box(vI, n.x - .1, n.y - .7, .55, .55, 2.8 * k, '#b6dcf3', z) + box(vI, n.x - .1, n.y + .05, .45, .45, 1.5 * k, '#9fd0f0', z);
    if (n.k === 'homes') { svg += house(vI, n.x - .7, n.y - .1, '#f6ead0', '#c9683f', z, .9 * k) + house(vI, n.x + .05, n.y - .75, '#f6ead0', '#c9683f', z, .9 * k) + tree(vI, n.x + .4, n.y + .4, z, k); }
  });
  const pills = needs.map((n) => UI.pill(vI, n.x + .8, n.y + .8, 0, n.label, 'light', { a: out(prog(t, a + n.d - .2, .3)), dy: 70, kind: n.k === 'homes' ? 'g' : '' })).join('');
  const card = UI.card({ theme: 'light', a: out(prog(t, a + .2, .5)), eb: 'An airport that size needs', ti: 'Demand that follows',
    rows: needs.map((n) => ({ label: n.label, state: t >= a + n.d ? 'on' : 'off', v: n.k === 'homes' && t >= a + n.d ? 'the big one' : null })) });
  return { svg, pills, card, stamp: UI.stamp(t, a + 4.2, 'Homes', 790, 650, -8, 'lightgreen') };
}

// ---------- J: a million people ----------
const vJ = { ox: 540, oy: 470, u: 15.5 };
const mcells = byDepth(Array.from({ length: 1000 }, (_, i) => ({ x: i % 40, y: Math.floor(i / 40) })));
function shotMillion(s) {
  const t = s.t, a = at('million'); let svg = tile(vJ, -1, -1, 42, 27, '#132015');
  const fill = ease(prog(t, a + .6, 2.4));
  mcells.forEach((c, i) => { const on = (c.x + c.y) / 63 < fill; svg += box(vJ, c.x + .15, c.y + .15, .7, .7, on ? .9 : .25, on ? '#3fbf5f' : '#2a3b2b'); });
  const card = UI.card({ theme: 'dark', a: out(prog(t, a + .2, .5)), src: 'Dubai Media Office · Apr 2024', srcMark: 'DM', eb: 'Housing demand', ti: 'People around the new airport',
    num: UI.count(t, a + .6, 2.4, 0, 1000000), numSmall: 'people' });
  return { svg, card, pills: `<div class="pill d" style="left:540px;top:1170px;opacity:${out(prog(t, a + 1, .4)).toFixed(2)}"><i></i>Each block ≈ 1,000 people</div>` };
}

// ---------- K: the triangle ----------
const vK = { ox: 540, oy: 506, u: 62 };
const tri = [{ x: 1.6, y: 7.4, k: 'palm', label: 'Palm Jebel Ali' }, { x: 6.4, y: 2.2, k: 'dome', label: 'Expo City' }, { x: 7.8, y: 7.8, k: 'air', label: 'Al Maktoum' }];
function shotTriangle(s) {
  const t = s.t, a = at('triangle'); let svg = tile(vK, -.5, -.5, 10.5, 10.5, '#e7dcc2') + tile(vK, -.5, 6.2, 3.2, 4.3, '#9fcbe6');
  tri.forEach((p, i) => { svg += mini(vK, p, appear(t, a + i * .7, .5), '#8AAE5F'); });
  const k = ease(prog(t, a + 2.4, 1.2));
  if (k > 0) { const P = tri.map((p) => iso(vK, p.x, p.y, .3)); svg += `<polygon points="${P.map((p) => p.join(',')).join(' ')}" fill="${C.gold}" fill-opacity="${(.28 * k).toFixed(2)}" stroke="${C.gold}" stroke-width="6" stroke-linejoin="round" pathLength="100" style="stroke-dasharray:${(100 * k).toFixed(1)} 100"/>`; }
  const pills = tri.map((p, i) => UI.pill(vK, p.x, p.y, 1.6, p.label, 'light', { a: out(prog(t, a + i * .7 + .2, .3)) })).join('');
  const card = UI.card({ theme: 'light', a: out(prog(t, a + .2, .5)), eb: 'The triangle', ti: 'Where the next growth lands',
    rows: tri.map((p, i) => ({ label: p.label, state: t >= a + i * .7 + .4 ? 'on' : 'off' })) });
  return { svg, pills, card, stamp: UI.stamp(t, a + 3.4, 'The triangle', 540, 1080, -6, 'lightgreen') };
}

// ---------- L: Botany Properties ----------
const vL = { ox: 540, oy: 506, u: 62 };
const areas = [{ x: 2, y: 2.2, label: 'Arjan' }, { x: 7.4, y: 2.4, label: 'Dubai Sports City' }, { x: 2.4, y: 7.6, label: 'DAMAC Hills' }, { x: 7.6, y: 7.6, label: 'Dubai South' }];
function shotBotany(s) {
  const t = s.t, a = at('botany'); let svg = tile(vL, -.5, -.5, 10.5, 10.5, '#16261a');
  for (let i = 0; i <= 10; i++) svg += `<polyline points="${[iso(vL, -.5, i - .5), iso(vL, 10, i - .5)].map((p) => p.join(',')).join(' ')}" stroke="#1f3122" stroke-width="1.5" fill="none"/>`;
  areas.forEach((p, i) => {
    const k = appear(t, a + .6 + i * .45, .5); if (k <= 0) return;
    svg += box(vL, p.x - .9, p.y - .9, 1.8, 1.8, .25 * k, '#2f4f2a') + house(vL, p.x - .7, p.y - .1, '#f6ead0', '#c9683f', .26, .85 * k) + house(vL, p.x + .05, p.y - .8, '#f6ead0', '#c9683f', .26, .85 * k) + tree(vL, p.x + .4, p.y + .45, .26, k);
  });
  const pills = areas.map((p, i) => UI.pill(vL, p.x, p.y, 1.5, p.label, 'dark', { a: out(prog(t, a + .8 + i * .45, .3)), kind: 'g' })).join('');
  const card = UI.card({ theme: 'dark', a: out(prog(t, a + .2, .5)), src: 'Botany Properties', srcMark: 'B', eb: 'We manage homes in', ti: 'New Dubai',
    rows: areas.map((p, i) => ({ label: p.label, state: t >= a + 1 + i * .45 ? 'on' : 'off' })) });
  return { svg, pills, card };
}

// ---------- M: call to action ----------
const vM = { ox: 300, oy: 640, u: 56 };
function shotCTA(s) {
  const t = s.t, a = at('cta'); let svg = box(vM, 0, 0, 3, 3, .4 * appear(t, a, .5), '#8AAE5F');
  const k = out(prog(t, a + .3, .8));
  if (k > 0) svg += tower(vM, .3, .3, 2.8 * k, '#dfe7ef', .6) + house(vM, 1.7, .3, '#f6ead0', '#c9683f', .41, .9 * k) + house(vM, 1.7, 1.6, '#f6ead0', '#c9683f', .41, .9 * k) + tree(vM, .7, 2.4, .41, k);
  const typed = 'SOUTH'.slice(0, Math.floor(clamp((t - (a + 1.6)) / .6) * 5));
  const sent = t >= a + 2.6;
  const extra = `<div class="cm" style="opacity:${out(prog(t, a + .5, .4)).toFixed(2)}"><div class="h">COMMENT THIS WORD</div><div class="c" style="font-size:96px;font-weight:700;letter-spacing:.06em;color:#2f9e4b">SOUTH</div><div class="h" style="margin:6px 0 0">AND WE SEND YOU</div><div class="c">Our Dubai South shortlist</div></div>
    <div class="inp" style="opacity:${out(prog(t, a + 1.2, .3)).toFixed(2)}"><i>You</i><span>${sent ? '' : typed}${sent ? '' : '<span class="caret"></span>'}</span><span class="send">➤</span></div>
    ${sent ? `<div class="cta" style="opacity:${out(prog(t, a + 2.6, .3)).toFixed(2)}">✓ Shortlist on its way</div>` : ''}`;
  return { svg, extra, pills: UI.pill(vM, 1.5, 1.5, 3.4, 'Dubai South', 'light', { a: out(prog(t, a + .6, .3)), kind: 'g' }) };
}

// ---------- N: end card ----------
function shotEnd(s) {
  const k = out(prog(s.t, at('endcard'), .5));
  return { hideBrand: true, extra: `<div class="endc" style="opacity:${k.toFixed(2)}"><img src="${window.MG_ASSETS || '../assets/'}botany-logo.png" alt=""><p>Comment<b>SOUTH</b></p><small>Yasir Saleh · Botany Properties</small></div>` };
}

MG.init({
  cues,
  brand: 'BOTANY PROPERTIES',
  shots: [
    { from: 'hook', to: 'stare', theme: 'dark', draw: shotCity },
    { from: 'first', to: 'priced', theme: 'light', draw: shotFirst },
    { from: 'early', theme: 'light', draw: shotEarly },
    { from: 'south', to: 'mirror', theme: 'dark', draw: shotMirror },
    { from: 'expo', theme: 'light', draw: shotExpo },
    { from: 'pja', theme: 'dark', draw: shotPJA },
    { from: 'dwc', to: 'cap', theme: 'dark', draw: shotDWC },
    { from: 'move', theme: 'dark', draw: shotMove },
    { from: 'demand', theme: 'light', draw: shotDemand },
    { from: 'million', theme: 'dark', draw: shotMillion },
    { from: 'triangle', theme: 'light', draw: shotTriangle },
    { from: 'botany', theme: 'dark', draw: shotBotany },
    { from: 'cta', theme: 'light', draw: shotCTA },
    { from: 'endcard', theme: 'dark', draw: shotEnd }
  ]
});
})();
