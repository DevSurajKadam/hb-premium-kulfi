// Generates the placeholder brand artwork (SVG) for HB Premium Kulfi.
// Run:  node scripts/generate-artwork.mjs
// These are stand-ins until real product photography is available.
import { writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');
const IMG = join(ROOT, 'images');
const NAVY = '#10121D', GOLD = '#D9AD37', CREAM = '#F5F0E5';

// ── helpers ──────────────────────────────────────────────────────────────────
function rng(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}
const gauss = (r) => {
  let u = 0, v = 0;
  while (!u) u = r();
  while (!v) v = r();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
};
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) =>
  '#' + hex(a).map((c, i) => Math.round(c + (hex(b)[i] - c) * t).toString(16).padStart(2, '0')).join('');
const f = (n) => Number(n).toFixed(1);
const pick = (r, arr) => arr[Math.floor(r() * arr.length)];

const commonDefs = (id) => `
  <filter id="blur4-${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>
  <filter id="blur10-${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter>
  <filter id="blur22-${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="22"/></filter>
  <filter id="noise-${id}" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7"/>
    <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.6 0"/>
    <feComposite operator="in" in2="SourceGraphic"/>
  </filter>
  <radialGradient id="bg-${id}" cx="50%" cy="40%" r="75%">
    <stop offset="0" stop-color="#262a3d"/><stop offset="0.5" stop-color="${NAVY}"/><stop offset="1" stop-color="#06070b"/>
  </radialGradient>
  <radialGradient id="glow-${id}" cx="50%" cy="50%" r="50%">
    <stop offset="0" stop-color="${GOLD}" stop-opacity="0.32"/><stop offset="1" stop-color="${GOLD}" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="gold-${id}" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#F3D27A"/><stop offset="0.5" stop-color="${GOLD}"/><stop offset="1" stop-color="#9C7420"/>
  </linearGradient>
  <linearGradient id="stick-${id}" x1="0" x2="1">
    <stop offset="0" stop-color="#B98E5A"/><stop offset="0.35" stop-color="#E9CF9E"/><stop offset="0.7" stop-color="#D2AE74"/><stop offset="1" stop-color="#9C7444"/>
  </linearGradient>
  <radialGradient id="pista-${id}" cx="40%" cy="35%" r="70%">
    <stop offset="0" stop-color="#D4E78E"/><stop offset="0.55" stop-color="#9DC255"/><stop offset="1" stop-color="#5F8A2E"/>
  </radialGradient>
  <linearGradient id="almondsl-${id}" x1="0" x2="0" y1="0" y2="1">
    <stop offset="0" stop-color="#FBF1DC"/><stop offset="1" stop-color="#E2CB9E"/>
  </linearGradient>`;

function frame(id, w, h, inset = 26) {
  const c = 26, x0 = inset, y0 = inset, x1 = w - inset, y1 = h - inset;
  const corner = (x, y, sx, sy) =>
    `<path d="M${x} ${y + sy * c} L${x} ${y} L${x + sx * c} ${y}" stroke="url(#gold-${id})" stroke-width="3" fill="none"/><circle cx="${x + sx * 10}" cy="${y + sy * 10}" r="2.6" fill="${GOLD}"/>`;
  return `<rect x="${x0 + 10}" y="${y0 + 10}" width="${x1 - x0 - 20}" height="${y1 - y0 - 20}" fill="none" stroke="${GOLD}" stroke-opacity="0.25"/>
  ${corner(x0, y0, 1, 1)}${corner(x1, y0, -1, 1)}${corner(x0, y1, 1, -1)}${corner(x1, y1, -1, -1)}`;
}
function sparkles(r, w, h, n = 24) {
  let s = '';
  for (let i = 0; i < n; i++)
    s += `<circle cx="${f(r() * w)}" cy="${f(r() * h)}" r="${f(0.5 + r() * 1.4)}" fill="${GOLD}" opacity="${(0.12 + r() * 0.4).toFixed(2)}"/>`;
  return s;
}

