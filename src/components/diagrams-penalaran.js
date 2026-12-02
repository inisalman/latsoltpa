// Crisp inline SVG figures for Penalaran Gambar (P-41 to P-60) & Analitis Seating Chart
// Uses currentColor + CSS classes so Light and Dark modes keep high contrast automatically.

function svg(vb, body, label, cls = 'fig-svg') {
  return `<svg class="${cls}" viewBox="${vb}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
}

function starPath(cx, cy, rOuter, rInner = rOuter * 0.44, points = 5, rotDeg = -90) {
  const pts = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? rOuter : rInner;
    const a = ((rotDeg + (i * 180) / points) * Math.PI) / 180;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(' ');
}

function heartPath(cx, cy, s = 5) {
  return `M ${cx} ${cy + s * 0.85} C ${cx - s * 1.4} ${cy + s * 0.05}, ${cx - s * 1.2} ${cy - s * 1.0}, ${cx} ${cy - s * 0.25} C ${cx + s * 1.2} ${cy - s * 1.0}, ${cx + s * 1.4} ${cy + s * 0.05}, ${cx} ${cy + s * 0.85} Z`;
}

function pentPath(cx, cy, r = 5.5) {
  const pts = [];
  for (let i = 0; i < 5; i++) {
    const a = ((-90 + i * 72) * Math.PI) / 180;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(' ');
}

function doubleArrow(cx, cy, scale = 1, filled = true) {
  const w = 13 * scale;
  const h = 8 * scale;
  const sh = 3.5 * scale;
  const d = `M ${cx - w} ${cy} L ${cx - w * 0.45} ${cy - h} L ${cx - w * 0.45} ${cy - sh} L ${cx + w * 0.45} ${cy - sh} L ${cx + w * 0.45} ${cy - h} L ${cx + w} ${cy} L ${cx + w * 0.45} ${cy + h} L ${cx + w * 0.45} ${cy + sh} L ${cx - w * 0.45} ${cy + sh} L ${cx - w * 0.45} ${cy + h} Z`;
  return `<path d="${d}" fill="${filled ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.5"/>`;
}

function tileIcon(kind, cx, cy) {
  switch (kind) {
    case 'starTri':
      return `<polygon points="${cx},${cy - 13} ${cx - 13},${cy + 11} ${cx + 13},${cy + 11}" fill="none" stroke="currentColor" stroke-width="1.5"/>
              <polygon points="${starPath(cx, cy + 2, 5)}" fill="currentColor"/>`;
    case 'circle':
      return `<circle cx="${cx}" cy="${cy}" r="11" fill="none" stroke="currentColor" stroke-width="1.6"/>`;
    case 'clover':
      return `<path d="M${cx - 4},${cy - 11} h8 v7 h7 v8 h-7 v7 h-8 v-7 h-7 v-8 h7 z" fill="none" stroke="currentColor" stroke-width="1.4"/>
              <circle cx="${cx}" cy="${cy}" r="3" fill="currentColor"/>`;
    case 'blackTri':
      return `<polygon points="${cx},${cy - 12} ${cx - 12},${cy + 11} ${cx + 12},${cy + 11}" fill="currentColor"/>`;
    case 'blackRect':
      return `<rect x="${cx - 13}" y="${cy - 8}" width="26" height="16" fill="currentColor"/>`;
    case 'oval':
      return `<ellipse cx="${cx}" cy="${cy}" rx="14" ry="9" fill="none" stroke="currentColor" stroke-width="1.6"/>`;
    case 'target':
      return `<circle cx="${cx}" cy="${cy}" r="11" fill="none" stroke="currentColor" stroke-width="1.6"/>
              <circle cx="${cx}" cy="${cy}" r="6" fill="none" stroke="currentColor" stroke-width="1.6"/>
              <circle cx="${cx}" cy="${cy}" r="2.2" fill="currentColor"/>`;
    case 'whiteRect':
      return `<rect x="${cx - 13}" y="${cy - 8}" width="26" height="16" fill="none" stroke="currentColor" stroke-width="1.6"/>`;
    case 'smallTri':
      return `<polygon points="${cx},${cy - 9} ${cx - 9},${cy + 8} ${cx + 9},${cy + 8}" fill="none" stroke="currentColor" stroke-width="1.5"/>
              <circle cx="${cx}" cy="${cy + 3}" r="2.5" fill="currentColor"/>`;
    case 'circTri':
      return `<circle cx="${cx}" cy="${cy}" r="11" fill="none" stroke="currentColor" stroke-width="1.5"/>
              <polygon points="${cx},${cy - 7} ${cx - 7},${cy + 6} ${cx + 7},${cy + 6}" fill="none" stroke="currentColor" stroke-width="1.4"/>`;
    case 'thickRing':
      return `<circle cx="${cx}" cy="${cy}" r="10" fill="none" stroke="currentColor" stroke-width="5"/>`;
    case 'whiteTri':
      return `<polygon points="${cx},${cy - 12} ${cx - 12},${cy + 11} ${cx + 12},${cy + 11}" fill="none" stroke="currentColor" stroke-width="1.6"/>`;
    case 'diamond':
      return `<polygon points="${cx},${cy - 12} ${cx + 12},${cy} ${cx},${cy + 12} ${cx - 12},${cy}" fill="none" stroke="currentColor" stroke-width="1.6"/>`;
    case 'blackDiamond':
      return `<polygon points="${cx},${cy - 12} ${cx + 10},${cy} ${cx},${cy + 12} ${cx - 10},${cy}" fill="currentColor"/>`;
    case 'doubleTri':
      return `<polygon points="${cx},${cy - 12} ${cx - 12},${cy + 11} ${cx + 12},${cy + 11}" fill="none" stroke="currentColor" stroke-width="1.6"/>
              <polygon points="${cx},${cy - 5} ${cx - 6},${cy + 7} ${cx + 6},${cy + 7}" fill="none" stroke="currentColor" stroke-width="1.4"/>`;
    case 'doubleCircle':
      return `<circle cx="${cx}" cy="${cy}" r="11" fill="none" stroke="currentColor" stroke-width="1.6"/>
              <circle cx="${cx}" cy="${cy}" r="6" fill="none" stroke="currentColor" stroke-width="1.5"/>`;
    case 'crossDiamond':
      return `<polygon points="${cx},${cy - 11} ${cx + 11},${cy} ${cx},${cy + 11} ${cx - 11},${cy}" fill="none" stroke="currentColor" stroke-width="1.4"/>
              <line x1="${cx}" y1="${cy - 11}" x2="${cx}" y2="${cy + 11}" stroke="currentColor" stroke-width="1.3"/>
              <line x1="${cx - 11}" y1="${cy}" x2="${cx + 11}" y2="${cy}" stroke="currentColor" stroke-width="1.3"/>`;
    default:
      return '';
  }
}

function tetromino(cells, label) {
  const coords = [
    [10, 10],
    [46, 10],
    [46, 46],
    [82, 46],
  ];
  const inner = cells
    .map(
      (kind, idx) => `
      <rect x="${coords[idx][0]}" y="${coords[idx][1]}" width="36" height="36" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
      ${tileIcon(kind, coords[idx][0] + 18, coords[idx][1] + 18)}
    `
    )
    .join('');
  return svg('0 0 128 92', inner, label);
}

// Q42 cluster helper (4 shapes vs 5 shapes in B)
function q42Card(rotDeg, extraSquare, label) {
  return svg(
    '0 0 100 100',
    `<rect x="6" y="6" width="88" height="88" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
     <g transform="rotate(${rotDeg} 50 50)">
       <path d="M40 16 H60 V28 H72 V46 H60 V58 H40 V46 H28 V28 H40 Z" class="svg-fill-surface" stroke="currentColor" stroke-width="1.4"/>
       <circle cx="38" cy="48" r="22" class="svg-fill-surface" stroke="currentColor" stroke-width="1.4"/>
       <polygon points="30,68 78,68 70,84 38,84" class="svg-fill-surface" stroke="currentColor" stroke-width="1.4"/>
       <polygon points="32,32 76,66 32,66" class="svg-fill-surface" stroke="currentColor" stroke-width="1.4"/>
       ${extraSquare ? '<polygon points="64,46 84,64 66,82 46,64" class="svg-fill-surface" stroke="currentColor" stroke-width="1.5"/>' : ''}
     </g>`,
    label
  );
}

// Q44 diamond with crescent & black arrow
function q44Diamond(rotDeg, showCrescent = true, fillCrescent = false, showArrow = true, label = '') {
  return svg(
    '0 0 96 96',
    `<g transform="rotate(${rotDeg} 48 48)">
      <polygon points="48,14 82,48 48,82 14,48" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
      ${
        showCrescent
          ? `<path d="M56,34 A15,15 0 1,0 56,62 A10,10 0 1,1 56,34 Z" fill="${fillCrescent ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.6"/>`
          : ''
      }
      ${
        showArrow
          ? `<polygon points="8,44 20,44 20,39 30,48 20,57 20,52 8,52" fill="currentColor"/>`
          : ''
      }
    </g>`,
    label
  );
}

// Q45 parallelogram with white + black overlapping circles
function q45Fig(rotDeg, mirror, label) {
  return svg(
    '0 0 110 88',
    `<g transform="translate(55,44) scale(${mirror ? -1 : 1},1) rotate(${rotDeg})">
      <polygon points="-32,-22 44,-22 32,22 -44,22" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
      <circle cx="8" cy="0" r="14" fill="currentColor"/>
      <circle cx="-10" cy="0" r="10.5" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
    </g>`,
    label
  );
}

// Q47 cylinder with S-curve, hearts & circles
function q47Cylinder(hearts, circles, label) {
  const heartEls = hearts.map(([x, y]) => `<path d="${heartPath(x, y, 4.3)}" fill="currentColor"/>`).join('');
  const circEls = circles.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.1" class="svg-fill-surface" stroke="currentColor" stroke-width="1.4"/>`).join('');
  return svg(
    '0 0 74 106',
    `<path d="M12,18 V88 A25,9 0 0,0 62,88 V18" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
     <ellipse cx="37" cy="18" rx="25" ry="9" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
     <path d="M12,48 C28,36 46,66 62,54" fill="none" stroke="currentColor" stroke-width="1.3"/>
     ${heartEls}
     ${circEls}`,
    label
  );
}

