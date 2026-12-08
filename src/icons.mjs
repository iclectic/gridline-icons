// Gridline Icons: base icon sources.
//
// Every icon is drawn on a 24×24 grid with a 2px stroke, round caps and joins.
// Elements are split by role so the build can make every style from one drawing:
//   b  body   closed shapes. Line: outlined. Duotone: tinted fill + outline. Solid: filled.
//   c  cut    inner details. Line/Duotone: stroked. Solid: knocked out of the body.
//   s  stroke open lines that are always stroked (handles, rays, arrows).
// Flags:
//   badge: true  → also gets -plus, -minus, -check, -x, -alert variants
//   off:   true  → also gets an -off variant (slash with a gap)
//   from / rot / flipX → a copy of another icon, rotated or mirrored

const n = v => +v.toFixed(2);
const P = d => `<path d="${d}"/>`;
const C = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}"/>`;
const R = (x, y, w, h, rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ''}/>`;
const E = (cx, cy, rx, ry) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>`;
const pt = (cx, cy, r, deg) => {
  const a = (deg * Math.PI) / 180;
  return [n(cx + r * Math.cos(a)), n(cy + r * Math.sin(a))];
};

// ---- generated shapes ----
function polygon(cx, cy, r, sides, start = -90) {
  const pts = [];
  for (let i = 0; i < sides; i++) pts.push(pt(cx, cy, r, start + (360 / sides) * i));
  return 'M' + pts.map(p => p.join(' ')).join('L') + 'z';
}
function star(cx, cy, R1, R2, points = 5) {
  const pts = [];
  for (let i = 0; i < points * 2; i++) pts.push(pt(cx, cy, i % 2 ? R2 : R1, -90 + (180 / points) * i));
  return 'M' + pts.map(p => p.join(' ')).join('L') + 'z';
}
function rays(cx, cy, r1, r2, count, start = -90) {
  let d = '';
  for (let i = 0; i < count; i++) {
    const a = start + (360 / count) * i;
    const [x1, y1] = pt(cx, cy, r1, a), [x2, y2] = pt(cx, cy, r2, a);
    d += `M${x1} ${y1}L${x2} ${y2}`;
  }
  return d;
}
function gear(cx, cy, ro, ri, teeth) {
  let d = '';
  const step = 360 / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = -90 + step * i;
    const p1 = pt(cx, cy, ri, a - step * 0.36), p2 = pt(cx, cy, ro, a - step * 0.2);
    const p3 = pt(cx, cy, ro, a + step * 0.2), p4 = pt(cx, cy, ri, a + step * 0.36);
    d += (i ? 'L' : 'M') + p1.join(' ') + 'L' + p2.join(' ') + `A${ro} ${ro} 0 0 1 ` + p3.join(' ') + 'L' + p4.join(' ');
    const next = pt(cx, cy, ri, a + step - step * 0.36);
    d += `A${ri} ${ri} 0 0 1 ` + next.join(' ');
  }
  return d + 'z';
}
function snowflake(cx, cy) {
  let d = '';
  for (let i = 0; i < 6; i++) {
    const a = -90 + 60 * i;
    const tip = pt(cx, cy, 9.5, a);
    d += `M${cx} ${cy}L${tip.join(' ')}`;
    if (i < 6) {
      const base = pt(cx, cy, 7, a);
      const l = pt(base[0], base[1], 2.4, a + 180 - 45), r = pt(base[0], base[1], 2.4, a + 180 + 45);
      d += `M${l.join(' ')}L${base.join(' ')}L${r.join(' ')}`;
    }
  }
  return d;
}

// ---- shared drawings ----
const FILE = 'M6 2h8l5 5v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z';
const FOLD = 'M14 2v5h5';
const SHIELD = 'M12 2.5 4 5.5v6c0 5 3.4 8.6 8 10 4.6-1.4 8-5 8-10v-6z';
const CIRCLE = C(12, 12, 9);
const CLOUD = 'M7 19a5 5 0 0 1-.9-9.9A6 6 0 0 1 17.6 8a5.5 5.5 0 0 1-.1 11z';

export const categories = ['Interface', 'Arrows', 'Files', 'Devices', 'AI & Dev', 'Communication', 'Media', 'Commerce', 'Security', 'Time', 'Weather & Nature', 'Places', 'Shapes & Objects', 'Charts'];