// ── small toppings (local coords, centred on 0,0) ────────────────────────────
const T = {
  pistaSliver: (id, r) =>
    `<path d="M-9 0 C-6 -4.5 6 -4.5 9 0 C6 3.5 -6 3.5 -9 0Z" fill="url(#pista-${id})"/><path d="M-9 0 C-6 3.5 6 3.5 9 0" stroke="#7B4A63" stroke-width="1.3" fill="none" opacity="${(0.4 + r() * 0.5).toFixed(2)}"/>`,
  pistaChop: (id, r) => {
    const pts = Array.from({ length: 5 }, (_, i) => {
      const a = (i / 5) * Math.PI * 2 + r() * 0.6, d = 3 + r() * 3.5;
      return `${f(Math.cos(a) * d)} ${f(Math.sin(a) * d)}`;
    });
    return `<path d="M${pts.join(' L')}Z" fill="url(#pista-${id})" stroke="#5F8A2E" stroke-width="0.5"/>`;
  },
  almondSliver: () =>
    `<path d="M-11 0 C-7 -4 7 -4 11 0 C7 3 -7 3 -11 0Z" fill="url(#almondsl-${'X'})" /><path d="M-11 0 C-7 -4 7 -4 11 0" stroke="#A86F3E" stroke-width="1.2" fill="none"/>`,
  saffron: (id, r) => {
    const c = pick(r, ['#B3160F', '#C8200F', '#9A0F0A', '#D22C12']);
    const l = 14 + r() * 10, bend = (r() - 0.5) * 12;
    return `<path d="M0 0 Q${f(l / 2)} ${f(bend)} ${f(l)} ${f(bend * 0.3)}" stroke="${c}" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M${f(l)} ${f(bend * 0.3)} l3 -1" stroke="#EE7F22" stroke-width="2.4" stroke-linecap="round"/>`;
  },
  petal: (id, r) =>
    `<path d="M0 0 C-6 -4 -5 -12 0 -13 C5 -12 6 -4 0 0Z" fill="${pick(r, ['#9E1F4A', '#B8295A', '#8A1A40'])}" opacity="0.92"/>`,
  shaving: (id, r) =>
    `<path d="M-8 -2 Q0 -7 8 -2 Q0 1 -8 -2Z" fill="${pick(r, ['#3B2216', '#4A2C1C', '#2C180F'])}"/><path d="M-6 -3 Q0 -6 6 -3" stroke="#7A5038" stroke-width="0.8" fill="none"/>`,
  tutti: (id, r) =>
    `<rect x="-3.2" y="-3.2" width="6.4" height="6.4" rx="1.4" fill="${pick(r, ['#E5383B', '#F4A261', '#7CB518', '#FFD23F', '#F15BB5'])}" opacity="0.95"/><rect x="-2.6" y="-2.6" width="3" height="2" rx="1" fill="#fff" opacity="0.35"/>`,
  fennel: (id, r) =>
    `<ellipse rx="4.5" ry="1.7" fill="#A8B66A"/><path d="M-4 0 H4" stroke="#6E7C3A" stroke-width="0.6"/>`,
  mangoBit: (id, r) =>
    `<rect x="-4" y="-4" width="8" height="8" rx="2" fill="#F5A623"/><rect x="-4" y="-4" width="8" height="3" rx="1.5" fill="#FFD36B" opacity="0.8"/>`,
};

// ── the cone kulfi ───────────────────────────────────────────────────────────
// Local frame: wide base centred at (0,0), tip pointing up to (0,-H), stick down.
function kulfi(id, { cx, cy, scale = 1, rot = 0, body, toppings = [], dust = null, density = 1, seed = 1 }) {
  const r = rng(seed);
  const H = 350, W = 108, t = 42;
  const light = mix(body, '#FFFFFF', 0.45);
  const shade = mix(body, '#5A3A10', 0.35);
  const deep = mix(body, '#2A1A08', 0.55);
  const k = `${id}-${seed}`;
  const bodyPath = `M${-W} -8 C${-W} 8 ${-W * 0.62} 20 0 20 C${W * 0.62} 20 ${W} 8 ${W} -8
    L${t + 3} ${-H + 22} C${t - 2} ${-H - 12} ${-t + 2} ${-H - 12} ${-t - 3} ${-H + 22} Z`;
  const halfAt = (y) => W + (t - W) * (-y / H);

  // dusting of kesar / spice powder concentrated near the tip
  let dustSvg = '';
  if (dust) {
    const n = Math.round(320 * dust.amount);
    for (let i = 0; i < n; i++) {
      const y = -H * dust.at + gauss(r) * 42;
      const x = gauss(r) * halfAt(y) * 0.32 - halfAt(y) * 0.15;
      dustSvg += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(0.5 + r() * 1.9)}" fill="${pick(r, dust.colors)}" opacity="${(0.55 + r() * 0.45).toFixed(2)}"/>`;
    }
  }
  let tops = '';
  const count = Math.round(26 * density);
  for (let i = 0; i < count && toppings.length; i++) {
    const kind = toppings[i % toppings.length];
    const y = -H * (0.12 + Math.pow(r(), 0.8) * 0.78);
    const x = (r() * 2 - 1) * halfAt(y) * 0.78;
    const sc = (0.85 + r() * 0.5).toFixed(2);
    tops += `<g transform="translate(${f(x)} ${f(y)}) rotate(${Math.floor(r() * 360)}) scale(${sc})">${T[kind](id, r).replace('almondsl-X', `almondsl-${id}`)}</g>`;
  }

  return `<g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${scale})">
    <defs>
      <linearGradient id="b-${k}" x1="0" x2="1">
        <stop offset="0" stop-color="${deep}"/><stop offset="0.12" stop-color="${shade}"/>
        <stop offset="0.36" stop-color="${light}"/><stop offset="0.58" stop-color="${body}"/>
        <stop offset="0.86" stop-color="${shade}"/><stop offset="1" stop-color="${deep}"/>
      </linearGradient>
      <linearGradient id="v-${k}" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0" stop-color="#000" stop-opacity="0.28"/><stop offset="0.25" stop-color="#000" stop-opacity="0"/>
        <stop offset="0.85" stop-color="#fff" stop-opacity="0.06"/><stop offset="1" stop-color="#fff" stop-opacity="0.12"/>
      </linearGradient>
      <clipPath id="c-${k}"><path d="${bodyPath}"/></clipPath>
    </defs>
    <!-- stick -->
    <path d="M-12 0 L-12 150 Q0 160 12 150 L12 0 Z" fill="url(#stick-${id})"/>
    <path d="M-5 10 L-5 145 M4 14 L4 148" stroke="#A47D4B" stroke-width="0.8" opacity="0.45"/>
    <rect x="-12" y="6" width="24" height="16" fill="#000" opacity="0.22" filter="url(#blur4-${id})"/>
    <!-- body -->
    <path d="${bodyPath}" fill="url(#b-${k})"/>
    <path d="${bodyPath}" fill="url(#v-${k})"/>
    <path d="${bodyPath}" fill="#000" opacity="0.1" filter="url(#noise-${id})"/>
    <g clip-path="url(#c-${k})">
      <path d="M${-W * 0.42} -14 L${-t * 0.45} ${-H + 34}" stroke="#fff" stroke-width="16" opacity="0.32" stroke-linecap="round" filter="url(#blur10-${id})"/>
      <path d="M${-W * 0.36} -30 L${-t * 0.36} ${-H + 40}" stroke="#fff" stroke-width="3" opacity="0.28" stroke-linecap="round" filter="url(#blur4-${id})"/>
      <path d="M${W * 0.95} -6 L${t + 1} ${-H + 24}" stroke="#fff" stroke-width="5" opacity="0.12" filter="url(#blur4-${id})"/>
      <ellipse cx="0" cy="8" rx="${W}" ry="18" fill="#000" opacity="0.18" filter="url(#blur10-${id})"/>
      ${dustSvg}
    </g>
    ${tops}
  </g>`;
}

