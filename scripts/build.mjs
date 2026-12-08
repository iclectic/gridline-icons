// Build: src/icons.mjs → dist/svg/{line,solid,duotone}/*.svg, dist/icons.json,
// dist/react/index.mjs, and the preview page site/index.html.
import { mkdirSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { icons as baseIcons, badges, categories as baseCats } from '../src/icons.mjs';
import { currencyIcons } from '../src/currencies.mjs';
const currency = currencyIcons();
const sources = [...baseIcons, ...currency.icons];
const categories = [...baseCats, 'Currency'];

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const STYLES = ['line', 'solid', 'duotone'];
const ROOT_ATTRS = 'xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';

const problems = [];
const warn = (name, msg) => problems.push(`${name}: ${msg}`);

// ---------- resolve derived icons ----------
const byName = new Map();
for (const ic of sources) {
  if (byName.has(ic.name)) warn(ic.name, 'duplicate name');
  byName.set(ic.name, ic);
}
function resolve(ic) {
  if (!ic.from) return { ...ic, b: ic.b || [], c: ic.c || [], s: ic.s || [], transform: '' };
  const src = byName.get(ic.from);
  if (!src) { warn(ic.name, `from "${ic.from}" not found`); return null; }
  const t = [];
  if (ic.rot) t.push(`rotate(${ic.rot} 12 12)`);
  if (ic.flipX) t.push('matrix(-1 0 0 1 24 0)');
  if (ic.flipY) t.push('matrix(1 0 0 -1 0 24)');
  return { ...src, ...ic, b: src.b || [], c: src.c || [], s: src.s || [], transform: t.join(' '), badge: ic.badge, off: ic.off };
}

// ---------- geometry checks ----------
const NUM = /-?(?:\d*\.\d+|\d+\.?)(?:e[-+]?\d+)?/gi;
function pathPoints(d) {
  const pts = [];
  const toks = d.match(/[a-zA-Z]|-?(?:\d*\.\d+|\d+\.?)(?:e[-+]?\d+)?/g) || [];
  let i = 0, cmd = '', x = 0, y = 0, sx = 0, sy = 0;
  const num = () => parseFloat(toks[i++]);
  const counts = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 };
  while (i < toks.length) {
    if (/[a-zA-Z]/.test(toks[i])) cmd = toks[i++];
    const up = cmd.toUpperCase(), rel = cmd !== up;
    if (up === 'Z') { x = sx; y = sy; continue; }
    const a = [];
    for (let k = 0; k < counts[up]; k++) a.push(num());
    if (a.some(Number.isNaN)) throw new Error(`bad path data near token ${i}: ${d}`);
    if (up === 'H') x = rel ? x + a[0] : a[0];
    else if (up === 'V') y = rel ? y + a[0] : a[0];
    else { const ex = a[a.length - 2], ey = a[a.length - 1]; x = rel ? x + ex : ex; y = rel ? y + ey : ey; }
    if (up === 'M') { sx = x; sy = y; cmd = rel ? 'l' : 'L'; }
    pts.push([x, y]);
  }
  return pts;
}
function extent(el) {
  const attr = k => { const m = el.match(new RegExp(`\\b${k}="([^"]+)"`)); return m ? parseFloat(m[1]) : 0; };
  if (el.startsWith('<path')) return pathPoints(el.match(/d="([^"]+)"/)[1]);
  if (el.startsWith('<circle')) { const cx = attr('cx'), cy = attr('cy'), r = attr('r'); return [[cx - r, cy - r], [cx + r, cy + r]]; }
  if (el.startsWith('<ellipse')) { const cx = attr('cx'), cy = attr('cy'), rx = attr('rx'), ry = attr('ry'); return [[cx - rx, cy - ry], [cx + rx, cy + ry]]; }
  if (el.startsWith('<rect')) { const x = attr('x'), y = attr('y'); return [[x, y], [x + attr('width'), y + attr('height')]]; }
  return [];
}
function check(ic) {
  const all = [...ic.b, ...ic.c, ...ic.s];
  if (!all.length) warn(ic.name, 'no elements');
  for (const el of all) {
    if (!/^<(path|circle|rect|ellipse)\b[^>]*\/>$/.test(el)) warn(ic.name, `unsupported element ${el}`);
    for (const [px, py] of extent(el)) {
      // stroke is 2px, so geometry must stay 1px inside the 24px box
      if (px < 0.99 || px > 23.01 || py < 0.99 || py > 23.01) { warn(ic.name, `point ${px.toFixed(2)},${py.toFixed(2)} outside safe area`); break; }
    }
  }
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(ic.name)) warn(ic.name, 'name must be kebab-case');
  if (!categories.includes(ic.cat)) warn(ic.name, `unknown category ${ic.cat}`);
}

