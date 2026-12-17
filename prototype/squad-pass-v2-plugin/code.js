// Squad Pass – v2 plugin, update 3
// - Free shopping with prototype VARIABLES: any product, any quantity, live cart bar, live bill and fees.
// - 29-product catalogue in 8 category tabs, vertical scrolling, chips jump to sections.
// - Squad mode is an add-on: prompt bar and pill never block; story beats change variables on look-alike frames.
// - Order-handling rules (grill session 2), "bubbl" logo + name, place names Kyzeel / Ijokha / Firpeal / Jurqia.
// Run in the Squad Pass prototype file AFTER the v1 "finish build" plugin.
// Safe to re-run: removes only nodes tagged with pluginData "squadV2" and its own variable collection
// ("Squad Pass · live cart (v2 plugin)"). It never deletes anything else.

// ---------- Product photos (Unsplash License: free to use, no attribution required) ----------
// Every URL was fetched and checked (HTTP 200, image/jpeg) and viewed before shipping. Shown in B&W (saturation -1).
const IMG = (id) => 'https://images.unsplash.com/photo-' + id + '?w=600&h=450&fit=crop&q=75&fm=jpg';
const IMAGES = [
  // https://unsplash.com/photos/rAyCBQTH7ws  (round white bowl with ramen and egg)
  { key: 'noodles', url: IMG('1569718212165-3a8278d5f624') },
  // https://unsplash.com/photos/clear-glass-filled-ice-coffee-vZOZJH_xkUk
  { key: 'coffee', url: IMG('1517701550927-30cf4ba1dba5') },
  // https://unsplash.com/photos/brown-chips-on-brown-textile-S4PC4SeKwKg
  { key: 'chips', url: IMG('1613919113640-25732ec5e61f') },
  // https://unsplash.com/photos/a-pile-of-crispy-banana-chips-on-black-background-El7BbLDQ2SY
  { key: 'banana', url: IMG('1762884601729-0eeeafbdfb8a') },
  // https://unsplash.com/photos/brown-cookies-on-round-brown-bowl-kID9sxbJ3BQ
  { key: 'cookies', url: IMG('1558961363-fa8fdf82db35') },
  // https://unsplash.com/photos/vanilla-ice-cream-with-berry-swirl-dIs-MqalSSE
  { key: 'icecream', url: IMG('1597249536924-b226b1a1259d') },
  // https://unsplash.com/photos/TysS85XkjgI  (bunch of brown peanuts)
  { key: 'peanuts', url: IMG('1575399872095-9363bf262e64') },
  // https://unsplash.com/photos/popcorns-on-clear-glass-bowl-ny-lHmsHYHk
  { key: 'popcorn', url: IMG('1505686994434-e3cc5abf1330') },
  // https://unsplash.com/photos/ice-cream-cone-with-sprinkles-QYsRxRPygwU
  { key: 'cone', url: IMG('1629385701021-fcd568a743e8') },
  // https://unsplash.com/photos/chocolate-ice-cream-on-stick-eUPL6QHQYyk
  { key: 'stick', url: IMG('1594305178909-03ab72b8205e') },
  // https://unsplash.com/photos/various-flavors-of-ice-cream-in-metal-containers-VF-L9XnKq-s
  { key: 'tub', url: IMG('1752962640187-cfd373f4f553') },
  // https://unsplash.com/photos/a-pile-of-brownies-sitting-on-top-of-a-white-plate-LjtviHokbr4
  { key: 'brownie', url: IMG('1636743715220-d8f8dd900b87') },
  // https://unsplash.com/photos/uwu2ZLDmX8k  (gulab jamun frying in a black pan)
  { key: 'gulab', url: IMG('1593701461250-d7b22dfd3a77') },
  // https://unsplash.com/photos/a-slice-of-chocolate-cake-on-a-white-plate-_K-yx6wIgt8
  { key: 'cake', url: IMG('1700448293876-07dca826c161') },
  // https://unsplash.com/photos/chocolate-bars-YemxYB75xvI
  { key: 'chocbar', url: IMG('1575377427642-087cf684f29d') },
  // https://unsplash.com/photos/clear-drinking-glass-with-lemon-juice-TecD-1MTMiE
  { key: 'lemon', url: IMG('1623084921164-4a8c5c37a912') },
  // https://unsplash.com/photos/clear-plastic-bottle-on-white-table-edBR3b2JAuA  (unlabelled bottle)
  { key: 'water', url: IMG('1616118132534-381148898bb4') },
  // https://unsplash.com/photos/InHbSXYP-9g  (fresh coconut with straw)
  { key: 'coconut', url: IMG('1761576881090-a3253f7e53dc') },
  // https://unsplash.com/photos/a-close-up-of-a-bowl-of-noodles-with-a-fork-in-it-nk_TmYfS24I
  { key: 'cupnoodle', url: IMG('1684707878393-02606f779d7f') },
  // https://unsplash.com/photos/a-bowl-of-cereal-with-milk-and-fruit-NI8MeJiAN3I
  { key: 'oats', url: IMG('1654923064926-be7e64267a31') },
  // https://unsplash.com/photos/a-white-plate-topped-with-dumplings-next-to-a-cup-of-sauce-90SXZzJpySc
  { key: 'momos', url: IMG('1694923450868-b432a8ee52aa') },
  // https://unsplash.com/photos/a-pair-of-black-earphones-sitting-on-top-of-a-white-surface-qhqFVkrArIA
  { key: 'earphones', url: IMG('1632835746204-22f652dac3af') },
  // https://unsplash.com/photos/black-usb-cable-on-white-table-RWxeE7wu1T8
  { key: 'cable', url: IMG('1595756630452-736bc8ef3693') },
  // https://unsplash.com/photos/white-power-bank-with-three-charging-cables-7JbgHNq4h4k
  { key: 'powerbank', url: IMG('1760708825913-65a50b3dc39b') },
  // https://unsplash.com/photos/eWK6EF5q6pc  (plain white power adapter, no logo)
  { key: 'charger', url: IMG('1770417999831-1c070eb628e6') },
  // https://unsplash.com/photos/sliced-white-bread-on-wooden-board-w2ZFjDnUL3w
  { key: 'bread', url: IMG('1598373182133-52452f7691ef') },
  // https://unsplash.com/photos/a-bottle-of-milk-and-some-cookies-on-a-table-eU2s_fonJkg
  { key: 'milk', url: IMG('1634141510639-d691d86f47be') },
  // https://unsplash.com/photos/shallow-focus-photography-of-brown-eggs-Hj53USePB1E
  { key: 'eggs', url: IMG('1498654077810-12c21d4d6dc3') },
  // https://unsplash.com/photos/orange-toothbrush-with-green-toothpaste-on-yellow-background-VexumLYChx0
  { key: 'toothpaste', url: IMG('1763048819607-ea55217cff34') },
];
// Old v1 cards (Product card component 8:171) are matched by name.
const LEGACY = [[/noodle/i, 'noodles'], [/coffee/i, 'coffee'], [/potato/i, 'chips'], [/banana/i, 'banana'], [/cookie|biscuit/i, 'cookies'], [/ice cream/i, 'icecream']];