const groundDust = (r, cx, cy, n, colors, spread = 60) => {
  let s = '';
  for (let i = 0; i < n; i++)
    s += `<circle cx="${f(cx + gauss(r) * spread)}" cy="${f(cy + gauss(r) * spread * 0.22)}" r="${f(0.6 + r() * 1.8)}" fill="${pick(r, colors)}" opacity="${(0.5 + r() * 0.5).toFixed(2)}"/>`;
  return s;
};
const pistaKernel = (id, x, y, a, s = 1) =>
  `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a)}) scale(${s})"><ellipse rx="15" ry="9" fill="url(#pista-${id})"/><path d="M-13 3 Q0 9 13 3" stroke="#7B4A63" stroke-width="1.6" fill="none" opacity="0.55"/><ellipse cx="-4" cy="-3.5" rx="6" ry="2" fill="#fff" opacity="0.35"/></g>`;
const shadowEllipse = (id, cx, cy, rx, ry, o = 0.55) =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#000" opacity="${o}" filter="url(#blur10-${id})"/>`;

const KESAR_DUST = ['#C8652A', '#B5541F', '#D9822F', '#9E4A1C', '#E09440'];

const flavours = [
  { id: 'kesar-dry-fruit', body: '#F1C94E', toppings: ['pistaSliver', 'almondSliver', 'saffron', 'pistaSliver'], dust: { amount: 1, at: 0.66, colors: KESAR_DUST } },
  { id: 'malai', body: '#F6EBCF', toppings: ['almondSliver', 'pistaSliver'], density: 0.6, dust: { amount: 0.35, at: 0.7, colors: ['#C9A46A', '#B88E52'] } },
  { id: 'pista', body: '#C8D88A', toppings: ['pistaChop', 'pistaChop', 'pistaSliver'], density: 1.4 },
  { id: 'badam', body: '#EBD3A2', toppings: ['almondSliver', 'almondSliver', 'saffron'], density: 1.1 },
  { id: 'mango', body: '#F8B53A', toppings: ['mangoBit', 'pistaSliver'], density: 0.5 },
  { id: 'rose', body: '#F2B3C2', toppings: ['petal', 'pistaSliver', 'petal'], density: 0.9 },
  { id: 'chocolate', body: '#7A4A2E', toppings: ['shaving', 'shaving', 'almondSliver'], density: 1.1 },
  { id: 'paan', body: '#BCD7A2', toppings: ['tutti', 'fennel', 'tutti', 'fennel'], density: 1.4 },
  { id: 'sitaphal', body: '#EFE9D8', toppings: ['fennel'], density: 0.3 },
];