// Q48 square with circles & triangles
function q48Box(circles, triangles, label) {
  const cEls = circles.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6.2" fill="currentColor"/>`).join('');
  const tEls = triangles.map(([x, y]) => `<polygon points="${x},${y - 6.8} ${x - 6.8},${y + 6} ${x + 6.8},${y + 6}" fill="currentColor"/>`).join('');
  return svg(
    '0 0 116 86',
    `<rect x="4" y="4" width="108" height="78" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
     ${cEls}
     ${tEls}`,
    label
  );
}

// Q49 circle with alternating black/white stars along arc
function q49Ring(types, label, size = 92) {
  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.37;
  const startDeg = -90;
  const stepDeg = 32;
  const stars = types
    .map((t, i) => {
      const a = ((startDeg + i * stepDeg) * Math.PI) / 180;
      const sx = cx + r * Math.cos(a);
      const sy = cy + r * Math.sin(a);
      return `<polygon points="${starPath(sx, sy, 6.2)}" fill="${t === 'B' ? 'currentColor' : 'var(--surface)'}" stroke="currentColor" stroke-width="1.3"/>`;
    })
    .join('');
  return svg(
    `0 0 ${size} ${size}`,
    `<circle cx="${cx}" cy="${cy}" r="${r}" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>${stars}`,
    label
  );
}

// Q50 hexagonal prism option
function q50Prism(topKind, frontKind, leftKind, label) {
  const topSym =
    topKind === 'dots'
      ? `<circle cx="33" cy="21" r="4.5" fill="currentColor"/><circle cx="49" cy="21" r="4.5" fill="currentColor"/>`
      : topKind === 'arrow'
      ? `<polygon points="34,18 42,18 42,14 50,21 42,28 42,24 34,24" fill="currentColor"/>`
      : '';
  const frontSym =
    frontKind === 'star'
      ? `<polygon points="${starPath(41, 60, 10)}" fill="currentColor"/>`
      : frontKind === 'plus'
      ? `<path d="M37,50 h8 v6 h6 v8 h-6 v6 h-8 v-6 h-6 v-8 h6 z" fill="currentColor"/>`
      : frontKind === 'ring'
      ? `<circle cx="41" cy="60" r="9" fill="none" stroke="currentColor" stroke-width="4.5"/>`
      : frontKind === 'tris'
      ? `<polygon points="36,52 32,62 40,62" fill="currentColor"/><polygon points="46,52 42,62 50,62" fill="currentColor"/><polygon points="41,63 37,73 45,73" fill="currentColor"/>`
      : '';
  const leftSym =
    leftKind === 'ring'
      ? `<ellipse cx="22" cy="58" rx="3.4" ry="7" fill="none" stroke="currentColor" stroke-width="2.2"/>`
      : '';

  return svg(
    '0 0 82 104',
    `<polygon points="28,10 54,10 66,22 54,34 28,34 16,22" class="svg-fill-surface" stroke="currentColor" stroke-width="1.5"/>
     <polygon points="16,22 28,34 28,92 16,80" class="svg-fill-surface" stroke="currentColor" stroke-width="1.5"/>
     <polygon points="28,34 54,34 54,92 28,92" class="svg-fill-surface" stroke="currentColor" stroke-width="1.5"/>
     <polygon points="54,34 66,22 66,80 54,92" class="svg-fill-surface" stroke="currentColor" stroke-width="1.5"/>
     ${topSym}${leftSym}${frontSym}`,
    label
  );
}

