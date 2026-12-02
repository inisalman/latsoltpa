// Crisp inline SVG visuals for Paket 2:
// - P2-CHART-1: Grouped bar chart (Kopi Koperasi Nusantara 2020-2024)
// - P2-G1..P2-G8: 8 Spatial/Figural reasoning puzzles

function svg(vb, body, label, cls = 'fig-svg') {
  return `<svg class="${cls}" viewBox="${vb}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
}

function regularPoly(cx, cy, r, sides, rotDeg = -90) {
  const pts = [];
  for (let i = 0; i < sides; i++) {
    const a = ((rotDeg + (i * 360) / sides) * Math.PI) / 180;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(' ');
}

function g1Shape(sides, dotPos, label) {
  const cx = 44;
  const cy = 44;
  const offsets = { top: [0, -14], right: [14, 0], bottom: [0, 14], left: [-14, 0] };
  const [dx, dy] = offsets[dotPos] || [0, 0];
  return svg(
    '0 0 88 88',
    `<polygon points="${regularPoly(cx, cy, 30, sides, sides === 4 ? -45 : -90)}" class="svg-fill-surface" stroke="currentColor" stroke-width="1.8"/>
     <circle cx="${cx + dx}" cy="${cy + dy}" r="6" fill="currentColor"/>`,
    label
  );
}

function g2Cell(kind, size = 64) {
  const m = size / 2;
  const p = 12;
  const e = size - 12;
  const box = `<rect x="4" y="4" width="${size - 8}" height="${size - 8}" class="svg-fill-surface" stroke="currentColor" stroke-width="1.3" opacity="0.45"/>`;
  switch (kind) {
    case 'v':
      return `${box}<line x1="${m}" y1="${p}" x2="${m}" y2="${e}" stroke="currentColor" stroke-width="2.4"/>`;
    case 'h':
      return `${box}<line x1="${p}" y1="${m}" x2="${e}" y2="${m}" stroke="currentColor" stroke-width="2.4"/>`;
    case 'plus':
      return `${box}<line x1="${m}" y1="${p}" x2="${m}" y2="${e}" stroke="currentColor" stroke-width="2.4"/><line x1="${p}" y1="${m}" x2="${e}" y2="${m}" stroke="currentColor" stroke-width="2.4"/>`;
    case 'd1':
      return `${box}<line x1="${p}" y1="${p}" x2="${e}" y2="${e}" stroke="currentColor" stroke-width="2.4"/>`;
    case 'd2':
      return `${box}<line x1="${e}" y1="${p}" x2="${p}" y2="${e}" stroke="currentColor" stroke-width="2.4"/>`;
    case 'x':
      return `${box}<line x1="${p}" y1="${p}" x2="${e}" y2="${e}" stroke="currentColor" stroke-width="2.4"/><line x1="${e}" y1="${p}" x2="${p}" y2="${e}" stroke="currentColor" stroke-width="2.4"/>`;
    case 'sq':
      return `${box}<rect x="${p}" y="${p}" width="${e - p}" height="${e - p}" fill="none" stroke="currentColor" stroke-width="2.4"/>`;
    case 'sqPlus':
      return `${box}<rect x="${p}" y="${p}" width="${e - p}" height="${e - p}" fill="none" stroke="currentColor" stroke-width="2.4"/><line x1="${m}" y1="${p}" x2="${m}" y2="${e}" stroke="currentColor" stroke-width="2.4"/><line x1="${p}" y1="${m}" x2="${e}" y2="${m}" stroke="currentColor" stroke-width="2.4"/>`;
    case 'sqX':
      return `${box}<rect x="${p}" y="${p}" width="${e - p}" height="${e - p}" fill="none" stroke="currentColor" stroke-width="2.4"/><line x1="${p}" y1="${p}" x2="${e}" y2="${e}" stroke="currentColor" stroke-width="2.4"/><line x1="${e}" y1="${p}" x2="${p}" y2="${e}" stroke="currentColor" stroke-width="2.4"/>`;
    case 'sqV':
      return `${box}<rect x="${p}" y="${p}" width="${e - p}" height="${e - p}" fill="none" stroke="currentColor" stroke-width="2.4"/><line x1="${m}" y1="${p}" x2="${m}" y2="${e}" stroke="currentColor" stroke-width="2.4"/>`;
    case 'sqH':
      return `${box}<rect x="${p}" y="${p}" width="${e - p}" height="${e - p}" fill="none" stroke="currentColor" stroke-width="2.4"/><line x1="${p}" y1="${m}" x2="${e}" y2="${m}" stroke="currentColor" stroke-width="2.4"/>`;
    default:
      return box;
  }
}

function g3Arrow(rotDeg, mirror, label) {
  return svg(
    '0 0 92 92',
    `<g transform="translate(46,46) scale(${mirror ? -1 : 1},1) rotate(${rotDeg})">
      <line x1="0" y1="28" x2="0" y2="-24" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
      <polygon points="0,-32 -10,-16 10,-16" fill="currentColor"/>
      <line x1="0" y1="6" x2="22" y2="6" stroke="currentColor" stroke-width="2.4"/>
      <circle cx="24" cy="6" r="5" fill="currentColor"/>
      <rect x="-12" y="20" width="12" height="8" class="svg-fill-surface" stroke="currentColor" stroke-width="1.8"/>
    </g>`,
    label
  );
}

function g4Cube(top, left, right, label) {
  return svg(
    '0 0 96 96',
    `<polygon points="48,12 82,28 48,44 14,28" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
     <polygon points="14,28 48,44 48,84 14,68" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
     <polygon points="82,28 48,44 48,84 82,68" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
     <text x="48" y="29" text-anchor="middle" dominant-baseline="central" class="svg-num">${top}</text>
     <text x="31" y="56" text-anchor="middle" dominant-baseline="central" class="svg-num">${left}</text>
     <text x="65" y="56" text-anchor="middle" dominant-baseline="central" class="svg-num">${right}</text>`,
    label
  );
}

function g5Shape(outer, inner, innerFilled, outerFilled, label) {
  const oEl =
    outer === 'circ'
      ? `<circle cx="44" cy="44" r="32" fill="${outerFilled ? 'currentColor' : 'var(--surface)'}" stroke="currentColor" stroke-width="2.2"/>`
      : outer === 'sq'
      ? `<rect x="12" y="12" width="64" height="64" fill="${outerFilled ? 'currentColor' : 'var(--surface)'}" stroke="currentColor" stroke-width="2.2"/>`
      : `<polygon points="44,10 78,74 10,74" fill="${outerFilled ? 'currentColor' : 'var(--surface)'}" stroke="currentColor" stroke-width="2.2"/>`;
  const iy = outer === 'tri' ? 54 : 44;
  const iColor = innerFilled ? 'currentColor' : 'var(--surface)';
  const iEl =
    inner === 'circ'
      ? `<circle cx="44" cy="${iy}" r="14" fill="${iColor}" stroke="currentColor" stroke-width="1.8"/>`
      : inner === 'sq'
      ? `<rect x="32" y="${iy - 12}" width="24" height="24" fill="${iColor}" stroke="currentColor" stroke-width="1.8"/>`
      : `<polygon points="44,${iy - 14} 58,${iy + 12} 30,${iy + 12}" fill="${iColor}" stroke="currentColor" stroke-width="1.8"/>`;
  return svg('0 0 88 88', `${oEl}${iEl}`, label);
}

function g6Grid(dotCell, crossCell, label, size = 84) {
  const step = 24;
  const ox = (size - step * 3) / 2;
  const oy = ox;
  let cells = '';
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const x = ox + c * step;
      const y = oy + r * step;
      cells += `<rect x="${x}" y="${y}" width="${step}" height="${step}" class="svg-fill-surface" stroke="currentColor" stroke-width="1.3"/>`;
    }
  }
  const dc = ox + dotCell[1] * step + step / 2;
  const dr = oy + dotCell[0] * step + step / 2;
  const xc = ox + crossCell[1] * step + step / 2;
  const xr = oy + crossCell[0] * step + step / 2;
  return svg(
    `0 0 ${size} ${size}`,
    `${cells}
     <circle cx="${dc}" cy="${dr}" r="6.5" fill="currentColor"/>
     <line x1="${xc - 6}" y1="${xr - 6}" x2="${xc + 6}" y2="${xr + 6}" stroke="currentColor" stroke-width="2.2"/>
     <line x1="${xc + 6}" y1="${xr - 6}" x2="${xc - 6}" y2="${xr + 6}" stroke="currentColor" stroke-width="2.2"/>`,
    label
  );
}

function g8Pattern(flipX, flipY, label) {
  return svg(
    '0 0 92 92',
    `<g transform="translate(46,46) scale(${flipX ? -1 : 1},${flipY ? -1 : 1})">
      <rect x="-34" y="-34" width="68" height="68" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
      <circle cx="-16" cy="-16" r="8" fill="currentColor"/>
      <line x1="-22" y1="2" x2="14" y2="2" stroke="currentColor" stroke-width="2.4"/>
      <polygon points="24,2 10,-6 10,10" fill="currentColor"/>
      <polygon points="16,12 26,28 6,28" fill="none" stroke="currentColor" stroke-width="2"/>
    </g>`,
    label
  );
}

export const PAKET2_DIAGRAMS = {
  // Grouped Bar Chart for Interpretasi Data (P2-N-41 to P2-N-45)
  'P2-CHART-1': () => {
    const rows = [
      { year: '2020', prod: 120, exp: 72 },
      { year: '2021', prod: 150, exp: 90 },
      { year: '2022', prod: 140, exp: 98 },
      { year: '2023', prod: 180, exp: 126 },
      { year: '2024', prod: 210, exp: 168 },
    ];
    const w = 480;
    const h = 262;
    const padL = 44;
    const padR = 16;
    const padT = 62;
    const padB = 46;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const maxV = 240;
    const colW = plotW / rows.length;

    const yGrid = [0, 60, 120, 180, 240]
      .map((v) => {
        const y = padT + plotH - (v / maxV) * plotH;
        return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${w - padR}" y2="${y.toFixed(1)}" stroke="var(--border)" stroke-width="1"/>
                <text x="${padL - 8}" y="${y.toFixed(1)}" text-anchor="end" dominant-baseline="central" class="chart-axis">${v}</text>`;
      })
      .join('');

    const bars = rows
      .map((r, i) => {
        const cx = padL + i * colW + colW / 2;
        const bw = 24;
        const pH = (r.prod / maxV) * plotH;
        const eH = (r.exp / maxV) * plotH;
        const pY = padT + plotH - pH;
        const eY = padT + plotH - eH;
        return `
          <rect x="${(cx - bw - 2).toFixed(1)}" y="${pY.toFixed(1)}" width="${bw}" height="${pH.toFixed(1)}" rx="2" fill="var(--cobalt)"/>
          <text x="${(cx - bw / 2 - 2).toFixed(1)}" y="${(pY - 5).toFixed(1)}" text-anchor="middle" class="chart-val">${r.prod}</text>
          <rect x="${(cx + 2).toFixed(1)}" y="${eY.toFixed(1)}" width="${bw}" height="${eH.toFixed(1)}" rx="2" fill="var(--emerald)"/>
          <text x="${(cx + bw / 2 + 2).toFixed(1)}" y="${(eY - 5).toFixed(1)}" text-anchor="middle" class="chart-val">${r.exp}</text>
          <text x="${cx.toFixed(1)}" y="${h - 22}" text-anchor="middle" class="chart-axis">${r.year}</text>
        `;
      })
      .join('');

    return svg(
      `0 0 ${w} ${h}`,
      `<text x="${padL}" y="18" class="chart-val">Volume Produksi &amp; Ekspor Kopi Koperasi Nusantara (Ton)</text>
       <rect x="${padL}" y="30" width="11" height="11" rx="2" fill="var(--cobalt)"/>
       <text x="${padL + 16}" y="39" class="chart-axis">Produksi</text>
       <rect x="${padL + 92}" y="30" width="11" height="11" rx="2" fill="var(--emerald)"/>
       <text x="${padL + 108}" y="39" class="chart-axis">Ekspor</text>
       ${yGrid}
       ${bars}`,
      'Grafik batang volume produksi dan ekspor kopi Koperasi Nusantara tahun 2020 sampai 2024',
      'diagram-svg'
    );
  },

  // P2-G1: Polygon sides + rotating dot
  'P2-G1-PROMPT': () =>
    svg(
      '0 0 360 96',
      `<g transform="translate(4,4)"><polygon points="${regularPoly(44, 44, 30, 3, -90)}" class="svg-fill-surface" stroke="currentColor" stroke-width="1.8"/><circle cx="44" cy="30" r="5.5" fill="currentColor"/></g>
       <g transform="translate(94,4)"><polygon points="${regularPoly(44, 44, 30, 4, -45)}" class="svg-fill-surface" stroke="currentColor" stroke-width="1.8"/><circle cx="58" cy="44" r="5.5" fill="currentColor"/></g>
       <g transform="translate(184,4)"><polygon points="${regularPoly(44, 44, 30, 5, -90)}" class="svg-fill-surface" stroke="currentColor" stroke-width="1.8"/><circle cx="44" cy="58" r="5.5" fill="currentColor"/></g>
       <rect x="280" y="16" width="64" height="64" fill="none" stroke="currentColor" stroke-dasharray="4 3" opacity="0.55"/>
       <text x="312" y="50" text-anchor="middle" dominant-baseline="central" class="svg-letter svg-unknown">?</text>`,
      'Deret segitiga, persegi, segi lima dengan titik berputar 90 derajat searah jarum jam',
      'diagram-svg'
    ),
  'P2-G1-A': () => g1Shape(6, 'top', 'Segi enam titik atas'),
  'P2-G1-B': () => g1Shape(6, 'right', 'Segi enam titik kanan'),
  'P2-G1-C': () => g1Shape(6, 'left', 'Segi enam titik kiri'),
  'P2-G1-D': () => g1Shape(5, 'left', 'Segi lima titik kiri'),
  'P2-G1-E': () => g1Shape(7, 'bottom', 'Segi tujuh titik bawah'),

  // P2-G2: 3x3 Superposition matrix
  'P2-G2-PROMPT': () => {
    const items = ['v', 'h', 'plus', 'd1', 'd2', 'x', 'sq', 'plus', null];
    const body = items
      .map((kind, i) => {
        const x = (i % 3) * 72 + 8;
        const y = Math.floor(i / 3) * 72 + 8;
        if (!kind) {
          return `<rect x="${x + 4}" y="${y + 4}" width="56" height="56" fill="none" stroke="currentColor" stroke-dasharray="4 3" opacity="0.55"/>
                  <text x="${x + 32}" y="${y + 34}" text-anchor="middle" dominant-baseline="central" class="svg-num svg-unknown">?</text>`;
        }
        return `<g transform="translate(${x},${y})">${g2Cell(kind, 64)}</g>`;
      })
      .join('');
    return svg('0 0 232 232', body, 'Matriks 3x3 penggabungan garis kolom 1 dan kolom 2 menjadi kolom 3', 'diagram-svg');
  },
  'P2-G2-A': () => svg('0 0 64 64', g2Cell('sqX', 64), 'Persegi dengan tanda silang'),
  'P2-G2-B': () => svg('0 0 64 64', g2Cell('sqPlus', 64), 'Persegi dengan tanda tambah'),
  'P2-G2-C': () => svg('0 0 64 64', g2Cell('sqV', 64), 'Persegi dengan garis vertikal'),
  'P2-G2-D': () => svg('0 0 64 64', g2Cell('sqH', 64), 'Persegi dengan garis horizontal'),
  'P2-G2-E': () => svg('0 0 64 64', g2Cell('x', 64), 'Tanda silang tanpa persegi'),

  // P2-G3: Asymmetric arrow chirality (D mirrored)
  'P2-G3-A': () => g3Arrow(0, false, 'Pilihan A'),
  'P2-G3-B': () => g3Arrow(90, false, 'Pilihan B'),
  'P2-G3-C': () => g3Arrow(180, false, 'Pilihan C'),
  'P2-G3-D': () => g3Arrow(90, true, 'Pilihan D: pencerminan'),
  'P2-G3-E': () => g3Arrow(270, false, 'Pilihan E'),

  // P2-G4: Numbered cube net (opposite pairs: 1-4, 2-5, 3-6)
  'P2-G4-PROMPT': () => {
    const squares = [
      [88, 12, '1'],
      [48, 52, '2'],
      [88, 52, '3'],
      [128, 52, '5'],
      [88, 92, '4'],
      [88, 132, '6'],
    ];
    const body = squares
      .map(
        ([x, y, n]) =>
          `<rect x="${x}" y="${y}" width="40" height="40" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
           <text x="${x + 20}" y="${y + 20}" text-anchor="middle" dominant-baseline="central" class="svg-num">${n}</text>`
      )
      .join('');
    return svg('0 0 216 184', body, 'Jaring-jaring kubus bernomor 1 sampai 6', 'diagram-svg');
  },
  'P2-G4-A': () => g4Cube('1', '2', '3', 'Kubus A: sisi 1, 2, 3'),
  'P2-G4-B': () => g4Cube('1', '4', '2', 'Kubus B: sisi 1, 4, 2'),
  'P2-G4-C': () => g4Cube('2', '5', '3', 'Kubus C: sisi 2, 5, 3'),
  'P2-G4-D': () => g4Cube('3', '6', '1', 'Kubus D: sisi 3, 6, 1'),
  'P2-G4-E': () => g4Cube('4', '1', '6', 'Kubus E: sisi 4, 1, 6'),

  // P2-G5: Figural analogy (swap outer/inner)
  'P2-G5-PROMPT': () =>
    svg(
      '0 0 320 180',
      `<g transform="translate(12,6)"><circle cx="44" cy="40" r="30" class="svg-fill-surface" stroke="currentColor" stroke-width="2"/><rect x="33" y="29" width="22" height="22" fill="currentColor"/></g>
       <text x="150" y="48" text-anchor="middle" class="svg-num" style="font-size:22px;">&rarr;</text>
       <g transform="translate(198,6)"><rect x="14" y="10" width="60" height="60" class="svg-fill-surface" stroke="currentColor" stroke-width="2"/><circle cx="44" cy="40" r="14" fill="currentColor"/></g>
       <line x1="16" y1="90" x2="304" y2="90" stroke="var(--border)" stroke-width="1.2"/>
       <g transform="translate(12,96)"><rect x="14" y="10" width="60" height="60" class="svg-fill-surface" stroke="currentColor" stroke-width="2"/><polygon points="44,26 58,52 30,52" fill="currentColor"/></g>
       <text x="150" y="138" text-anchor="middle" class="svg-num" style="font-size:22px;">&rarr;</text>
       <rect x="212" y="106" width="60" height="60" fill="none" stroke="currentColor" stroke-dasharray="4 3" opacity="0.55"/>
       <text x="242" y="138" text-anchor="middle" dominant-baseline="central" class="svg-letter svg-unknown">?</text>`,
      'Analogi figural pertukaran bangun luar dan dalam',
      'diagram-svg'
    ),
  'P2-G5-A': () => g5Shape('tri', 'tri', true, false, 'Segitiga dalam segitiga'),
  'P2-G5-B': () => g5Shape('sq', 'circ', true, false, 'Lingkaran dalam persegi'),
  'P2-G5-C': () => g5Shape('circ', 'sq', true, false, 'Persegi dalam lingkaran'),
  'P2-G5-D': () => g5Shape('tri', 'sq', false, false, 'Persegi putih dalam segitiga'),
  'P2-G5-E': () => g5Shape('tri', 'sq', true, false, 'Persegi hitam dalam segitiga putih'),

  // P2-G6: 3x3 grid movement
  'P2-G6-PROMPT': () => {
    const steps = [
      [[0, 0], [0, 1]],
      [[0, 2], [1, 1]],
      [[2, 2], [2, 1]],
    ];
    const body = steps
      .map(([d, c], idx) => {
        const ox = idx * 88 + 6;
        let g = '';
        for (let rr = 0; rr < 3; rr++) {
          for (let cc = 0; cc < 3; cc++) {
            g += `<rect x="${ox + cc * 24}" y="${10 + rr * 24}" width="24" height="24" class="svg-fill-surface" stroke="currentColor" stroke-width="1.3"/>`;
          }
        }
        const dx = ox + d[1] * 24 + 12;
        const dy = 10 + d[0] * 24 + 12;
        const xx = ox + c[1] * 24 + 12;
        const xy = 10 + c[0] * 24 + 12;
        return `${g}
          <circle cx="${dx}" cy="${dy}" r="6" fill="currentColor"/>
          <line x1="${xx - 5.5}" y1="${xy - 5.5}" x2="${xx + 5.5}" y2="${xy + 5.5}" stroke="currentColor" stroke-width="2"/>
          <line x1="${xx + 5.5}" y1="${xy - 5.5}" x2="${xx - 5.5}" y2="${xy + 5.5}" stroke="currentColor" stroke-width="2"/>`;
      })
      .join('');
    return svg(
      '0 0 348 94',
      `${body}
       <rect x="272" y="10" width="72" height="72" fill="none" stroke="currentColor" stroke-dasharray="4 3" opacity="0.55"/>
       <text x="308" y="48" text-anchor="middle" dominant-baseline="central" class="svg-letter svg-unknown">?</text>`,
      'Pergerakan 2 simbol pada kisi 3x3 selama tiga langkah',
      'diagram-svg'
    );
  },
  'P2-G6-A': () => g6Grid([2, 0], [0, 1], 'Pilihan A'),
  'P2-G6-B': () => g6Grid([2, 0], [1, 1], 'Pilihan B: titik kiri bawah, silang tengah'),
  'P2-G6-C': () => g6Grid([0, 0], [1, 1], 'Pilihan C'),
  'P2-G6-D': () => g6Grid([2, 2], [1, 1], 'Pilihan D'),
  'P2-G6-E': () => g6Grid([2, 0], [2, 1], 'Pilihan E'),

  // P2-G7: Shaded area fraction (4 are 1/2, C is 1/4)
  'P2-G7-A': () => svg('0 0 88 88', '<rect x="14" y="14" width="60" height="60" class="svg-fill-surface" stroke="currentColor" stroke-width="1.8"/><rect x="14" y="14" width="30" height="60" fill="currentColor" opacity="0.82"/>', 'Persegi terarsir setengah'),
  'P2-G7-B': () => svg('0 0 88 88', '<circle cx="44" cy="44" r="30" class="svg-fill-surface" stroke="currentColor" stroke-width="1.8"/><path d="M44,14 A30,30 0 0,1 44,74 Z" fill="currentColor" opacity="0.82"/>', 'Lingkaran terarsir setengah'),
  'P2-G7-C': () => svg('0 0 88 88', '<circle cx="44" cy="44" r="30" class="svg-fill-surface" stroke="currentColor" stroke-width="1.8"/><path d="M44,44 L44,14 A30,30 0 0,1 74,44 Z" fill="currentColor" opacity="0.82"/><line x1="44" y1="14" x2="44" y2="74" stroke="currentColor" stroke-width="1.4"/><line x1="14" y1="44" x2="74" y2="44" stroke="currentColor" stroke-width="1.4"/>', 'Lingkaran terarsir seperempat'),
  'P2-G7-D': () => svg('0 0 88 88', '<rect x="14" y="14" width="60" height="60" class="svg-fill-surface" stroke="currentColor" stroke-width="1.8"/><rect x="14" y="14" width="30" height="30" fill="currentColor" opacity="0.82"/><rect x="44" y="44" width="30" height="30" fill="currentColor" opacity="0.82"/><line x1="44" y1="14" x2="44" y2="74" stroke="currentColor" stroke-width="1.4"/><line x1="14" y1="44" x2="74" y2="44" stroke="currentColor" stroke-width="1.4"/>', 'Persegi terarsir 2 dari 4 kotak'),
  'P2-G7-E': () => svg('0 0 88 88', `<polygon points="${regularPoly(44, 44, 30, 6, -90)}" class="svg-fill-surface" stroke="currentColor" stroke-width="1.8"/><polygon points="44,14 70,29 70,59 44,74" fill="currentColor" opacity="0.82"/><line x1="44" y1="14" x2="44" y2="74" stroke="currentColor" stroke-width="1.4"/>`, 'Segi enam terarsir setengah'),

  // P2-G8: Vertical mirror reflection
  'P2-G8-PROMPT': () =>
    svg(
      '0 0 180 96',
      `<g transform="translate(52,48)">
        <rect x="-34" y="-34" width="68" height="68" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
        <circle cx="-16" cy="-16" r="8" fill="currentColor"/>
        <line x1="-22" y1="2" x2="14" y2="2" stroke="currentColor" stroke-width="2.4"/>
        <polygon points="24,2 10,-6 10,10" fill="currentColor"/>
        <polygon points="16,12 26,28 6,28" fill="none" stroke="currentColor" stroke-width="2"/>
      </g>
      <line x1="114" y1="8" x2="114" y2="88" stroke="var(--accent)" stroke-width="2.2" stroke-dasharray="5 3"/>
      <text x="148" y="50" text-anchor="middle" dominant-baseline="central" class="svg-letter svg-unknown">?</text>`,
      'Bangun asimetris dengan garis cermin vertikal di sisi kanan',
      'diagram-svg'
    ),
  'P2-G8-A': () => g8Pattern(false, false, 'Pilihan A: tanpa pencerminan'),
  'P2-G8-B': () => g8Pattern(false, true, 'Pilihan B: terbalik vertikal'),
  'P2-G8-C': () => g8Pattern(true, true, 'Pilihan C: rotasi 180 derajat'),
  'P2-G8-D': () => g8Pattern(true, false, 'Pilihan D: pencerminan horizontal tepat'),
  'P2-G8-E': () =>
    svg(
      '0 0 92 92',
      `<g transform="translate(46,46)">
        <rect x="-34" y="-34" width="68" height="68" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
        <circle cx="16" cy="-16" r="8" fill="currentColor"/>
        <line x1="-22" y1="2" x2="14" y2="2" stroke="currentColor" stroke-width="2.4"/>
        <polygon points="24,2 10,-6 10,10" fill="currentColor"/>
        <polygon points="-16,12 -6,28 -26,28" fill="none" stroke="currentColor" stroke-width="2"/>
      </g>`,
      'Pilihan E: panah tidak ikut berbalik'
    ),
};