function flavourSvg(fl, i) {
  const id = fl.id, w = 800, h = 800, r = rng(900 + i);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${id.replace(/-/g, ' ')} kulfi">
<defs>${commonDefs(id)}</defs>
<rect width="${w}" height="${h}" fill="url(#bg-${id})"/>
<circle cx="400" cy="380" r="330" fill="url(#glow-${id})"/>
<circle cx="400" cy="380" r="262" fill="none" stroke="${GOLD}" stroke-opacity="0.22"/>
${sparkles(r, w, h)}
${shadowEllipse(id, 420, 690, 150, 18, 0.6)}
${kulfi(id, { cx: 420, cy: 520, rot: 16, scale: 0.95, ...fl, seed: 31 + i })}
${fl.dust ? groundDust(r, 300, 690, 90, fl.dust.colors, 45) : ''}
${fl.id === 'kesar-dry-fruit' || fl.id === 'pista' ? pistaKernel(id, 250, 682, -12) + pistaKernel(id, 310, 700, 18, 0.9) + pistaKernel(id, 540, 696, 6, 0.85) : ''}
${frame(id, w, h)}
</svg>`;
}

// ── ingredient still-lifes ───────────────────────────────────────────────────
function stage(id, w, h, inner, label, light = false) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${label}">
<defs>${commonDefs(id)}
  <radialGradient id="spot-${id}" cx="50%" cy="45%" r="65%">
    <stop offset="0" stop-color="${light ? '#FFF8EA' : '#2b2f44'}"/><stop offset="0.6" stop-color="${light ? '#EFE5D0' : '#141726'}"/><stop offset="1" stop-color="${light ? '#D9CBAE' : '#07080c'}"/>
  </radialGradient>
  <linearGradient id="table-${id}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="${light ? 0.12 : 0.45}"/>
  </linearGradient>
</defs>
<rect width="${w}" height="${h}" fill="url(#spot-${id})"/>
<rect width="${w}" height="${h}" fill="#000" opacity="0.06" filter="url(#noise-${id})"/>
<rect y="${h * 0.55}" width="${w}" height="${h * 0.45}" fill="url(#table-${id})"/>
${inner}
</svg>`;
}

function saffronStrand(r, x, y, scale = 1) {
  const a = r() * Math.PI * 2, l = (26 + r() * 26) * scale;
  const x2 = x + Math.cos(a) * l, y2 = y + Math.sin(a) * l * 0.6;
  const mx = (x + x2) / 2 + (r() - 0.5) * 18 * scale, my = (y + y2) / 2 + (r() - 0.5) * 14 * scale;
  const c = pick(r, ['#A3120C', '#B9180E', '#8C0D08', '#C92410', '#7A0A06']);
  return `<path d="M${f(x)} ${f(y)} Q${f(mx)} ${f(my)} ${f(x2)} ${f(y2)}" stroke="${c}" stroke-width="${f(2.2 * scale)}" fill="none" stroke-linecap="round"/>
  <path d="M${f(x2)} ${f(y2)} l${f(Math.cos(a) * 5 * scale)} ${f(Math.sin(a) * 3 * scale)}" stroke="#E8741E" stroke-width="${f(3.4 * scale)}" stroke-linecap="round"/>`;
}
function saffronPile(id, r, cx, cy, n, spread, scale = 1) {
  let s = shadowEllipse(id, cx, cy + spread * 0.35, spread * 1.3, spread * 0.3, 0.6);
  const strands = [];
  for (let i = 0; i < n; i++) {
    const d = Math.abs(gauss(r)) * spread * 0.55;
    const a = r() * Math.PI * 2;
    const x = cx + Math.cos(a) * d * 1.4;
    const y = cy + Math.sin(a) * d * 0.45 - (spread * 0.5 - d * 0.8) * 0.6;
    strands.push([y, saffronStrand(r, x, y, scale)]);
  }
  for (let i = 0; i < n / 8; i++) strands.push([cy + spread * 0.4, saffronStrand(r, cx + gauss(r) * spread * 2, cy + spread * 0.3 + gauss(r) * 12, scale)]);
  strands.sort((a, b) => a[0] - b[0]);
  return s + strands.map((x) => x[1]).join('');
}

