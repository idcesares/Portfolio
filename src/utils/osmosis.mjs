// Copied from The-Membrane, examples/osmosis.mjs at 21d9c00 (after the 3.3.0 tag). Do not edit: it leaves this folder when a release carries it.
// Osmosis, the engine. Three steps: read the material, see what crosses, draw it.
// Nothing here knows about a screen. Points with a color and a place come in, SVG comes out, and the same material always makes the same drawing.

const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n)), mix = (a, b, t) => a + (b - a) * t, r1 = n => Math.round(n * 10) / 10;
const ease = t => t * t * (3 - 2 * t);

/* 1. Read. Colors become OKLab, where the distance between two numbers is close to the distance an eye sees. */
const lin = c => (c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
const lab = (r, g, b) => {
  [r, g, b] = [r, g, b].map(lin);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
};
const far = (p, q) => Math.hypot(p.c[0] - q.c[0], (p.c[1] - q.c[1]) * 1.6, (p.c[2] - q.c[2]) * 1.6);
const chroma = p => Math.hypot(p.c[1], p.c[2]);

// A photograph becomes a grid of points. The colors that set it apart become the ones that try to cross.
export function readPhoto(px, w, h, many = 24) {
  const cells = [];
  for (let i = 0; i < w * h; i++) { const [r, g, b] = [px[i * 3], px[i * 3 + 1], px[i * 3 + 2]]; cells.push({ x: (i % w + 0.5) / w, y: (Math.floor(i / w) + 0.5) / h, c: lab(r, g, b), css: `rgb(${r} ${g} ${b})` }); }
  const near = cells.map(() => 9), picks = [];
  let next = cells.reduce((best, p) => chroma(p) > chroma(best) ? p : best);
  while (next && picks.length < many) {
    const p = { ...next, weight: cells.filter(q => far(next, q) < 0.09).length / cells.length };
    picks.push(p); let top = 0.035; next = null;
    cells.forEach((q, i) => { near[i] = Math.min(near[i], far(p, q)); const score = near[i] * (0.55 + chroma(q) * 3); if (score > top) { top = score; next = q; } });
  }
  const sum = picks.reduce((s, p) => { const k = p.weight * (0.02 + chroma(p)); return s + k; }, 0), tone = picks.reduce((best, p) => p.weight * chroma(p) > best.weight * chroma(best) ? p : best);
  return { kind: "photo", cells, picks, w, h, tint: tone.css, sum };
}

// A word becomes a row of letters, each with roughly the ink it takes.
const INK = { m: 0.95, w: 0.95, i: 0.3, l: 0.3, j: 0.35, t: 0.42, f: 0.42, r: 0.42 }, bare = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
export function readWord(text) {
  const all = [...text.normalize("NFC")], cells = all.map((ch, i) => { const k = ch.toLowerCase(), ink = ch.trim() ? INK[bare(k)] ?? 0.62 : 0; return { x: (i + 0.5) / all.length, y: 0.5, ch, key: k, base: k === "ç" ? k : bare(k), c: [1 - ink, 0, 0], weight: ink / 12, i }; });
  return { kind: "word", text, cells, picks: cells.filter(p => /[\p{L}\p{N}]/u.test(p.ch)), w: all.length, h: 1 };
}

/* 2. Cross. Whatever both sides have goes through. What only one side has waits in the middle. */
const NEAR = 0.09;
export function partner(p, other, used) {
  let best = null, top = NEAR;
  for (const q of other.cells) { let d = far(p, q); if (d >= NEAR) continue; d += used.reduce((s, u) => Math.max(s, 0.03 - Math.hypot(u.x - q.x, u.y - q.y) * 0.12), 0); if (d < top) { top = d; best = q; } }
  return best;
}
export function cross(a, b) {
  if (a.kind === "word") {
    const pairs = [], ua = new Set(), ub = new Set();
    a.picks.flatMap(p => b.picks.filter(q => q.base === p.base).map(q => [(p.key === q.key ? 0 : 1) + Math.abs(p.x - q.x) * 0.9, p, q])).sort((m, n) => m[0] - n[0]).forEach(([, p, q]) => { if (!ua.has(p) && !ub.has(q)) { ua.add(p); ub.add(q); pairs.push({ a: p, b: q }); } });
    return { pairs, left: [a.picks.filter(p => !ua.has(p)), b.picks.filter(p => !ub.has(p))] };
  }
  const pairs = [], left = [[], []], used = [[], []], same = (p, q, x, y) => far(p, x) < 0.05 && Math.hypot(p.x - x.x, p.y - x.y) < 0.12 && Math.hypot(q.x - y.x, q.y - y.y) < 0.12;
  [[a, b, 0], [b, a, 1]].forEach(([from, to, side]) => from.picks.forEach(p => {
    const q = partner(p, to, used[1 - side]);
    if (!q) return left[side].push(p);
    used[1 - side].push(q);
    const pair = side ? { a: { ...q, weight: p.weight }, b: p } : { a: p, b: { ...q, weight: p.weight } };
    if (!pairs.some(k => same(k.a, k.b, pair.a, pair.b))) pairs.push(pair);
  }));
  // Wide threads go underneath, so a rare color stays visible.
  return { pairs: pairs.sort((m, n) => n.a.weight - m.a.weight), left };
}

/* 3. Give it a form. The proportions decide whether the two sit side by side or one above the other. */
export function layout(W, ra, rb, word) {
  if (word) { const strip = clamp(W * 0.62, 210, 300), row = clamp(W * 0.2, 68, 150); return { stack: true, W, H: strip + row * 2, A: { x: 0, y: 0, w: W, h: row }, B: { x: 0, y: row + strip, w: W, h: row }, S: { x: 0, y: row, w: W, h: strip }, pad: 0 }; }
  const pad = clamp(W * 0.018, 6, 14), tall = clamp(W * 0.86, 420, 620);
  const s = clamp(W * 0.27, 84, 220), h = Math.min(tall, (W - s - pad * 4) / (ra + rb)), side = h * h * (ra + rb);
  const t = clamp(W * 0.28, 96, 170), w = Math.min(W - pad * 2, (tall * 1.25 - t - pad * 4) / (1 / ra + 1 / rb)), stack = w * w * (1 / ra + 1 / rb);
  if (side >= stack * 0.8) { const x = (W - (h * (ra + rb) + s + pad * 4)) / 2, A = { x: x + pad, y: pad, w: h * ra, h }, B = { x: x + pad * 3 + h * ra + s, y: pad, w: h * rb, h }; return { stack: false, W, H: h + pad * 2, A, B, S: { x: A.x + A.w + pad, y: pad, w: s, h }, pad }; }
  const x = (W - w) / 2, A = { x, y: pad, w, h: w / ra }, B = { x, y: pad * 3 + w / ra + t, w, h: w / rb };
  return { stack: true, W, H: B.y + B.h + pad, A, B, S: { x, y: A.y + A.h + pad, w, h: t }, pad };
}

// Where each letter lands. Letters that would meet make room, so both can be read.
export function seat(x, W) {
  const gap = Math.min(40 / W, 0.92 / Math.max(1, x.pairs.length)), list = x.pairs.map(q => (q.m = (q.a.v + q.b.v) / 2, q)).sort((p, q) => p.m - q.m || p.a.v - q.a.v);
  for (let n = 0; n < 60; n++) for (let i = 1; i < list.length; i++) { const d = gap - (list[i].m - list[i - 1].m); if (d > 0.0001) { list[i].m += d / 2; list[i - 1].m -= d / 2; } }
  const out = Math.min(0, (list[0]?.m ?? 1) - 0.04), over = Math.max(0, (list.at(-1)?.m ?? 0) - 0.96); list.forEach(q => q.m -= out + over);
  x.knot = Math.min(32, gap * W * 0.86);
  return x;
}

// How much light there is at each height of the passage, looking across the whole photograph.
const once = f => { const kept = new WeakMap(); return (m, ...rest) => { if (!kept.has(m)) kept.set(m, {}); return kept.get(m)[rest] ??= f(m, ...rest); }; };
const light = once((m, stack) => { const n = 24, out = Array(n).fill(0), many = Array(n).fill(0); m.cells.forEach(p => { const k = Math.min(n - 1, Math.floor((stack ? p.x : p.y) * n)); for (let j = -3; j <= 3; j++) if (out[k + j] !== undefined) { const g = 4 - Math.abs(j); out[k + j] += p.c[0] * g; many[k + j] += g; } }); const v = out.map((s, i) => many[i] ? s / many[i] : 0.5); return t => { const f = clamp(t) * (n - 1), i = Math.floor(f); return mix(v[i], v[Math.min(n - 1, i + 1)], f - i); }; });
// Relief: in each slice, where the dark adds up to a given share. In a bright sky the lines take longer to come.
const relief = once((m, stack, flip) => { const deep = stack ? m.h : m.w, wide = stack ? m.w : m.h, at = (d, v) => m.cells[stack ? d * m.w + v : v * m.w + d].c[0];
  const cols = Array.from({ length: deep }, (_, d) => { const dd = flip ? deep - 1 - d : d; let s = 0; const run = Array.from({ length: wide }, (_, v) => s += 1.04 - at(dd, v)); return k => { const goal = k * s; let i = run.findIndex(x => x >= goal); if (i < 0) i = wide - 1; const before = i ? run[i - 1] : 0; return (i + (goal - before) / (run[i] - before || 1)) / wide; }; });
  return (d, k) => { let s = 0, n = 0; const c = clamp(d) * (deep - 1); for (let j = -2; j <= 2; j++) { const q = cols[Math.round(c) + j]; if (q) { s += q(k); n++; } } return s / n; }; });

// `at` goes from 0, each on its own side, to 1, everything across. At 1 the drawing is complete and still.
export function draw(id, a, b, x, L, state, brought = []) {
  const at = state.at, { S, stack } = L, word = a.kind === "word", [color, lit, rel, left, other] = word ? state.is.map((v, i) => i === 1 || i === 2 ? 0 : v) : state.is, k = clamp(S.h / 420, 0.55, 1.15) * (stack ? clamp(S.w / 420, 0.75, 1.2) : 1);
  const P = (u, v) => stack ? [S.x + v * S.w, S.y + u * S.h] : [S.x + u * S.w, S.y + v * S.h], pt = (u, v) => P(u, v).map(r1).join(" "), along = p => word ? p.v : stack ? p.x : p.y;
  const la = light(a, stack), lb = light(b, stack), seam = v => 0.5 + clamp((la(v) - lb(v)) * 0.85, -0.3, 0.3) * lit * ease(at);
  const paint = (p, side) => word ? `var(--color-${side ? "digital" : "human"}-text)` : p.css, defs = [], out = [];
  const meet = q => q.m ?? (along(q.a) + along(q.b)) / 2, g = (i, ca, cb, us) => { const [x1, y1] = P(0, 0.5), [x2, y2] = P(1, 0.5); defs.push(`<linearGradient id="${id}-${i}" gradientUnits="userSpaceOnUse" x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}"><stop offset="${r1(clamp(us - 0.16) * 100)}%" style="stop-color:${ca}"/><stop offset="${r1(clamp(us + 0.16) * 100)}%" style="stop-color:${cb}"/></linearGradient>`); return `url(#${id}-${i})`; };

  if (rel) { const ra = relief(a, stack, true), rb = relief(b, stack, false); for (let n = 1; n <= 7; n++) { const q = n / 8, steps = 26, dots = Array.from({ length: steps + 1 }, (_, i) => { const u = i / steps; return pt(u, mix(ra(u * 0.9, q), rb((1 - u) * 0.9, q), ease(u))); }); out.push(`<path class="osmosis-relief" d="M${dots.join("L")}" pathLength="1" stroke-dasharray="${r1(at * 100) / 100} 2" opacity="${r1(rel * 10) / 10}"/>`); } }
  if (lit > 0.01) out.push(`<path class="osmosis-seam" d="M${Array.from({ length: 33 }, (_, i) => pt(seam(i / 32), i / 32)).join("L")}" opacity="${r1(lit * 10) / 10}"/>`);

  // A finished thread is one line. While it grows it is two halves that leave each side and meet at the membrane.
  const thread = (i, q0, t, fresh) => {
    const p = q0.a, q = q0.b, v0 = along(p), v1 = along(q), vm = meet(q0), us = seam(vm), w = word ? 2.6 : fresh ? 7 * k : (1.8 + 13 * Math.sqrt(p.weight || 0.01)) * k, t1 = r1(clamp(t) * 100) / 100;
    if (t1 <= 0) return;
    const ink = g(i, paint(p, 0), paint(q, 1), us), one = `M${pt(0, v0)}C${pt(us * 0.5, v0)} ${pt(us * 0.55, vm)} ${pt(us, vm)}`, two = t1 < 1 ? `M${pt(1, v1)}C${pt(1 - (1 - us) * 0.5, v1)} ${pt(1 - (1 - us) * 0.55, vm)} ${pt(us, vm)}` : "", whole = t1 < 1 ? [one, two] : [`${one}C${pt(1 - (1 - us) * 0.55, vm)} ${pt(1 - (1 - us) * 0.5, v1)} ${pt(1, v1)}`], dash = t1 < 1 ? ` pathLength="1" stroke-dasharray="${t1} 2"` : "";
    if (!word) whole.forEach(d => out.push(`<path class="${fresh ? "osmosis-halo" : "osmosis-edge"}" d="${d}" stroke-width="${r1(w + (fresh ? 6 : 1.6))}"${dash}/>`));
    whole.forEach(d => out.push(`<path class="osmosis-thread" d="${d}" stroke="${ink}" stroke-width="${r1(w)}"${dash}/>`));
  };
  const turn = (v, n) => clamp((at * 1.6 - v * 0.6) / 1);
  if (color > 0.01) x.pairs.forEach((q, i) => thread(i, q, Math.min(color, ease(turn(along(q.a)))), 0));
  const rest = [];
  if (left > 0.01) x.left.forEach((list, side) => list.forEach(p => { const v = along(p), us = seam(v), t = ease(turn(v)) * left * (word ? 0.7 : 1), rad = word ? 0 : (3 + 17 * Math.sqrt(p.weight)) * k; let u = (side ? 1 - us : us) * 0.62, vv = clamp(v, 0.03, 0.97); for (let tries = 0; tries < 14; tries++) { const [cx, cy] = P(side ? 1 - u : u, vv); const hit = rest.find(o => Math.hypot(o.cx - cx, o.cy - cy) < o.rad + rad + 1.5); if (!hit) break; u = clamp(u * 0.86, 0.06, 1); vv = clamp(vv + (vv >= along(hit.p) ? 0.012 : -0.012), 0.02, 0.98); } const uu = u * t, [cx, cy] = P(side ? 1 - uu : uu, mix(v, vv, t)); rest.push({ p, side, cx, cy, rad, v, t }); }));
  rest.forEach(({ p, side, cx, cy, rad, v, t }) => { if (t <= 0.02) return; const e = P(side, v); out.push(`<path class="osmosis-hang" d="M${r1(e[0])} ${r1(e[1])}L${r1(cx)} ${r1(cy + (word ? side ? 13 : -13 : 0))}" style="stroke:${paint(p, side)}"/>` + (word ? `<text class="osmosis-letter osmosis-wait" x="${r1(cx)}" y="${r1(cy + 7)}" font-size="21" style="fill:${paint(p, side)}">${esc(p.ch)}</text>` : `<circle class="osmosis-drop" cx="${r1(cx)}" cy="${r1(cy)}" r="${r1(rad * t)}" style="fill:${p.css}"/>`)); });
  // The word that appears in the middle: the letters both have, in the order they arrive.
  if (word && color > 0.01) x.pairs.forEach(q => { const vm = meet(q), t = clamp(ease(turn(along(q.a))) * 2 - 1) * color; if (t <= 0) return; const [cx, cy] = P(seam(vm), vm); out.push(`<circle class="osmosis-knot" cx="${r1(cx)}" cy="${r1(cy)}" r="${r1(x.knot * 0.62 * t)}"/><text class="osmosis-letter" x="${r1(cx)}" y="${r1(cy + x.knot * 0.3)}" font-size="${r1(x.knot * t)}">${esc(q.a.ch)}</text>`); });
  // What a finger called goes on top, and the rest waits, paler.
  const base = out.splice(0).join(""), dim = brought.length ? ` opacity="${r1((1 - 0.75 * Math.max(...brought.map(q => q.t))) * 100) / 100}"` : "";
  const ring = (R, p) => [["osmosis-ring-out", 9], ["osmosis-ring", 9]].map(([c, r]) => `<circle class="${c}" cx="${r1(R.x + p.x * R.w)}" cy="${r1(R.y + p.y * R.h)}" r="${r}"/>`).join(""), rings = brought.map(q => q.b ? ring(L.A, q.a) + (q.t > 0.9 ? ring(L.B, q.b) : "") : ring(q.side ? L.B : L.A, q.a)).join("");
  brought.forEach((q, i) => { if (q.b) thread(`f${i}`, q, ease(q.t), 1); else { const p = q.a, v = along(p), us = seam(v), u = (q.side ? 1 - us : us) * 0.8 * ease(q.t), [cx, cy] = P(q.side ? 1 - u : u, v), e = P(q.side, v); out.push(`<path class="osmosis-hang" d="M${r1(e[0])} ${r1(e[1])}L${r1(cx)} ${r1(cy)}" style="stroke:${p.css}"/><circle class="osmosis-drop" cx="${r1(cx)}" cy="${r1(cy)}" r="${r1(9 * k)}" style="fill:${p.css}"/>`); } });

  const mat = (R, tint, soft) => word ? `<rect class="osmosis-band" x="${r1(R.x)}" y="${r1(R.y)}" width="${r1(R.w)}" height="${r1(R.h)}" style="fill:var(--color-${soft}-bg);opacity:${r1(other * at * 100) / 100}"/>` : `<rect class="osmosis-mat" x="${r1(R.x - L.pad)}" y="${r1(R.y - L.pad)}" width="${r1(R.w + L.pad * 2)}" height="${r1(R.h + L.pad * 2)}"/>` + (other > 0.01 ? `<rect x="${r1(R.x - L.pad)}" y="${r1(R.y - L.pad)}" width="${r1(R.w + L.pad * 2)}" height="${r1(R.h + L.pad * 2)}" style="fill:${tint}" opacity="${r1(other * at * 100) / 100}"/>` : "");
  return { under: mat(L.A, b.tint, "digital") + mat(L.B, a.tint, "human"), over: `<defs>${defs.join("")}</defs><g${dim}>${base}</g>${out.join("")}${rings}` };
}
const esc = s => s.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);

// A plain name for a color, so the page can say what crossed.
export function named([l, a, b]) {
  const c = Math.hypot(a, b), h = (Math.atan2(b, a) * 180 / Math.PI + 360) % 360;
  if (c < 0.022) return l > 0.88 ? "white" : l > 0.66 ? "light gray" : l > 0.36 ? "gray" : "black";
  const hue = h < 12 || h >= 345 ? (l < 0.45 ? "burgundy" : "pink") : h < 38 ? (l < 0.42 ? "burgundy" : "red") : h < 66 ? (l < 0.55 ? "brown" : "orange") : h < 105 ? (l < 0.5 ? "brown" : c < 0.06 ? "beige" : "yellow") : h < 165 ? "green" : h < 215 ? "teal" : h < 285 ? "blue" : "purple";
  return c < 0.05 && !["beige", "brown"].includes(hue) ? `grayish ${hue}` : l < 0.32 && !["burgundy", "brown"].includes(hue) ? `dark ${hue}` : hue;
}