// ---------- Catalogue (generic names, realistic ₹ prices) ----------
// [name, price, pack size, image key]. "Tonight" keeps the story items at the top.
const CATALOGUE = [
  { title: 'Late-night essentials', chip: null, kicker: '(01) — Tonight', items: [
    ['Masala instant noodles', 28, '70 g × 2', 'noodles'], ['Cold coffee', 28, '200 ml', 'coffee'],
    ['Banana chips', 28, '150 g', 'banana'], ['Salted potato chips', 20, '52 g', 'chips']] },
  { title: 'Snacks', chip: 'Snacks', items: [
    ['Roasted peanuts', 45, '200 g', 'peanuts'], ['Butter popcorn', 50, '60 g', 'popcorn'], ['Choco-chip cookies', 30, '100 g', 'cookies']] },
  { title: 'Ice creams', chip: 'Ice creams', items: [
    ['Vanilla ice cream cup', 40, '100 ml', 'icecream'], ['Chocolate cone', 60, '110 ml', 'cone'],
    ['Chocolate ice cream stick', 45, '70 ml', 'stick'], ['Vanilla tub', 150, '500 ml', 'tub']] },
  { title: 'Desserts', chip: 'Desserts', items: [
    ['Fudge brownie', 70, '1 pc · 80 g', 'brownie'], ['Gulab jamun tin', 130, '8 pcs · 500 g', 'gulab'],
    ['Chocolate cake slice', 85, '1 slice', 'cake'], ['Dark chocolate bar', 99, '100 g', 'chocbar']] },
  { title: 'Drinks', chip: 'Drinks', items: [
    ['Lemon soda', 20, '250 ml', 'lemon'], ['Mineral water', 20, '1 L', 'water'], ['Tender coconut water', 45, '200 ml', 'coconut']] },
  { title: 'Instant food', chip: 'Instant food', items: [
    ['Cup noodles', 50, '70 g', 'cupnoodle'], ['Instant oats bowl', 45, '1 bowl', 'oats'], ['Frozen veg momos', 129, '12 pcs', 'momos']] },
  { title: 'Electronics', chip: 'Electronics', items: [
    ['Wired earphones', 199, '1 pair · 3.5 mm', 'earphones'], ['USB-C charging cable', 149, '1 m', 'cable'],
    ['Power bank 10000 mAh', 899, '1 unit', 'powerbank'], ['20 W phone charger', 349, 'USB-C', 'charger']] },
  { title: 'Essentials', chip: 'Essentials', items: [
    ['White bread', 45, '400 g', 'bread'], ['Toned milk', 33, '500 ml', 'milk'], ['Eggs', 48, '6 pcs', 'eggs'], ['Toothpaste', 55, '100 g', 'toothpaste']] },
];
const PRODUCTS = [];
for (const sec of CATALOGUE) for (const it of sec.items) PRODUCTS.push({ name: it[0], price: it[1], pack: it[2], key: it[3], slug: it[0].toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') });
const PBY = {}; for (const p of PRODUCTS) PBY[p.slug] = p;

// ---------- Place names (only these four) and app name ----------
const PLACE_RE = [
  [/Hostel C, North Campus/g, 'Kyzeel Hostel'], [/Hostel C\b/g, 'Kyzeel Hostel'], [/Hostel D\b/g, 'Ijokha Hostel'],
  [/Hostel A\b/g, 'Firpeal Hostel'], [/Hostel B\b/g, 'Jurqia Hostel'], [/Block C\b/g, 'Kyzeel'], [/North Campus/g, 'Kyzeel'],
];
const PLACES = ['Kyzeel', 'Ijokha', 'Firpeal', 'Jurqia'];

// ---------- Logo: "bubbl" wordmark from the student's SVG (paths only; background rect and metadata dropped) ----------
const LOGO_PATHS = {"b1": {"d": "M311.383 370.701C311.779 370.639 312.162 370.562 312.556 370.482C320.205 368.916 327.751 367.432 335.594 367.44C356.716 367.461 375.536 375.176 391.015 389.411C409.558 406.465 417.884 430.845 415.255 455.83C414.137 466.462 410.271 478.403 404.816 487.622C395.219 503.84 380.018 516.417 362.67 523.57C339.323 533.198 312.138 531.458 290.231 518.807C264.163 503.755 249.578 478.944 247.811 449.06C247.68 446.846 247.628 444.627 247.602 442.409C247.486 432.279 247.54 422.136 247.577 412.004C247.646 392.569 247.434 373.122 247.691 353.69C247.785 346.544 248.465 339.743 252.298 333.534C261.43 318.739 281.158 314.602 294.394 326.592C301.216 332.773 303.594 340.937 303.707 349.889C303.707 349.891 303.714 350.956 303.714 350.958C303.763 368.178 303.67 385.402 303.658 402.622C303.649 416.71 303.454 430.818 303.673 444.903C303.673 444.905 303.694 445.97 303.694 445.972C304.007 459.621 310.262 471.787 324.668 474.381C333.095 475.898 342.06 474.203 349.016 469.139C365.208 457.352 364.88 430.916 346.659 421.307C338.64 417.078 327.011 417.224 318.612 420.187C316.199 421.038 313.849 422.059 311.452 422.955L311.383 370.701Z", "x0": 247.43, "x1": 417.88, "y0": 314.6, "y1": 533.2}, "b2": {"d": "M675.674 369.888C678.935 369.528 682.182 369.056 685.439 368.662C694.757 367.532 704.35 368.173 713.464 370.371C728.336 373.957 743.144 382.677 753.527 393.908C764.936 406.247 772.522 422.954 774.208 439.677C774.344 441.022 774.467 442.367 774.557 443.715C776.64 474.737 759.384 504.377 732.359 519.289C718.513 526.929 705.308 529.856 689.595 529.655C667.016 529.366 645.109 518.744 630.246 501.831C617.282 487.078 610.718 469.407 609.774 449.891C609.295 439.987 609.458 424.365 609.479 414.38C609.524 393.717 609.326 373.044 609.576 352.383C609.67 344.577 610.207 338.62 614.614 331.938C624.351 317.174 646.457 315.062 658.622 328.018C665.749 335.61 666.281 342.893 666.323 352.621C666.394 369.485 666.28 386.352 666.259 403.216C666.241 417.025 666.051 430.858 666.274 444.666C666.305 446.572 666.355 448.468 666.531 450.366C667.625 462.202 675.444 473.095 687.814 474.622C698.505 475.942 708.691 472.947 715.081 463.89C727.847 445.795 716.317 419.148 693.514 418.589C685.861 418.402 682.54 420.027 675.6 422.668L675.674 369.888Z", "x0": 609.29, "x1": 776.64, "y0": 315.06, "y1": 529.86}, "b3": {"d": "M850.544 370.11C864.428 367.886 875.45 366.833 889.811 370.512C905.205 374.456 920.427 383.714 930.691 395.881C946.512 414.634 952.713 438.882 948.333 462.956C942.539 494.801 917.834 520.055 886.486 527.565C854.433 535.244 819.647 522.483 800.777 495.17C787.849 476.456 785.919 460.382 785.909 438.49C785.897 409.042 785.79 379.572 786.27 350.127C786.288 348.977 786.319 347.83 786.391 346.682C787.589 327.781 806.237 314.268 824.378 321.205C837.605 326.264 842.033 336.756 842.172 350.245C842.348 367.223 841.976 384.217 842.015 401.197C842.046 414.771 841.868 428.362 842.036 441.934C842.069 444.625 842.11 447.322 842.248 450.01C842.846 461.732 849.748 471.916 861.667 474.336C869.837 475.995 878.906 474.512 885.467 469.195C893.404 462.762 896.972 451.123 894.965 441.222C891.12 422.252 873.02 414.322 855.484 420.595C853.767 421.209 852.082 421.911 850.379 422.563L850.544 370.11Z", "x0": 785.79, "x1": 952.71, "y0": 314.27, "y1": 535.24}, "u": {"d": "M427.349 368.901C428.71 368.847 430.065 368.805 431.427 368.799C447.335 368.739 462.132 375.234 472.096 387.797C486.813 406.354 483.485 419.575 484.083 442.528C484.204 447.187 484.377 451.528 486.016 455.928C492.467 473.256 515.42 479.595 529.638 467.589C537.472 460.974 539.583 453.535 539.811 443.597C540.048 433.251 539.705 426.384 540.275 416.874C541.135 402.55 548.407 389.042 559.58 380.091C570.973 370.964 582.965 367.54 597.439 368.641C597.203 394.259 597.454 419.879 597.232 445.497C597.193 449.987 596.777 455.164 596.03 459.59C591.696 485.267 574.711 507.749 551.819 519.882C537.446 527.5 524.055 530.088 507.904 529.767C488.365 529.379 469.74 521.41 455.206 508.48C439.393 494.413 429.321 474.114 427.771 452.979C427.577 450.331 427.449 447.677 427.413 445.022C427.182 428.161 427.339 411.29 427.283 394.427C427.255 385.952 427.031 377.377 427.349 368.901Z", "x0": 427.03, "x1": 597.45, "y0": 367.54, "y1": 530.09}, "l": {"d": "M962.457 317.798C977.699 317.165 989.63 316.617 1001.95 326.704C1013.16 335.889 1017.01 346.602 1017.26 360.816C1017.28 361.687 1017.29 362.558 1017.29 363.429C1017.41 384.765 1017.31 406.107 1017.33 427.444C1017.35 443.551 1017.57 459.678 1017.32 475.783C1017.08 490.652 1013.23 502.856 1002.69 513.652C991.227 525.406 978.724 528.604 962.715 528.586L962.457 317.798Z", "x0": 962.46, "x1": 1017.57, "y0": 316.62, "y1": 528.6}};

const MARK = 'squadV2';
const VCOL = 'Squad Pass · live cart (v2 plugin)';
const COL = 532, Y3 = 2700, Y4 = 3900, Y5 = 5100, YFB = 6400;
const N = (id) => figma.getNodeByIdAsync(id);

async function main() {
  const rep = { frames: 0, cards: 0, imagesOk: [], imagesFailed: [], live: true, liveNote: '', fixedOk: true, scrollToOk: true, overflowOk: true, texts: 0, leftovers: [], wireSkipped: [] };
  for (const s of ['Regular', 'Medium', 'Semi Bold', 'Bold']) await figma.loadFontAsync({ family: 'Inter', style: s });
  const PS = {}; for (const s of await figma.getLocalPaintStylesAsync()) PS[s.name.replace('Mono/', '')] = s.id;
  const TS = {}; for (const s of await figma.getLocalTextStylesAsync()) TS[s.name] = s.id;
  if (!PS['Black'] || !TS['Body/Regular']) throw new Error('styles from the first build not found (Mono/Black, Body/Regular)');

  // ---------- helpers ----------
  const mark = (n) => { n.setPluginData(MARK, '1'); return n; };
  const req = (node, what) => { if (!node) throw new Error('missing ' + what); return node; };
  const find = (scope, name) => req(scope.findOne(n => n.name === name), '"' + name + '" in "' + scope.name + '"');
  async function fillS(n, c) { if (!c) { n.fills = []; return; } await n.setFillStyleIdAsync(PS[c]); }
  async function strokeS(n, c, w) { await n.setStrokeStyleIdAsync(PS[c]); n.strokeWeight = w || 1; n.strokeAlign = 'INSIDE'; }
  async function T(str, style, color, o) {
    o = o || {}; const t = figma.createText(); await t.setTextStyleIdAsync(TS[style || 'Body/Regular']);
    t.characters = str; await fillS(t, color || 'Black'); t.name = o.name || str.slice(0, 24); return t;
  }
  function pads(f, p) { const a = Array.isArray(p) ? (p.length === 2 ? [p[0], p[1], p[0], p[1]] : p) : [p, p, p, p]; f.paddingTop = a[0]; f.paddingRight = a[1]; f.paddingBottom = a[2]; f.paddingLeft = a[3]; }
  async function AL(dir, o, isComp) {
    o = o || {}; const f = isComp ? figma.createComponent() : figma.createFrame();
    f.layoutMode = dir || 'VERTICAL'; f.primaryAxisSizingMode = 'AUTO'; f.counterAxisSizingMode = 'AUTO';
    f.name = o.name || 'Frame'; f.itemSpacing = o.gap || 0; pads(f, o.pad || 0);
    await fillS(f, o.fill); if (o.stroke) await strokeS(f, o.stroke, o.sw || 1);
    if (o.radius != null) f.cornerRadius = o.radius;
    if (o.w) { f.resize(o.w, Math.max(f.height, 1)); f.layoutSizingHorizontal = 'FIXED'; }
    if (o.h) { f.resize(f.width, o.h); f.layoutSizingVertical = 'FIXED'; }
    if (o.align) f.counterAxisAlignItems = o.align; if (o.justify) f.primaryAxisAlignItems = o.justify;
    f.clipsContent = !!o.clip; return f;
  }
  function add(p, c, o) { o = o || {}; p.appendChild(c); if (o.fillW) { if (c.type === 'TEXT') c.textAutoResize = 'HEIGHT'; c.layoutSizingHorizontal = 'FILL'; } if (o.fillH) c.layoutSizingVertical = 'FILL'; return c; }
  function put(f, node, x, y) { f.appendChild(node); node.x = x; node.y = y; return node; }
  const fixed = (n) => { try { n.scrollBehavior = 'FIXED'; } catch (e) { rep.fixedOk = false; } return n; };
  const ICON = { check: '4:124', close: '4:151', users: '4:161', pin: '4:142', bag: '4:155', 'arrow-right': '4:131', 'arrow-left': '4:134', lock: '4:128', search: '4:108', clock: '4:138' };
  async function icon(n, c, size) {
    const i = (await N(ICON[n])).createInstance(); i.name = 'Icon/' + n;
    if (c && c !== 'Black') for (const v of i.findAll(x => x.type === 'VECTOR' || x.type === 'ELLIPSE' || x.type === 'RECTANGLE')) {
      if (v.strokes.length) await v.setStrokeStyleIdAsync(PS[c]); if (v.fills.length) await v.setFillStyleIdAsync(PS[c]);
    }
    if (size) i.resize(size, size); return i;
  }
  async function btn(variantId, label, name) { const b = (await N(variantId)).createInstance(); b.setProperties({ 'Label#6:0': label }); b.name = name || ('Button/' + label); return b; }
  async function layoutSet(set) {
    set.layoutMode = 'HORIZONTAL'; set.layoutWrap = 'WRAP'; set.itemSpacing = 24; set.counterAxisSpacing = 24; pads(set, 24);
    set.primaryAxisSizingMode = 'AUTO'; set.counterAxisSizingMode = 'AUTO'; set.fills = []; set.cornerRadius = 16; await strokeS(set, 'Grey 400', 1); set.dashPattern = [4, 4];
  }
  const nav = (dest, transition, keepScroll) => ({ type: 'NODE', destinationId: dest.id || dest, navigation: 'NAVIGATE', transition, resetVideoPosition: false, preserveScrollPosition: keepScroll !== false, resetScrollPosition: keepScroll === false });
  const PUSH = { type: 'PUSH', direction: 'LEFT', matchLayers: false, easing: { type: 'EASE_OUT' }, duration: 0.3 };
  const SA = (ms, easing) => ({ type: 'SMART_ANIMATE', easing: easing || { type: 'EASE_OUT' }, duration: ms / 1000 });
  const SHEET = SA(350, { type: 'CUSTOM_CUBIC_BEZIER', easingFunctionCubicBezier: { x1: 0.22, y1: 1, x2: 0.36, y2: 1 } });
  const POP = SA(300, { type: 'CUSTOM_CUBIC_BEZIER', easingFunctionCubicBezier: { x1: 0.34, y1: 1.56, x2: 0.64, y2: 1 } });
  const DISSOLVE = { type: 'DISSOLVE', easing: { type: 'EASE_OUT' }, duration: 0.3 };
  // Safe wiring: Figma rejects NAVIGATE to the frame the source already sits in, so those actions are dropped
  // (the remaining variable changes still run). Any other rejected link is skipped and listed, instead of aborting the run.
  const topOf = (n) => { let p = n; while (p.parent && p.parent.type !== 'PAGE' && p.parent.type !== 'DOCUMENT') p = p.parent; return p; };
  const pathOf = (n) => { const out = []; let p = n; while (p && p.type !== 'PAGE' && p.type !== 'DOCUMENT') { out.unshift(p.name); p = p.parent; } return out.join(' › '); };
  const cleanActs = (node, actions) => { const top = topOf(node); return actions.filter(a => !(a && a.navigation === 'NAVIGATE' && (a.destinationId === top.id || a.destinationId === node.id))); };
  async function setR(node, reactions) {
    if (!node) return;
    let rs = reactions.map(r => Object.assign({}, r, { actions: cleanActs(node, r.actions || []) })).filter(r => r.actions.length);
    // Free/Starter plan: one action per tap. Keep the navigation (or the only action) and drop the rest.
    if (!LIVE) rs = rs.map(r => r.actions.length <= 1 ? r : Object.assign({}, r, { actions: [r.actions.filter(a => a && (a.type === 'NODE' || a.type === 'BACK')).pop() || r.actions[0]] }));
    try { await node.setReactionsAsync(rs); }
    catch (e) {
      // older API without resetScrollPosition: retry without it before giving up on the link
      const strip = rs.map(r => Object.assign({}, r, { actions: r.actions.map(a => { if (a && 'resetScrollPosition' in a) { const b = Object.assign({}, a); delete b.resetScrollPosition; return b; } return a; }) }));
      try { await node.setReactionsAsync(strip); return; } catch (e2) {}
      const dests = [];
      for (const r of rs) for (const a of r.actions) if (a && a.destinationId) { const d = await figma.getNodeByIdAsync(a.destinationId); dests.push(d ? d.name : a.destinationId + ' (missing)'); }
      rep.wireSkipped.push(pathOf(node) + ' → ' + (dests.join(', ') || '?') + ' [' + ((e && e.message) ? e.message : String(e)).slice(0, 50) + ']');
    }
  }
  const click = (node, actions) => setR(node, [{ trigger: { type: 'ON_CLICK' }, actions }]);
  const clickDrag = (node, actions) => setR(node, [{ trigger: { type: 'ON_CLICK' }, actions }, { trigger: { type: 'ON_DRAG' }, actions }]);
  const afterR = (node, s, actions) => setR(node, [{ trigger: { type: 'AFTER_TIMEOUT', timeout: s }, actions }]);
  const GREY = { type: 'SOLID', color: { r: 0.961, g: 0.961, b: 0.961 } };
  const photo = (hash) => ({ type: 'IMAGE', scaleMode: 'FILL', imageHash: hash, filters: { exposure: 0, contrast: 0.1, saturation: -1, temperature: 0, tint: 0, highlights: 0, shadows: 0 } });

  // ---------- pages + cleanup of previous v2 runs ----------
  const ds = req(await N('0:1'), 'Design System page');
  const proto = req(await N('3:2'), 'Prototype page');
  await ds.loadAsync(); await proto.loadAsync();
  for (const pg of [proto, ds]) for (const n of pg.findAll(n => n.getPluginData(MARK) === '1')) if (!n.removed) n.remove();
  for (const c of await figma.variables.getLocalVariableCollectionsAsync()) if (c.name === VCOL) c.remove();
  const topFrame = (name) => req(proto.children.find(n => n.name === name), 'frame "' + name + '" (run the v1 finish plugin first)');

  // ---------- photos first (so cards are built with them) ----------
  const HASH = {};
  for (const im of IMAGES) {
    try { HASH[im.key] = (await figma.createImageAsync(im.url)).hash; rep.imagesOk.push(im.key); }
    catch (e) { rep.imagesFailed.push(im.key); }
  }

  // =====================================================================
  // 1. Prototype variables (live cart). Probe first; fall back to interactive components if unavailable.
  // =====================================================================
  let LIVE = true; const V = {}; let vcol = null;
  const GLOBALS = [
    ['cartCount', 'FLOAT', 0], ['itemsTotal', 'FLOAT', 0], ['deliveryFee', 'FLOAT', 0], ['smallCartFee', 'FLOAT', 0], ['handlingFee', 'FLOAT', 0],
    ['grandTotal', 'FLOAT', 0], ['soloTotal', 'FLOAT', 0], ['squadTotal', 'FLOAT', 0], ['friendTotal', 'FLOAT', 0],
    ['hasCart', 'BOOLEAN', false], ['cartEmpty', 'BOOLEAN', true], ['promptShown', 'BOOLEAN', false], ['promptDismissed', 'BOOLEAN', false],
    ['squadOn', 'BOOLEAN', false], ['squadOff', 'BOOLEAN', true], ['squadActive', 'BOOLEAN', false], ['soloMode', 'BOOLEAN', true],
    ['panelOpen', 'BOOLEAN', false], ['billOpen', 'BOOLEAN', false],
  ];
  const vF = (n) => ({ type: 'FLOAT', resolvedType: 'FLOAT', value: n });
  const vB = (b) => ({ type: 'BOOLEAN', resolvedType: 'BOOLEAN', value: b });
  const vRef = (v) => ({ type: 'VARIABLE_ALIAS', resolvedType: v.resolvedType, value: { type: 'VARIABLE_ALIAS', id: v.id } });
  const ex = (fn, rt, args) => ({ type: 'EXPRESSION', resolvedType: rt, value: { expressionFunction: fn, expressionArguments: args } });
  const ADD = (a, b) => ex('ADDITION', 'FLOAT', [a, b]);
  const GT = (a, b) => ex('GREATER_THAN', 'BOOLEAN', [a, b]);
  const GTE = (a, b) => ex('GREATER_THAN_OR_EQUAL', 'BOOLEAN', [a, b]);
  const EQ = (a, b) => ex('EQUALS', 'BOOLEAN', [a, b]);
  const AND = (a, b) => ex('AND', 'BOOLEAN', [a, b]);
  const OR = (a, b) => ex('OR', 'BOOLEAN', [a, b]);
  const NOT = (a) => ex('NOT', 'BOOLEAN', [a]);
  const setV = (v, data) => ({ type: 'SET_VARIABLE', variableId: v.id, variableValue: data });
  const R = (k) => vRef(V[k]);
  const vGet = (key) => { const i = key.indexOf(':'); if (i < 0) return V[key]; const p = PBY[key.slice(i + 1)], t = key.slice(0, i); return t === 'q' ? p.q : t === 'in' ? p.inC : p.outC; };
  try {
    vcol = figma.variables.createVariableCollection(VCOL);
    const mode = vcol.modes[0].modeId;
    const mk = (name, type, val) => { const v = figma.variables.createVariable(name, vcol, type); v.setValueForMode(mode, val); return v; };
    for (const g of GLOBALS) V[g[0]] = mk(g[0], g[1], g[2]);
    for (const p of PRODUCTS) { p.q = mk('qty/' + p.slug, 'FLOAT', 0); p.inC = mk('in cart/' + p.slug, 'BOOLEAN', false); p.outC = mk('not in cart/' + p.slug, 'BOOLEAN', true); }
    // probe: number text binding, visibility binding, SET_VARIABLE + expressions + CONDITIONAL
    const tf = figma.createFrame(); const tt = await T('0'); tf.appendChild(tt);
    try {
      tt.setBoundVariable('characters', V.cartCount);
      tf.setBoundVariable('visible', V.hasCart);
      await tf.setReactionsAsync([{ trigger: { type: 'ON_CLICK' }, actions: [
        setV(V.cartCount, ADD(R('cartCount'), vF(1))),
        setV(V.soloMode, NOT(AND(R('squadOn'), GT(R('cartCount'), vF(0))))),
        { type: 'CONDITIONAL', conditionalBlocks: [{ condition: GTE(R('itemsTotal'), vF(99)), actions: [setV(V.deliveryFee, vF(0))] }, { actions: [setV(V.deliveryFee, vF(25))] }] },
      ] }]);
    } finally { tf.remove(); }
  } catch (e) {
    LIVE = false; rep.live = false; rep.liveNote = (e && e.message) ? e.message : String(e);
    if (vcol) { try { vcol.remove(); } catch (_) {} }
  }

  // live recompute: runs after every cart change and every squad beat
  const fees = (d, s, h) => [setV(V.deliveryFee, vF(d)), setV(V.smallCartFee, vF(s)), setV(V.handlingFee, vF(h))];
  const recompute = () => [
    setV(V.hasCart, GT(R('cartCount'), vF(0))),
    setV(V.cartEmpty, EQ(R('cartCount'), vF(0))),
    setV(V.squadActive, AND(R('squadOn'), AND(R('hasCart'), GT(R('friendTotal'), vF(0))))),
    setV(V.soloMode, NOT(R('squadActive'))),
    { type: 'CONDITIONAL', conditionalBlocks: [
      { condition: R('cartEmpty'), actions: fees(0, 0, 0) },
      { condition: R('squadActive'), actions: fees(0, 0, 2) },
      { condition: GTE(R('itemsTotal'), vF(99)), actions: fees(0, 0, 2) },
      { actions: fees(25, 20, 2) }] },
    setV(V.grandTotal, ADD(ADD(ADD(R('itemsTotal'), R('deliveryFee')), R('smallCartFee')), R('handlingFee'))),
    { type: 'CONDITIONAL', conditionalBlocks: [
      { condition: GTE(R('itemsTotal'), vF(99)), actions: [setV(V.soloTotal, ADD(R('itemsTotal'), vF(2)))] },
      { actions: [setV(V.soloTotal, ADD(R('itemsTotal'), vF(47)))] }] },
    setV(V.squadTotal, ADD(R('itemsTotal'), R('friendTotal'))),
    setV(V.promptShown, AND(R('hasCart'), NOT(OR(R('squadOn'), R('promptDismissed'))))),
  ];
  const ACT = {};
  if (LIVE) for (const p of PRODUCTS) {
    const cart = (n, money) => [setV(V.cartCount, ADD(R('cartCount'), vF(n))), setV(V.itemsTotal, ADD(R('itemsTotal'), vF(money)))];
    ACT[p.slug] = {
      add: [setV(p.q, vF(1)), setV(p.inC, vB(true)), setV(p.outC, vB(false))].concat(cart(1, p.price), recompute()),
      plus: [setV(p.q, ADD(vRef(p.q), vF(1)))].concat(cart(1, p.price), recompute()),
      minus: [setV(p.q, ADD(vRef(p.q), vF(-1))), setV(p.inC, GT(vRef(p.q), vF(0))), setV(p.outC, EQ(vRef(p.q), vF(0)))].concat(cart(-1, -p.price), recompute()),
    };
  }
  const resetAll = () => {
    if (!LIVE) return [];
    const a = [];
    for (const p of PRODUCTS) a.push(setV(p.q, vF(0)), setV(p.inC, vB(false)), setV(p.outC, vB(true)));
    a.push(setV(V.cartCount, vF(0)), setV(V.itemsTotal, vF(0)), setV(V.friendTotal, vF(0)), setV(V.squadOn, vB(false)), setV(V.squadOff, vB(true)),
      setV(V.promptDismissed, vB(false)), setV(V.panelOpen, vB(false)), setV(V.billOpen, vB(false)));
    return a.concat(recompute());
  };
  const L = (make) => LIVE ? make() : [];   // lazy: variable actions are only built when variables exist
  const squadOnActs = () => L(() => [setV(V.squadOn, vB(true)), setV(V.squadOff, vB(false))].concat(recompute()));
  const openBill = () => L(() => [setV(V.billOpen, vB(true)), setV(V.panelOpen, vB(false))]);
  const openPanel = () => L(() => [setV(V.panelOpen, vB(true)), setV(V.billOpen, vB(false))]);
  const closeAll = () => L(() => [setV(V.panelOpen, vB(false)), setV(V.billOpen, vB(false))]);

  // fallback static values (only used when variables are unavailable): the story numbers
  const ST0 = { cartCount: 2, itemsTotal: 56, deliveryFee: 25, smallCartFee: 20, handlingFee: 2, grandTotal: 103, soloTotal: 103, squadTotal: 56, friendTotal: 0,
    hasCart: true, cartEmpty: false, promptShown: true, squadOn: false, squadOff: true, squadActive: false, soloMode: true, panelOpen: false, billOpen: false,
    'in:masala-instant-noodles': true, 'q:masala-instant-noodles': 1, 'in:cold-coffee': true, 'q:cold-coffee': 1 };
  function bindText(t, key) { t.setPluginData('bt', key); if (LIVE) t.setBoundVariable('characters', vGet(key)); else t.characters = String(ST0[key] != null ? ST0[key] : 0); }
  function bindVis(n, key) { n.setPluginData('bv', key); if (LIVE) n.setBoundVariable('visible', vGet(key)); else n.visible = staticVis(ST0, key); }
  function staticVis(st, key) { if (key.indexOf('out:') === 0) return !st['in:' + key.slice(4)]; return !!st[key]; }
  function applyStatic(frame, st) {
    if (LIVE) return;
    for (const n of frame.findAll(x => x.getPluginData('bv') !== '')) n.visible = staticVis(st, n.getPluginData('bv'));
    for (const n of frame.findAll(x => x.type === 'TEXT' && x.getPluginData('bt') !== '')) { const k = n.getPluginData('bt'); n.characters = String(st[k] != null ? st[k] : 0); }
  }

  // =====================================================================
  // 2. Design System: product card photo slot (v1 cards), prompt bar, squad pill, Logo
  // =====================================================================
  await figma.setCurrentPageAsync(ds);
  for (const id of ['8:147', '8:158']) {
    const v = req(await N(id), 'Product card variant ' + id);
    const tile = find(v, 'Image');
    tile.resize(tile.width, 112); tile.layoutSizingHorizontal = 'FILL'; tile.clipsContent = true;
    let chip = tile.findOne(n => n.name === 'Pack chip');
    if (!chip) {
      chip = await AL('HORIZONTAL', { name: 'Pack chip', pad: [2, 8], radius: 8, fill: 'White', align: 'CENTER' });
      tile.insertChild(0, chip); chip.appendChild(find(tile, 'Pack'));
    }
    find(tile, 'Category').visible = false;
    if (HASH.noodles) tile.fills = [GREY, photo(HASH.noodles)];
  }
  const compSection = req(await N('6:2'), 'Components section');
  const grp = mark(await AL('VERTICAL', { name: 'Group/V2 · Squad in the background', gap: 20 }));
  add(compSection, grp, { fillW: true });
  const gl = await AL('HORIZONTAL', { name: 'Label', gap: 16, align: 'BASELINE' }); grp.appendChild(gl);
  gl.appendChild(await T('Logo · Prompt bar · Squad pill', 'Heading/H2', 'Black'));
  gl.appendChild(await T('bubbl logo: the "u" sits in an inverted bubble and pops once (0.8 → 1.1 → 1.0, ~350 ms). Squad mode never blocks shopping: slim prompt → floating pill → panel sheet.', 'Body/Small', 'Grey 600'));
  const row = await AL('HORIZONTAL', { name: 'Row', gap: 24, align: 'MIN' }); grp.appendChild(row);

  // ---- Logo component set: Theme (Light/Dark) × Pop (Start/Over/Rest). "u bubble" is its own layer.
  const LP = LOGO_PATHS;
  const BR = 104, BCX = LP.b1.x1 + 8 + BR, BCY = 437;           // bubble around the "u", slightly raised
  const SHIFT = (BCX + BR + 8) - LP.b2.x0;                        // push "bbl" right to make room
  const X0 = LP.b1.x0, Y0 = Math.min(LP.b1.y0, LP.b2.y0, LP.b3.y0, LP.l.y0, BCY - BR), Y1 = Math.max(LP.b1.y1, LP.b2.y1, LP.b3.y1, LP.l.y1, BCY + BR);
  const K = 24 / (Y1 - Y0);                                       // 24 px tall: fits the header line
  const LW = Math.ceil((LP.l.x1 + SHIFT - X0) * K) + 1;
  function svgPart(p, color, name) {
    const w = p.x1 - p.x0, h = p.y1 - p.y0;
    const n = figma.createNodeFromSvg('<svg xmlns="http://www.w3.org/2000/svg" width="' + (w * K).toFixed(2) + '" height="' + (h * K).toFixed(2) + '" viewBox="' + p.x0 + ' ' + p.y0 + ' ' + w + ' ' + h + '"><path d="' + p.d + '" fill="' + color + '"/></svg>');
    n.name = name; n.fills = []; n.clipsContent = false; return n;
  }
  const logoComps = [];
  for (const theme of ['Light', 'Dark']) for (const pop of ['Start', 'Over', 'Rest']) {
    const fg = theme === 'Light' ? '#0A0A0A' : '#FFFFFF', bg = theme === 'Light' ? '#FFFFFF' : '#0A0A0A';
    const c = figma.createComponent(); c.name = 'Theme=' + theme + ', Pop=' + pop; c.resize(LW, 24); c.clipsContent = false;
    c.fills = theme === 'Dark' ? [{ type: 'SOLID', color: { r: 0.04, g: 0.04, b: 0.04 } }] : [];
    for (const [k, nm, sh] of [['b1', 'b', 0], ['b2', 'b ', SHIFT], ['b3', 'b  ', SHIFT], ['l', 'l', SHIFT]]) {
      const v = svgPart(LP[k], fg, 'Letter/' + nm.trim()); c.appendChild(v); v.x = (LP[k].x0 + sh - X0) * K; v.y = (LP[k].y0 - Y0) * K;
    }
    const D = 2 * BR * K;
    const ub = figma.createFrame(); ub.name = 'u bubble'; ub.fills = []; ub.clipsContent = false; ub.resize(D, D);
    const disc = figma.createEllipse(); disc.name = 'Bubble'; disc.resize(D, D); disc.fills = [{ type: 'SOLID', color: theme === 'Light' ? { r: 0.04, g: 0.04, b: 0.04 } : { r: 1, g: 1, b: 1 } }]; ub.appendChild(disc);
    const u = svgPart(LP.u, bg, 'Letter/u'); ub.appendChild(u); u.x = (D - u.width) / 2; u.y = (D - u.height) / 2 + 0.5;
    c.appendChild(ub);
    const s = pop === 'Start' ? 0.8 : pop === 'Over' ? 1.1 : 1; if (s !== 1) ub.rescale(s);
    ub.x = (BCX - X0) * K - ub.width / 2; ub.y = (BCY - Y0) * K - ub.height / 2;
    logoComps.push(c);
  }
  const logoSet = figma.combineAsVariants(logoComps, row); logoSet.name = 'Logo'; await layoutSet(logoSet);
  logoSet.description = 'bubbl wordmark. The "u" sits in an inverted bubble (own layer "u bubble"). Pop=Start plays once: after 120 ms → Over (scale 1.1, 180 ms ease-out) → Rest (170 ms). Use Pop=Rest for static places. Light = on white, Dark = on black.';
  const LOGO = {}; for (const v of logoSet.children) LOGO[v.name] = v;
  for (const theme of ['Light', 'Dark']) {
    await afterR(LOGO['Theme=' + theme + ', Pop=Start'], 0.12, [{ type: 'NODE', destinationId: LOGO['Theme=' + theme + ', Pop=Over'].id, navigation: 'CHANGE_TO', transition: SA(180, { type: 'EASE_OUT' }) }]);
    await afterR(LOGO['Theme=' + theme + ', Pop=Over'], 0.001, [{ type: 'NODE', destinationId: LOGO['Theme=' + theme + ', Pop=Rest'].id, navigation: 'CHANGE_TO', transition: SA(170, { type: 'EASE_IN_AND_OUT' }) }]);
  }
  const logoInst = (pop, theme) => { const i = LOGO['Theme=' + (theme || 'Light') + ', Pop=' + (pop ? 'Start' : 'Rest')].createInstance(); i.name = 'Logo'; return i; };

  // Prompt bar (single component)
  const pb = await AL('HORIZONTAL', { name: 'Squad prompt bar', gap: 8, pad: [0, 4, 0, 16], radius: 16, fill: 'White', stroke: 'Black', align: 'CENTER', w: 364, h: 64 }, true);
  const pbt = await AL('VERTICAL', { name: 'Text', gap: 0 }); add(pb, pbt); pbt.layoutSizingHorizontal = 'FILL';
  add(pbt, await T('Order with your squad?', 'Body/Small Strong', 'Black', { name: 'Title' }), { fillW: true });
  add(pbt, await T('Fees drop once a friend adds an item', 'Label/Caption', 'Grey 600', { name: 'Body' }), { fillW: true });
  pb.appendChild(await btn('6:31', 'Turn on', 'Turn on'));
  const dis = await AL('HORIZONTAL', { name: 'Dismiss', align: 'CENTER', justify: 'CENTER', w: 40, h: 40 }); pb.appendChild(dis);
  dis.appendChild(await icon('close', 'Black', 20));
  pb.description = 'Smart prompt after the first add. Never blocks: no scrim, the list stays scrollable and tappable. "Turn on" keeps the user on the same screen; ✕ dismisses.';
  row.appendChild(pb);

  // Squad pill (documentation variants; frames build their own live pill)
  const pills = [];
  const pillDefaults = { Waiting: 'Squad · 4:32 · waiting · ₹56/₹99', Joined: 'Squad · 3:38 · Aman in · ₹84/₹99', Toast: 'Squad · 4:06 · 1 joined · ₹56/₹99' };
  for (const st of ['Waiting', 'Joined', 'Toast']) {
    const c = await AL('VERTICAL', { name: 'State=' + st, gap: 4, pad: [12, 16], radius: 24, fill: 'Black' }, true);
    const hr = await AL('HORIZONTAL', { name: 'Headline row', gap: 8, align: 'CENTER' }); c.appendChild(hr);
    hr.appendChild(await icon('check', 'White', 16));
    hr.appendChild(await T('Aman joined · shopping…', 'Body/Strong', 'White', { name: 'Headline' }));
    hr.visible = st === 'Toast';
    const sr = await AL('HORIZONTAL', { name: 'Status row', gap: 8, align: 'CENTER' }); c.appendChild(sr);
    sr.appendChild(await icon('users', 'White', 16));
    sr.appendChild(await T(pillDefaults[st], 'Body/Small Strong', 'White', { name: 'Status text' }));
    const tag = await AL('HORIZONTAL', { name: 'FREE tag', pad: [2, 6], radius: 4, fill: 'White', align: 'CENTER' }); sr.appendChild(tag);
    tag.appendChild(await T('Free', 'Label/Caps', 'Black')); tag.visible = st === 'Joined';
    pills.push(c);
  }
  const pillSet = figma.combineAsVariants(pills, row); pillSet.name = 'Squad pill'; await layoutSet(pillSet);
  pillSet.description = 'Floating squad pill. Join only means "I\'m in" (toast: "Aman joined · shopping…"); the FREE tag appears when a friend adds an item. Tap opens the squad panel; it never blocks shopping.';

  // Qty control (only used when prototype variables are unavailable): Add → 1…5 with CHANGE_TO
  let qtyDefault = null;
  if (!LIVE) {
    const qs = [];
    for (const n of ['Add', '1', '2', '3', '4', '5']) {
      const c = await AL('HORIZONTAL', { name: 'Qty=' + n, radius: 8, align: 'CENTER', justify: n === 'Add' ? 'CENTER' : 'SPACE_BETWEEN', w: 76, h: 32, fill: n === 'Add' ? 'White' : 'Black', stroke: n === 'Add' ? 'Black' : null }, true);
      if (n === 'Add') c.appendChild(await T('ADD', 'Label/Caps', 'Black', { name: 'Add' }));
      else for (const [nm, s] of [['Minus', '–'], ['Qty', n], ['Plus', '+']]) {
        const b = await AL('HORIZONTAL', { name: nm, align: 'CENTER', justify: 'CENTER', w: nm === 'Qty' ? 20 : 26, h: 32 }); c.appendChild(b);
        b.appendChild(await T(s, 'Body/Small Strong', 'White'));
      }
      qs.push(c);
    }
    const qset = figma.combineAsVariants(qs, row); qset.name = 'Qty control'; await layoutSet(qset);
    const QV = {}; for (const v of qset.children) QV[v.name.replace('Qty=', '')] = v;
    const ch = (to) => [{ type: 'NODE', destinationId: QV[to].id, navigation: 'CHANGE_TO', transition: SA(150) }];
    await QV.Add.setReactionsAsync([{ trigger: { type: 'ON_CLICK' }, actions: ch('1') }]);
    for (let i = 1; i <= 5; i++) {
      const v = QV[String(i)];
      await click(find(v, 'Minus'), ch(i === 1 ? 'Add' : String(i - 1)));
      if (i < 5) await click(find(v, 'Plus'), ch(String(i + 1)));
    }
    qtyDefault = QV.Add;
  }

  // =====================================================================
  // 3. Copy fixes in existing frames: app name "bubbl", place names, Screen 0
  // =====================================================================
  await figma.setCurrentPageAsync(proto);
  async function fixTexts(page) {
    for (const t of page.findAll(n => n.type === 'TEXT')) {
      if (t.getPluginData(MARK) === '1' || t.hasMissingFont) continue;
      const s = t.characters; let n = s;
      if (/^QuickKart\.?$/.test(n.trim())) { t.setPluginData('bubblLogo', 'word'); }
      else if (n.indexOf('QuickKart · ') === 0 && t.name === 'Brand') { t.setPluginData('bubblLogo', 'prefix'); n = n.replace('QuickKart · ', '· '); }
      n = n.replace(/QuickKart/g, 'bubbl');
      for (const [re, to] of PLACE_RE) n = n.replace(re, to);
      if (n !== s) {
        for (const f of t.getRangeAllFontNames(0, s.length)) await figma.loadFontAsync(f);
        t.characters = n; rep.texts++;
      }
    }
  }
  await fixTexts(proto); await fixTexts(ds);
  // logo instances next to the old wordmark texts (re-created on every run)
  for (const pg of [proto, ds]) for (const t of pg.findAll(n => n.type === 'TEXT' && n.getPluginData('bubblLogo') !== '')) {
    const par = t.parent; if (!par || !('insertChild' in par)) continue;
    try { const lg = mark(logoInst(false)); par.insertChild(par.children.indexOf(t), lg); if (t.getPluginData('bubblLogo') === 'word') t.visible = false; } catch (e) {}
  }

  const A5 = req(await N('10:427'), 'A5 waiting cart');
  const oldA9 = topFrame('A9 · Tracking (enter)'), oldA10 = topFrame('A10 · Tracking');
  const oldB2 = topFrame('B2 · Squad alert'), oldB3 = topFrame('B3 · Personal ring'), oldB3x = topFrame('B3x · Not now');
  const oldB4 = topFrame('B4 · Joined cart (Aman)');
  const oldB6 = topFrame('B6 · Tracking enter (Aman)'), oldB7 = topFrame('B7 · Tracking (Aman)');

  // Screen 0: logo (pops on open), student verification, hostel picker
  const s0 = req(await N('9:111'), 'Screen 0');
  const topBar = s0.findOne(n => n.name === 'Top bar');
  if (topBar) { const lg = mark(logoInst(true)); const sp = topBar.findOne(n => n.type === 'TEXT' && n.characters === 'Squad Pass'); topBar.insertChild(sp ? topBar.children.indexOf(sp) : topBar.children.length, lg); }
  const fields = find(s0, 'Fields');
  const vf = mark(await AL('VERTICAL', { name: 'Field/Student verification', gap: 6, pad: [16, 0] }));
  fields.insertChild(0, vf); vf.layoutSizingHorizontal = 'FILL';
  await strokeS(vf, 'Grey 200', 1); vf.strokeTopWeight = 0; vf.strokeLeftWeight = 0; vf.strokeRightWeight = 0; vf.strokeBottomWeight = 1;
  vf.appendChild(await T('Verify with your college email', 'Label/Caps', 'Grey 600'));
  const vr = await AL('HORIZONTAL', { name: 'Verify row', gap: 8, align: 'CENTER' }); add(vf, vr, { fillW: true });
  const inp = await AL('HORIZONTAL', { name: 'Email input', pad: [0, 12], radius: 8, stroke: 'Black', align: 'CENTER', h: 40 }); add(vr, inp); inp.layoutSizingHorizontal = 'FILL';
  add(inp, await T('rahul@college.ac.in', 'Body/Regular', 'Grey 600', { name: 'Email' }), { fillW: true });
  vr.appendChild(await btn('6:31', 'Verify', 'Button/Verify'));
  const hostelField = fields.children.find(c => /hostel|locality/i.test(c.name));
  if (hostelField && 'appendChild' in hostelField) {
    const pick = mark(await AL('HORIZONTAL', { name: 'Hostel picker', gap: 8 })); hostelField.appendChild(pick);
    for (const h of PLACES) {
      const on = h === 'Kyzeel';
      const c = await AL('HORIZONTAL', { name: 'Hostel/' + h, pad: [6, 12], radius: 16, fill: on ? 'Black' : 'White', stroke: on ? null : 'Black' }); pick.appendChild(c);
      c.appendChild(await T(h, 'Body/Small Strong', on ? 'White' : 'Black'));
    }
  }

  // Old tracking frames (archive): honest delivery copy
  for (const fr of [oldA9, oldA10, oldB6, oldB7]) {
    const s1 = fr.findOne(n => n.name === 'Step 1'); const t1 = s1 && s1.findOne(n => n.type === 'TEXT');
    if (t1) t1.characters = 'All squad orders placed together';
    const hero = find(fr, 'Hero');
    add(hero, mark(await T('Bags sealed and labelled by name · your squad decides who collects at the gate', 'Label/Caption', 'Grey 600', { name: 'Bags caption' })), { fillW: true });
    add(hero, mark(await T('If an item runs out, it’s refunded · your squad order still goes', 'Label/Caption', 'Grey 600', { name: 'Stock caption' })), { fillW: true });
  }

  // =====================================================================
  // 4. Builders
  // =====================================================================
  async function money(key, style, color, prefix) {
    const m = await AL('HORIZONTAL', { name: 'Money/' + key, align: 'BASELINE' });
    if (prefix !== '') m.appendChild(await T(prefix || '₹', style, color, { name: 'Prefix' }));
    const t = await T('0', style, color, { name: 'Value' }); m.appendChild(t); bindText(t, key); return m;
  }
  async function bigBtn(name, parts, dark) {
    const b = await AL('HORIZONTAL', { name, radius: 28, fill: dark ? 'Black' : 'White', stroke: dark ? null : 'Black', align: 'CENTER', justify: 'CENTER', h: 56 });
    for (const p of parts) {
      if (typeof p === 'string') b.appendChild(await T(p, 'Body/Strong', dark ? 'White' : 'Black'));
      else { const t = await T('0', 'Body/Strong', dark ? 'White' : 'Black', { name: 'Value' }); b.appendChild(t); bindText(t, p.k); }
    }
    return b;
  }
  async function caption(txt, name, color) { return T(txt, 'Label/Caption', color || 'Grey 600', { name: name || txt.slice(0, 24) }); }

  async function buildCard(p) {
    const c = await AL('VERTICAL', { name: 'Product/' + p.name, gap: 8 });
    const img = await AL('VERTICAL', { name: 'Image', pad: 8, gap: 4, radius: 12, clip: true, h: 112 }); add(c, img, { fillW: true });
    const h = HASH[p.key]; img.fills = h ? [GREY, photo(h)] : [GREY];
    const chip = await AL('HORIZONTAL', { name: 'Pack chip', pad: [2, 8], radius: 8, fill: 'White', align: 'CENTER' }); img.appendChild(chip);
    chip.appendChild(await T(p.pack, 'Label/Caption', 'Black', { name: 'Pack' }));
    if (!h) add(img, await T(p.name, 'Body/Small Strong', 'Grey 600', { name: 'Placeholder' }), { fillW: true });
    const nm = await T(p.name, 'Body/Small Strong', 'Black', { name: 'Name' }); add(c, nm, { fillW: true }); nm.layoutSizingVertical = 'FIXED'; nm.resize(nm.width, 40);
    const br = await AL('HORIZONTAL', { name: 'Buy row', align: 'CENTER', justify: 'SPACE_BETWEEN' }); add(c, br, { fillW: true });
    br.appendChild(await T('₹' + p.price, 'Body/Strong', 'Black', { name: 'Price' }));
    const ctl = await AL('HORIZONTAL', { name: 'Control' }); br.appendChild(ctl);
    if (LIVE) {
      const addB = await AL('HORIZONTAL', { name: 'Add', radius: 8, stroke: 'Black', fill: 'White', align: 'CENTER', justify: 'CENTER', w: 76, h: 32 }); ctl.appendChild(addB);
      addB.appendChild(await T('ADD', 'Label/Caps', 'Black'));
      const st = await AL('HORIZONTAL', { name: 'Stepper', radius: 8, fill: 'Black', align: 'CENTER', justify: 'SPACE_BETWEEN', w: 76, h: 32 }); ctl.appendChild(st);
      const mi = await AL('HORIZONTAL', { name: 'Minus', align: 'CENTER', justify: 'CENTER', w: 26, h: 32 }); st.appendChild(mi); mi.appendChild(await T('–', 'Body/Strong', 'White'));
      const qt = await T('0', 'Body/Small Strong', 'White', { name: 'Qty' }); st.appendChild(qt); bindText(qt, 'q:' + p.slug);
      const pl = await AL('HORIZONTAL', { name: 'Plus', align: 'CENTER', justify: 'CENTER', w: 26, h: 32 }); st.appendChild(pl); pl.appendChild(await T('+', 'Body/Strong', 'White'));
      bindVis(addB, 'out:' + p.slug); bindVis(st, 'in:' + p.slug);
      await click(addB, ACT[p.slug].add); await click(mi, ACT[p.slug].minus); await click(pl, ACT[p.slug].plus);
    } else { const q = qtyDefault.createInstance(); q.name = 'Qty control'; ctl.appendChild(q); }
    rep.cards++; return c;
  }
  async function grid(items) {
    const g = await AL('VERTICAL', { name: 'Grid', gap: 16 });
    for (let i = 0; i < items.length; i += 2) {
      const rw = await AL('HORIZONTAL', { name: 'Row ' + (i / 2 + 1), gap: 16 }); add(g, rw, { fillW: true });
      for (let j = i; j < i + 2; j++) {
        if (j < items.length) add(rw, await buildCard(items[j]), { fillW: true });
        else { const sp = figma.createFrame(); sp.name = 'Spacer'; sp.fills = []; add(rw, sp, { fillW: true }); sp.resize(sp.width, 10); }
      }
    }
    return g;
  }
  async function sheetLayer(name, title, sub, topY) {
    const layer = figma.createFrame(); layer.name = name; layer.resize(412, 917); layer.fills = []; layer.clipsContent = false;
    const scrim = figma.createRectangle(); scrim.name = 'Scrim'; scrim.resize(412, 917); await fillS(scrim, 'Scrim'); layer.appendChild(scrim);
    const sheet = figma.createFrame(); sheet.name = 'Sheet'; sheet.resize(412, 917 - topY); sheet.x = 0; sheet.y = topY; await fillS(sheet, 'White');
    sheet.topLeftRadius = 28; sheet.topRightRadius = 28; sheet.clipsContent = true; layer.appendChild(sheet);
    try { sheet.overflowDirection = 'VERTICAL'; } catch (e) { rep.overflowOk = false; }
    const ct = await AL('VERTICAL', { name: 'Content', gap: 16, pad: [8, 24, 48, 24], w: 412 }); sheet.appendChild(ct); ct.x = 0; ct.y = 0;
    const hz = await AL('HORIZONTAL', { name: 'Handle zone', align: 'CENTER', justify: 'CENTER', h: 24 }); add(ct, hz, { fillW: true });
    const hb = figma.createRectangle(); hb.name = 'Handle'; hb.resize(40, 4); hb.cornerRadius = 2; await fillS(hb, 'Grey 200'); hz.appendChild(hb);
    const tr = await AL('HORIZONTAL', { name: 'Title row', gap: 8, align: 'CENTER' }); add(ct, tr, { fillW: true });
    const col = await AL('VERTICAL', { name: 'Title text' }); add(tr, col); col.layoutSizingHorizontal = 'FILL';
    add(col, await T(title, 'Heading/H2', 'Black', { name: 'Sheet heading' }), { fillW: true });
    add(col, await T(sub, 'Label/Caption', 'Grey 600', { name: 'Sheet sub' }), { fillW: true });
    const cl = await AL('HORIZONTAL', { name: 'Close', align: 'CENTER', justify: 'CENTER', w: 40, h: 40 }); tr.appendChild(cl); cl.appendChild(await icon('close'));
    return { layer, ct, scrim, close: cl, handle: hz, sheet, topY };
  }
  const sheetOf = (layer) => { const sheet = find(layer, 'Sheet'); return { layer, sheet, ct: find(sheet, 'Content'), topY: sheet.y }; };
  // Sticky footer: sits OUTSIDE the scrolling sheet (a sibling below it), so it never scrolls away.
  function finishSheet(s, footer) {
    s.layer.appendChild(footer); footer.x = 0; footer.y = 917 - footer.height;
    s.sheet.resize(412, Math.max(160, footer.y - s.topY)); s.ct.paddingBottom = 24;
  }
  async function feeRow(label, rightParts, name) {
    const r = await AL('HORIZONTAL', { name: name || ('Fee/' + label), gap: 8, align: 'CENTER', justify: 'SPACE_BETWEEN' });
    r.appendChild(await T(label, 'Body/Small', 'Black', { name: 'Label' }));
    const rt = await AL('HORIZONTAL', { name: 'Right', gap: 6, align: 'CENTER' }); r.appendChild(rt);
    for (const p of rightParts) rt.appendChild(p);
    return r;
  }
  async function struck(txt, key) { const t = await T(txt, 'Body/Small', 'Grey 400', { name: 'Was' }); t.textDecoration = 'STRIKETHROUGH'; bindVis(t, key); return t; }
  async function billBlock(parent) {
    const fb = await AL('VERTICAL', { name: 'Fees', gap: 8 }); add(parent, fb, { fillW: true });
    const itemsRight = await AL('HORIZONTAL', { name: 'Count', align: 'BASELINE' });
    const ic = await T('0', 'Label/Caption', 'Grey 600', { name: 'Value' }); bindText(ic, 'cartCount'); itemsRight.appendChild(ic);
    itemsRight.appendChild(await T(' in cart  ', 'Label/Caption', 'Grey 600'));
    add(fb, await feeRow('Item total', [itemsRight, await money('itemsTotal', 'Body/Small Strong', 'Black')]), { fillW: true });
    add(fb, await feeRow('Delivery', [await struck('₹25', 'squadActive'), await money('deliveryFee', 'Body/Small Strong', 'Black')]), { fillW: true });
    add(fb, await feeRow('Small-cart fee', [await struck('₹20', 'squadActive'), await money('smallCartFee', 'Body/Small Strong', 'Black')]), { fillW: true });
    add(fb, await feeRow('Surge', [await T('FREE · pass', 'Body/Small Strong', 'Black')]), { fillW: true });
    add(fb, await feeRow('Handling (always charged)', [await money('handlingFee', 'Body/Small Strong', 'Black')]), { fillW: true });
    const fr = await caption('Squad order · delivery and small-cart fees are FREE', 'Free note', 'Black'); add(fb, fr, { fillW: true }); bindVis(fr, 'squadActive');
    const so = await caption('Delivery ₹25 + small-cart ₹20 below ₹99 · both FREE once a squad friend adds an item', 'Solo note'); add(fb, so, { fillW: true }); bindVis(so, 'soloMode');
    return fb;
  }
  async function buildBill() {
    const s = await sheetLayer('Bill layer', 'Your cart', 'Every fee listed · the total can only go down before you pay', 88);
    const ct = s.ct;
    const em = await T('Your cart is empty. Add anything from the list.', 'Body/Regular', 'Grey 600', { name: 'Empty' }); add(ct, em, { fillW: true }); bindVis(em, 'cartEmpty');
    const list = await AL('VERTICAL', { name: 'Items', gap: 8 }); add(ct, list, { fillW: true });
    for (const p of PRODUCTS) {
      const r = await AL('HORIZONTAL', { name: 'Line/' + p.name, gap: 8, align: 'CENTER' }); add(list, r, { fillW: true });
      add(r, await T(p.name, 'Body/Small', 'Black'), { fillW: true });
      r.appendChild(await T('₹' + p.price + ' ×', 'Body/Small', 'Grey 600'));
      const q = await T('0', 'Body/Small Strong', 'Black', { name: 'Qty' }); r.appendChild(q); bindText(q, 'q:' + p.slug);
      bindVis(r, 'in:' + p.slug);
    }
    await billBlock(ct);
    add(ct, await caption('This is your final price. It can only go down before you pay.', 'Price lock', 'Black'), { fillW: true });
    for (const [txt, nm] of [['Cancel before packing: small fee · others’ prices never change', 'Cancel caption'],
      ['One rider brings every squad order · bags sealed and labelled by name', 'Bags caption']]) {
      const c = await caption(txt, nm); add(ct, c, { fillW: true }); bindVis(c, 'squadOn');
    }
    bindVis(s.layer, 'billOpen');
    return s.layer;
  }

  // ---- "+5 min" (interactive component: tap → Added, one action) ----
  const extComps = [];
  for (const stn of ['Default', 'Added']) {
    const on = stn === 'Added';
    const c = await AL('HORIZONTAL', { name: 'State=' + stn, pad: [8, 12], radius: 16, fill: on ? 'Black' : 'White', stroke: on ? null : 'Black', align: 'CENTER' }, true);
    c.appendChild(await T(on ? '+5 min ✓' : '+5 min', 'Body/Small Strong', on ? 'White' : 'Black', { name: 'Label' })); extComps.push(c);
  }
  // the components were created on the Prototype page (current page); move them onto the DS page (where `row` lives) before combining
  for (const c of extComps) row.appendChild(c);
  const extSet = figma.combineAsVariants(extComps, row); extSet.name = 'Extend button'; await layoutSet(extSet);
  extSet.description = 'Starter control in the sheet footer. Tap → "+5 min ✓" (prototype feedback; the countdown frames do not change).';
  await click(extSet.children[0], [{ type: 'NODE', destinationId: extSet.children[1].id, navigation: 'CHANGE_TO', transition: SA(150) }]);

  const SECTIONS_ALL = CATALOGUE.map(c => ({ title: c.title, chip: c.chip, kicker: c.kicker, items: c.items.map(it => PBY[it[0].toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')]) }));
  async function buildBrowse(name, x, y, who, opt) {
    opt = opt || {};
    const f = mark(figma.createFrame()); f.name = name; f.resize(412, 917); f.x = x; f.y = y; await fillS(f, 'White'); f.clipsContent = true;
    try { f.overflowDirection = 'VERTICAL'; } catch (e) { rep.overflowOk = false; }
    const body = await AL('VERTICAL', { name: 'Body', gap: 16, pad: [56, 24, 200, 24], w: 412 }); f.appendChild(body); body.x = 0; body.y = 0;
    const hd = await AL('HORIZONTAL', { name: 'Header', align: 'CENTER', justify: 'SPACE_BETWEEN' }); add(body, hd, { fillW: true });
    const loc = await AL('VERTICAL', { name: 'Location', gap: 6 }); hd.appendChild(loc);
    const brand = await AL('HORIZONTAL', { name: 'Brand', gap: 8, align: 'CENTER' }); loc.appendChild(brand);
    brand.appendChild(logoInst(!!opt.pop)); brand.appendChild(await T('· 12 min', 'Label/Caps', 'Grey 600', { name: 'ETA' }));
    const lr = await AL('HORIZONTAL', { name: 'Address', gap: 4, align: 'CENTER' }); loc.appendChild(lr);
    lr.appendChild(await icon('pin', 'Black', 16)); lr.appendChild(await T(who === 'Rahul' ? 'Kyzeel Hostel, Room 214' : 'Kyzeel Hostel, Room 108', 'Body/Strong', 'Black', { name: 'Address text' }));
    const av = (await N('6:101')).createInstance(); av.setProperties({ 'Initial#6:9': who[0] }); av.name = 'Avatar'; hd.appendChild(av);
    let sections = SECTIONS_ALL;
    if (opt.search) {
      const sr = await AL('HORIZONTAL', { name: 'Search row', gap: 8, align: 'CENTER' }); add(body, sr, { fillW: true });
      const back = await AL('HORIZONTAL', { name: 'Back', align: 'CENTER', justify: 'CENTER', w: 40, h: 40 }); sr.appendChild(back); back.appendChild(await icon('arrow-left'));
      const s = (await N('8:216')).createInstance(); s.name = 'Search bar'; add(sr, s); s.layoutSizingHorizontal = 'FILL';
      const st = s.findOne(n => n.type === 'TEXT'); if (st) { try { await figma.loadFontAsync(st.fontName); st.characters = 'ice cream'; } catch (e) {} }
      sections = [{ title: 'Ice creams', chip: null, kicker: '4 results for “ice cream”', items: SECTIONS_ALL[2].items }];
    } else {
      const s = (await N('8:211')).createInstance(); s.name = 'Search bar'; add(body, s, { fillW: true });
      const chips = await AL('HORIZONTAL', { name: 'Chips', gap: 8, clip: true }); add(body, chips, { fillW: true });
      try { chips.overflowDirection = 'HORIZONTAL'; } catch (e) {}
      for (const lab of ['All'].concat(CATALOGUE.filter(c => c.chip).map(c => c.chip))) {
        const on = lab === 'All';
        const c = await AL('HORIZONTAL', { name: 'Chip/' + lab, pad: [8, 14], radius: 18, fill: on ? 'Black' : 'White', stroke: on ? null : 'Black' }); chips.appendChild(c);
        c.appendChild(await T(lab, 'Body/Small Strong', on ? 'White' : 'Black'));
      }
    }
    for (let i = 0; i < sections.length; i++) {
      const sec = sections[i];
      const s = await AL('VERTICAL', { name: 'Section/' + sec.title, gap: 12, pad: [i === 0 ? 8 : 40, 0, 0, 0] }); add(body, s, { fillW: true });
      const k = await AL('HORIZONTAL', { name: 'Kicker', align: 'CENTER', justify: 'SPACE_BETWEEN' }); add(s, k, { fillW: true });
      k.appendChild(await T(sec.kicker || ('(0' + (i + 1) + ') — ' + sec.title), 'Label/Caps', 'Grey 600'));
      k.appendChild(await T(sec.items.length + ' items', 'Body/Small Strong', 'Black'));
      if (i === 0 && !opt.search) add(s, await T(sec.title, 'Heading/H1', 'Black', { name: 'Headline' }), { fillW: true });
      else if (!opt.search) add(s, await T(sec.title, 'Heading/H2', 'Black', { name: 'Section title' }), { fillW: true });
      add(s, await grid(sec.items), { fillW: true });
    }
    const sb = (await N('6:109')).createInstance(); sb.name = 'Status bar'; put(f, sb, 0, 0); sb.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }]; fixed(sb);
    const gb = (await N('6:118')).createInstance(); gb.name = 'Gesture bar'; put(f, gb, 0, 917 - gb.height); gb.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }]; fixed(gb);
    const bill = await buildBill(); put(f, bill, 0, 0); fixed(bill);
    rep.frames++;
    return f;
  }

  // ---- ONE merged sticky bottom bar: cart bar before squad mode; squad zone + View cart after ----
  async function buildBar(ph) {
    const dark = !ph.invert, fg = dark ? 'White' : 'Black', soft = dark ? 'Grey 400' : 'Grey 600';
    const bar = await AL('VERTICAL', { name: 'Bottom bar', pad: [6, 6, 6, 6], radius: 30, fill: dark ? 'Black' : 'White', stroke: dark ? null : 'Black', sw: 1.5, w: 364 });
    const nr = await AL('HORIZONTAL', { name: 'News row', gap: 8, pad: [8, 12, 4, 12], align: 'CENTER' }); add(bar, nr, { fillW: true });
    nr.appendChild(await icon('check', fg, 16)); add(nr, await T(ph.head || 'News', 'Body/Strong', fg, { name: 'Headline' }), { fillW: true });
    nr.visible = !!ph.head;
    const mr = await AL('HORIZONTAL', { name: 'Main row', gap: 6, align: 'CENTER' }); add(bar, mr, { fillW: true });
    const sz = await AL('HORIZONTAL', { name: 'Squad zone', gap: 8, pad: [0, 4, 0, 10], align: 'CENTER', h: 48 }); add(mr, sz); sz.layoutSizingHorizontal = 'FILL';
    sz.appendChild(await icon('users', fg, 16));
    const col = await AL('VERTICAL', { name: 'Squad text' }); add(sz, col); col.layoutSizingHorizontal = 'FILL';
    const tl = await AL('HORIZONTAL', { name: 'Time line', gap: 4, align: 'BASELINE' }); add(col, tl, { fillW: true });
    const tt = await T(ph.time || '4:59', 'Body/Strong', fg, { name: 'Time' }); tl.appendChild(tt); if (ph.peak) tt.fontSize = 21;
    tl.appendChild(await T(ph.timeLabel || 'for friends to join', 'Label/Caption', fg, { name: 'Time label' }));
    const sl = await AL('HORIZONTAL', { name: 'Sub line', gap: 6, align: 'CENTER' }); add(col, sl, { fillW: true });
    const am = await AL('HORIZONTAL', { name: 'Squad amount', align: 'BASELINE' }); sl.appendChild(am);
    am.appendChild(await T('₹', 'Label/Caption', soft)); const av = await T('0', 'Label/Caption', soft, { name: 'Value' }); am.appendChild(av); bindText(av, 'squadTotal'); am.appendChild(await T('/₹99', 'Label/Caption', soft));
    const sub = await T(ph.sub ? '· ' + ph.sub : '', 'Label/Caption', soft, { name: 'Sub' }); sl.appendChild(sub); sub.visible = !!ph.sub;
    const tag = await AL('HORIZONTAL', { name: 'FREE tag', pad: [1, 6], radius: 4, fill: dark ? 'White' : 'Black', align: 'CENTER' }); sl.appendChild(tag);
    tag.appendChild(await T('Free', 'Label/Caps', dark ? 'Black' : 'White')); bindVis(tag, 'squadActive');
    const cz = await AL('HORIZONTAL', { name: 'Cart zone', gap: 6, pad: [0, 14], radius: 24, fill: dark ? 'Grey 800' : 'Grey 100', align: 'CENTER', h: 48 }); mr.appendChild(cz);
    cz.appendChild(await icon('bag', fg, 18));
    const cs = await AL('HORIZONTAL', { name: 'Cart summary', align: 'BASELINE' }); cz.appendChild(cs);
    const cc = await T('0', 'Body/Strong', fg, { name: 'Value' }); cs.appendChild(cc); bindText(cc, 'cartCount');
    cs.appendChild(await T(' in cart · ₹', 'Body/Strong', fg));
    const ctot = await T('0', 'Body/Strong', fg, { name: 'Value' }); cs.appendChild(ctot); bindText(ctot, 'itemsTotal');
    const vc = await AL('HORIZONTAL', { name: 'View cart', gap: 4, align: 'CENTER' }); cz.appendChild(vc);
    vc.appendChild(await T('View cart', 'Body/Small Strong', fg)); vc.appendChild(await icon('arrow-right', fg, 16));
    if (ph.mode === 'cart') { sz.visible = false; cz.layoutSizingHorizontal = 'FILL'; cz.primaryAxisAlignItems = 'SPACE_BETWEEN'; }
    else cs.visible = false;
    return bar;
  }
  // ---- sticky sheet footer: timer line (+ starter controls), To pay, Confirm / Pay ----
  async function buildFooter(ph) {
    const kind = ph.mode === 'cart' ? 'solo' : ph.confirmed ? 'confirmed' : 'squad';
    const ft = await AL('VERTICAL', { name: 'Footer', gap: 10, pad: [12, 24, 20, 24], fill: 'White', w: 412 });
    await strokeS(ft, 'Grey 200', 1); ft.strokeTopWeight = 1; ft.strokeBottomWeight = 0; ft.strokeLeftWeight = 0; ft.strokeRightWeight = 0;
    if (kind !== 'solo') {
      const tr = await AL('HORIZONTAL', { name: 'Timer row', gap: 8, align: 'CENTER' }); add(ft, tr, { fillW: true });
      tr.appendChild(await icon('clock', 'Black', 16));
      const tx = await AL('HORIZONTAL', { name: 'Timer text', gap: 4, align: 'BASELINE' }); add(tr, tx); tx.layoutSizingHorizontal = 'FILL';
      tx.appendChild(await T(ph.time, 'Body/Strong', 'Black', { name: 'Time' }));
      add(tx, await T(ph.timeLabel || 'for friends to join', 'Label/Caption', 'Grey 600', { name: 'Time label' }), { fillW: true });
      if (ph.starter && kind === 'squad') {
        const ex5 = extSet.children[0].createInstance(); ex5.name = '+5 min'; tr.appendChild(ex5);
        const on = await AL('HORIZONTAL', { name: 'Order now', pad: [8, 12], radius: 16, fill: 'Black', align: 'CENTER' }); tr.appendChild(on);
        on.appendChild(await T('Order now', 'Body/Small Strong', 'White'));
      }
    }
    const pr = await AL('HORIZONTAL', { name: 'To pay row', align: 'BASELINE', justify: 'SPACE_BETWEEN' }); add(ft, pr, { fillW: true });
    pr.appendChild(await T('To pay', 'Body/Strong', 'Black')); pr.appendChild(await money('grandTotal', 'Heading/H2', 'Black'));
    if (kind === 'solo') add(ft, await bigBtn('Pay button', ['Pay ₹', { k: 'grandTotal' }], true), { fillW: true });
    else if (kind === 'squad') add(ft, await bigBtn('Confirm button', ['Confirm my order · ₹', { k: 'grandTotal' }], true), { fillW: true });
    else add(ft, await caption('You’ve confirmed · it goes through when the timer ends', 'Confirmed note', 'Black'), { fillW: true });
    if (kind !== 'solo') add(ft, await caption('Everyone pays together when the timer ends · prices are final then', 'Pay-together caption'), { fillW: true });
    return ft;
  }
  function setRow(scope, rn, o) {
    const rv = scope.findOne(n => n.name === rn); if (!rv) return;
    try { rv.setProperties({ 'Step': 'Shown' }); } catch (e) {}
    const c = rv.findOne(n => n.name === 'Content'); if (!c) return; const p = {};
    if (o.status) p['Status'] = o.status; if (o.name) p['Name#7:0'] = o.name; if (o.showBell !== undefined) p['Show bell#7:7'] = o.showBell;
    try { if (Object.keys(p).length) c.setProperties(p); } catch (e) {}
    if (o.bell) { const b = c.findOne(n => n.name === 'Bell'); if (b) try { b.setProperties({ 'State': o.bell }); } catch (e) {} }
  }
  async function buildPanel(ph) {
    const kind = ph.panel;
    const s = await sheetLayer('Panel layer', ph.panelTitle || 'Your squad', ph.panelSub || 'Nobody has paid yet · keep shopping, this updates as friends join', 120);
    const ct = s.ct;
    const pr = await AL('VERTICAL', { name: 'Squad progress', gap: 4 }); add(ct, pr, { fillW: true });
    const pt = await AL('HORIZONTAL', { name: 'Total row', align: 'BASELINE', justify: 'SPACE_BETWEEN' }); add(pr, pt, { fillW: true });
    pt.appendChild(await T('Squad total', 'Label/Caps', 'Grey 600'));
    const st = await AL('HORIZONTAL', { name: 'Amount', align: 'BASELINE' }); pt.appendChild(st);
    st.appendChild(await money('squadTotal', 'Heading/H2', 'Black')); st.appendChild(await T(' / ₹99', 'Body/Small', 'Grey 600'));
    add(pr, await caption(ph.progress || 'Fees drop for everyone as soon as a friend adds an item', 'Progress caption', 'Black'), { fillW: true });
    const src = kind === 'aman' ? oldB4 : A5;
    const mem = find(src, 'Body').children.find(c => c.name === 'Members').clone(); add(ct, mem, { fillW: true });
    for (const r of mem.children) if (r.type === 'INSTANCE') { try { r.setProperties({ 'Step': 'Shown' }); } catch (e) {} }
    if (kind === 'rahul') setRow(mem, 'Row/Aman', ph.aman === 'Joined' ? { status: 'Joined', bell: 'Disabled' } : { status: 'No response' });
    if (kind === 'lead') setRow(mem, 'Row/Aman', { name: 'Rahul', status: 'Not now', showBell: false });
    add(ct, await caption(kind === 'lead' ? 'Rahul left · you now have the timer, the bells and the final say' : 'Rahul, Aman · Kyzeel Hostel   ·   Priya, Karan · Ijokha Hostel', 'Members caption'), { fillW: true });
    await billBlock(ct);
    add(ct, await caption('Cancel before packing: small fee · others’ prices never change', 'Cancel caption'), { fillW: true });
    const vb = await AL('HORIZONTAL', { name: 'View full bill', gap: 4, align: 'CENTER', h: 40 }); add(ct, vb);
    vb.appendChild(await T('View full bill', 'Body/Small Strong', 'Black')); vb.appendChild(await icon('arrow-right'));
    finishSheet(s, await buildFooter(ph));
    bindVis(s.layer, 'panelOpen');
    return s.layer;
  }

  // =====================================================================
  // 5. Frames. Free/Starter plan: one action per tap, no variables → the countdown is faked with
  //    auto-advancing EXACT clones (same layers, scroll position kept). Story news only changes the bottom bar.
  // =====================================================================
  const ST_FREE = { squadOn: true, squadOff: false, squadActive: true, soloMode: false, deliveryFee: 0, smallCartFee: 0, grandTotal: 58, squadTotal: 84, friendTotal: 28, promptShown: false };
  const SQ = { squadOn: true, squadOff: false, promptShown: false };
  const AMAN_OUT = { 'in:masala-instant-noodles': false, 'q:masala-instant-noodles': 0, 'in:cold-coffee': false, 'q:cold-coffee': 0 };
  const SV = {
    cart: Object.assign({}, ST0),
    cartx: Object.assign({}, ST0, { promptShown: false }),
    wait: Object.assign({}, ST0, SQ),
    free: Object.assign({}, ST0, ST_FREE),
    amanPre: Object.assign({}, ST0, SQ, AMAN_OUT, { cartCount: 0, itemsTotal: 0, deliveryFee: 0, smallCartFee: 0, handlingFee: 0, grandTotal: 0, squadTotal: 56, friendTotal: 56, hasCart: false, cartEmpty: true }),
    amanFree: Object.assign({}, ST0, ST_FREE, AMAN_OUT, { cartCount: 1, itemsTotal: 28, grandTotal: 30, squadTotal: 84, friendTotal: 56, 'in:banana-chips': true, 'q:banana-chips': 1 }),
    lead: Object.assign({}, ST0, SQ, AMAN_OUT, { cartCount: 1, itemsTotal: 28, grandTotal: 75, soloTotal: 75, squadTotal: 28, 'in:banana-chips': true, 'q:banana-chips': 1 }),
  };
  const R_ = { who: 'Rahul', panel: 'rahul', mode: 'squad', starter: true };
  const G_ = { who: 'Aman', panel: 'aman', mode: 'squad' };
  const H_ = { who: 'Aman', panel: 'lead', mode: 'squad', starter: true, panelTitle: 'You’re leading the squad', panelSub: 'Timer, bells and the final decision are yours now', progress: 'Alone for now · normal fees until another friend adds an item' };
  const JOINED = 'Aman joined · fees drop as soon as he adds an item', FREEP = 'Aman added items · delivery and small-cart fees are FREE for everyone';
  const PH = [
    { k: 'R1', name: 'Free shopping (Rahul) · squad off', who: 'Rahul', mode: 'cart', prompt: true, st: 'cart' },
    { k: 'R1x', name: 'R1x · Prompt dismissed', who: 'Rahul', mode: 'cart', st: 'cartx' },
    Object.assign({ k: 'S1', name: 'S1 · 4:59 · squad on', time: '4:59', sub: 'waiting for friends', aman: 'No response', st: 'wait', next: [4, 'S2', 'tick'] }, R_),
    Object.assign({ k: 'S2', name: 'S2 · 3:59 · news: Aman joined', time: '3:59', head: 'Aman joined · shopping…', sub: 'Aman shopping…', aman: 'Joined', progress: JOINED, st: 'wait', next: [2, 'S3', 'soft'], openVia: 'S3' }, R_),
    Object.assign({ k: 'S3', name: 'S3 · 3:58 · Aman shopping', time: '3:58', sub: 'Aman shopping…', aman: 'Joined', progress: JOINED, st: 'wait', next: [4, 'S4', 'news'] }, R_),
    Object.assign({ k: 'S4', name: 'S4 · 2:59 · news: Aman added items', time: '2:59', head: 'Aman added items · delivery FREE', aman: 'Joined', progress: FREEP, st: 'free', next: [2, 'S5', 'soft'], openVia: 'S5' }, R_),
    Object.assign({ k: 'S5', name: 'S5 · 2:58 · fees FREE', time: '2:58', aman: 'Joined', progress: FREEP, st: 'free', next: [4, 'S6', 'tick'] }, R_),
    Object.assign({ k: 'S6', name: 'S6 · 1:59', time: '1:59', aman: 'Joined', progress: FREEP, st: 'free', next: [4, 'S7', 'invert'] }, R_),
    Object.assign({ k: 'S7', name: 'S7 · 0:59 · last minute (pulse)', time: '0:59', invert: true, peak: true, aman: 'Joined', progress: FREEP, st: 'free', next: [0.35, 'S8', 'settle'], openVia: 'S8' }, R_),
    Object.assign({ k: 'S8', name: 'S8 · 0:59 · last minute', time: '0:59', invert: true, aman: 'Joined', progress: FREEP, st: 'free', next: [4, 'S9', 'sheet'] }, R_),
    Object.assign({ k: 'S9', name: 'S9 · 0:00 · starter decides', time: '0:00', timeLabel: 'window closed', invert: true, aman: 'Joined', progress: FREEP, st: 'free', decision: true }, R_),
    Object.assign({ k: 'W1', name: 'W1 · 1:59 · waiting for Aman', time: '1:59', timeLabel: 'more for Aman', sub: 'you confirmed', aman: 'Joined', progress: FREEP, confirmed: true, st: 'free', next: [3, 'W2', 'news'] }, R_),
    Object.assign({ k: 'W2', name: 'W2 · news: Aman confirmed', time: '1:56', timeLabel: 'more for Aman', head: 'Aman confirmed · paying together', aman: 'Joined', progress: FREEP, confirmed: true, st: 'free', next: [1.6, 'TR', 'push'], openVia: 'W1' }, R_),
    Object.assign({ k: 'C1', name: 'C1 · 1:59 · you confirmed', time: '1:59', sub: 'you confirmed', aman: 'Joined', progress: FREEP, confirmed: true, st: 'free', next: [4, 'C2', 'invert'] }, R_),
    Object.assign({ k: 'C2', name: 'C2 · 0:59 · you confirmed', time: '0:59', invert: true, sub: 'you confirmed', aman: 'Joined', progress: FREEP, confirmed: true, st: 'free', next: [4, 'S9', 'sheet'] }, R_),
    Object.assign({ k: 'G1', name: 'G1 · Aman · news: you joined', time: '3:10', head: 'You’re in Rahul’s squad · add an item to make delivery free', sub: 'add an item', st: 'amanPre', next: [2.5, 'G2', 'soft'], openVia: 'G2' }, G_),
    Object.assign({ k: 'G2', name: 'G2 · Aman · 3:08 · shopping', time: '3:08', sub: 'add an item', st: 'amanPre' }, G_),
    Object.assign({ k: 'G3', name: 'G3 · Aman · news: you added items', time: '3:02', head: 'You added items · delivery FREE for everyone', st: 'amanFree', next: [2, 'G4', 'soft'], openVia: 'G4' }, G_),
    Object.assign({ k: 'G4', name: 'G4 · Aman · 2:59 · fees FREE', time: '2:59', st: 'amanFree', next: [4, 'G5', 'invert'] }, G_),
    Object.assign({ k: 'G5', name: 'G5 · Aman · 0:59 · confirm now (pulse)', time: '0:59', timeLabel: 'left · confirm now', head: 'Confirm now · 0:59 left', invert: true, peak: true, st: 'amanFree', next: [0.35, 'G6', 'settle'], openVia: 'G6' }, G_),
    Object.assign({ k: 'G6', name: 'G6 · Aman · 0:59 · confirm now', time: '0:59', timeLabel: 'left · confirm now', invert: true, st: 'amanFree' }, G_),
    Object.assign({ k: 'G7', name: 'G7 · Aman · confirmed', time: '0:40', timeLabel: 'until everyone pays', sub: 'you confirmed', confirmed: true, st: 'amanFree', next: [4, 'TRa', 'push'] }, G_),
    Object.assign({ k: 'H1', name: 'H1 · Aman · news: Rahul left', time: '2:40', head: 'Rahul left · you’re now leading the squad', sub: 'you lead', st: 'lead', next: [2.5, 'H2', 'soft'], openVia: 'H2' }, H_),
    Object.assign({ k: 'H2', name: 'H2 · Aman leads', time: '2:38', sub: 'alone for now', st: 'lead' }, H_),
  ];
  const PK = {}; for (const ph of PH) PK[ph.k] = ph;
  const ORDER_R = ['R1', 'R1x', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8', 'S9', 'W1', 'W2', 'C1', 'C2'];
  const ORDER_A = ['G1', 'G2', 'G3', 'G4', 'G5', 'G6', 'G7', null, 'H1', 'H2'];
  const POS = {}; ORDER_R.forEach((k, i) => POS[k] = [COL * i, Y3]); ORDER_A.forEach((k, i) => { if (k) POS[k] = [COL * i, Y4]; });
  const stFor = (ph) => SV[ph.st];

  const F = {};
  F.R1 = await buildBrowse(PH[0].name, POS.R1[0], POS.R1[1], 'Rahul', { pop: true });
  for (const ph of PH.slice(1)) {
    const c = mark(F.R1.clone()); c.name = ph.name; c.x = POS[ph.k][0]; c.y = POS[ph.k][1]; F[ph.k] = c; rep.frames++;
    const lg = c.findOne(n => n.name === 'Logo'); if (lg) try { lg.setProperties({ 'Pop': 'Rest' }); } catch (e) {}
    if (ph.who === 'Aman') {
      find(c, 'Address text').characters = 'Kyzeel Hostel, Room 108';
      try { find(c, 'Avatar').setProperties({ 'Initial#6:9': 'A' }); } catch (e) {}
    }
  }
  const S = await buildBrowse('S · Search: ice cream', 0, Y5, 'Rahul', { search: true });
  // tracking (built once, cloned per outcome)
  const TR = mark(await AL('VERTICAL', { name: 'T · Order placed (squad, Rahul)', gap: 20, pad: [56, 24, 40, 24], fill: 'White', w: 412, h: 917 })); TR.x = COL; TR.y = Y5; TR.clipsContent = true; rep.frames++;
  {
    add(TR, await T('(✓) — Order placed', 'Label/Caps', 'Grey 600'), { fillW: true });
    add(TR, await T('Arriving in 12 min', 'Display/L', 'Black', { name: 'Headline' }), { fillW: true });
    const paid = await AL('HORIZONTAL', { name: 'Paid', align: 'BASELINE' }); add(TR, paid, { fillW: true });
    paid.appendChild(await T('Paid ₹', 'Heading/H2', 'Black')); const g = await T('0', 'Heading/H2', 'Black', { name: 'Value' }); paid.appendChild(g); bindText(g, 'grandTotal');
    paid.appendChild(await T(' · ', 'Heading/H2', 'Grey 400')); const n = await T('0', 'Heading/H2', 'Black', { name: 'Value' }); paid.appendChild(n); bindText(n, 'cartCount');
    paid.appendChild(await T(' items', 'Heading/H2', 'Black'));
    const sq = await T('All squad orders placed together · one rider to Kyzeel Hostel', 'Body/Regular', 'Black', { name: 'Squad line' }); add(TR, sq, { fillW: true }); bindVis(sq, 'squadActive');
    const so = await T('Your order is placed · normal fees applied (no squad items)', 'Body/Regular', 'Black', { name: 'Solo line' }); add(TR, so, { fillW: true }); bindVis(so, 'soloMode');
    const steps = await AL('VERTICAL', { name: 'Steps', gap: 12 }); add(TR, steps, { fillW: true });
    for (const [s, done] of [['Packed and sealed, bags labelled by name', true], ['Rider on the way', true], ['At the Kyzeel Hostel gate', false]]) {
      const r = await AL('HORIZONTAL', { name: 'Step', gap: 8, align: 'CENTER' }); add(steps, r, { fillW: true });
      r.appendChild(await icon(done ? 'check' : 'clock', 'Black', 20)); add(r, await T(s, 'Body/Regular', done ? 'Black' : 'Grey 600'), { fillW: true });
    }
    add(TR, await caption('If an item runs out, it’s refunded · your squad order still goes', 'Stock caption'), { fillW: true });
    const cc = await caption('Cancel before packing: small fee · others’ prices never change', 'Cancel caption'); add(TR, cc, { fillW: true }); bindVis(cc, 'squadActive');
    const sp = figma.createFrame(); sp.name = 'Spacer'; sp.fills = []; add(TR, sp, { fillW: true }); sp.layoutSizingVertical = 'FILL';
    add(TR, await bigBtn('Start a new order', ['Start a new order'], true), { fillW: true });
  }
  const TRK = { TR };
  for (const [k, nm, i] of [['TRs', 'T · Order placed (alone, Rahul)', 2], ['TRa', 'T · Order placed (squad, Aman)', 3], ['TRh', 'T · Order placed (alone, Aman)', 4]]) {
    const c = mark(TR.clone()); c.name = nm; c.x = COL * i; c.y = Y5; TRK[k] = c; rep.frames++;
  }
  applyStatic(TRK.TR, SV.free);
  applyStatic(TRK.TRs, Object.assign({}, SV.cart, SQ));
  applyStatic(TRK.TRa, SV.amanFree);
  applyStatic(TRK.TRh, Object.assign({}, SV.lead, { squadActive: false, soloMode: true }));
  if (!LIVE) for (const k of ['TRs', 'TRh']) for (const t of TRK[k].findAll(x => x.name === 'Cancel caption')) t.visible = false;

  // decorate each state: prompt, merged bar, sheet footers, squad panel, decision
  async function decorate(ph) {
    const f = F[ph.k]; const billLayer = find(f, 'Bill layer');
    if (ph.prompt) { const pr = pb.createInstance(); pr.name = 'Prompt bar'; f.insertChild(f.children.indexOf(billLayer), pr); pr.x = 24; pr.y = 733; fixed(pr); bindVis(pr, 'promptShown'); }
    const bar = await buildBar(ph); f.insertChild(f.children.indexOf(billLayer), bar); bar.x = 24; bar.y = 877 - bar.height; fixed(bar);
    finishSheet(sheetOf(billLayer), await buildFooter(ph));
    if (ph.panel) { const pl = await buildPanel(ph); put(f, pl, 0, 0); fixed(pl); }
    if (ph.decision) {
      const d = await sheetLayer('Decision layer', 'Aman hasn’t confirmed yet', 'Timer ended · nobody has paid yet', 500);
      add(d.ct, await T('He has items in the squad cart. Wait for him, or order on your own at normal fees.', 'Body/Regular', 'Grey 600', { name: 'Body' }), { fillW: true });
      add(d.ct, await bigBtn('Wait button', ['Wait 2 more min'], true), { fillW: true });
      add(d.ct, await bigBtn('Order alone button', ['Order alone · ₹', { k: 'soloTotal' }], false), { fillW: true });
      put(f, d.layer, 0, 0); fixed(d.layer);
    }
    // quantities that the story already has in the cart (fallback steppers only)
    if (!LIVE) {
      const st = stFor(ph);
      for (const p of PRODUCTS) if (st['in:' + p.slug]) { const card = f.findOne(n => n.name === 'Product/' + p.name); const q = card && card.findOne(n => n.name === 'Qty control'); if (q) try { q.setProperties({ 'Qty': String(st['q:' + p.slug] || 1) }); } catch (e) {} }
    }
    applyStatic(f, stFor(ph));
  }
  for (const ph of PH) await decorate(ph);
  { const bar = await buildBar({ mode: 'cart' }); const bl = find(S, 'Bill layer'); S.insertChild(S.children.indexOf(bl), bar); bar.x = 24; bar.y = 877 - bar.height; fixed(bar); finishSheet(sheetOf(bl), await buildFooter({ mode: 'cart' })); applyStatic(S, SV.cart); }
  // Sticky layers: everything except the scrolling Body stays fixed (bar, prompt, status/gesture bars, sheets).
  // Figma's older API fixes the topmost N children, so Body is moved to the bottom of the layer list first.
  function fixAll(f) {
    const body = f.children.find(c => c.name === 'Body'); if (!body) return;
    f.insertChild(0, body);
    for (const c of f.children) if (c !== body) { try { c.scrollBehavior = 'FIXED'; } catch (e) {} }
    try { f.numberOfFixedChildren = f.children.length - 1; } catch (e) {}
    const ok = f.children.every(c => c === body || c.scrollBehavior === 'FIXED' || f.numberOfFixedChildren === f.children.length - 1);
    if (!ok) rep.fixedOk = false; else rep.fixedOk = rep.fixedOk !== false ? true : rep.fixedOk;
  }
  rep.fixedOk = true;
  for (const ph of PH) fixAll(F[ph.k]); fixAll(S);

  // fallback (no variables): open-sheet states are look-alike clones (same scroll, no timers)
  const OPEN = {};
  if (!LIVE) {
    let fbx = 0;
    const mk = async (src, suffix, extra, st) => { const c = mark(src.clone()); c.name = src.name + ' · ' + suffix; c.x = fbx; c.y = YFB; fbx += COL; await c.setReactionsAsync([]); applyStatic(c, Object.assign({}, st, extra)); fixAll(c); rep.frames++; return c; };
    for (const ph of PH) {
      if (ph.openVia || ph.decision) continue;
      OPEN[ph.k] = { bill: await mk(F[ph.k], 'cart open', { billOpen: true }, stFor(ph)) };
      if (ph.panel) OPEN[ph.k].panel = await mk(F[ph.k], 'squad panel open', { panelOpen: true }, stFor(ph));
    }
    OPEN.S = { bill: await mk(S, 'cart open', { billOpen: true }, SV.cart) };
  }

  // =====================================================================
  // 6. Wiring: one action per tap; never NAVIGATE to the frame a node sits in (setR drops those)
  // =====================================================================
  let SCROLL_TR = { type: 'SCROLL_ANIMATE', easing: { type: 'EASE_OUT' }, duration: 0.4 };
  async function wireChips(f) {
    const chips = f.findOne(n => n.name === 'Chips'); if (!chips) return;
    for (const chip of chips.children) {
      const lab = chip.name.replace('Chip/', ''); const sec = CATALOGUE.find(c => c.chip === lab);
      const target = lab === 'All' ? find(f, 'Header') : find(f, 'Section/' + sec.title);
      const act = (tr) => [{ type: 'NODE', destinationId: target.id, navigation: 'SCROLL_TO', transition: tr, resetVideoPosition: false }];
      const raw = (acts) => chip.setReactionsAsync([{ trigger: { type: 'ON_CLICK' }, actions: acts }]);
      try { await raw(act(SCROLL_TR)); }
      catch (e) { try { SCROLL_TR = null; await raw(act(null)); } catch (e2) { rep.scrollToOk = false; return; } }
    }
  }
  const TRANS = {
    tick: SA(400, { type: 'EASE_OUT' }), soft: SA(300, { type: 'EASE_IN_AND_OUT' }), news: POP,
    invert: SA(300, { type: 'EASE_OUT' }), settle: SA(250, { type: 'EASE_IN_AND_OUT' }), sheet: SHEET, push: PUSH,
  };
  const dest = (k) => F[k] || TRK[k];
  const go = (k, tr) => nav(dest(k), tr || SA(300), !(k in TRK));
  const outcome = (ph) => ph.who === 'Aman' ? (ph.panel === 'lead' ? 'TRh' : 'TRa') : (ph.st === 'free' ? 'TR' : 'TRs');
  const confirmTo = (ph) => ph.panel === 'lead' ? 'TRh' : ph.who === 'Aman' ? 'G7' : (ph.invert ? 'C2' : 'C1');
  async function wireSheets(frame, ph, back, billClone) {
    for (const layerName of ['Bill layer', 'Panel layer']) {
      const layer = frame.findOne(n => n.name === layerName); if (!layer) continue;
      const pay = layer.findOne(n => n.name === 'Pay button'); if (pay) await click(pay, [go(ph.who === 'Aman' ? 'TRh' : 'TRs', PUSH)]);
      const conf = layer.findOne(n => n.name === 'Confirm button'); if (conf) await click(conf, LIVE ? closeAll().concat([go(confirmTo(ph))]) : [go(confirmTo(ph))]);
      const now = layer.findOne(n => n.name === 'Order now'); if (now) await click(now, [go(outcome(ph), PUSH)]);
      const closers = ['Close', 'Scrim', 'Handle zone'].map(nm => layer.findOne(n => n.name === nm)).filter(Boolean);
      for (const c of closers) { if (LIVE) await (c.name === 'Handle zone' ? clickDrag(c, closeAll()) : click(c, closeAll())); else if (back) await (c.name === 'Handle zone' ? clickDrag(c, [nav(back, SA(300))]) : click(c, [nav(back, SA(300))])); }
      const vb = layer.findOne(n => n.name === 'View full bill'); if (vb) { if (LIVE) await click(vb, openBill()); else if (billClone) await click(vb, [nav(billClone, SA(300))]); }
    }
  }
  async function wireBar(f, k) {
    const bar = find(f, 'Bottom bar'); const o = OPEN[k];
    const sz = find(bar, 'Squad zone'), cz = find(bar, 'Cart zone');
    if (LIVE) { await click(sz, openPanel()); await click(cz, openBill()); return; }
    if (!o) return;
    if (o.panel && sz.visible) await click(sz, [nav(o.panel, SHEET)]);
    await click(cz, [nav(o.bill, SHEET)]);
  }
  for (const ph of PH) {
    const f = F[ph.k]; await wireChips(f);
    await click(find(f, 'Search bar'), [nav(S, DISSOLVE, false)]);
    if (!ph.decision) await wireBar(f, ph.openVia || ph.k);
    await wireSheets(f, ph, null, null);
    if (OPEN[ph.k]) {
      const o = OPEN[ph.k];
      await wireSheets(o.bill, ph, f, null);
      if (o.panel) await wireSheets(o.panel, ph, f, o.bill);
    }
    if (ph.next) await afterR(f, ph.next[0], [go(ph.next[1], TRANS[ph.next[2]])]);
  }
  // search frame
  await click(find(S, 'Back'), [{ type: 'BACK' }]);
  await wireBar(S, 'S'); await wireSheets(S, PK.R1, null, null); if (OPEN.S) await wireSheets(OPEN.S.bill, PK.R1, S, null);
  // prompt (R1): Turn on → S1 (same screen, bar turns into the squad bar); ✕ → R1x
  { const pr = find(F.R1, 'Prompt bar'); await click(find(pr, 'Turn on'), LIVE ? squadOnActs().concat([go('S1', SA(300))]) : [go('S1', SA(300))]); await click(find(pr, 'Dismiss'), [go('R1x', SA(200))]); }
  // starter decision at 0:00
  { const dec = find(F.S9, 'Decision layer');
    await click(find(dec, 'Wait button'), [go('W1', SA(300))]);
    await click(find(dec, 'Close'), [go('W1', SA(300))]); await click(find(dec, 'Scrim'), [go('W1', SA(300))]);
    await click(find(dec, 'Order alone button'), [go('TRs', PUSH)]); }
  // Aman: his own add turns fees FREE (banana chips Add on G1/G2 → G3)
  for (const k of ['G1', 'G2']) {
    const card = find(F[k], 'Product/Banana chips');
    const hit = card.findOne(n => n.name === 'Qty control') || card.findOne(n => n.name === 'Add');
    if (hit) await click(hit, [go('G3', SA(300))]);
  }
  for (const k in TRK) await click(find(TRK[k], 'Start a new order'), resetAll().concat([nav(F.R1, DISSOLVE, false)]));
  // entry points into the new frames
  await click(req(await N('9:160'), 'Screen 0 CTA'), resetAll().concat([nav(F.R1, PUSH, false)]));
  const home10 = oldA10.findOne(n => n.name === 'Button/Back to home'); if (home10) await click(home10, resetAll().concat([nav(F.R1, DISSOLVE, false)]));
  const joinActs = () => resetAll().concat(L(() => [setV(V.squadOn, vB(true)), setV(V.squadOff, vB(false)), setV(V.friendTotal, vF(56))].concat(recompute()))).concat([nav(F.G1, SA(300), false)]);
  await click(find(oldB2, 'Squad alert'), joinActs());
  await click(find(find(oldB3, 'Ring alert'), 'Join'), joinActs());
  await click(find(oldB3x, 'Squad alert'), joinActs());

  // starting points
  const b1 = proto.children.find(n => n.name === 'B1 · Home (Aman)');
  const starts = [{ nodeId: F.R1.id, name: 'Free shopping (Rahul)' }, { nodeId: '9:111', name: '0 · Squad setup' }];
  if (b1) starts.push({ nodeId: b1.id, name: 'B · Friend (Aman)' });
  starts.push({ nodeId: F.H1.id, name: 'B · Handoff (Rahul leaves, Aman leads)' });
  starts.push({ nodeId: '9:162', name: 'Archive · v1 takeover flow' });
  proto.flowStartingPoints = starts;

  // =====================================================================
  // 7. Photos on old v1 product cards
  // =====================================================================
  for (const inst of proto.findAll(n => n.type === 'INSTANCE' && n.name.indexOf('Product/') === 0)) {
    const nm = inst.name.slice(8); let key = null; for (const [re, k] of LEGACY) if (re.test(nm)) { key = k; break; }
    const tile = inst.findOne(n => n.name === 'Image'); if (!tile) continue;
    const cat = tile.findOne(n => n.name === 'Category');
    if (key && HASH[key]) { tile.fills = [GREY, photo(HASH[key])]; if (cat) cat.visible = false; }
    else { tile.fills = [GREY]; try { inst.setProperties({ 'Category#8:6': nm }); } catch (e) {} if (cat) cat.visible = true; }
  }

  // =====================================================================
  // 8. Place-name check + canvas labels
  // =====================================================================
  for (const pg of [proto, ds]) for (const t of pg.findAll(n => n.type === 'TEXT' && n.visible)) {
    const s = t.characters;
    if (/hostel|campus|block [a-z]\b|wing|locality/i.test(s) && !PLACES.some(p => s.indexOf(p) >= 0) && !/hostel or locality|one hostel|in one hostel/i.test(s)) rep.leftovers.push(s.slice(0, 60));
  }
  async function label(txt, sub, x, y) {
    const g = mark(await AL('VERTICAL', { name: 'Label v2 · ' + txt, gap: 8 })); await fillS(g, null);
    add(g, await T(txt, 'Display/L', 'Black'));
    const s = await T(sub, 'Body/Regular', 'Grey 600'); s.resize(1400, s.height); s.textAutoResize = 'HEIGHT'; add(g, s);
    g.x = x; g.y = y; return g;
  }
  const liveTxt = LIVE ? 'Cart, bill and fees are LIVE (prototype variables in the "' + VCOL + '" collection).' : 'Free/Starter plan (' + rep.liveNote + '): one action per tap, no variables. Quantity steppers are local interactive components; totals follow the story numbers; open cart / squad panel states are look-alike frames in the bottom row.';
  await label('Free shopping (Rahul) — squad is an add-on', liveTxt + ' One merged sticky bottom bar: before squad mode it is the cart bar; after Turn on it shows "4:59 for friends to join · ₹56/₹99" (tap = squad panel) + View cart (tap = cart). The countdown is faked with auto-advancing exact clones that keep the scroll position: S1 4:59 → S2 news "Aman joined · shopping…" → S3 → S4 news "Aman added items · delivery FREE" → S5 → S6 1:59 → S7/S8 0:59 (bar inverts, time pulses) → S9 0:00 starter decides (Wait 2 more min → W1/W2 → tracking, or Order alone · ₹103). Confirm my order → C1/C2. Sheets have a sticky footer: timer, +5 min / Order now (starter), To pay, Confirm. Prompt ✕ → R1x.', 0, Y3 - 260);
  await label('Friend (Aman) + handoff', 'Join (B2/B3/B3x) → G1 news "You’re in Rahul’s squad" → G2 (fees unchanged). Tap Add on Banana chips → G3 news "You added items · delivery FREE" → G4 → G5/G6 last minute "Confirm now · 0:59 left" → Confirm → G7 → tracking ₹30. H1/H2: Rahul left, Aman leads (+5 min / Order now); alone = normal fees (₹75).', 0, Y4 - 260);
  await label('Search · tracking', 'Search bar on any browse frame → S (results for "ice cream", Back returns). Tracking: T (squad ₹58), T alone (₹103), T Aman (₹30), T Aman alone (₹75). Start a new order → Free shopping.', 0, Y5 - 260);
  await label('Note', 'Rows above Y 2400 are v1 (archive). The main entry point is "Free shopping (Rahul)". App name: bubbl. Places: Kyzeel, Ijokha, Firpeal, Jurqia.' + (rep.leftovers.length ? ' Place names to check by hand: ' + rep.leftovers.join(' | ') : '') + (rep.wireSkipped.length ? ' Links Figma rejected (skipped): ' + rep.wireSkipped.join(' | ') : ''), 0, -260);

  figma.viewport.scrollAndZoomIntoView([F.R1, F.S6]);
  return rep;
}

main()
  .then((r) => {
    const msg = 'Squad Pass v2 (update 4) done: ' + r.frames + ' frames, ' + r.cards + ' product cards, photos ' + r.imagesOk.length + '/' + IMAGES.length +
      (r.imagesFailed.length ? ' (placeholders: ' + r.imagesFailed.join(', ') + ')' : '') +
      (r.live ? ' · live cart ON' : ' · live cart OFF (' + r.liveNote + ')') +
      (r.fixedOk ? '' : ' · tick "Fix position when scrolling" by hand') + (r.scrollToOk ? '' : ' · chip scroll-to failed') +
      (r.leftovers.length ? ' · ' + r.leftovers.length + ' place names to check (see Note label)' : '') +
      (r.wireSkipped.length ? ' · ' + r.wireSkipped.length + ' links skipped (see Note label)' : '') + '.';
    figma.notify(msg, { timeout: 15000 });
    setTimeout(() => figma.closePlugin(), 5000);
  })
  .catch((e) => {
    figma.notify('v2 failed: ' + (e && e.message ? e.message : String(e)), { error: true, timeout: 15000 });
    setTimeout(() => figma.closePlugin(), 6000);
  });