function pistachioInShell(id, r, x, y, a, s = 1) {
  const R = 38, rr = 25, g = 6 + r() * 6;
  const flip = r() < 0.5 ? -1 : 1;
  // Closed shell with a natural split along the seam revealing the green kernel.
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a)}) scale(${f(s * flip)} ${f(s)})">
    ${shadowEllipse(id, 4, rr * 0.75, R * 0.95, 9, 0.55)}
    <ellipse rx="${R}" ry="${rr}" fill="url(#shell-${id})"/>
    <ellipse rx="${R}" ry="${rr}" fill="#7A5C2E" opacity="0.18" filter="url(#noise-${id})"/>
    <path d="M${-R * 0.25} 1 C${R * 0.15} ${-g} ${R * 0.65} ${-g} ${R * 0.98} 0 C${R * 0.65} ${g} ${R * 0.15} ${g} ${-R * 0.25} 1Z" fill="#6E3B5A"/>
    <path d="M${-R * 0.18} 1 C${R * 0.18} ${-g * 0.7} ${R * 0.62} ${-g * 0.7} ${R * 0.92} 0 C${R * 0.62} ${g * 0.7} ${R * 0.18} ${g * 0.7} ${-R * 0.18} 1Z" fill="url(#pista-${id})"/>
    <path d="M${-R * 0.98} 1 L${-R * 0.25} 1" stroke="#8A6B3C" stroke-width="1.4" opacity="0.7"/>
    <path d="M${-R * 0.7} ${-rr * 0.5} Q${-R * 0.3} ${-rr * 0.95} ${R * 0.25} ${-rr * 0.8}" stroke="#fff" stroke-width="4" opacity="0.4" fill="none" stroke-linecap="round" filter="url(#blur4-${id})"/>
    <path d="M${-R * 0.6} ${rr * 0.55} Q0 ${rr * 0.95} ${R * 0.6} ${rr * 0.55}" stroke="#8A6B3C" stroke-width="3" opacity="0.25" fill="none" filter="url(#blur4-${id})"/>
  </g>`;
}
const shellDefs = (id) => `<radialGradient id="shell-${id}" cx="40%" cy="35%" r="75%"><stop offset="0" stop-color="#F3E7CC"/><stop offset="0.6" stop-color="#D9C39A"/><stop offset="1" stop-color="#A88D5F"/></radialGradient>`;

function almond(id, r, x, y, a, s = 1) {
  const L = 44, w = 25;
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a)}) scale(${f(s)})">
    ${shadowEllipse(id, 6, 10, w * 1.2, L * 0.85, 0.5)}
    <path d="M0 ${-L} C${w * 1.15} ${-L * 0.3} ${w * 0.95} ${L} 0 ${L} C${-w * 0.95} ${L} ${-w * 1.15} ${-L * 0.3} 0 ${-L}Z" fill="url(#almond-${id})"/>
    <path d="M0 ${-L} C${w * 1.15} ${-L * 0.3} ${w * 0.95} ${L} 0 ${L} C${-w * 0.95} ${L} ${-w * 1.15} ${-L * 0.3} 0 ${-L}Z" fill="#000" opacity="0.28" filter="url(#noise-${id})"/>
    ${[-10, -3, 4, 11].map((dx) => `<path d="M${dx * 0.3} ${-L * 0.8} Q${dx * 1.3} 0 ${dx * 0.7} ${L * 0.85}" stroke="#5A2E12" stroke-width="1.2" opacity="0.35" fill="none"/>`).join('')}
    <path d="M${-w * 0.45} ${-L * 0.35} Q${-w * 0.6} 0 ${-w * 0.4} ${L * 0.4}" stroke="#fff" stroke-width="5" opacity="0.18" fill="none" stroke-linecap="round" filter="url(#blur4-${id})"/>
  </g>`;
}
const almondDefs = (id) => `<radialGradient id="almond-${id}" cx="38%" cy="35%" r="75%"><stop offset="0" stop-color="#C98A50"/><stop offset="0.55" stop-color="#9A5A2C"/><stop offset="1" stop-color="#5E3216"/></radialGradient>`;

function cashew(id, r, x, y, a, s = 1) {
  const p = 'M-26 -14 C-36 16 -6 38 26 22 C34 17 31 6 22 8 C6 14 -8 6 -9 -10 C-10 -22 -22 -24 -26 -14Z';
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a)}) scale(${f(s)})">
    ${shadowEllipse(id, 4, 18, 34, 12, 0.5)}
    <path d="${p}" fill="url(#cashew-${id})"/>
    <path d="${p}" fill="#000" opacity="0.08" filter="url(#noise-${id})"/>
    <path d="M-24 -6 C-26 12 -8 26 12 24" stroke="#fff" stroke-width="5" opacity="0.4" fill="none" stroke-linecap="round" filter="url(#blur4-${id})"/>
    <path d="M-12 0 C-8 14 6 18 20 14" stroke="#B08A50" stroke-width="1" opacity="0.4" fill="none"/>
  </g>`;
}
const cashewDefs = (id) => `<radialGradient id="cashew-${id}" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#FBF0D8"/><stop offset="0.6" stop-color="#EBD3A3"/><stop offset="1" stop-color="#C09A5E"/></radialGradient>`;