// Q52 asymmetric bird-needle ribbon
function q52Ribbon(rotDeg, mirror, label) {
  return svg(
    '0 0 110 92',
    `<g transform="translate(55,46) scale(${mirror ? -1 : 1},1) rotate(${rotDeg})">
      <path d="M-36,-6 Q0,-12 34,2 Q0,10 -36,-6 Z" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
      <path d="M-4,-8 C-4,-28 18,-30 20,-8" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <path d="M6,5 C8,18 28,28 34,22 C24,14 28,10 34,12" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <circle cx="10" cy="-1" r="2.8" fill="currentColor"/>
    </g>`,
    label
  );
}

// Q53 oval with small black/white pentagons along upper rim
function q53Oval(types, label) {
  const cx = 62;
  const cy = 44;
  const rx = 46;
  const ry = 24;
  const start = -152;
  const step = 20;
  const pents = types
    .map((t, i) => {
      const a = ((start + i * step) * Math.PI) / 180;
      const px = cx + rx * Math.cos(a);
      const py = cy + ry * Math.sin(a);
      return `<polygon points="${pentPath(px, py, 5.2)}" fill="${t === 'B' ? 'currentColor' : 'var(--surface)'}" stroke="currentColor" stroke-width="1.4"/>`;
    })
    .join('');
  return svg(
    '0 0 124 80',
    `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>${pents}`,
    label
  );
}

// Q54 cell (outer: tri/circ/sq, inner: arrow/tri/star, filled)
function q54Cell(outer, inner, filled = true, size = 64) {
  const cx = size / 2;
  const cy = size / 2;
  const outerEl =
    outer === 'tri'
      ? `<polygon points="${cx},6 ${size - 6},${size - 8} 6,${size - 8}" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>`
      : outer === 'circ'
      ? `<circle cx="${cx}" cy="${cy}" r="${size * 0.41}" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>`
      : `<rect x="7" y="7" width="${size - 14}" height="${size - 14}" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>`;
  const iy = outer === 'tri' ? cy + 8 : cy;
  const innerEl =
    inner === 'arrow'
      ? doubleArrow(cx, iy, 0.85, filled)
      : inner === 'tri'
      ? `<polygon points="${cx},${iy - 12} ${cx - 12},${iy + 10} ${cx + 12},${iy + 10}" fill="${filled ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.5"/>`
      : `<polygon points="${starPath(cx, iy, 12)}" fill="${filled ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.5"/>`;
  return `<g>${outerEl}${innerEl}</g>`;
}

// Q55 triangle with N black stars
function q55Tri(coords, label) {
  const stars = coords.map(([x, y]) => `<polygon points="${starPath(x, y, 6.4)}" fill="currentColor"/>`).join('');
  return svg(
    '0 0 104 94',
    `<polygon points="52,6 96,88 8,88" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>${stars}`,
    label
  );
}

// Q56 oval with inner loop and 3 stars
function q56Oval(rotDeg, mirror, label) {
  return svg(
    '0 0 100 100',
    `<g transform="translate(50,50) scale(${mirror ? -1 : 1},1) rotate(${rotDeg})">
      <ellipse cx="0" cy="0" rx="36" ry="22" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
      <path d="M-24,-6 C-12,-20 12,-14 26,0 C12,16 -14,18 -24,6 Z" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <polygon points="${starPath(-12, -5, 5.2)}" fill="currentColor"/>
      <polygon points="${starPath(-2, -1, 5.2)}" fill="currentColor"/>
      <polygon points="${starPath(-10, 7, 5.2)}" fill="currentColor"/>
    </g>`,
    label
  );
}

// Q57 branching Y-claw motif
function q57Claw(rotDeg, mirror, label) {
  return svg(
    '0 0 96 96',
    `<g transform="translate(48,48) scale(${mirror ? -1 : 1},1) rotate(${rotDeg})">
      <path d="M-3,32 L-3,6 L-24,-14 C-28,-18 -22,-26 -16,-22 L-6,-10 L-8,-22 L-1,-24 L2,-6 L16,-20 C22,-26 28,-18 22,-12 L4,6 L3,32 Z" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
    </g>`,
    label
  );
}

// Q59 circle + asymmetric 5-point star
function q59Star(rotDeg, mirror, label) {
  return svg(
    '0 0 92 92',
    `<g transform="translate(46,46) scale(${mirror ? -1 : 1},1) rotate(${rotDeg})">
      <circle cx="0" cy="0" r="22" class="svg-fill-surface" stroke="currentColor" stroke-width="1.5"/>
      <polygon points="-14,-34 2,-10 34,-12 10,4 22,32 -2,12 -28,20 -12,-2 -30,-16 -6,-12" class="svg-fill-surface" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
    </g>`,
    label
  );
}

// Q60 flower bud with N petals
function q60Flower(petals, label) {
  const left = 24;
  const width = 44;
  const pw = width / petals;
  const petalEls = Array.from({ length: petals }, (_, i) => {
    const cx = left + pw * (i + 0.5);
    return `<ellipse cx="${cx.toFixed(1)}" cy="46" rx="${(pw * 0.48).toFixed(1)}" ry="10" class="svg-fill-surface" stroke="currentColor" stroke-width="1.3"/>`;
  }).join('');
  return svg(
    '0 0 92 126',
    `<path d="M46,120 V68" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
     <ellipse cx="32" cy="96" rx="11" ry="6" transform="rotate(28 32 96)" class="svg-fill-surface" stroke="currentColor" stroke-width="1.4"/>
     <ellipse cx="60" cy="84" rx="11" ry="6" transform="rotate(-28 60 84)" class="svg-fill-surface" stroke="currentColor" stroke-width="1.4"/>
     <path d="M24,46 C24,20 38,8 46,18 C54,8 68,20 68,46 C68,62 56,70 46,70 C36,70 24,62 24,46 Z" class="svg-fill-surface" stroke="currentColor" stroke-width="1.5"/>
     ${petalEls}`,
    label
  );
}

