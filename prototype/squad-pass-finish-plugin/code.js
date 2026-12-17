// Squad Pass – finish build
// Run ONCE inside the Figma file "Squad Pass – Prototype" (Figma desktop app:
// Plugins > Development > Import plugin from manifest… > pick manifest.json > run it).
// It adds: A9/A10 tracking (starter), the whole friend flow B1–B7 (Aman),
// prototype wiring, flow starting points and canvas labels. Safe to re-run:
// it deletes its own frames first.

const COL = 532, Y1 = 240, Y2 = 1400;
const N = (id) => figma.getNodeByIdAsync(id);

async function main() {
  for (const s of ['Regular', 'Medium', 'Semi Bold', 'Bold']) await figma.loadFontAsync({ family: 'Inter', style: s });
  const PS = {}; for (const s of await figma.getLocalPaintStylesAsync()) PS[s.name.replace('Mono/', '')] = s.id;
  const TS = {}; for (const s of await figma.getLocalTextStylesAsync()) TS[s.name] = s.id;

  async function fillS(n, c) { if (!c) { n.fills = []; return; } await n.setFillStyleIdAsync(PS[c]); }
  async function strokeS(n, c, w) { await n.setStrokeStyleIdAsync(PS[c]); n.strokeWeight = w || 1; n.strokeAlign = 'INSIDE'; }
  async function T(str, style, color, o) {
    o = o || {};
    const t = figma.createText(); await t.setTextStyleIdAsync(TS[style || 'Body/Regular']);
    t.characters = str; await fillS(t, color || 'Black'); t.name = o.name || str.slice(0, 24); return t;
  }
  async function AL(dir, o) {
    o = o || {};
    const f = figma.createFrame(); f.layoutMode = dir || 'VERTICAL';
    f.primaryAxisSizingMode = 'AUTO'; f.counterAxisSizingMode = 'AUTO';
    f.name = o.name || 'Frame'; f.itemSpacing = o.gap || 0;
    const p = o.pad || 0; const a = Array.isArray(p) ? (p.length === 2 ? [p[0], p[1], p[0], p[1]] : p) : [p, p, p, p];
    f.paddingTop = a[0]; f.paddingRight = a[1]; f.paddingBottom = a[2]; f.paddingLeft = a[3];
    await fillS(f, o.fill); if (o.stroke) await strokeS(f, o.stroke, o.sw || 1);
    if (o.radius != null) f.cornerRadius = o.radius;
    if (o.w) { f.resize(o.w, Math.max(f.height, 1)); f.layoutSizingHorizontal = 'FIXED'; }
    if (o.h) { f.resize(f.width, o.h); f.layoutSizingVertical = 'FIXED'; }
    if (o.align) f.counterAxisAlignItems = o.align; if (o.justify) f.primaryAxisAlignItems = o.justify;
    f.clipsContent = !!o.clip; return f;
  }
  function add(p, c, o) { o = o || {}; p.appendChild(c); if (o.fillW) { if (c.type === 'TEXT') c.textAutoResize = 'HEIGHT'; c.layoutSizingHorizontal = 'FILL'; } if (o.fillH) c.layoutSizingVertical = 'FILL'; return c; }
  function abs(f, node, x, y) { f.appendChild(node); node.layoutPositioning = 'ABSOLUTE'; node.x = x; node.y = y; return node; }
  const ICON = { check: '4:124', close: '4:151', route: '4:166' };
  async function icon(n, c) {
    const i = (await N(ICON[n])).createInstance(); i.name = 'Icon/' + n;
    if (c && c !== 'Black') for (const v of i.findAll(x => x.type === 'VECTOR' || x.type === 'ELLIPSE' || x.type === 'RECTANGLE')) {
      if (v.strokes.length) await v.setStrokeStyleIdAsync(PS[c]); if (v.fills.length) await v.setFillStyleIdAsync(PS[c]);
    }
    return i;
  }
  async function screen(name, x, y) {
    const f = figma.createFrame(); f.name = name; f.resize(412, 917); f.x = x; f.y = y; await fillS(f, 'White');
    f.clipsContent = true; f.layoutMode = 'VERTICAL'; f.primaryAxisSizingMode = 'FIXED'; f.counterAxisSizingMode = 'FIXED'; f.itemSpacing = 0;
    const sb = (await N('6:109')).createInstance(); sb.name = 'Status bar'; f.appendChild(sb);
    const body = await AL('VERTICAL', { name: 'Body', gap: 24, pad: [8, 24, 24, 24] }); f.appendChild(body);
    body.layoutSizingHorizontal = 'FILL'; body.layoutSizingVertical = 'FILL';
    const gb = (await N('6:118')).createInstance(); gb.name = 'Gesture bar'; f.appendChild(gb);
    return { f, body };
  }
  const nav = (dest, transition) => ({ type: 'NODE', destinationId: dest, navigation: 'NAVIGATE', transition, resetVideoPosition: false, preserveScrollPosition: false });
  const PUSH = { type: 'PUSH', direction: 'LEFT', matchLayers: false, easing: { type: 'EASE_OUT' }, duration: 0.3 };
  const SA = (ms, easing) => ({ type: 'SMART_ANIMATE', easing: easing || { type: 'EASE_OUT' }, duration: ms / 1000 });
  const SPRING = { type: 'CUSTOM_CUBIC_BEZIER', easingFunctionCubicBezier: { x1: 0.34, y1: 1.56, x2: 0.64, y2: 1 } };
  const SHEET = SA(350, { type: 'CUSTOM_CUBIC_BEZIER', easingFunctionCubicBezier: { x1: 0.22, y1: 1, x2: 0.36, y2: 1 } });
  const onClick = (node, action) => node.setReactionsAsync([{ trigger: { type: 'ON_CLICK' }, actions: [action] }]);
  const after = (node, s, action) => node.setReactionsAsync([{ trigger: { type: 'AFTER_TIMEOUT', timeout: s }, actions: [action] }]);
  const req = (node, what) => { if (!node) throw new Error('Missing: ' + what); return node; };

  const page = req(await N('3:2'), 'Prototype page'); await figma.setCurrentPageAsync(page);

  // ---------- small fixes ----------
  const s0 = req(await N('9:111'), 'Screen 0');
  const hostel = s0.findOne(n => n.type === 'TEXT' && n.characters.indexOf('Hostel C, North Campus') === 0);
  if (hostel) hostel.characters = 'Hostel C, North Campus';
  for (const id of ['8:176', '8:191']) { const v = await N(id); const b = v && v.findOne(n => n.name === 'Body' && n.type === 'TEXT'); if (b) b.characters = 'If anyone joins, your fees drop. (Wait up to 5 min.)'; }

  for (const n of [...page.children]) if (/^(A9|A10|B\d+x?) · /.test(n.name) || n.name.indexOf('Label · ') === 0) n.remove();

  // ---------- A10 / A9 tracking (starter) ----------
  const r10 = await screen('A10 · Tracking', COL * 10, Y1); const a10 = r10.f, body = r10.body;
  body.counterAxisAlignItems = 'CENTER';
  const top = await AL('HORIZONTAL', { name: 'Top bar', align: 'CENTER', justify: 'SPACE_BETWEEN', h: 40 }); add(body, top, { fillW: true });
  top.appendChild(await T('Order placed · paid ₹58', 'Label/Caps', 'Grey 600', { name: 'Order meta' })); top.appendChild(await icon('close'));
  const hero = await AL('VERTICAL', { name: 'Hero', gap: 8 }); add(body, hero, { fillW: true });
  add(hero, await T('Arriving in ~14 min', 'Display/L', 'Black', { name: 'ETA' }), { fillW: true });
  add(hero, await T('Squad delivery · 2 drops within 300 m · arriving in ~14 min', 'Body/Regular', 'Grey 600', { name: 'Delivery line' }), { fillW: true });
  const route = await AL('VERTICAL', { name: 'Route', gap: 0, pad: [8, 20], radius: 24, fill: 'Grey 50' }); add(body, route, { fillW: true });
  const steps = [['Packed and held for your squad', 'done'], ['Rider picks up both orders', 'now'], ['Drop 1 · Hostel C, Room 214 (you)', 'next'], ['Drop 2 · Aman', 'next']];
  for (let i = 0; i < steps.length; i++) {
    const txt = steps[i][0], st = steps[i][1];
    const r = await AL('HORIZONTAL', { name: 'Step ' + (i + 1), gap: 16, pad: [12, 0], align: 'CENTER' }); add(route, r, { fillW: true });
    const dot = await AL('HORIZONTAL', { name: 'Dot', radius: 12, align: 'CENTER', justify: 'CENTER', w: 24, h: 24, fill: st === 'next' ? 'White' : 'Black' });
    if (st === 'next') await strokeS(dot, 'Black', 1); r.appendChild(dot);
    if (st === 'done') { const c = await icon('check', 'White'); c.resize(16, 16); dot.appendChild(c); }
    add(r, await T(txt, st === 'now' ? 'Body/Strong' : 'Body/Regular', st === 'next' ? 'Grey 600' : 'Black', { name: 'Step text' }), { fillW: true });
  }
  const card = await AL('VERTICAL', { name: 'Savings card', gap: 12, pad: 24, radius: 24, fill: 'Black' }); add(body, card, { fillW: true });
  add(card, await T('Squad savings', 'Label/Caps', 'Grey 400'));
  add(card, await T('₹45', 'Display/XL', 'White', { name: 'Savings amount' }));
  add(card, await T('You saved ₹45 in fees by ordering with your squad', 'Heading/H2', 'White', { name: 'Savings line' }), { fillW: true });
  const dv = figma.createRectangle(); dv.name = 'Divider'; dv.resize(10, 1); await fillS(dv, 'Grey 800'); add(card, dv, { fillW: true });
  add(card, await T('Delivery ₹25 + small-cart ₹20 waived. Handling ₹2 still charged. Surge was already free with your Pass.', 'Body/Small', 'Grey 400', { name: 'Savings breakdown' }), { fillW: true });
  const sp = await AL('VERTICAL', { name: 'Spacer' }); add(body, sp, { fillW: true, fillH: true });
  const home = (await N('6:33')).createInstance(); home.setProperties({ 'Label#6:0': 'Back to home' }); home.name = 'Button/Back to home'; add(body, home, { fillW: true });
  const a9 = a10.clone(); a9.name = 'A9 · Tracking (enter)'; a9.x = COL * 9; a9.y = Y1;
  const c9 = a9.findOne(n => n.name === 'Savings card'); c9.layoutSizingHorizontal = 'FIXED'; c9.rescale(0.9); c9.opacity = 0;

  // ---------- B1–B3x friend home + alerts ----------
  const a1 = req(await N('9:162'), 'A1');
  const b1 = a1.clone(); b1.name = 'B1 · Home (Aman)'; b1.x = COL; b1.y = Y2;
  const sp1 = b1.findOne(n => n.name === 'Smart prompt'); if (sp1) sp1.remove();
  const cb1 = b1.findOne(n => n.name === 'Cart bar'); if (cb1) cb1.remove();
  await req(b1.findOne(n => n.name === 'Product/Masala instant noodles'), 'noodles card').setReactionsAsync([]);
  req(b1.findOne(n => n.name === 'Address text'), 'address').characters = 'Hostel C, Room 108';
  const hav = b1.findOne(n => n.name === 'Avatar/R'); if (hav) { hav.setProperties({ 'Initial#6:9': 'A' }); hav.name = 'Avatar/A'; }
  const scrim = figma.createRectangle(); scrim.name = 'Scrim'; scrim.resize(412, 917); await fillS(scrim, 'Scrim'); abs(b1, scrim, 0, 0); scrim.visible = false;
  const sq = (await N('8:111')).createInstance(); sq.name = 'Squad alert'; abs(b1, sq, 16, -240);
  const rg = (await N('8:127')).createInstance(); rg.name = 'Ring alert'; abs(b1, rg, 16, -300);
  const nt = await AL('HORIZONTAL', { name: 'Not now toast', gap: 12, pad: [12, 16], radius: 24, fill: 'Black', align: 'CENTER', w: 380 });
  nt.appendChild(await icon('check', 'White'));
  add(nt, await T('Rahul has been told — no more rings for this order. Tap the alert to join anyway.', 'Body/Small Strong', 'White'), { fillW: true });
  abs(b1, nt, 16, 917 + 40);
  function cloneB(name, x) { const c = b1.clone(); c.name = name; c.x = x; c.y = Y2; return c; }
  const b2 = cloneB('B2 · Squad alert', COL * 2);
  b2.findOne(n => n.name === 'Squad alert').y = 48;
  const b3 = cloneB('B3 · Personal ring', COL * 3);
  const rg3 = b3.findOne(n => n.name === 'Ring alert'); rg3.y = 48;
  b3.findOne(n => n.name === 'Squad alert').y = 48 + rg3.height + 8;
  b3.findOne(n => n.name === 'Scrim').visible = true;
  const b3x = cloneB('B3x · Not now', COL * 4);
  b3x.findOne(n => n.name === 'Squad alert').y = 48;
  const nt3 = b3x.findOne(n => n.name === 'Not now toast'); nt3.y = 917 - 24 - 16 - nt3.height;

  // ---------- B4 joined cart (from A7) ----------
  const a7 = req(await N('11:793'), 'A7');
  const b4 = a7.clone(); b4.name = 'B4 · Joined cart (Aman)'; b4.x = COL * 5; b4.y = Y2;
  req(b4.findOne(n => n.name === 'Timer'), 'timer').setProperties({ 'Type': 'Friend' });
  const tagT = b4.findOne(n => n.type === 'TEXT' && n.characters === 'Squad mode on'); if (tagT) tagT.characters = 'Squad order';
  b4.findOne(n => n.name === 'Progress caption').characters = 'In: Rahul, Aman (you) · squad order, fees are FREE';
  const mhT = b4.findOne(n => n.type === 'TEXT' && n.characters.indexOf('Tap a bell') === 0); if (mhT) mhT.characters = 'Only the starter can ring';
  async function row(s, rowName, step, status, name, ini) {
    const rv = req(s.findOne(n => n.name === rowName), rowName); rv.setProperties({ 'Step': step });
    const c = req(rv.findOne(n => n.name === 'Content'), 'row content');
    c.setProperties({ 'Status': status, 'Name#7:0': name, 'Show bell#7:7': false });
    const av = c.findOne(n => n.name === 'Avatar'); if (av) av.setProperties({ 'Initial#6:9': ini });
  }
  await row(b4, 'Row/Aman', 'Hidden 1', 'Starter', 'Rahul', 'R');
  await row(b4, 'Row/Priya', 'Hidden 2', 'Joined', 'Aman (you)', 'A');
  await row(b4, 'Row/Karan', 'Hidden 3', 'Seen', 'Priya', 'P');
  b4.findOne(n => n.name === 'Total old').characters = '₹75';
  b4.findOne(n => n.name === 'Total new').characters = '₹30';
  b4.findOne(n => n.name === 'Total caption').characters = 'Items ₹28 + every fee. Alone you’d pay ₹75.';
  const toast = b4.findOne(n => n.name === 'Toast'); const toastT = toast.findOne(n => n.type === 'TEXT');
  toastT.characters = 'You joined Rahul’s order'; toast.x = Math.round((412 - toast.width) / 2);
  const review = (await N('6:29')).createInstance(); review.setProperties({ 'Label#6:0': 'Review bill · ₹30' }); review.name = 'Button/Review bill';
  add(b4.findOne(n => n.name === 'Body'), review, { fillW: true });
  const sheet4 = b4.findOne(n => n.name === 'Bill sheet');
  sheet4.findOne(n => n.name === 'Bill/Item total').setProperties({ 'Amount#7:41': '₹28' });
  sheet4.findOne(n => n.name === 'Pay amount').characters = '₹30';
  sheet4.findOne(n => n.name === 'Pay button').setProperties({ 'Label#6:0': 'Pay ₹30' });

  // ---------- B5 bill (Aman) ----------
  const b5 = b4.clone(); b5.name = 'B5 · Bill details (Aman)'; b5.x = COL * 6; b5.y = Y2;
  for (const rn of ['Row/Aman', 'Row/Priya', 'Row/Karan']) b5.findOne(n => n.name === rn).setProperties({ 'Step': 'Shown' });
  const fees5 = b5.findOne(n => n.name === 'Fees');
  fees5.findOne(n => n.name === 'Bill/Delivery fee').setProperties({ 'State': 'Free' });
  fees5.findOne(n => n.name === 'Bill/Small-cart fee').setProperties({ 'State': 'Free' });
  b5.findOne(n => n.name === 'Scrim').visible = true;
  const sheet5 = b5.findOne(n => n.name === 'Bill sheet'); sheet5.y = 917 - sheet5.height;
  b5.findOne(n => n.name === 'Toast').y = -64;

  // ---------- B6 / B7 tracking (Aman) ----------
  const b7 = a10.clone(); b7.name = 'B7 · Tracking (Aman)'; b7.x = COL * 8; b7.y = Y2;
  const b6 = a9.clone(); b6.name = 'B6 · Tracking enter (Aman)'; b6.x = COL * 7; b6.y = Y2;
  for (const s of [b6, b7]) {
    s.findOne(n => n.name === 'Order meta').characters = 'Order placed · paid ₹30';
    s.findOne(n => n.name === 'Step 3').findOne(n => n.type === 'TEXT').characters = 'Drop 1 · Rahul';
    s.findOne(n => n.name === 'Step 4').findOne(n => n.type === 'TEXT').characters = 'Drop 2 · Hostel C, Room 108 (you)';
  }

  // ---------- wiring ----------
  await onClick(req(await N('11:1114'), 'A8 pay'), nav(a9.id, PUSH));
  await after(a9, 0.05, nav(a10.id, SA(400)));
  await onClick(a10.findOne(n => n.name === 'Button/Back to home'), nav('9:162', { type: 'DISSOLVE', easing: { type: 'EASE_OUT' }, duration: 0.3 }));
  await after(b1, 2, nav(b2.id, SA(350, SPRING)));
  await after(b2, 2.5, nav(b3.id, SA(350, SPRING)));
  await onClick(b2.findOne(n => n.name === 'Squad alert'), nav(b4.id, PUSH));
  const rg3n = b3.findOne(n => n.name === 'Ring alert');
  await onClick(req(rg3n.findOne(n => n.name === 'Join'), 'Join'), nav(b4.id, PUSH));
  await onClick(req(rg3n.findOne(n => n.name === 'Not now'), 'Not now'), nav(b3x.id, SA(300)));
  await onClick(b3x.findOne(n => n.name === 'Squad alert'), nav(b4.id, PUSH));
  await onClick(review, nav(b5.id, SHEET));
  await onClick(b5.findOne(n => n.name === 'Bill sheet').findOne(n => n.name === 'Icon/close'), nav(b4.id, SA(300)));
  await onClick(b5.findOne(n => n.name === 'Pay button'), nav(b6.id, PUSH));
  await after(b6, 0.05, nav(b7.id, SA(400)));
  await onClick(b7.findOne(n => n.name === 'Button/Back to home'), nav(b1.id, { type: 'DISSOLVE', easing: { type: 'EASE_OUT' }, duration: 0.3 }));

  page.flowStartingPoints = [
    { nodeId: '9:111', name: '0 · Squad setup' },
    { nodeId: '9:162', name: 'A · Starter (Rahul)' },
    { nodeId: b1.id, name: 'B · Friend (Aman)' },
  ];

  // ---------- canvas labels ----------
  async function label(txt, sub, x, y) {
    const g = await AL('VERTICAL', { name: 'Label · ' + txt, gap: 8 }); g.x = x; g.y = y; await fillS(g, null);
    add(g, await T(txt, 'Display/L', 'Black'));
    if (sub) { const s = await T(sub, 'Body/Regular', 'Grey 600'); s.resize(1200, s.height); s.textAutoResize = 'HEIGHT'; add(g, s); }
    page.appendChild(g); return g;
  }
  await label('A — Starter flow · Rahul', 'Home → smart prompt → Squad mode on → waiting cart → ring Aman → Aman joins (bar fills, fees turn FREE) → bill sheet → tracking. Start: "A · Starter (Rahul)". Screen 0 (squad setup) is optional and links into A1.', 0, 40);
  await label('B — Friend flow · Aman', 'Home → squad alert drops in (2 s) → personal ring (2.5 s) → Join → joined cart → bill sheet → tracking. "Not now" shows the declined state. Start: "B · Friend (Aman)".', 0, Y2 - 200);

  figma.viewport.scrollAndZoomIntoView(page.children);
  return [a9, a10, b1, b2, b3, b3x, b4, b5, b6, b7].length;
}

main()
  .then((n) => figma.closePlugin('Squad Pass: added ' + n + ' frames, wiring and flow starting points.'))
  .catch((e) => figma.closePlugin('Squad Pass build failed: ' + (e && e.message ? e.message : e)));