function cardamom(id, r, x, y, a, s = 1) {
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a)}) scale(${f(s)})">
    ${shadowEllipse(id, 4, 12, 36, 10, 0.5)}
    <path d="M-30 0 C-30 -26 26 -24 32 0 C26 24 -30 26 -30 0Z" fill="url(#cardamom-${id})"/>
    <path d="M-30 0 C-30 -26 26 -24 32 0 C26 24 -30 26 -30 0Z" fill="#000" opacity="0.15" filter="url(#noise-${id})"/>
    <path d="M-28 -8 C-10 -18 14 -17 30 -4 M-29 0 C-10 -2 12 -2 32 0 M-28 8 C-10 18 14 17 30 4" stroke="#45601F" stroke-width="1.4" opacity="0.45" fill="none"/>
    <path d="M-20 -12 C-6 -18 10 -17 20 -12" stroke="#fff" stroke-width="4" opacity="0.3" fill="none" stroke-linecap="round" filter="url(#blur4-${id})"/>
    <path d="M-30 0 l-7 -1" stroke="#6B7E3C" stroke-width="2" stroke-linecap="round"/>
  </g>`;
}
const cardamomDefs = (id) => `<radialGradient id="cardamom-${id}" cx="40%" cy="30%" r="80%"><stop offset="0" stop-color="#B9CF85"/><stop offset="0.6" stop-color="#86A24F"/><stop offset="1" stop-color="#4F6A28"/></radialGradient>`;

function scatter(r, n, cx, cy, sx, sy) {
  return Array.from({ length: n }, () => [cx + gauss(r) * sx, cy + gauss(r) * sy, r() * 360, 0.85 + r() * 0.3]).sort((a, b) => a[1] - b[1]);
}

function kulhad(id, cx, cy) {
  return `<defs>
    <linearGradient id="clay-${id}" x1="0" x2="1"><stop offset="0" stop-color="#6A3418"/><stop offset="0.35" stop-color="#B8693A"/><stop offset="0.6" stop-color="#9C5228"/><stop offset="1" stop-color="#5A2B12"/></linearGradient>
    <radialGradient id="milk-${id}" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="#FFFDF7"/><stop offset="0.7" stop-color="#F6EEDC"/><stop offset="1" stop-color="#E2D3B4"/></radialGradient>
  </defs>
  <g transform="translate(${cx} ${cy})">
    ${shadowEllipse(id, 10, 118, 120, 20, 0.65)}
    <path d="M-100 -80 L100 -80 L78 105 Q0 122 -78 105 Z" fill="url(#clay-${id})"/>
    <path d="M-100 -80 L100 -80 L78 105 Q0 122 -78 105 Z" fill="#000" opacity="0.25" filter="url(#noise-${id})"/>
    <path d="M-92 -40 Q0 -28 92 -40" stroke="#4E2410" stroke-width="2" opacity="0.4" fill="none"/>
    <path d="M-62 -60 L-50 96" stroke="#E6A06A" stroke-width="10" opacity="0.25" stroke-linecap="round" filter="url(#blur4-${id})"/>
    <ellipse cx="0" cy="-80" rx="100" ry="24" fill="#7A3C1C"/>
    <ellipse cx="0" cy="-78" rx="90" ry="19" fill="url(#milk-${id})"/>
    <path d="M58 -66 C62 -40 54 -30 60 -14 C64 -4 72 -6 70 -18 C68 -34 74 -50 72 -64Z" fill="#F7F0E0"/>
    <ellipse cx="-25" cy="-82" rx="30" ry="5" fill="#fff" opacity="0.7"/>
  </g>`;
}

function ingredientImages() {
  const out = {};
  // Milk – kulhad of milk
  {
    const id = 'ing-milk', r = rng(11);
    out['milk'] = stage(id, 600, 600, `<g transform="translate(300 330) scale(1.35) translate(-300 -330)">${kulhad(id, 300, 320)}
      ${saffronStrand(r, 265, 238, 0.7)}${saffronStrand(r, 305, 236, 0.7)}${saffronStrand(r, 285, 246, 0.7)}</g>`, 'A clay kulhad filled with milk');
  }
  // Saffron
  {
    const id = 'ing-saffron', r = rng(12);
    out['saffron'] = stage(id, 600, 600, saffronPile(id, r, 300, 340, 520, 150, 1.25), 'Saffron (kesar) strands');
  }
  // Pistachios
  {
    const id = 'ing-pistachio', r = rng(13);
    const items = scatter(r, 14, 300, 320, 100, 45).map(([x, y, a, s]) => pistachioInShell(id, r, x, y, a, s * 1.75)).join('');
    out['pistachio'] = stage(id, 600, 600, `<defs>${shellDefs(id)}</defs>${items}${pistaKernel(id, 130, 480, 20, 2)}${pistaKernel(id, 470, 490, -30, 1.9)}`, 'Pistachios in their shells');
  }
  // Almonds
  {
    const id = 'ing-almond', r = rng(14);
    const items = scatter(r, 13, 300, 320, 100, 45).map(([x, y, a, s]) => almond(id, r, x, y, a, s * 1.7)).join('');
    out['almond'] = stage(id, 600, 600, `<defs>${almondDefs(id)}</defs>${items}`, 'Whole almonds');
  }
  // Cashews
  {
    const id = 'ing-cashew', r = rng(15);
    const items = scatter(r, 13, 300, 320, 100, 45).map(([x, y, a, s]) => cashew(id, r, x, y, a, s * 2)).join('');
    out['cashew'] = stage(id, 600, 600, `<defs>${cashewDefs(id)}</defs>${items}`, 'Whole cashews');
  }
  // Cardamom
  {
    const id = 'ing-cardamom', r = rng(16);
    const items = scatter(r, 15, 300, 320, 100, 45).map(([x, y, a, s]) => cardamom(id, r, x, y, a, s * 1.7)).join('');
    out['cardamom'] = stage(id, 600, 600, `<defs>${cardamomDefs(id)}</defs>${items}`, 'Green cardamom pods');
  }
  return out;
}

// ── hero ─────────────────────────────────────────────────────────────────────
function heroSvg() {
  const id = 'hero', w = 1000, h = 1100, r = rng(42);
  const [kesar, malai, pista] = [flavours[0], flavours[1], flavours[2]];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="HB Premium Kulfi – Kesar Dry Fruit, Pista and Malai">
<defs>${commonDefs(id)}</defs>
<circle cx="500" cy="520" r="470" fill="url(#glow-${id})"/>
<circle cx="500" cy="520" r="390" fill="none" stroke="${GOLD}" stroke-opacity="0.32" stroke-width="1.5"/>
<circle cx="500" cy="520" r="410" fill="none" stroke="${GOLD}" stroke-opacity="0.14" stroke-width="8" stroke-dasharray="2 14"/>
${sparkles(r, w, h, 36)}
${shadowEllipse(id, 500, 905, 330, 30, 0.7)}
${kulfi(id, { cx: 320, cy: 760, rot: -20, scale: 0.92, ...pista, seed: 11 })}
${kulfi(id, { cx: 690, cy: 760, rot: 20, scale: 0.92, ...malai, seed: 23 })}
${kulfi(id, { cx: 505, cy: 730, rot: 2, scale: 1.12, ...kesar, seed: 5 })}
${groundDust(r, 330, 935, 160, KESAR_DUST, 70)}
${groundDust(r, 690, 945, 90, KESAR_DUST, 50)}
${pistaKernel(id, 260, 935, -14, 1.4)}${pistaKernel(id, 410, 960, 16, 1.3)}${pistaKernel(id, 600, 950, -8, 1.35)}${pistaKernel(id, 750, 930, 24, 1.2)}
${[...Array(8)].map(() => saffronStrand(r, 220 + r() * 560, 925 + r() * 50, 1)).join('')}
</svg>`;
}

