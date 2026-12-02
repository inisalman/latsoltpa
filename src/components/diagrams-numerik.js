// Crisp inline SVG diagrams for Numerik Matematika Berpola (N-31 to N-40)
// Uses CSS custom properties (--ink, --surface, --border-strong, --accent) so both Light and Dark mode render cleanly.

function svgWrap(viewBox, inner, label) {
  return `<svg class="diagram-svg" viewBox="${viewBox}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
}

function txt(x, y, val, extraClass = '') {
  const isUnknown = val === '?' || val === 'x';
  return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" class="svg-num ${isUnknown ? 'svg-unknown' : ''} ${extraClass}">${val}</text>`;
}

function diamondCard(ox, tl, tr, bl, br, center) {
  const cx = ox + 65;
  const cy = 65;
  return `
    <g>
      <polygon points="${cx},10 ${ox + 120},${cy} ${cx},120 ${ox + 10},${cy}" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <line x1="${cx}" y1="10" x2="${cx}" y2="120" stroke="currentColor" stroke-width="1.3"/>
      <line x1="${ox + 10}" y1="${cy}" x2="${ox + 120}" y2="${cy}" stroke="currentColor" stroke-width="1.3"/>
      <circle cx="${cx}" cy="${cy}" r="18" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
      ${txt(cx - 22, cy - 18, tl)}
      ${txt(cx + 22, cy - 18, tr)}
      ${txt(cx - 22, cy + 18, bl)}
      ${txt(cx + 22, cy + 18, br)}
      ${txt(cx, cy, center)}
    </g>
  `;
}

function ovalRow(oy, nums, last) {
  const xs = [35, 92, 149, 206];
  const circles = xs
    .map(
      (x, i) => `
      <circle cx="${x}" cy="${oy}" r="24" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
      ${txt(x, oy, nums[i])}
    `
    )
    .join('');
  return `
    <g>
      ${circles}
      <ellipse cx="294" cy="${oy}" rx="44" ry="22" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
      ${txt(294, oy, last)}
    </g>
  `;
}

function treeCard(ox, a, b, c, d) {
  const cx = ox + 62;
  return `
    <g>
      <line x1="${cx - 34}" y1="44" x2="${cx}" y2="78" stroke="currentColor" stroke-width="1.5"/>
      <line x1="${cx + 34}" y1="44" x2="${cx}" y2="78" stroke="currentColor" stroke-width="1.5"/>
      <line x1="${cx}" y1="104" x2="${cx}" y2="124" stroke="currentColor" stroke-width="1.5"/>
      <circle cx="${cx - 34}" cy="34" r="21" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
      <circle cx="${cx + 34}" cy="34" r="21" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
      <rect x="${cx - 25}" y="76" width="50" height="28" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
      <polygon points="${cx - 24},124 ${cx + 24},124 ${cx + 34},140 ${cx + 24},156 ${cx - 24},156 ${cx - 34},140" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
      ${txt(cx - 34, 34, a)}
      ${txt(cx + 34, 34, b)}
      ${txt(cx, 90, c)}
      ${txt(cx, 140, d)}
    </g>
  `;
}

function arrowGroup(ox, oy, bl, br, tl, tr) {
  return `
    <g transform="translate(${ox},${oy})">
      <line x1="56" y1="68" x2="76" y2="68" stroke="currentColor" stroke-width="1.6" marker-end="url(#arrowhead)"/>
      <line x1="102" y1="50" x2="102" y2="38" stroke="currentColor" stroke-width="1.6" marker-end="url(#arrowhead)"/>
      <line x1="126" y1="20" x2="146" y2="20" stroke="currentColor" stroke-width="1.6" marker-end="url(#arrowhead)"/>
      <ellipse cx="32" cy="68" rx="24" ry="16" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
      <ellipse cx="102" cy="68" rx="24" ry="16" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
      <ellipse cx="102" cy="20" rx="24" ry="16" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
      <ellipse cx="172" cy="20" rx="24" ry="16" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
      ${txt(32, 68, bl)}
      ${txt(102, 68, br)}
      ${txt(102, 20, tl)}
      ${txt(172, 20, tr)}
    </g>
  `;
}

function flankBox(ox, lt, lb, mid, rt, rb) {
  return `
    <g transform="translate(${ox},14)">
      <rect x="0" y="0" width="44" height="36" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
      <rect x="0" y="36" width="44" height="36" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
      <rect x="116" y="0" width="44" height="36" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
      <rect x="116" y="36" width="44" height="36" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
      <ellipse cx="80" cy="36" rx="34" ry="20" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
      ${txt(22, 18, lt)}
      ${txt(22, 54, lb)}
      ${txt(80, 36, mid)}
      ${txt(138, 18, rt)}
      ${txt(138, 54, rb)}
    </g>
  `;
}

function towerFig(ox, left, right, mid, top) {
  const cx = ox + 72;
  return `
    <g>
      <ellipse cx="${cx - 46}" cy="108" rx="24" ry="18" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
      <ellipse cx="${cx + 46}" cy="108" rx="24" ry="18" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
      <rect x="${cx - 20}" y="58" width="40" height="72" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
      <polygon points="${cx},12 ${cx - 20},58 ${cx + 20},58" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
      ${txt(cx - 46, 108, left)}
      ${txt(cx + 46, 108, right)}
      ${txt(cx, 82, mid)}
      ${txt(cx, 44, top)}
    </g>
  `;
}