export const icons = [
  // ===== Interface =====
  { name: 'home', cat: 'Interface', tags: ['house', 'start'], badge: true, b: [P('M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z')] },
  { name: 'search', cat: 'Interface', tags: ['find', 'magnifier'], b: [C(11, 11, 7)], s: [P('m20 20-4-4')] },
  { name: 'settings', cat: 'Interface', tags: ['gear', 'cog', 'preferences'], b: [P(gear(12, 12, 9.5, 7, 8))], c: [C(12, 12, 3)] },
  { name: 'sliders', cat: 'Interface', tags: ['controls', 'adjust', 'filters'], s: [P('M3 6h11M18 6h3M3 12h5M12 12h9M3 18h13M20 18h1')], b: [C(16, 6, 2), C(10, 12, 2), C(18, 18, 2)] },
  { name: 'menu', cat: 'Interface', tags: ['hamburger', 'lines'], s: [P('M4 6h16M4 12h16M4 18h16')] },
  { name: 'x', cat: 'Interface', tags: ['close', 'cancel', 'remove'], s: [P('M6 6l12 12M18 6 6 18')] },
  { name: 'check', cat: 'Interface', tags: ['done', 'tick', 'confirm'], s: [P('M5 12.5 10 17.5 19 7')] },
  { name: 'plus', cat: 'Interface', tags: ['add', 'new'], s: [P('M12 5v14M5 12h14')] },
  { name: 'minus', cat: 'Interface', tags: ['subtract', 'remove'], s: [P('M5 12h14')] },
  { name: 'more-horizontal', cat: 'Interface', tags: ['ellipsis', 'dots', 'overflow'], b: [C(5, 12, 1), C(12, 12, 1), C(19, 12, 1)] },
  { name: 'more-vertical', cat: 'Interface', tags: ['ellipsis', 'dots', 'kebab'], b: [C(12, 5, 1), C(12, 12, 1), C(12, 19, 1)] },
  { name: 'bell', cat: 'Interface', tags: ['notification', 'alert'], badge: true, off: true, b: [P('M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z')], s: [P('M10 21h4')] },
  { name: 'user', cat: 'Interface', tags: ['person', 'account', 'profile'], badge: true, b: [C(12, 8, 4), P('M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1z')] },
  { name: 'users', cat: 'Interface', tags: ['people', 'team', 'group'], badge: true, b: [C(9, 8, 3.5), P('M2 21v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1z')], s: [P('M16 4.5a3.5 3.5 0 0 1 0 7M18.5 15a5 5 0 0 1 3.5 4.8V21')] },
  { name: 'eye', cat: 'Interface', tags: ['view', 'visible', 'show'], off: true, b: [P('M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z')], c: [C(12, 12, 3)] },
  { name: 'heart', cat: 'Interface', tags: ['like', 'love', 'favourite'], badge: true, off: true, b: [P('M12 20s-8-4.6-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.4 12 20 12 20z')] },
  { name: 'star', cat: 'Interface', tags: ['favourite', 'rating'], badge: true, off: true, b: [P(star(12, 12.8, 9.6, 4.3))] },
  { name: 'bookmark', cat: 'Interface', tags: ['save', 'ribbon'], badge: true, off: true, b: [P('M6 3h12v18l-6-4-6 4z')] },
  { name: 'trash', cat: 'Interface', tags: ['delete', 'bin', 'remove'], b: [P('M5 7h14l-1 13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1z')], s: [P('M3 7h18M9 7V4h6v3')], c: [P('M10 11v6M14 11v6')] },
  { name: 'pencil', cat: 'Interface', tags: ['edit', 'write'], off: true, b: [P('M4 20v-4L15.5 4.5a2.1 2.1 0 0 1 3 0l1 1a2.1 2.1 0 0 1 0 3L8 20z')], c: [P('M13.5 6.5l4 4')] },
  { name: 'filter', cat: 'Interface', tags: ['funnel', 'sort'], off: true, b: [P('M3 4h18l-7 8.5V19l-4 2v-8.5z')] },
  { name: 'grid', cat: 'Interface', tags: ['layout', 'tiles', 'apps'], b: [R(3, 3, 7, 7, 1), R(14, 3, 7, 7, 1), R(3, 14, 7, 7, 1), R(14, 14, 7, 7, 1)] },
  { name: 'list', cat: 'Interface', tags: ['bullets', 'items'], s: [P('M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01')] },
  { name: 'link', cat: 'Interface', tags: ['chain', 'url'], off: true, s: [P('M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1')] },
  { name: 'external-link', cat: 'Interface', tags: ['open', 'new window'], s: [P('M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5')] },
  { name: 'log-out', cat: 'Interface', tags: ['sign out', 'exit'], s: [P('M15 12H4M8 8l-4 4 4 4M13 4h6a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-6')] },
  { name: 'log-in', cat: 'Interface', tags: ['sign in', 'enter'], s: [P('M3 12h11M10 8l4 4-4 4M13 4h6a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-6')] },
  { name: 'toggle', cat: 'Interface', tags: ['switch', 'on'], b: [R(2, 7, 20, 10, 5)], c: [C(17, 12, 2)] },
  { name: 'info', cat: 'Interface', tags: ['about', 'details'], b: [CIRCLE], c: [P('M12 11v5M12 8h.01')] },
  { name: 'alert-triangle', cat: 'Interface', tags: ['warning', 'caution'], b: [P('M10.3 4 2.5 18a2 2 0 0 0 1.7 3h15.6a2 2 0 0 0 1.7-3L13.7 4a2 2 0 0 0-3.4 0z')], c: [P('M12 9v4M12 17h.01')] },
  { name: 'help-circle', cat: 'Interface', tags: ['question', 'support'], b: [CIRCLE], c: [P('M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17h.01')] },
  { name: 'check-circle', cat: 'Interface', tags: ['success', 'done'], b: [CIRCLE], c: [P('M8 12.5l3 3 5-6')] },
  { name: 'x-circle', cat: 'Interface', tags: ['error', 'close'], b: [CIRCLE], c: [P('M9 9l6 6M15 9l-6 6')] },
  { name: 'plus-circle', cat: 'Interface', tags: ['add', 'new'], b: [CIRCLE], c: [P('M12 8v8M8 12h8')] },
  { name: 'loader', cat: 'Interface', tags: ['loading', 'spinner', 'wait'], s: [P(rays(12, 12, 4.5, 9, 8))] },
  { name: 'smile', cat: 'Interface', tags: ['emoji', 'happy', 'face'], b: [CIRCLE], c: [P('M8 14.5a5 5 0 0 0 8 0M9 9.5h.01M15 9.5h.01')] },
  { name: 'thumbs-up', cat: 'Interface', tags: ['like', 'approve'], b: [R(2, 10, 4, 11, 1), P('M6 10l4-8a2.5 2.5 0 0 1 3 2.5V9h5.5a2 2 0 0 1 2 2.4l-1.5 8A2 2 0 0 1 17 21H6z')] },
  { name: 'thumbs-down', cat: 'Interface', tags: ['dislike', 'reject'], from: 'thumbs-up', flipY: true },

  // ===== Arrows =====
  { name: 'arrow-up', cat: 'Arrows', tags: ['direction'], s: [P('M12 19V5M6 11l6-6 6 6')] },
  { name: 'arrow-right', cat: 'Arrows', tags: ['direction', 'next'], from: 'arrow-up', rot: 90 },
  { name: 'arrow-down', cat: 'Arrows', tags: ['direction'], from: 'arrow-up', rot: 180 },
  { name: 'arrow-left', cat: 'Arrows', tags: ['direction', 'back'], from: 'arrow-up', rot: 270 },
  { name: 'chevron-up', cat: 'Arrows', tags: ['caret', 'expand'], s: [P('M6 15l6-6 6 6')] },
  { name: 'chevron-right', cat: 'Arrows', tags: ['caret', 'next'], from: 'chevron-up', rot: 90 },
  { name: 'chevron-down', cat: 'Arrows', tags: ['caret', 'collapse'], from: 'chevron-up', rot: 180 },
  { name: 'chevron-left', cat: 'Arrows', tags: ['caret', 'back'], from: 'chevron-up', rot: 270 },
  { name: 'arrow-up-right', cat: 'Arrows', tags: ['diagonal', 'trend'], s: [P('M7 17 17 7M8 7h9v9')] },
  { name: 'arrow-down-left', cat: 'Arrows', tags: ['diagonal'], from: 'arrow-up-right', rot: 180 },
  { name: 'refresh', cat: 'Arrows', tags: ['reload', 'sync', 'rotate'], s: [P('M20 12a8 8 0 1 1-2.34-5.66L20 8.5M20 4v4.5h-4.5')] },
  { name: 'undo', cat: 'Arrows', tags: ['back', 'revert'], s: [P('M9 14 4 9l5-5M4 9h11a5 5 0 0 1 0 10h-3')] },
  { name: 'redo', cat: 'Arrows', tags: ['forward', 'repeat'], from: 'undo', flipX: true },
  { name: 'move', cat: 'Arrows', tags: ['drag', 'pan'], s: [P('M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3')] },
  { name: 'arrows-up-down', cat: 'Arrows', tags: ['sort', 'swap'], s: [P('M7 4v16M3 8l4-4 4 4M17 20V4M13 16l4 4 4-4')] },
  { name: 'corner-down-right', cat: 'Arrows', tags: ['reply', 'return'], s: [P('M5 4v7a4 4 0 0 0 4 4h11M15 10l5 5-5 5')] },
  { name: 'maximize', cat: 'Arrows', tags: ['fullscreen', 'expand'], s: [P('M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5')] },
  { name: 'minimize', cat: 'Arrows', tags: ['exit fullscreen', 'shrink'], s: [P('M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5')] },
  { name: 'download', cat: 'Arrows', tags: ['save', 'get'], s: [P('M12 3v12M7 10l5 5 5-5M4 17v3h16v-3')] },
  { name: 'upload', cat: 'Arrows', tags: ['send', 'share'], s: [P('M12 15V3M7 8l5-5 5 5M4 17v3h16v-3')] },

  // ===== Files =====
  { name: 'file', cat: 'Files', tags: ['document', 'page'], badge: true, b: [P(FILE)], c: [P(FOLD)] },
  { name: 'file-text', cat: 'Files', tags: ['document', 'notes'], badge: true, b: [P(FILE)], c: [P(FOLD), P('M9 13h6M9 17h6M9 9h1')] },
  { name: 'file-code', cat: 'Files', tags: ['script', 'source'], badge: true, b: [P(FILE)], c: [P(FOLD), P('M10 12l-2 2.5 2 2.5M14 12l2 2.5-2 2.5')] },
  { name: 'folder', cat: 'Files', tags: ['directory'], badge: true, b: [P('M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z')] },
  { name: 'folder-open', cat: 'Files', tags: ['directory', 'browse'], b: [P('M3 19 6 11h16l-3 8z')], s: [P('M3 19V6a1 1 0 0 1 1-1h5l2 2h7a1 1 0 0 1 1 1v3')] },
  { name: 'archive', cat: 'Files', tags: ['box', 'storage'], badge: true, b: [R(3, 4, 18, 4, 1), P('M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8')], c: [P('M10 12h4')] },
  { name: 'clipboard', cat: 'Files', tags: ['paste', 'tasks'], badge: true, b: [P('M8 4H6a1 1 0 0 0-1 1v15a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1h-2'), R(8, 2, 8, 4, 1)], c: [P('M9 12h6M9 16h4')] },
  { name: 'copy', cat: 'Files', tags: ['duplicate', 'clone'], b: [R(8, 8, 13, 13, 2)], s: [P('M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3')] },
  { name: 'save', cat: 'Files', tags: ['floppy', 'disk'], b: [P('M4 3h12l5 5v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z')], c: [P('M7 3v5h8V3M7 21v-7h10v7')] },
  { name: 'book', cat: 'Files', tags: ['read', 'docs', 'manual'], badge: true, b: [P('M4 19.5v-15A1.5 1.5 0 0 1 5.5 3H20v15H5.5A1.5 1.5 0 0 0 4 19.5z')], s: [P('M4 19.5A1.5 1.5 0 0 0 5.5 21H20v-3')] },

  // ===== Devices =====
  { name: 'monitor', cat: 'Devices', tags: ['screen', 'desktop', 'display'], badge: true, b: [R(2, 3, 20, 13, 2)], s: [P('M8 21h8M12 16v5')] },
  { name: 'laptop', cat: 'Devices', tags: ['computer', 'notebook'], badge: true, b: [R(4, 5, 16, 11, 1)], s: [P('M2 19h20')] },
  { name: 'smartphone', cat: 'Devices', tags: ['phone', 'mobile'], badge: true, b: [R(6, 2, 12, 20, 2)], c: [P('M11 18h2')] },
  { name: 'tablet', cat: 'Devices', tags: ['ipad', 'device'], b: [R(4, 2, 16, 20, 2)], c: [P('M12 18h.01')] },
  { name: 'watch', cat: 'Devices', tags: ['smartwatch', 'wearable'], b: [C(12, 12, 6)], s: [P('M9 6.5 9.5 2h5l.5 4.5M9 17.5l.5 4.5h5l.5-4.5')], c: [P('M12 10v2l1.5 1')] },
  { name: 'keyboard', cat: 'Devices', tags: ['type', 'input'], b: [R(2, 6, 20, 12, 2)], c: [P('M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10')] },
  { name: 'printer', cat: 'Devices', tags: ['print', 'paper'], b: [P('M6 17H4a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-2'), R(6, 14, 12, 7)], s: [P('M6 9V3h12v6')] },
  { name: 'cpu', cat: 'Devices', tags: ['chip', 'processor'], b: [R(5, 5, 14, 14, 2)], c: [R(9, 9, 6, 6)], s: [P('M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3')] },
  { name: 'server', cat: 'Devices', tags: ['hosting', 'rack'], badge: true, b: [R(3, 3, 18, 8, 2), R(3, 13, 18, 8, 2)], c: [P('M7 7h.01M7 17h.01')] },
  { name: 'wifi', cat: 'Devices', tags: ['wireless', 'network', 'signal'], off: true, s: [P('M2 8.5a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8.5 15.5a5 5 0 0 1 7 0M12 19.5h.01')] },
  { name: 'battery', cat: 'Devices', tags: ['power', 'charge'], b: [R(2, 7, 17, 10, 2)], s: [P('M22 11v2')], c: [P('M6 11v2M10 11v2')] },

  // ===== AI & Dev =====
  { name: 'code', cat: 'AI & Dev', tags: ['brackets', 'html', 'develop'], s: [P('M8 7l-5 5 5 5M16 7l5 5-5 5')] },
  { name: 'terminal', cat: 'AI & Dev', tags: ['console', 'shell', 'cli'], badge: true, b: [R(2, 4, 20, 16, 2)], c: [P('M6 9l3 3-3 3M12 15h5')] },
  { name: 'git-branch', cat: 'AI & Dev', tags: ['version control', 'fork'], b: [C(6, 5, 2), C(6, 19, 2), C(18, 6, 2)], s: [P('M6 7v10M18 8v1a4 4 0 0 1-4 4h-4a4 4 0 0 0-4 4')] },
  { name: 'git-commit', cat: 'AI & Dev', tags: ['version control', 'node'], b: [C(12, 12, 3)], s: [P('M3 12h6M15 12h6')] },
  { name: 'database', cat: 'AI & Dev', tags: ['storage', 'sql', 'data'], badge: true, b: [P('M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5'), E(12, 5, 8, 3)], c: [P('M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3')] },
  { name: 'bug', cat: 'AI & Dev', tags: ['issue', 'debug', 'insect'], b: [P('M8 9a4 4 0 0 1 8 0v7a4 4 0 0 1-8 0z')], s: [P('M8 12H4M20 12h-4M8 16.5l-3 2M16 16.5l3 2M8.5 7.5 6 5M15.5 7.5 18 5')], c: [P('M12 10v9')] },
  { name: 'sparkles', cat: 'AI & Dev', tags: ['ai', 'magic', 'generate'], b: [P('M11 3l1.8 5.2L18 10l-5.2 1.8L11 17l-1.8-5.2L4 10l5.2-1.8z')], s: [P('M19 15v5M16.5 17.5h5M18 3v3M16.5 4.5h3')] },
  { name: 'bot', cat: 'AI & Dev', tags: ['ai', 'robot', 'agent', 'assistant'], badge: true, b: [R(4, 8, 16, 12, 3), C(12, 4, 1)], c: [P('M9 13v2M15 13v2')], s: [P('M12 8V5M2 13v3M22 13v3')] },
  { name: 'brain', cat: 'AI & Dev', tags: ['ai', 'think', 'mind'], b: [P('M12 5a3 3 0 0 0-5.8 1A3 3 0 0 0 4 11a3 3 0 0 0 1 5 3 3 0 0 0 4 3.5 3 3 0 0 0 3 .5z'), P('M12 5a3 3 0 0 1 5.8 1A3 3 0 0 1 20 11a3 3 0 0 1-1 5 3 3 0 0 1-4 3.5 3 3 0 0 1-3 .5z')], c: [P('M8 11a2 2 0 0 1 2 2M16 11a2 2 0 0 0-2 2')] },
  { name: 'workflow', cat: 'AI & Dev', tags: ['pipeline', 'automation', 'flow'], b: [R(3, 3, 6, 6, 1), R(15, 15, 6, 6, 1)], s: [P('M9 6h5a4 4 0 0 1 4 4v5')] },
  { name: 'plug', cat: 'AI & Dev', tags: ['connector', 'integration', 'mcp'], off: true, b: [P('M6 8h12v3a6 6 0 0 1-12 0z')], s: [P('M9 3v5M15 3v5M12 17v5')] },
  { name: 'cloud', cat: 'AI & Dev', tags: ['hosting', 'storage', 'weather'], badge: true, off: true, b: [P(CLOUD)] },
  { name: 'command', cat: 'AI & Dev', tags: ['cmd', 'shortcut', 'mac'], s: [P('M9 6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3z')] },
  { name: 'hash', cat: 'AI & Dev', tags: ['number', 'channel', 'tag'], s: [P('M4 9h16M4 15h16M10 3 8 21M16 3l-2 18')] },
  { name: 'braces', cat: 'AI & Dev', tags: ['json', 'object', 'code'], s: [P('M8 4H7a2 2 0 0 0-2 2v3.5a2.5 2.5 0 0 1-2 2.5 2.5 2.5 0 0 1 2 2.5V18a2 2 0 0 0 2 2h1M16 4h1a2 2 0 0 1 2 2v3.5a2.5 2.5 0 0 0 2 2.5 2.5 2.5 0 0 0-2 2.5V18a2 2 0 0 1-2 2h-1')] },
  { name: 'layers', cat: 'AI & Dev', tags: ['stack', 'context', 'levels'], badge: true, b: [P('M12 3 2 8l10 5 10-5z')], s: [P('M2 12.5l10 5 10-5M2 17l10 5 10-5')] },
  { name: 'network', cat: 'AI & Dev', tags: ['agents', 'subagent', 'nodes', 'graph'], b: [C(12, 5, 2.5), C(5, 19, 2.5), C(19, 19, 2.5)], s: [P('M12 7.5V12M12 12l-5.3 4.8M12 12l5.3 4.8')] },

  // ===== Communication =====
  { name: 'mail', cat: 'Communication', tags: ['email', 'envelope', 'message'], badge: true, b: [R(2, 4, 20, 16, 2)], c: [P('M3 6.5l9 6.5 9-6.5')] },
  { name: 'message-square', cat: 'Communication', tags: ['chat', 'comment'], badge: true, off: true, b: [P('M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H8l-5 4V5a1 1 0 0 1 1-1z')] },
  { name: 'message-circle', cat: 'Communication', tags: ['chat', 'bubble'], badge: true, b: [P('M12 3a9 9 0 1 1-4.3 16.9L3 21l1.1-4.7A9 9 0 0 1 12 3z')] },
  { name: 'phone', cat: 'Communication', tags: ['call', 'telephone'], off: true, b: [P('M5 3h3.5l2 5-2.5 1.5a11 11 0 0 0 6.5 6.5l1.5-2.5 5 2V19a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z')] },
  { name: 'send', cat: 'Communication', tags: ['paper plane', 'submit'], b: [P('M21 3 3 10.5l7.5 3.5L14 21.5z')], c: [P('M21 3 10.5 14')] },
  { name: 'at-sign', cat: 'Communication', tags: ['email', 'mention'], s: [C(12, 12, 4), P('M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8')] },
  { name: 'inbox', cat: 'Communication', tags: ['tray', 'mail'], badge: true, b: [P('M2 13l3-8h14l3 8v6a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z')], c: [P('M2 13h5l2 3h6l2-3h5')] },
  { name: 'megaphone', cat: 'Communication', tags: ['announce', 'marketing'], b: [P('M3 10v4a1 1 0 0 0 1 1h3l8 5V4L7 9H4a1 1 0 0 0-1 1z')], s: [P('M19 9a4 4 0 0 1 0 6')] },

  // ===== Media =====
  { name: 'play', cat: 'Media', tags: ['start', 'video'], b: [P('M7 4.5v15a1 1 0 0 0 1.5.9l12-7.5a1 1 0 0 0 0-1.8l-12-7.5A1 1 0 0 0 7 4.5z')] },
  { name: 'pause', cat: 'Media', tags: ['hold'], b: [R(6, 4, 4, 16, 1), R(14, 4, 4, 16, 1)] },
  { name: 'stop', cat: 'Media', tags: ['end'], b: [R(5, 5, 14, 14, 2)] },
  { name: 'skip-forward', cat: 'Media', tags: ['next', 'track'], b: [P('M5 5l10 7-10 7z')], s: [P('M19 5v14')] },
  { name: 'skip-back', cat: 'Media', tags: ['previous', 'track'], from: 'skip-forward', flipX: true },
  { name: 'volume', cat: 'Media', tags: ['sound', 'speaker', 'audio'], off: true, b: [P('M4 9h3l5-4v14l-5-4H4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z')], s: [P('M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12')] },
  { name: 'image', cat: 'Media', tags: ['photo', 'picture'], badge: true, off: true, b: [R(3, 3, 18, 18, 2)], c: [C(9, 9, 2), P('M21 15l-5-5L5 21')] },
  { name: 'camera', cat: 'Media', tags: ['photo', 'capture'], badge: true, off: true, b: [P('M3 8a1 1 0 0 1 1-1h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z')], c: [C(12, 13, 3.5)] },
  { name: 'music', cat: 'Media', tags: ['note', 'song', 'audio'], b: [C(6, 18, 3), C(17, 16, 3)], s: [P('M9 18V5l11-2v13')] },
  { name: 'mic', cat: 'Media', tags: ['microphone', 'record', 'voice'], off: true, b: [R(9, 2, 6, 12, 3)], s: [P('M5 11a7 7 0 0 0 14 0M12 18v4')] },
  { name: 'video', cat: 'Media', tags: ['camera', 'film', 'record'], badge: true, off: true, b: [R(2, 6, 14, 12, 2), P('M16 10l6-3.5v11L16 14z')] },

  // ===== Commerce =====
  { name: 'shopping-cart', cat: 'Commerce', tags: ['basket', 'buy', 'checkout'], badge: true, b: [P('M6 7h15l-2.5 8h-11z'), C(9, 20, 1.5), C(18, 20, 1.5)], s: [P('M2 3h3l2.5 12')] },
  { name: 'shopping-bag', cat: 'Commerce', tags: ['buy', 'store'], badge: true, b: [P('M5 7h14l1 14H4z')], s: [P('M9 7V6a3 3 0 0 1 6 0v1')], c: [P('M9 10.5h.01M15 10.5h.01')] },
  { name: 'credit-card', cat: 'Commerce', tags: ['payment', 'bank'], badge: true, b: [R(2, 5, 20, 14, 2)], c: [P('M2 10h20M6 15h4')] },
  { name: 'tag', cat: 'Commerce', tags: ['price', 'label'], badge: true, b: [P('M3 3h8l10 10-8 8L3 11z')], c: [P('M7.5 7.5h.01')] },
  { name: 'gift', cat: 'Commerce', tags: ['present', 'reward'], b: [R(3, 8, 18, 4, 1), P('M5 12v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8')], c: [P('M12 8v13')], s: [P('M12 8S10.5 3 8 3a2.5 2.5 0 0 0 0 5M12 8s1.5-5 4-5a2.5 2.5 0 0 1 0 5')] },
  { name: 'wallet', cat: 'Commerce', tags: ['money', 'payment'], badge: true, b: [P('M3 7v11a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1H5a2 2 0 0 1-2-2 2 2 0 0 1 2-2h13v4')], c: [P('M16.5 14h.01')] },
  { name: 'receipt', cat: 'Commerce', tags: ['invoice', 'bill'], badge: true, b: [P('M5 2h14v20l-2.3-1.5-2.3 1.5-2.4-1.5-2.4 1.5-2.3-1.5L5 22z')], c: [P('M9 7h6M9 11h6M9 15h4')] },

  // ===== Security =====
  { name: 'lock', cat: 'Security', tags: ['secure', 'private', 'password'], b: [R(4, 10, 16, 11, 2)], s: [P('M8 10V7a4 4 0 0 1 8 0v3')], c: [P('M12 14.5v2')] },
  { name: 'unlock', cat: 'Security', tags: ['open', 'public'], b: [R(4, 10, 16, 11, 2)], s: [P('M8 10V7a4 4 0 0 1 7.75-1.4')], c: [P('M12 14.5v2')] },
  { name: 'key', cat: 'Security', tags: ['password', 'access'], badge: true, b: [C(7.5, 15.5, 4.5)], s: [P('M10.7 12.3 21 2M15.5 7.5l3 3M18.5 4.5l2.5 2.5')] },
  { name: 'shield', cat: 'Security', tags: ['protect', 'safe'], badge: true, off: true, b: [P(SHIELD)] },
  { name: 'shield-check', cat: 'Security', tags: ['verified', 'secure'], b: [P(SHIELD)], c: [P('M8.5 12l2.5 2.5 4.5-5')] },
  { name: 'scan', cat: 'Security', tags: ['qr', 'frame', 'capture'], s: [P('M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3M7 12h10')] },

  // ===== Time =====
  { name: 'clock', cat: 'Time', tags: ['time', 'hour'], badge: true, b: [CIRCLE], c: [P('M12 7v5l3 2')] },
  { name: 'calendar', cat: 'Time', tags: ['date', 'schedule', 'event'], badge: true, off: true, b: [R(3, 5, 18, 16, 2)], s: [P('M8 3v4M16 3v4')], c: [P('M3 10h18')] },
  { name: 'hourglass', cat: 'Time', tags: ['wait', 'timer'], b: [P('M7 3h10v2.5a5 5 0 0 1-2.2 4.2L12 12l-2.8-2.3A5 5 0 0 1 7 5.5z'), P('M7 21h10v-2.5a5 5 0 0 0-2.2-4.2L12 12l-2.8 2.3A5 5 0 0 0 7 18.5z')], s: [P('M5 3h14M5 21h14')] },
  { name: 'timer', cat: 'Time', tags: ['stopwatch', 'countdown'], b: [C(12, 13.5, 8)], s: [P('M10 2h4M12 2v3.5')], c: [P('M12 13.5 15 10.5')] },

  // ===== Weather & Nature =====
  { name: 'sun', cat: 'Weather & Nature', tags: ['day', 'light', 'brightness'], b: [C(12, 12, 4)], s: [P(rays(12, 12, 6.8, 9.5, 8))] },
  { name: 'moon', cat: 'Weather & Nature', tags: ['night', 'dark'], b: [P('M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a8 8 0 0 0 11 11z')] },
  { name: 'cloud-rain', cat: 'Weather & Nature', tags: ['weather', 'rain'], b: [P('M7 15a4.5 4.5 0 0 1-.6-8.96A5.5 5.5 0 0 1 17 5.5a4.75 4.75 0 0 1 0 9.5z')], s: [P('M8 18l-1 3M12 18l-1 3M16 18l-1 3')] },
  { name: 'snowflake', cat: 'Weather & Nature', tags: ['winter', 'cold', 'freeze'], s: [P(snowflake(12, 12))] },
  { name: 'zap', cat: 'Weather & Nature', tags: ['lightning', 'bolt', 'power', 'fast'], off: true, b: [P('M13 2 4 14h7l-1 8 9-12h-7z')] },
  { name: 'droplet', cat: 'Weather & Nature', tags: ['water', 'liquid'], b: [P('M12 2.5s-6.5 7-6.5 11.5a6.5 6.5 0 0 0 13 0C18.5 9.5 12 2.5 12 2.5z')] },
  { name: 'leaf', cat: 'Weather & Nature', tags: ['plant', 'eco', 'nature'], b: [P('M5 19C5 9 11 4 20 4c0 9-5 15-15 15z')], c: [P('M5 19l8-8')] },
  { name: 'flame', cat: 'Weather & Nature', tags: ['fire', 'hot', 'trending'], b: [P('M12 22a7 7 0 0 0 7-7c0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-1.5-2-3.5C7.5 9.5 5 12 5 15a7 7 0 0 0 7 7z')] },
  { name: 'mountain', cat: 'Weather & Nature', tags: ['peak', 'landscape'], b: [P('M2 20 9 7l4 7 2.5-4L22 20z')] },

  // ===== Places =====
  { name: 'globe', cat: 'Places', tags: ['world', 'web', 'language'], badge: true, b: [CIRCLE], c: [P('M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18')] },
  { name: 'map-pin', cat: 'Places', tags: ['location', 'marker', 'place'], badge: true, off: true, b: [P('M12 22s7-6.5 7-12.5a7 7 0 0 0-14 0C5 15.5 12 22 12 22z')], c: [C(12, 9.5, 2.5)] },
  { name: 'map', cat: 'Places', tags: ['route', 'travel'], badge: true, b: [P('M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z')], c: [P('M9 3v15M15 6v15')] },
  { name: 'compass', cat: 'Places', tags: ['direction', 'navigate', 'explore'], b: [CIRCLE], c: [P('M15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5z')] },
  { name: 'flag', cat: 'Places', tags: ['report', 'milestone'], b: [P('M5 4h13l-3 5 3 5H5z')], s: [P('M5 21V3')] },

  // ===== Shapes & Objects =====
  { name: 'circle', cat: 'Shapes & Objects', tags: ['round', 'shape'], b: [CIRCLE] },
  { name: 'square', cat: 'Shapes & Objects', tags: ['box', 'shape'], b: [R(3, 3, 18, 18, 2)] },
  { name: 'triangle', cat: 'Shapes & Objects', tags: ['shape', 'delta'], b: [P('M12 3.5 21.5 20h-19z')] },
  { name: 'hexagon', cat: 'Shapes & Objects', tags: ['shape', 'polygon'], b: [P(polygon(12, 12, 9.5, 6))] },
  { name: 'box', cat: 'Shapes & Objects', tags: ['package', 'cube', 'shipping'], badge: true, b: [P('M12 2 21 7v10l-9 5-9-5V7z')], c: [P('M3 7l9 5 9-5M12 12v10')] },
  { name: 'lightbulb', cat: 'Shapes & Objects', tags: ['idea', 'tip'], off: true, b: [P('M9 17v-1.5c0-1-.5-1.8-1.3-2.6A6 6 0 1 1 16.3 12.9c-.8.8-1.3 1.6-1.3 2.6V17z')], s: [P('M9 20.5h6')] },
  { name: 'award', cat: 'Shapes & Objects', tags: ['badge', 'medal', 'achievement'], b: [C(12, 8.5, 6)], s: [P('M8.5 13.5 7 22l5-3 5 3-1.5-8.5')] },
  { name: 'palette', cat: 'Shapes & Objects', tags: ['colour', 'design', 'paint'], b: [P('M12 3a9 9 0 0 0 0 18c1 0 1.5-.7 1.5-1.5 0-.5-.2-.8-.5-1.2s-.5-.7-.5-1.2c0-.9.7-1.6 1.6-1.6H16a5 5 0 0 0 5-5c0-4.1-4-7.5-9-7.5z')], c: [P('M7.5 11.5h.01M10 7.5h.01M15 7.5h.01')] },

  // ===== Charts =====
  { name: 'trending-up', cat: 'Charts', tags: ['growth', 'increase', 'stocks'], s: [P('M3 17l6-6 4 4 8-8M15 7h6v6')] },
  { name: 'trending-down', cat: 'Charts', tags: ['decrease', 'loss'], from: 'trending-up', flipY: true },
  { name: 'bar-chart', cat: 'Charts', tags: ['stats', 'analytics', 'graph'], s: [P('M3 21h18M6 17v-5M12 17V5M18 17V9')] },
  { name: 'pie-chart', cat: 'Charts', tags: ['stats', 'share', 'graph'], s: [P('M21 12A9 9 0 1 1 12 3')], b: [P('M12 3a9 9 0 0 1 9 9h-9z')] },
  { name: 'activity', cat: 'Charts', tags: ['pulse', 'heartbeat', 'monitoring'], s: [P('M2 12h4l3-8 6 16 3-8h4')] },
];

// Badges are drawn in the bottom-right corner, centred on (18, 18).
export const badges = {
  plus: 'M18 15.5v5M15.5 18h5',
  minus: 'M15.5 18h5',
  check: 'M15.5 18.25l1.75 1.75L20.5 16.5',
  x: 'M16 16l4 4M20 16l-4 4',
  alert: 'M18 15.5v2.5M18 20.75h.01',
};