// ---------- rendering ----------
const withAttrs = (el, attrs) => el.replace(/\/>$/, ` ${attrs}/>`);
function mask(id, items) {
  return `<mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" fill="none" stroke="#000"><rect width="24" height="24" fill="#fff" stroke="none"/>${items.join('')}</mask>`;
}
// Returns the inner markup of the <svg> (defs + drawing).
function render(ic, style, variant) {
  const id = `gl-${variant ? variant.name : ic.name}-${style}`;
  const knock = [];
  let body;
  if (style === 'line') body = [...ic.b, ...ic.c, ...ic.s];
  else if (style === 'duotone') body = [...ic.b.map(e => withAttrs(e, 'fill="currentColor" fill-opacity=".25" stroke="none"')), ...ic.b, ...ic.c, ...ic.s];
  else { body = [...ic.b.map(e => withAttrs(e, 'fill="currentColor"')), ...ic.s]; knock.push(...ic.c); }

  const defs = [], after = [];
  if (variant?.kind === 'badge') {
    knock.push(`<circle cx="18" cy="18" r="${style === 'solid' ? 6.25 : 5.5}" fill="#000" stroke="none"/>`);
    const glyph = `<path d="${badges[variant.badge]}"/>`;
    if (style === 'solid') {
      defs.push(mask(`${id}-g`, [glyph]));
      after.push(`<circle cx="18" cy="18" r="5" fill="currentColor" stroke="none" mask="url(#${id}-g)"/>`);
    } else after.push(glyph);
  }
  if (variant?.kind === 'off') {
    knock.push('<path d="M3 3l18 18" stroke-width="6"/>');
    after.push('<path d="M3 3l18 18"/>');
  }
  if (knock.length) defs.unshift(mask(id, knock));
  let draw = knock.length ? `<g mask="url(#${id})">${body.join('')}</g>` : body.join('');
  draw += after.join('');
  const inner = (defs.length ? `<defs>${defs.join('')}</defs>` : '') + draw;
  return ic.transform ? `<g transform="${ic.transform}">${inner}</g>` : inner;
}

// ---------- build ----------
rmSync(dist, { recursive: true, force: true });
for (const s of STYLES) mkdirSync(join(dist, 'svg', s), { recursive: true });
mkdirSync(join(dist, 'react'), { recursive: true });

const out = []; // { name, category, tags, base, kind, svg: {style: inner} }
let baseCount = 0;
for (const src of sources) {
  const ic = resolve(src);
  if (!ic) continue;
  check(ic);
  baseCount++;
  const styles = ic.b.length ? STYLES : ['line']; // no body → solid/duotone would be identical to line
  const variants = [null];
  if (ic.badge) for (const k of Object.keys(badges)) variants.push({ name: `${ic.name}-${k}`, kind: 'badge', badge: k });
  if (ic.off) variants.push({ name: `${ic.name}-off`, kind: 'off' });
  for (const v of variants) {
    const name = v ? v.name : ic.name;
    if (v && byName.has(name)) continue; // a hand-drawn icon already covers it (e.g. shield-check)
    const entry = { name, category: ic.cat, tags: ic.tags || [], base: v ? ic.name : null, kind: v ? v.kind : 'base', svg: {} };
    for (const s of styles) {
      entry.svg[s] = render(ic, s, v);
      writeFileSync(join(dist, 'svg', s, `${name}.svg`), `<svg ${ROOT_ATTRS}>${entry.svg[s]}</svg>\n`);
    }
    out.push(entry);
  }
}

const files = out.reduce((a, e) => a + Object.keys(e.svg).length, 0);
const stats = {
  base: baseCount,
  variants: out.length - baseCount,
  names: out.length,
  files,
  styles: STYLES.length,
  categories: new Set(out.map(e => e.category)).size,
};

// metadata
writeFileSync(join(dist, 'icons.json'), JSON.stringify(out.map(({ svg, ...m }) => ({ ...m, styles: Object.keys(svg) })), null, 1));

writeFileSync(join(dist, 'currencies.json'), JSON.stringify(currency.index, null, 1));

// React components
const pascal = s => s.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join('');
const suffix = { line: '', solid: 'Solid', duotone: 'Duotone' };
let js = `import { createElement as h, forwardRef, useId } from 'react';
const mk = (inner, displayName) => {
  const Icon = forwardRef(function Icon({ size = 24, strokeWidth = 2, color = 'currentColor', ...props }, ref) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
    return h('svg', { ref, xmlns: 'http://www.w3.org/2000/svg', width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', color, strokeWidth, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': props['aria-label'] ? undefined : true, ...props, dangerouslySetInnerHTML: { __html: inner.replace(/gl-/g, 'gl' + uid + '-') } });
  });
  Icon.displayName = displayName;
  return Icon;
};
`;
let dts = `import type { ForwardRefExoticComponent, RefAttributes, SVGProps } from 'react';
export interface IconProps extends SVGProps<SVGSVGElement> { size?: number | string; strokeWidth?: number | string; color?: string }
type Icon = ForwardRefExoticComponent<IconProps & RefAttributes<SVGSVGElement>>;
`;
for (const e of out) for (const [s, inner] of Object.entries(e.svg)) {
  const comp = pascal(e.name) + suffix[s] + 'Icon';
  js += `export const ${comp} = mk(${JSON.stringify(inner)}, '${comp}');\n`;
  dts += `export declare const ${comp}: Icon;\n`;
}
writeFileSync(join(dist, 'react', 'index.mjs'), js);
writeFileSync(join(dist, 'react', 'index.d.ts'), dts);

// Preview page: compact data embedded into the template
const data = out.map(e => [e.name, categories.indexOf(e.category), e.tags.join(', '), e.base || '', e.svg.line, e.svg.solid || '', e.svg.duotone || '']);
const page = readFileSync(join(root, 'site', 'template.html'), 'utf8')
  .replace('/*__DATA__*/[]', JSON.stringify(data).replace(/</g, '\\u003c'))
  .replace('/*__CATS__*/[]', JSON.stringify(categories))
  .replace('/*__STATS__*/{}', JSON.stringify(stats));
writeFileSync(join(root, 'site', 'index.html'), page);

console.log(stats);
if (problems.length) { console.log(`\n${problems.length} problem(s):\n` + problems.join('\n')); process.exitCode = 1; }
else console.log('All checks passed.');