export const PENALARAN_DIAGRAMS = {
  // Analytical seating explanation diagram (P-35 to P-38)
  'P-SEATING': () => {
    const seats = [
      { label: 'Aga', deg: -90 },
      { label: 'Didi / Rani', deg: -45 },
      { label: 'Rani / Didi', deg: 0 },
      { label: 'Laura', deg: 45 },
      { label: 'Gael', deg: 90 },
      { label: 'Togi', deg: 135 },
      { label: 'Michael', deg: 180 },
      { label: 'Lala', deg: -135 },
    ];
    const cx = 150;
    const cy = 110;
    const r = 64;
    const nodes = seats
      .map((s) => {
        const a = (s.deg * Math.PI) / 180;
        const x = cx + r * Math.cos(a);
        const y = cy + r * Math.sin(a);
        const tx = cx + (r + 32) * Math.cos(a);
        const ty = cy + (r + 22) * Math.sin(a);
        return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="currentColor"/>
                <text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" dominant-baseline="central" class="svg-label">${s.label}</text>`;
      })
      .join('');
    return svg(
      '0 0 300 220',
      `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="currentColor" stroke-width="1.6"/>
       <line x1="${cx}" y1="${cy - r}" x2="${cx}" y2="${cy + r}" stroke="currentColor" stroke-dasharray="3 3" opacity="0.45"/>
       ${nodes}`,
      'Diagram susunan 8 kursi meja bundar untuk soal 35-38',
      'diagram-svg'
    );
  },

  // P-41: Letters B, C, G, K, D
  'P-41-A': () => svg('0 0 80 80', '<text x="40" y="44" text-anchor="middle" dominant-baseline="central" class="svg-letter">B</text>', 'Huruf B'),
  'P-41-B': () => svg('0 0 80 80', '<text x="40" y="44" text-anchor="middle" dominant-baseline="central" class="svg-letter">C</text>', 'Huruf C'),
  'P-41-C': () => svg('0 0 80 80', '<text x="40" y="44" text-anchor="middle" dominant-baseline="central" class="svg-letter">G</text>', 'Huruf G'),
  'P-41-D': () => svg('0 0 80 80', '<text x="40" y="44" text-anchor="middle" dominant-baseline="central" class="svg-letter">K</text>', 'Huruf K'),
  'P-41-E': () => svg('0 0 80 80', '<text x="40" y="44" text-anchor="middle" dominant-baseline="central" class="svg-letter">D</text>', 'Huruf D'),

  // P-42: 4 overlapping shapes vs 5 shapes in B
  'P-42-A': () => q42Card(0, false, 'Pilihan A: 4 bangun bertumpuk'),
  'P-42-B': () => q42Card(0, true, 'Pilihan B: 5 bangun bertumpuk'),
  'P-42-C': () => q42Card(180, false, 'Pilihan C: 4 bangun bertumpuk'),
  'P-42-D': () => q42Card(90, false, 'Pilihan D: 4 bangun bertumpuk'),
  'P-42-E': () => q42Card(270, false, 'Pilihan E: 4 bangun bertumpuk'),

  // P-43: Matrix + tetromino options
  'P-43-PROMPT': () => {
    const grid = [
      ['starTri', 'circle', 'clover', 'blackTri', 'blackRect'],
      ['oval', 'target', 'whiteRect', 'smallTri', 'circTri'],
      ['starTri', 'thickRing', null, null, 'whiteTri'],
      ['whiteTri', 'target', 'diamond', null, null],
    ];
    let out = '';
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 5; c++) {
        const x = 10 + c * 42;
        const y = 10 + r * 42;
        const val = grid[r][c];
        if (val) {
          out += `<rect x="${x}" y="${y}" width="42" height="42" class="svg-fill-surface" stroke="currentColor" stroke-width="1.5"/>${tileIcon(val, x + 21, y + 21)}`;
        } else {
          out += `<rect x="${x + 2}" y="${y + 2}" width="38" height="38" fill="none" stroke="currentColor" stroke-dasharray="4 3" opacity="0.5"/>`;
        }
      }
    }
    return svg('0 0 230 188', out, 'Matriks simbol 4x5 dengan potongan pola kosong di kanan bawah', 'diagram-svg');
  },
  'P-43-A': () => tetromino(['crossDiamond', 'blackTri', 'doubleTri', 'doubleCircle'], 'Potongan pola A'),
  'P-43-B': () => tetromino(['doubleCircle', 'doubleTri', 'blackTri', 'crossDiamond'], 'Potongan pola B'),
  'P-43-C': () => tetromino(['crossDiamond', 'diamond', 'doubleCircle', 'doubleCircle'], 'Potongan pola C'),
  'P-43-D': () => tetromino(['whiteTri', 'blackDiamond', 'thickRing', 'clover'], 'Potongan pola D'),
  'P-43-E': () => tetromino(['clover', 'thickRing', 'blackDiamond', 'whiteTri'], 'Potongan pola E'),

  // P-44: Rotation analogy
  'P-44-PROMPT': () =>
    svg(
      '0 0 320 184',
      `<rect x="10" y="8" width="300" height="78" fill="none" stroke="currentColor" stroke-width="1.4"/>
       <g transform="translate(55,47)"><polygon points="0,-24 -22,18 22,18" class="svg-fill-surface" stroke="currentColor" stroke-width="1.5"/><polygon points="2,-4 16,-4 16,-9 26,0 16,9 16,4 2,4" class="svg-fill-surface" stroke="currentColor" stroke-width="1.4"/></g>
       <g transform="translate(155,47) rotate(90)"><polygon points="0,-24 -22,18 22,18" class="svg-fill-surface" stroke="currentColor" stroke-width="1.5"/><polygon points="2,-4 16,-4 16,-9 26,0 16,9 16,4 2,4" class="svg-fill-surface" stroke="currentColor" stroke-width="1.4"/></g>
       <g transform="translate(255,47) rotate(180)"><polygon points="0,-24 -22,18 22,18" class="svg-fill-surface" stroke="currentColor" stroke-width="1.5"/><polygon points="2,-4 16,-4 16,-9 26,0 16,9 16,4 2,4" class="svg-fill-surface" stroke="currentColor" stroke-width="1.4"/></g>
       <rect x="10" y="98" width="300" height="78" fill="none" stroke="currentColor" stroke-width="1.4"/>
       <g transform="translate(12,96) scale(0.86)">
         <polygon points="48,14 82,48 48,82 14,48" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
         <path d="M56,34 A15,15 0 1,0 56,62 A10,10 0 1,1 56,34 Z" fill="none" stroke="currentColor" stroke-width="1.6"/>
         <polygon points="8,44 20,44 20,39 30,48 20,57 20,52 8,52" fill="currentColor"/>
       </g>
       <g transform="translate(112,96) scale(0.86) rotate(90 48 48)">
         <polygon points="48,14 82,48 48,82 14,48" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
         <path d="M56,34 A15,15 0 1,0 56,62 A10,10 0 1,1 56,34 Z" fill="none" stroke="currentColor" stroke-width="1.6"/>
         <polygon points="8,44 20,44 20,39 30,48 20,57 20,52 8,52" fill="currentColor"/>
       </g>
       <text x="255" y="139" text-anchor="middle" dominant-baseline="central" class="svg-letter svg-unknown">?</text>`,
      'Pola rotasi 90 derajat searah jarum jam pada segitiga dan belah ketupat',
      'diagram-svg'
    ),
  'P-44-A': () => q44Diamond(0, false, false, false, 'Pilihan A: belah ketupat kosong'),
  'P-44-B': () => q44Diamond(180, true, false, true, 'Pilihan B: rotasi 180 derajat'),
  'P-44-C': () => q44Diamond(270, true, false, false, 'Pilihan C: tanpa panah'),
  'P-44-D': () => q44Diamond(90, true, true, false, 'Pilihan D: bulan sabit hitam'),
  'P-44-E': () => q44Diamond(0, true, true, true, 'Pilihan E: bulan sabit hitam menghadap kiri'),

  // P-45: Parallelogram chirality (E mirrored)
  'P-45-A': () => q45Fig(0, false, 'Pilihan A'),
  'P-45-B': () => q45Fig(48, false, 'Pilihan B'),
  'P-45-C': () => q45Fig(-95, false, 'Pilihan C'),
  'P-45-D': () => q45Fig(-35, false, 'Pilihan D'),
  'P-45-E': () => q45Fig(0, true, 'Pilihan E: pencerminan'),

  // P-46: Circle series thick border
  'P-46-PROMPT': () =>
    svg(
      '0 0 280 156',
      `<circle cx="48" cy="40" r="28" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
       <path d="M44,24 h8 v10 h10 v8 h-10 v10 h-8 v-10 h-10 v-8 h10 z" fill="none" stroke="currentColor" stroke-width="1.4"/>
       <circle cx="136" cy="40" r="28" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
       <polygon points="136,22 120,52 152,52" fill="none" stroke="currentColor" stroke-width="1.6"/>
       <circle cx="224" cy="40" r="28" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
       <polygon points="${starPath(224, 41, 16)}" fill="none" stroke="currentColor" stroke-width="1.5"/>
       <circle cx="48" cy="116" r="28" class="svg-fill-surface" stroke="currentColor" stroke-width="5"/>
       <path d="M44,100 h8 v10 h10 v8 h-10 v10 h-8 v-10 h-10 v-8 h10 z" fill="none" stroke="currentColor" stroke-width="1.4"/>
       <circle cx="136" cy="116" r="28" class="svg-fill-surface" stroke="currentColor" stroke-width="5"/>
       <polygon points="136,98 120,128 152,128" fill="none" stroke="currentColor" stroke-width="1.6"/>
       <circle cx="224" cy="116" r="28" fill="none" stroke="currentColor" stroke-dasharray="4 3" opacity="0.5"/>
       <text x="224" y="118" text-anchor="middle" dominant-baseline="central" class="svg-num svg-unknown">?</text>`,
      'Baris atas lingkaran tipis dan baris bawah lingkaran tebal',
      'diagram-svg'
    ),
  'P-46-A': () => svg('0 0 76 76', `<circle cx="38" cy="38" r="28" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/><polygon points="${starPath(38, 39, 16)}" fill="none" stroke="currentColor" stroke-width="1.5"/>`, 'Pilihan A: bingkai tipis'),
  'P-46-B': () => svg('0 0 76 76', `<rect x="8" y="8" width="60" height="60" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="38" cy="38" r="26" class="svg-fill-surface" stroke="currentColor" stroke-width="5"/><polygon points="38,22 23,50 53,50" fill="none" stroke="currentColor" stroke-width="1.6"/>`, 'Pilihan B: segitiga'),
  'P-46-C': () => svg('0 0 76 76', `<circle cx="38" cy="38" r="28" fill="currentColor" stroke="currentColor" stroke-width="3"/><polygon points="${starPath(38, 39, 16)}" class="svg-fill-surface"/>`, 'Pilihan C: lingkaran hitam penuh'),
  'P-46-D': () => svg('0 0 76 76', `<circle cx="38" cy="38" r="28" class="svg-fill-surface" stroke="currentColor" stroke-width="5"/><polygon points="${starPath(38, 39, 16)}" fill="none" stroke="currentColor" stroke-width="1.5"/>`, 'Pilihan D: lingkaran tebal bintang putih'),
  'P-46-E': () => svg('0 0 76 76', `<circle cx="38" cy="38" r="28" class="svg-fill-surface" stroke="currentColor" stroke-width="5"/><polygon points="${starPath(38, 39, 14, 6, 5, -54)}" fill="none" stroke="currentColor" stroke-width="1.5"/>`, 'Pilihan E: bintang terbalik'),

  // P-47: Cylinders (4 hearts even & odd circles vs D 5 hearts odd & 4 circles even)
  'P-47-A': () => q47Cylinder([[22, 70], [36, 78], [50, 82], [50, 64]], [[24, 34], [38, 42], [50, 36]], 'Tabung A: 4 hati, 3 lingkaran'),
  'P-47-B': () => q47Cylinder([[26, 36], [38, 36], [52, 54], [48, 82]], [[50, 36], [22, 64], [30, 80]], 'Tabung B: 4 hati, 3 lingkaran'),
  'P-47-C': () => q47Cylinder([[20, 60], [34, 68], [26, 84], [48, 82]], [[24, 34], [40, 32], [52, 40], [38, 44], [52, 54]], 'Tabung C: 4 hati, 5 lingkaran'),
  'P-47-D': () => q47Cylinder([[20, 32], [50, 42], [52, 62], [48, 82], [24, 82]], [[34, 42], [22, 54], [36, 62], [32, 76]], 'Tabung D: 5 hati, 4 lingkaran'),
  'P-47-E': () => q47Cylinder([[24, 40], [38, 46], [48, 56], [54, 68]], [[48, 36], [24, 70], [42, 82]], 'Tabung E: 4 hati, 3 lingkaran'),

  // P-48: 6 circles & 6 triangles vs A (5 circles & 7 triangles)
  'P-48-A': () => q48Box([[22, 20], [56, 22], [90, 20], [44, 52], [68, 66]], [[24, 40], [42, 34], [64, 38], [88, 42], [24, 66], [48, 68], [90, 64]], 'Kotak A: 5 lingkaran, 7 segitiga'),
  'P-48-B': () => q48Box([[20, 20], [46, 22], [90, 22], [22, 46], [70, 42], [66, 66]], [[68, 20], [40, 40], [88, 46], [28, 68], [46, 66], [90, 68]], 'Kotak B: 6 lingkaran, 6 segitiga'),
  'P-48-C': () => q48Box([[24, 20], [46, 28], [90, 22], [22, 66], [82, 48], [66, 68]], [[68, 22], [28, 44], [56, 48], [42, 66], [92, 64], [90, 36]], 'Kotak C: 6 lingkaran, 6 segitiga'),
  'P-48-D': () => q48Box([[48, 20], [72, 20], [92, 22], [90, 46], [26, 66], [88, 68]], [[22, 22], [26, 44], [50, 44], [70, 46], [48, 66], [68, 66]], 'Kotak D: 6 lingkaran, 6 segitiga'),
  'P-48-E': () => q48Box([[44, 20], [92, 22], [68, 36], [26, 66], [48, 68], [90, 66]], [[22, 22], [66, 20], [28, 44], [48, 46], [90, 42], [68, 64]], 'Kotak E: 6 lingkaran, 6 segitiga'),

  // P-49: Alternating black/white star ring sequence
  'P-49-PROMPT': () => {
    const seq = [['B', 'W'], ['B', 'W', 'B'], ['B', 'W', 'B', 'W'], ['B', 'W', 'B', 'W', 'B']];
    const items = seq
      .map((arr, idx) => {
        const cx = 42 + idx * 82;
        const cy = 44;
        const r = 30;
        const stars = arr
          .map((t, i) => {
            const a = ((-90 + i * 32) * Math.PI) / 180;
            return `<polygon points="${starPath(cx + r * Math.cos(a), cy + r * Math.sin(a), 5.6)}" fill="${t === 'B' ? 'currentColor' : 'var(--surface)'}" stroke="currentColor" stroke-width="1.2"/>`;
          })
          .join('');
        return `<circle cx="${cx}" cy="${cy}" r="${r}" class="svg-fill-surface" stroke="currentColor" stroke-width="1.5"/>${stars}`;
      })
      .join('');
    return svg('0 0 388 88', `${items}<text x="360" y="46" text-anchor="middle" dominant-baseline="central" class="svg-letter svg-unknown">?</text>`, 'Deret 4 lingkaran dengan bintang hitam-putih bergantian', 'diagram-svg');
  },
  'P-49-A': () => q49Ring(['B', 'W', 'B', 'B', 'W', 'W'], 'Pilihan A'),
  'P-49-B': () => q49Ring(['B', 'W', 'B', 'W', 'B', 'W'], 'Pilihan B: 6 bintang selang-seling'),
  'P-49-C': () => q49Ring(['B', 'B', 'W', 'W', 'B', 'B'], 'Pilihan C'),
  'P-49-D': () => q49Ring(['B', 'W', 'W', 'B', 'B', 'W'], 'Pilihan D'),
  'P-49-E': () => q49Ring(['W', 'B', 'W', 'B', 'W', 'B'], 'Pilihan E'),

  // P-50: Hexagonal prism net + 5 views
  'P-50-PROMPT': () =>
    svg(
      '0 0 356 140',
      `<polygon points="184,10 218,10 232,26 218,42 184,42 170,26" class="svg-fill-surface" stroke="currentColor" stroke-width="1.5"/>
       <polygon points="192,22 204,22 204,17 214,26 204,35 204,30 192,30" fill="currentColor"/>
       <rect x="40" y="42" width="46" height="54" class="svg-fill-surface" stroke="currentColor" stroke-width="1.5"/>
       <path d="M59,58 h8 v7 h7 v8 h-7 v7 h-8 v-7 h-7 v-8 h7 z" fill="currentColor"/>
       <rect x="86" y="42" width="46" height="54" class="svg-fill-surface" stroke="currentColor" stroke-width="1.5"/>
       <polygon points="102,54 97,65 107,65" fill="currentColor"/><polygon points="117,54 112,65 122,65" fill="currentColor"/><polygon points="109,68 104,79 114,79" fill="currentColor"/>
       <rect x="132" y="42" width="46" height="54" class="svg-fill-surface" stroke="currentColor" stroke-width="1.5"/>
       <polygon points="${starPath(155, 69, 13)}" fill="currentColor"/>
       <rect x="178" y="42" width="46" height="54" class="svg-fill-surface" stroke="currentColor" stroke-width="1.5"/>
       <rect x="224" y="42" width="46" height="54" class="svg-fill-surface" stroke="currentColor" stroke-width="1.5"/>
       <circle cx="247" cy="69" r="12" fill="none" stroke="currentColor" stroke-width="5"/>
       <rect x="270" y="42" width="46" height="54" class="svg-fill-surface" stroke="currentColor" stroke-width="1.5"/>
       <polygon points="40,96 86,96 100,114 86,132 40,132 26,114" class="svg-fill-surface" stroke="currentColor" stroke-width="1.5"/>
       <circle cx="46" cy="114" r="7" fill="currentColor"/><circle cx="76" cy="114" r="7" fill="currentColor"/>`,
      'Jaring-jaring prisma segi enam bersimbol',
      'diagram-svg'
    ),
  'P-50-A': () => q50Prism('dots', 'star', 'ring', 'Prisma A'),
  'P-50-B': () => q50Prism('none', 'plus', 'none', 'Prisma B'),
  'P-50-C': () => q50Prism('arrow', 'ring', 'none', 'Prisma C'),
  'P-50-D': () => q50Prism('none', 'ring', 'none', 'Prisma D'),
  'P-50-E': () => q50Prism('none', 'tris', 'none', 'Prisma E'),

  // P-51: Cube net + 5 wireframe 3D figures
  'P-51-PROMPT': () =>
    svg(
      '0 0 240 100',
      `<rect x="14" y="12" width="40" height="36" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
       <rect x="54" y="12" width="40" height="36" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
       <rect x="94" y="12" width="40" height="36" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
       <rect x="94" y="48" width="40" height="36" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
       <rect x="134" y="48" width="40" height="36" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
       <rect x="174" y="48" width="40" height="36" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>`,
      'Jaring-jaring 6 persegi',
      'diagram-svg'
    ),
  'P-51-A': () => svg('0 0 110 70', '<rect x="12" y="26" width="68" height="28" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12,26 L30,12 H98 L80,26 M98,12 V40 L80,54" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M30,12 V40 H98 M30,40 L12,54" fill="none" stroke="currentColor" stroke-dasharray="3 3" opacity="0.6"/>', 'Balok pipih A'),
  'P-51-B': () => svg('0 0 110 78', '<rect x="10" y="24" width="74" height="42" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M10,24 L26,10 H100 L84,24 M100,10 V52 L84,66" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M26,10 V52 H100 M26,52 L10,66" fill="none" stroke="currentColor" stroke-dasharray="3 3" opacity="0.6"/>', 'Balok panjang B'),
  'P-51-C': () => svg('0 0 92 92', '<rect x="14" y="28" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M14,28 L30,12 H78 L62,28 M78,12 V60 L62,76" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M30,12 V60 H78 M30,60 L14,76" fill="none" stroke="currentColor" stroke-dasharray="3 3" opacity="0.6"/>', 'Kubus C'),
  'P-51-D': () => svg('0 0 90 86', '<rect x="16" y="12" width="54" height="62" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="16" y1="26" x2="70" y2="26" stroke="currentColor" stroke-width="1.4"/><line x1="56" y1="12" x2="56" y2="74" stroke="currentColor" stroke-width="1.4"/>', 'Persegi terpotong D'),
  'P-51-E': () => svg('0 0 96 86', '<polygon points="28,12 68,12 82,74 14,74" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="22" y1="32" x2="74" y2="32" stroke="currentColor" stroke-width="1.4"/><line x1="28" y1="12" x2="22" y2="74" stroke="currentColor" stroke-width="1.3"/><line x1="68" y1="12" x2="74" y2="74" stroke="currentColor" stroke-width="1.3"/>', 'Limas terpancung E'),

  // P-52: Bird-needle ribbon (C mirrored)
  'P-52-A': () => q52Ribbon(0, false, 'Pilihan A'),
  'P-52-B': () => q52Ribbon(-40, false, 'Pilihan B'),
  'P-52-C': () => q52Ribbon(35, true, 'Pilihan C: pencerminan'),
  'P-52-D': () => q52Ribbon(-90, false, 'Pilihan D'),
  'P-52-E': () => q52Ribbon(75, false, 'Pilihan E'),

  // P-53: Oval pentagons (C has 4 black even, 3 white odd)
  'P-53-A': () => q53Oval(['W', 'B', 'W'], 'Pilihan A: 1 hitam, 2 putih'),
  'P-53-B': () => q53Oval(['W', 'B', 'B', 'B', 'W'], 'Pilihan B: 3 hitam, 2 putih'),
  'P-53-C': () => q53Oval(['W', 'W', 'B', 'B', 'W', 'B', 'B'], 'Pilihan C: 4 hitam, 3 putih'),
  'P-53-D': () => q53Oval(['B', 'W', 'B', 'W', 'B'], 'Pilihan D: 3 hitam, 2 putih'),
  'P-53-E': () => q53Oval(['W', 'B', 'B', 'B', 'W'], 'Pilihan E: 3 hitam, 2 putih'),

  // P-54: 3x3 Latin square shapes
  'P-54-PROMPT': () => {
    const cells = [
      ['tri', 'arrow'], ['circ', 'tri'], ['sq', 'star'],
      ['circ', 'star'], ['sq', 'arrow'], ['tri', 'tri'],
      ['sq', 'tri'], ['tri', 'star'], null,
    ];
    const body = cells
      .map((c, idx) => {
        const col = idx % 3;
        const row = Math.floor(idx / 3);
        const x = col * 72 + 8;
        const y = row * 72 + 8;
        if (!c) {
          return `<rect x="${x + 6}" y="${y + 6}" width="52" height="52" fill="none" stroke="currentColor" stroke-dasharray="4 3" opacity="0.5"/>
                  <text x="${x + 32}" y="${y + 34}" text-anchor="middle" dominant-baseline="central" class="svg-num svg-unknown">?</text>`;
        }
        return `<g transform="translate(${x},${y})">${q54Cell(c[0], c[1], true, 64)}</g>`;
      })
      .join('');
    return svg('0 0 232 232', body, 'Matriks 3x3 kombinasi bentuk luar dan simbol dalam', 'diagram-svg');
  },
  'P-54-A': () => svg('0 0 64 64', q54Cell('sq', 'star', false, 64), 'Persegi bintang putih'),
  'P-54-B': () => svg('0 0 64 64', q54Cell('circ', 'arrow', true, 64), 'Lingkaran panah ganda hitam'),
  'P-54-C': () => svg('0 0 64 64', q54Cell('tri', 'arrow', false, 64), 'Segitiga panah ganda putih'),
  'P-54-D': () => svg('0 0 64 64', q54Cell('circ', 'star', false, 64), 'Lingkaran bintang putih'),
  'P-54-E': () => svg('0 0 64 64', q54Cell('sq', 'tri', true, 64), 'Persegi segitiga hitam'),

  // P-55: Triangles with odd vs even (4) stars
  'P-55-A': () => q55Tri([[52, 34], [60, 52], [44, 62], [58, 76], [72, 76]], 'Segitiga A: 5 bintang'),
  'P-55-B': () => q55Tri([[52, 30], [44, 44], [58, 48], [46, 62], [32, 76], [52, 76], [72, 76]], 'Segitiga B: 7 bintang'),
  'P-55-C': () => q55Tri([[52, 38], [36, 72], [52, 72], [68, 72]], 'Segitiga C: 4 bintang'),
  'P-55-D': () => q55Tri([[52, 42], [36, 74], [68, 74]], 'Segitiga D: 3 bintang'),
  'P-55-E': () => q55Tri([[52, 24], [46, 38], [58, 42], [38, 54], [52, 54], [64, 58], [32, 74], [50, 74], [68, 74]], 'Segitiga E: 9 bintang'),

  // P-56: Oval + inner loop + 3 stars (C mirrored)
  'P-56-A': () => q56Oval(0, false, 'Pilihan A'),
  'P-56-B': () => q56Oval(90, false, 'Pilihan B'),
  'P-56-C': () => q56Oval(70, true, 'Pilihan C: pencerminan'),
  'P-56-D': () => q56Oval(180, false, 'Pilihan D'),
  'P-56-E': () => q56Oval(270, false, 'Pilihan E'),

  // P-57: Branching Y-claw rotating 90 deg CW
  'P-57-PROMPT': () =>
    svg(
      '0 0 340 96',
      `<g transform="translate(46,48) rotate(0)"><path d="M-3,30 L-3,6 L-22,-13 C-26,-17 -20,-24 -15,-20 L-5,-9 L-7,-20 L-1,-22 L2,-5 L15,-19 C20,-24 26,-17 20,-11 L4,6 L3,30 Z" class="svg-fill-surface" stroke="currentColor" stroke-width="1.5"/></g>
       <g transform="translate(132,48) rotate(90)"><path d="M-3,30 L-3,6 L-22,-13 C-26,-17 -20,-24 -15,-20 L-5,-9 L-7,-20 L-1,-22 L2,-5 L15,-19 C20,-24 26,-17 20,-11 L4,6 L3,30 Z" class="svg-fill-surface" stroke="currentColor" stroke-width="1.5"/></g>
       <g transform="translate(218,48) rotate(180)"><path d="M-3,30 L-3,6 L-22,-13 C-26,-17 -20,-24 -15,-20 L-5,-9 L-7,-20 L-1,-22 L2,-5 L15,-19 C20,-24 26,-17 20,-11 L4,6 L3,30 Z" class="svg-fill-surface" stroke="currentColor" stroke-width="1.5"/></g>
       <text x="300" y="50" text-anchor="middle" dominant-baseline="central" class="svg-letter svg-unknown">?</text>`,
      'Deret rotasi 90 derajat searah jarum jam bangun bercabang',
      'diagram-svg'
    ),
  'P-57-A': () => q57Claw(270, true, 'Pilihan A: pencerminan'),
  'P-57-B': () => q57Claw(270, false, 'Pilihan B: rotasi 270 derajat'),
  'P-57-C': () => q57Claw(180, false, 'Pilihan C'),
  'P-57-D': () => q57Claw(315, false, 'Pilihan D'),
  'P-57-E': () => q57Claw(0, false, 'Pilihan E'),

  // P-58: 5 shapes divided into 8 regions (C trapezoid is asymmetric)
  'P-58-A': () => svg('0 0 88 88', '<circle cx="44" cy="44" r="32" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/><line x1="44" y1="12" x2="44" y2="76" stroke="currentColor" stroke-width="1.3"/><line x1="12" y1="44" x2="76" y2="44" stroke="currentColor" stroke-width="1.3"/><line x1="21" y1="21" x2="67" y2="67" stroke="currentColor" stroke-width="1.3"/><line x1="67" y1="21" x2="21" y2="67" stroke="currentColor" stroke-width="1.3"/>', 'Lingkaran dibagi 8'),
  'P-58-B': () => svg('0 0 88 88', '<rect x="14" y="14" width="60" height="60" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/><line x1="44" y1="14" x2="44" y2="74" stroke="currentColor" stroke-width="1.3"/><line x1="14" y1="44" x2="74" y2="44" stroke="currentColor" stroke-width="1.3"/><line x1="14" y1="14" x2="74" y2="74" stroke="currentColor" stroke-width="1.3"/><line x1="74" y1="14" x2="14" y2="74" stroke="currentColor" stroke-width="1.3"/>', 'Persegi dibagi 8'),
  'P-58-C': () => svg('0 0 100 84', '<polygon points="28,16 72,16 90,68 10,68" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/><line x1="50" y1="16" x2="50" y2="68" stroke="currentColor" stroke-width="1.3"/><line x1="19" y1="42" x2="81" y2="42" stroke="currentColor" stroke-width="1.3"/><line x1="28" y1="16" x2="90" y2="68" stroke="currentColor" stroke-width="1.3"/><line x1="72" y1="16" x2="10" y2="68" stroke="currentColor" stroke-width="1.3"/>', 'Trapesium dibagi garis'),
  'P-58-D': () => svg('0 0 92 88', '<polygon points="28,14 64,14 82,44 64,74 28,74 10,44" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/><line x1="10" y1="44" x2="82" y2="44" stroke="currentColor" stroke-width="1.3"/><line x1="28" y1="14" x2="64" y2="74" stroke="currentColor" stroke-width="1.3"/><line x1="64" y1="14" x2="28" y2="74" stroke="currentColor" stroke-width="1.3"/><line x1="46" y1="14" x2="46" y2="74" stroke="currentColor" stroke-width="1.3"/>', 'Segi enam dibagi garis'),
  'P-58-E': () => svg('0 0 88 88', '<polygon points="44,10 78,44 44,78 10,44" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/><line x1="44" y1="10" x2="44" y2="78" stroke="currentColor" stroke-width="1.3"/><line x1="10" y1="44" x2="78" y2="44" stroke="currentColor" stroke-width="1.3"/><line x1="27" y1="27" x2="61" y2="61" stroke="currentColor" stroke-width="1.3"/><line x1="61" y1="27" x2="27" y2="61" stroke="currentColor" stroke-width="1.3"/>', 'Belah ketupat dibagi 8'),

  // P-59: Circle + asymmetric star (B mirrored)
  'P-59-A': () => q59Star(0, false, 'Pilihan A'),
  'P-59-B': () => q59Star(18, true, 'Pilihan B: pencerminan'),
  'P-59-C': () => q59Star(58, false, 'Pilihan C'),
  'P-59-D': () => q59Star(112, false, 'Pilihan D'),
  'P-59-E': () => q59Star(-72, false, 'Pilihan E'),

  // P-60: Flower buds with 4, 5, 6, 7, 7 petals
  'P-60-A': () => q60Flower(4, 'Bunga A: 4 kelopak'),
  'P-60-B': () => q60Flower(5, 'Bunga B: 5 kelopak'),
  'P-60-C': () => q60Flower(6, 'Bunga C: 6 kelopak'),
  'P-60-D': () => q60Flower(7, 'Bunga D: 7 kelopak'),
  'P-60-E': () => q60Flower(7, 'Bunga E: 7 kelopak (seharusnya 8)'),
};