// ── gallery ──────────────────────────────────────────────────────────────────
function packagingSvg() {
  const id = 'pack', w = 900, h = 1100, r = rng(9);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="HB Premium Kulfi Kesar Dry Fruit packaging">
<defs>${commonDefs(id)}<linearGradient id="box" x1="0" x2="1"><stop offset="0" stop-color="#090a11"/><stop offset="0.5" stop-color="#1b1e2d"/><stop offset="1" stop-color="#090a11"/></linearGradient></defs>
<rect width="${w}" height="${h}" fill="${CREAM}"/>
<rect width="${w}" height="${h}" fill="#8A542C" opacity="0.08" filter="url(#noise-${id})"/>
${shadowEllipse(id, 470, 1010, 320, 30, 0.35)}
<rect x="160" y="110" width="580" height="890" rx="18" fill="url(#box)"/>
<rect x="184" y="134" width="532" height="842" rx="10" fill="none" stroke="url(#gold-${id})" stroke-width="3"/>
<rect x="198" y="148" width="504" height="814" rx="6" fill="none" stroke="${GOLD}" stroke-opacity="0.4"/>
<g transform="translate(450 240)"><circle r="56" fill="${NAVY}" stroke="url(#gold-${id})" stroke-width="3"/><text y="14" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="40" fill="url(#gold-${id})">HB</text></g>
<text x="450" y="345" text-anchor="middle" font-family="Georgia, serif" font-size="30" letter-spacing="8" fill="${GOLD}">PREMIUM KULFI</text>
<path d="M300 370 H600" stroke="${GOLD}" stroke-opacity="0.6"/>
<circle cx="450" cy="600" r="200" fill="url(#glow-${id})"/>
${kulfi(id, { cx: 470, cy: 700, rot: 18, scale: 0.78, ...flavours[0], seed: 3 })}
${groundDust(r, 370, 800, 60, KESAR_DUST, 30)}${pistaKernel(id, 330, 795, -10, 1)}${pistaKernel(id, 560, 800, 14, 0.9)}
<text x="450" y="880" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="48" fill="url(#gold-${id})">Kesar Dry Fruit</text>
<text x="450" y="925" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="16" letter-spacing="6" fill="${CREAM}" opacity="0.7">KULFI</text>
</svg>`;
}

function trioSvg() {
  const id = 'trio', w = 900, h = 700, r = rng(77);
  const [mango, rose, choc] = [flavours[4], flavours[5], flavours[6]];
  return stage(id, w, h, `
    ${shadowEllipse(id, 450, 610, 300, 24, 0.35)}
    ${kulfi(id, { cx: 260, cy: 520, rot: -18, scale: 0.68, ...mango, seed: 1 })}
    ${kulfi(id, { cx: 640, cy: 520, rot: 18, scale: 0.68, ...choc, seed: 4 })}
    ${kulfi(id, { cx: 450, cy: 500, rot: 0, scale: 0.74, ...rose, seed: 2 })}
    ${pistaKernel(id, 330, 620, -10, 1.1)}${pistaKernel(id, 560, 625, 20, 1)}`, 'Mango, Rose and Chocolate kulfi', true);
}

function matkaSvg() {
  const id = 'matka', w = 900, h = 900, r = rng(51);
  let toppings = '';
  for (let i = 0; i < 40; i++) {
    const a = r() * Math.PI * 2, d = Math.sqrt(r());
    const x = 450 + Math.cos(a) * d * 165, y = 392 + Math.sin(a) * d * 32;
    toppings += `<g transform="translate(${f(x)} ${f(y)}) rotate(${Math.floor(r() * 360)}) scale(1.2)">${(r() < 0.5 ? T.pistaSliver : r() < 0.6 ? T.saffron : T.almondSliver)(id, r).replace('almondsl-X', `almondsl-${id}`)}</g>`;
  }
  return stage(id, w, h, `<defs>
    <linearGradient id="clay2-${id}" x1="0" x2="1"><stop offset="0" stop-color="#5E2E14"/><stop offset="0.38" stop-color="#B56A3A"/><stop offset="0.62" stop-color="#93512A"/><stop offset="1" stop-color="#4E2510"/></linearGradient>
    <radialGradient id="kcream-${id}" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="#FBE3A6"/><stop offset="1" stop-color="#E3B55C"/></radialGradient></defs>
    ${shadowEllipse(id, 460, 770, 260, 30, 0.7)}
    <path d="M230 400 C210 570 300 750 450 760 C600 750 690 570 670 400 Z" fill="url(#clay2-${id})"/>
    <path d="M230 400 C210 570 300 750 450 760 C600 750 690 570 670 400 Z" fill="#000" opacity="0.25" filter="url(#noise-${id})"/>
    <path d="M300 430 C290 560 330 680 400 730" stroke="#E6A06A" stroke-width="14" opacity="0.22" fill="none" stroke-linecap="round" filter="url(#blur10-${id})"/>
    <path d="M240 480 Q450 520 660 480" stroke="#4A220D" stroke-width="3" opacity="0.35" fill="none"/>
    <ellipse cx="450" cy="400" rx="222" ry="52" fill="#5A2A10"/>
    <ellipse cx="450" cy="394" rx="204" ry="42" fill="url(#kcream-${id})"/>
    <g clip-path="none">${groundDust(r, 450, 392, 160, KESAR_DUST, 60)}</g>
    ${toppings}
    ${frame(id, w, h)}`, 'Kulfi set in a traditional clay matka');
}

function saffronWide() {
  const id = 'g-saffron', r = rng(3);
  return stage(id, 900, 700, saffronPile(id, r, 450, 400, 620, 170, 1.2), 'Close-up of saffron strands');
}
function pistachioWide() {
  const id = 'g-pistachio', r = rng(4);
  const items = scatter(r, 22, 450, 370, 200, 80).map(([x, y, a, s]) => pistachioInShell(id, r, x, y, a, s * 1.8)).join('');
  return stage(id, 900, 700, `<defs>${shellDefs(id)}</defs>${items}${pistaKernel(id, 170, 560, 20, 1.8)}${pistaKernel(id, 720, 575, -25, 1.7)}${pistaKernel(id, 600, 610, 10, 1.6)}`, 'Pistachios close-up');
}
function dryFruitsWide() {
  const id = 'g-dry', r = rng(6);
  const items = scatter(r, 30, 450, 370, 210, 85).map(([x, y, a, s], i) =>
    i % 3 === 0 ? almond(id, r, x, y, a, s * 1.6) : i % 3 === 1 ? cashew(id, r, x, y, a, s * 1.9) : pistachioInShell(id, r, x, y, a, s * 1.6)).join('');
  return stage(id, 900, 700, `<defs>${almondDefs(id)}${cashewDefs(id)}${shellDefs(id)}</defs>${items}`, 'Almonds, cashews and pistachios');
}

function ogSvg() {
  const id = 'og', w = 1200, h = 630, r = rng(5);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
<defs>${commonDefs(id)}</defs>
<rect width="${w}" height="${h}" fill="url(#bg-${id})"/>
${sparkles(r, w, h, 40)}
<circle cx="900" cy="315" r="280" fill="url(#glow-${id})"/>
${shadowEllipse(id, 910, 560, 130, 14, 0.6)}
${kulfi(id, { cx: 910, cy: 430, rot: 16, scale: 0.72, ...flavours[0], seed: 9 })}
${groundDust(r, 820, 560, 70, KESAR_DUST, 40)}${pistaKernel(id, 790, 556, -12)}${pistaKernel(id, 1010, 562, 14, 0.9)}
<text x="90" y="200" font-family="Georgia, serif" font-size="30" letter-spacing="10" fill="${GOLD}">HB PREMIUM KULFI</text>
<text x="90" y="300" font-family="Georgia, serif" font-size="68" fill="${CREAM}">A Taste of Tradition,</text>
<text x="90" y="385" font-family="Georgia, serif" font-style="italic" font-size="68" fill="${GOLD}">Crafted Naturally.</text>
<path d="M90 430 H360" stroke="${GOLD}" stroke-width="2"/>
${frame(id, w, h, 22)}
</svg>`;
}