function wingTriangle(ox, left, mid, right) {
  const cx = ox + 90;
  return `
    <g>
      <ellipse cx="${cx - 46}" cy="76" rx="30" ry="20" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
      <ellipse cx="${cx + 46}" cy="76" rx="30" ry="20" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
      <polygon points="${cx},12 ${cx - 32},98 ${cx + 32},98" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
      ${txt(cx - 46, 76, left)}
      ${txt(cx, 66, mid)}
      ${txt(cx + 46, 76, right)}
    </g>
  `;
}

function hexBowtie(ox, a, mid, b) {
  return `
    <g transform="translate(${ox},14)">
      <polygon points="16,0 48,0 62,24 48,48 16,48 2,24" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
      <circle cx="84" cy="24" r="22" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
      <polygon points="120,0 152,0 166,24 152,48 120,48 106,24" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
      ${txt(32, 24, a)}
      ${txt(84, 24, mid)}
      ${txt(136, 24, b)}
    </g>
  `;
}

function ovalChain(oy, topVals, bottomVal) {
  const xs = [38, 106, 174, 242, 310];
  return `
    <g>
      ${xs
        .map(
          (x, i) => `
        <ellipse cx="${x}" cy="${oy}" rx="32" ry="18" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
        ${txt(x, oy, topVals[i])}
      `
        )
        .join('')}
      <ellipse cx="310" cy="${oy + 38}" rx="32" ry="18" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
      ${txt(310, oy + 38, bottomVal)}
    </g>
  `;
}

function houseFig(ox, roof, tl, tr, bl, br) {
  return `
    <g transform="translate(${ox},10)">
      <polygon points="54,4 4,56 104,56" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
      <rect x="4" y="56" width="50" height="36" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
      <rect x="54" y="56" width="50" height="36" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
      <rect x="4" y="92" width="50" height="36" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
      <rect x="54" y="92" width="50" height="36" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
      ${txt(54, 38, roof)}
      ${txt(29, 74, tl)}
      ${txt(79, 74, tr)}
      ${txt(29, 110, bl)}
      ${txt(79, 110, br)}
    </g>
  `;
}

export const NUMERIK_DIAGRAMS = {
  'N-31': () =>
    svgWrap(
      '0 0 420 130',
      `${diamondCard(6, 4, 23, 1, 6, 20)}${diamondCard(144, 32, 4, 27, 4, 5)}${diamondCard(282, 15, 6, 8, 2, '?')}`,
      'Tiga pola belah ketupat dengan angka tengah 20, 5, dan tanda tanya'
    ),
  'N-32': () =>
    svgWrap(
      '0 0 350 136',
      `${ovalRow(34, [42, 3, 6, 11], 62)}${ovalRow(98, [4, 19, 21, 3], '?')}`,
      'Dua deret empat lingkaran dan satu elips hasil'
    ),
  'N-33': () =>
    svgWrap(
      '0 0 420 170',
      `${treeCard(10, 2, 3, 6, 30)}${treeCard(148, 6, 11, 3, 51)}${treeCard(286, 7, 7, 5, 'x')}`,
      'Tiga diagram pohon lingkaran, persegi panjang, dan segi enam'
    ),
  'N-34': () =>
    svgWrap(
      '0 0 440 200',
      `<defs><marker id="arrowhead" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="currentColor"/></marker></defs>
      ${arrowGroup(8, 6, 3, 18, 7, 3)}
      ${arrowGroup(226, 6, 20, 16, 3, 12)}
      ${arrowGroup(118, 108, 18, 24, 6, '?')}`,
      'Tiga diagram elips berpanah menuju angka hasil'
    ),
  'N-35': () =>
    svgWrap(
      '0 0 380 100',
      `${flankBox(10, 16, 7, 9, 5, 4)}${flankBox(206, 7, 3, '?', 12, 2)}`,
      'Dua pola dua pasang kotak mengapit elips tengah'
    ),
  'N-36': () =>
    svgWrap(
      '0 0 450 144',
      `${towerFig(4, 9, 11, 33, 3)}${towerFig(154, 3, 14, 6, 7)}${towerFig(304, 12, 15, 20, '?')}`,
      'Tiga menara beratap segitiga diapit dua elips'
    ),
  'N-37': () =>
    svgWrap(
      '0 0 390 112',
      `${wingTriangle(8, 5, 30, 6)}${wingTriangle(202, 9, 'x', 7)}`,
      'Dua segitiga diapit dua elips'
    ),
  'N-38': () =>
    svgWrap(
      '0 0 544 76',
      `${hexBowtie(6, 78, 40, 38)}${hexBowtie(188, 5, 1, 4)}${hexBowtie(370, 21, 'x', 18)}`,
      'Tiga rangkaian segi enam, lingkaran, dan segi enam'
    ),
  'N-39': () =>
    svgWrap(
      '0 0 356 174',
      `${ovalChain(26, [14, 20, 63, 14, 10], 11)}${ovalChain(110, [15, 6, 9, 7, 12], 'x')}`,
      'Dua baris lima elips atas dan satu elips hasil di bawah'
    ),
  'N-40': () =>
    svgWrap(
      '0 0 378 144',
      `${houseFig(10, 3, 12, 5, 6, 8)}${houseFig(134, 4, 36, 1, 23, 10)}${houseFig(258, '?', 6, 19, 9, 9)}`,
      'Tiga gambar rumah dengan empat kotak angka dan atap'
    ),
};