// ── write files ──────────────────────────────────────────────────────────────
for (const d of ['flavours', 'gallery', 'ingredients']) mkdirSync(join(IMG, d), { recursive: true });
flavours.forEach((fl, i) => writeFileSync(join(IMG, 'flavours', `${fl.id}.svg`), flavourSvg(fl, i)));
Object.entries(ingredientImages()).forEach(([k, v]) => writeFileSync(join(IMG, 'ingredients', `${k}.svg`), v));
writeFileSync(join(IMG, 'hero-kulfi.svg'), heroSvg());
writeFileSync(join(IMG, 'gallery', 'kesar-packaging.svg'), packagingSvg());
writeFileSync(join(IMG, 'gallery', 'matka-kulfi.svg'), matkaSvg());
writeFileSync(join(IMG, 'gallery', 'kulfi-trio.svg'), trioSvg());
writeFileSync(join(IMG, 'gallery', 'saffron.svg'), saffronWide());
writeFileSync(join(IMG, 'gallery', 'pistachios.svg'), pistachioWide());
writeFileSync(join(IMG, 'gallery', 'dry-fruits.svg'), dryFruitsWide());
if (process.argv.includes('--og')) writeFileSync(process.argv[process.argv.indexOf('--og') + 1], ogSvg());
console.log('Artwork generated in public/images');
