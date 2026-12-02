// Crisp inline SVG puzzles for Paket 3 Penalaran Gambar (P3-G1 to P3-G10) + 6-seat circular diagram (P3-SEATING)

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

function handEnd(cx, cy, len, degFromTop) {
  const a = ((degFromTop - 90) * Math.PI) / 180;
  return [cx + len * Math.cos(a), cy + len * Math.sin(a)];
}

function clockFig(longDeg, shortDeg, label, size = 88) {
  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.38;
  const [lx, ly] = handEnd(cx, cy, r * 0.82, longDeg);
  const [sx, sy] = handEnd(cx, cy, r * 0.52, shortDeg);
  return svg(
    `0 0 ${size} ${size}`,
    `<circle cx="${cx}" cy="${cy}" r="${r}" class="svg-fill-surface" stroke="currentColor" stroke-width="1.8"/>
     <line x1="${cx}" y1="${cy}" x2="${lx.toFixed(1)}" y2="${ly.toFixed(1)}" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
     <line x1="${cx}" y1="${cy}" x2="${sx.toFixed(1)}" y2="${sy.toFixed(1)}" stroke="var(--accent)" stroke-width="3.2" stroke-linecap="round"/>
     <circle cx="${cx}" cy="${cy}" r="3.2" fill="currentColor"/>`,
    label
  );
}

function g2Shape(kind, size = 64) {
  const p = 12;
  const e = size - 12;
  const m = size / 2;
  const bg = `<rect x="4" y="4" width="${size - 8}" height="${size - 8}" class="svg-fill-surface" stroke="currentColor" stroke-width="1.2" opacity="0.4"/>`;
  const sq = `<rect x="${p}" y="${p}" width="${e - p}" height="${e - p}" fill="none" stroke="currentColor" stroke-width="2.2"/>`;
  const tb = `<line x1="${p}" y1="${p}" x2="${e}" y2="${p}" stroke="currentColor" stroke-width="2.2"/><line x1="${p}" y1="${e}" x2="${e}" y2="${e}" stroke="currentColor" stroke-width="2.2"/>`;
  const lr = `<line x1="${p}" y1="${p}" x2="${p}" y2="${e}" stroke="currentColor" stroke-width="2.2"/><line x1="${e}" y1="${p}" x2="${e}" y2="${e}" stroke="currentColor" stroke-width="2.2"/>`;
  const plus = `<line x1="${m}" y1="${p}" x2="${m}" y2="${e}" stroke="currentColor" stroke-width="2.2"/><line x1="${p}" y1="${m}" x2="${e}" y2="${m}" stroke="currentColor" stroke-width="2.2"/>`;
  const d1 = `<line x1="${p}" y1="${p}" x2="${e}" y2="${e}" stroke="currentColor" stroke-width="2.2"/>`;
  const d2 = `<line x1="${e}" y1="${p}" x2="${p}" y2="${e}" stroke="currentColor" stroke-width="2.2"/>`;
  switch (kind) {
    case 'sq': return bg + sq;
    case 'tb': return bg + tb;
    case 'lr': return bg + lr;
    case 'sqPlus': return bg + sq + plus;
    case 'plus': return bg + plus;
    case 'sqX': return bg + sq + d1 + d2;
    case 'd1': return bg + d1;
    case 'd2': return bg + d2;
    case 'sqD2': return bg + sq + d2;
    case 'sqD1': return bg + sq + d1;
    case 'x': return bg + d1 + d2;
    default: return bg;
  }
}

function pipCoords(n, oy) {
  const map = {
    1: [[30, oy + 20]],
    2: [[18, oy + 12], [42, oy + 28]],
    3: [[18, oy + 10], [30, oy + 20], [42, oy + 30]],
    4: [[18, oy + 12], [42, oy + 12], [18, oy + 28], [42, oy + 28]],
    5: [[18, oy + 10], [42, oy + 10], [30, oy + 20], [18, oy + 30], [42, oy + 30]],
    6: [[18, oy + 10], [42, oy + 10], [18, oy + 20], [42, oy + 20], [18, oy + 30], [42, oy + 30]],
  };
  return (map[n] || []).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="currentColor"/>`).join('');
}

function dominoCard(topN, botN, label) {
  return svg(
    '0 0 60 96',
    `<rect x="4" y="4" width="52" height="88" rx="4" class="svg-fill-surface" stroke="currentColor" stroke-width="1.8"/>
     <line x1="4" y1="48" x2="56" y2="48" stroke="currentColor" stroke-width="1.6"/>
     ${pipCoords(topN, 6)}
     ${pipCoords(botN, 50)}`,
    label
  );
}

function punchPaper(holes, label) {
  const hEls = holes.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor"/>`).join('');
  return svg(
    '0 0 88 88',
    `<rect x="10" y="10" width="68" height="68" class="svg-fill-surface" stroke="currentColor" stroke-width="1.8"/>
     <line x1="44" y1="10" x2="44" y2="78" stroke="currentColor" stroke-dasharray="3 3" opacity="0.4"/>
     <line x1="10" y1="44" x2="78" y2="44" stroke="currentColor" stroke-dasharray="3 3" opacity="0.4"/>
     ${hEls}`,
    label
  );
}

function cubeSym(kind, cx, cy) {
  switch (kind) {
    case 'dot': return `<circle cx="${cx}" cy="${cy}" r="7" fill="currentColor"/>`;
    case 'sq': return `<rect x="${cx - 7}" y="${cy - 7}" width="14" height="14" fill="currentColor"/>`;
    case 'tri': return `<polygon points="${cx},${cy - 8} ${cx - 8},${cy + 7} ${cx + 8},${cy + 7}" fill="currentColor"/>`;
    case 'x': return `<line x1="${cx - 7}" y1="${cy - 7}" x2="${cx + 7}" y2="${cy + 7}" stroke="currentColor" stroke-width="2.4"/><line x1="${cx + 7}" y1="${cy - 7}" x2="${cx - 7}" y2="${cy + 7}" stroke="currentColor" stroke-width="2.4"/>`;
    case 'line': return `<line x1="${cx - 9}" y1="${cy}" x2="${cx + 9}" y2="${cy}" stroke="currentColor" stroke-width="3"/>`;
    case 'plus': return `<line x1="${cx}" y1="${cy - 8}" x2="${cx}" y2="${cy + 8}" stroke="currentColor" stroke-width="2.4"/><line x1="${cx - 8}" y1="${cy}" x2="${cx + 8}" y2="${cy}" stroke="currentColor" stroke-width="2.4"/>`;
    default: return '';
  }
}

function g7Cube(top, left, right, label) {
  return svg(
    '0 0 96 96',
    `<polygon points="48,12 82,28 48,44 14,28" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
     <polygon points="14,28 48,44 48,84 14,68" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
     <polygon points="82,28 48,44 48,84 82,68" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
     ${cubeSym(top, 48, 28)}
     ${cubeSym(left, 31, 56)}
     ${cubeSym(right, 65, 56)}`,
    label
  );
}

function g8Box(flipX, flipY, label) {
  return svg(
    '0 0 88 88',
    `<g transform="translate(44,44) scale(${flipX ? -1 : 1},${flipY ? -1 : 1})">
      <rect x="-32" y="-32" width="64" height="64" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
      <polygon points="0,-24 -12,-4 12,-4" fill="currentColor"/>
      <circle cx="-18" cy="-16" r="6" fill="none" stroke="currentColor" stroke-width="2"/>
      <line x1="20" y1="-22" x2="20" y2="22" stroke="currentColor" stroke-width="2.4"/>
      <rect x="-24" y="12" width="24" height="10" fill="currentColor"/>
    </g>`,
    label
  );
}

function arrowCell(dir, style, size = 64) {
  const rot = dir === 'up' ? 0 : dir === 'right' ? 90 : dir === 'down' ? 180 : 270;
  const fill = style === 'black' ? 'currentColor' : style === 'striped' ? 'var(--cobalt-tint)' : 'var(--surface)';
  const sw = style === 'striped' ? '2.8' : '1.8';
  return `<rect x="4" y="4" width="${size - 8}" height="${size - 8}" class="svg-fill-surface" stroke="currentColor" stroke-width="1.2" opacity="0.45"/>
          <g transform="translate(${size / 2},${size / 2}) rotate(${rot})">
            <polygon points="0,-20 14,-2 6,-2 6,18 -6,18 -6,-2 -14,-2" fill="${fill}" stroke="currentColor" stroke-width="${sw}"/>
            ${style === 'striped' ? '<line x1="-6" y1="6" x2="6" y2="6" stroke="currentColor" stroke-width="1.8"/><line x1="-6" y1="12" x2="6" y2="12" stroke="currentColor" stroke-width="1.8"/>' : ''}
          </g>`;
}

export const PAKET3_DIAGRAMS = {
  // 6-seat circular seating chart for P3-P-28..31
  'P3-SEATING': () => {
    const seats = [
      { label: 'U', deg: -90 },
      { label: 'V', deg: -30 },
      { label: 'W', deg: 30 },
      { label: 'X', deg: 90 },
      { label: 'Y', deg: 150 },
      { label: 'Z', deg: -150 },
    ];
    const cx = 140;
    const cy = 104;
    const r = 60;
    const nodes = seats
      .map((s) => {
        const a = (s.deg * Math.PI) / 180;
        const x = cx + r * Math.cos(a);
        const y = cy + r * Math.sin(a);
        const tx = cx + (r + 24) * Math.cos(a);
        const ty = cy + (r + 22) * Math.sin(a);
        return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="currentColor"/>
                <text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" dominant-baseline="central" class="svg-num">${s.label}</text>`;
      })
      .join('');
    return svg(
      '0 0 280 208',
      `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="currentColor" stroke-width="1.6"/>
       <line x1="${cx}" y1="${cy - r}" x2="${cx}" y2="${cy + r}" stroke="currentColor" stroke-dasharray="3 3" opacity="0.4"/>
       ${nodes}`,
      'Diagram susunan 6 kursi meja bundar U V W X Y Z',
      'diagram-svg'
    );
  },

  // P3-G1: Dual rotating clock hands (long +90 CW, short -45 CCW)
  'P3-G1-PROMPT': () => {
    const steps = [[0, 0], [90, -45], [180, -90]];
    const inner = steps
      .map(([ld, sd], idx) => {
        const cx = 44 + idx * 88;
        const cy = 46;
        const r = 32;
        const [lx, ly] = handEnd(cx, cy, r * 0.82, ld);
        const [sx, sy] = handEnd(cx, cy, r * 0.52, sd);
        return `<circle cx="${cx}" cy="${cy}" r="${r}" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
                <line x1="${cx}" y1="${cy}" x2="${lx.toFixed(1)}" y2="${ly.toFixed(1)}" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
                <line x1="${cx}" y1="${cy}" x2="${sx.toFixed(1)}" y2="${sy.toFixed(1)}" stroke="var(--accent)" stroke-width="3" stroke-linecap="round"/>
                <circle cx="${cx}" cy="${cy}" r="3" fill="currentColor"/>`;
      })
      .join('');
    return svg('0 0 344 92', `${inner}<circle cx="304" cy="46" r="32" fill="none" stroke="currentColor" stroke-dasharray="4 3" opacity="0.5"/><text x="304" y="48" text-anchor="middle" dominant-baseline="central" class="svg-letter svg-unknown">?</text>`, 'Deret 3 lingkaran dengan 2 jarum berputar berlawanan arah', 'diagram-svg');
  },
  'P3-G1-A': () => clockFig(270, -90, 'Pilihan A'),
  'P3-G1-B': () => clockFig(270, -135, 'Pilihan B: panjang kiri, pendek kiri bawah'),
  'P3-G1-C': () => clockFig(0, -135, 'Pilihan C'),
  'P3-G1-D': () => clockFig(270, 135, 'Pilihan D'),
  'P3-G1-E': () => clockFig(90, -135, 'Pilihan E'),

  // P3-G2: 3x3 Line subtraction matrix (col1 - col2 = col3)
  'P3-G2-PROMPT': () => {
    const cells = ['sq', 'tb', 'lr', 'sqPlus', 'sq', 'plus', 'sqX', 'd1', null];
    const body = cells
      .map((kind, i) => {
        const x = (i % 3) * 72 + 8;
        const y = Math.floor(i / 3) * 72 + 8;
        if (!kind) {
          return `<rect x="${x + 4}" y="${y + 4}" width="56" height="56" fill="none" stroke="currentColor" stroke-dasharray="4 3" opacity="0.55"/>
                  <text x="${x + 32}" y="${y + 34}" text-anchor="middle" dominant-baseline="central" class="svg-num svg-unknown">?</text>`;
        }
        return `<g transform="translate(${x},${y})">${g2Shape(kind, 64)}</g>`;
      })
      .join('');
    return svg('0 0 232 232', body, 'Matriks 3x3 pengurangan garis kolom pertama oleh kolom kedua', 'diagram-svg');
  },
  'P3-G2-A': () => svg('0 0 64 64', g2Shape('sqD1', 64), 'Pilihan A'),
  'P3-G2-B': () => svg('0 0 64 64', g2Shape('d2', 64), 'Pilihan B'),
  'P3-G2-C': () => svg('0 0 64 64', g2Shape('x', 64), 'Pilihan C'),
  'P3-G2-D': () => svg('0 0 64 64', g2Shape('sqD2', 64), 'Pilihan D: persegi dengan satu diagonal'),
  'P3-G2-E': () => svg('0 0 64 64', g2Shape('sq', 64), 'Pilihan E'),

  // P3-G3: Domino sequence (1/6, 2/5, 3/4 -> 4/3)
  'P3-G3-PROMPT': () => {
    const pairs = [[1, 6], [2, 5], [3, 4]];
    const body = pairs
      .map(([t, b], i) => {
        const ox = 10 + i * 76;
        return `<g transform="translate(${ox},4)">
          <rect x="4" y="4" width="52" height="88" rx="4" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
          <line x1="4" y1="48" x2="56" y2="48" stroke="currentColor" stroke-width="1.5"/>
          ${pipCoords(t, 6)}
          ${pipCoords(b, 50)}
        </g>`;
      })
      .join('');
    return svg('0 0 310 104', `${body}<rect x="242" y="8" width="52" height="88" rx="4" fill="none" stroke="currentColor" stroke-dasharray="4 3" opacity="0.55"/><text x="268" y="54" text-anchor="middle" dominant-baseline="central" class="svg-letter svg-unknown">?</text>`, 'Deret 3 kartu domino 1-6, 2-5, 3-4', 'diagram-svg');
  },
  'P3-G3-A': () => dominoCard(4, 3, 'Domino 4 dan 3'),
  'P3-G3-B': () => dominoCard(3, 4, 'Domino 3 dan 4'),
  'P3-G3-C': () => dominoCard(4, 2, 'Domino 4 dan 2'),
  'P3-G3-D': () => dominoCard(5, 3, 'Domino 5 dan 3'),
  'P3-G3-E': () => dominoCard(5, 2, 'Domino 5 dan 2'),

  // P3-G4: Paper folding & center punch
  'P3-G4-PROMPT': () =>
    svg(
      '0 0 340 104',
      `<rect x="12" y="16" width="68" height="68" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
       <line x1="46" y1="12" x2="46" y2="88" stroke="var(--accent)" stroke-dasharray="4 3" stroke-width="1.8"/>
       <text x="98" y="54" text-anchor="middle" class="svg-num">&rarr;</text>
       <rect x="116" y="16" width="34" height="68" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
       <line x1="112" y1="50" x2="154" y2="50" stroke="var(--accent)" stroke-dasharray="4 3" stroke-width="1.8"/>
       <text x="172" y="54" text-anchor="middle" class="svg-num">&rarr;</text>
       <rect x="192" y="50" width="34" height="34" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
       <circle cx="192" cy="50" r="6" fill="var(--accent)"/>
       <text x="248" y="54" text-anchor="middle" class="svg-num">&rarr;</text>
       <rect x="268" y="16" width="60" height="68" fill="none" stroke="currentColor" stroke-dasharray="4 3" opacity="0.55"/>
       <text x="298" y="52" text-anchor="middle" dominant-baseline="central" class="svg-letter svg-unknown">?</text>`,
      'Proses lipat kertas dua kali lalu dilubangi pada sudut lipatan dalam',
      'diagram-svg'
    ),
  'P3-G4-A': () => punchPaper([[24, 24, 5], [64, 24, 5], [24, 64, 5], [64, 64, 5]], '4 lubang di sudut luar'),
  'P3-G4-B': () => punchPaper([[44, 14, 5], [44, 74, 5]], '2 lubang di tepi atas dan bawah'),
  'P3-G4-C': () => punchPaper([[44, 44, 10]], '1 lubang di pusat kertas'),
  'P3-G4-D': () => punchPaper([[14, 44, 5], [74, 44, 5]], '2 lubang di tepi kiri dan kanan'),
  'P3-G4-E': () => punchPaper([[28, 44, 5], [60, 44, 5]], '2 lubang horizontal di tengah'),

  // P3-G5: Symmetry (4 symmetric shapes vs E skewed parallelogram)
  'P3-G5-A': () => svg('0 0 92 76', '<rect x="12" y="18" width="68" height="40" class="svg-fill-surface" stroke="currentColor" stroke-width="2"/>', 'Persegi panjang'),
  'P3-G5-B': () => svg('0 0 88 84', '<polygon points="44,12 76,72 12,72" class="svg-fill-surface" stroke="currentColor" stroke-width="2"/>', 'Segitiga sama kaki'),
  'P3-G5-C': () => svg('0 0 88 88', '<path d="M22,16 V72 M66,16 V72 M22,44 H66" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="square"/>', 'Huruf H simetris'),
  'P3-G5-D': () => svg('0 0 88 88', '<polygon points="44,10 78,44 44,78 10,44" class="svg-fill-surface" stroke="currentColor" stroke-width="2"/>', 'Belah ketupat'),
  'P3-G5-E': () => svg('0 0 100 76', '<polygon points="28,16 88,16 72,60 12,60" class="svg-fill-surface" stroke="currentColor" stroke-width="2"/>', 'Jajar genjang miring tanpa simetri lipat'),

  // P3-G6: Segment count +2 sequence (2 -> 4 -> 6 -> 8 octagon)
  'P3-G6-PROMPT': () =>
    svg(
      '0 0 344 92',
      `<polyline points="16,24 44,68 72,24" fill="none" stroke="currentColor" stroke-width="2.2"/>
       <rect x="100" y="20" width="52" height="52" class="svg-fill-surface" stroke="currentColor" stroke-width="2"/>
       <polygon points="${regularPoly(212, 46, 28, 6, 0)}" class="svg-fill-surface" stroke="currentColor" stroke-width="2"/>
       <rect x="268" y="18" width="56" height="56" fill="none" stroke="currentColor" stroke-dasharray="4 3" opacity="0.55"/>
       <text x="296" y="48" text-anchor="middle" dominant-baseline="central" class="svg-letter svg-unknown">?</text>`,
      'Deret 2 ruas garis, 4 ruas (persegi), 6 ruas (segi enam)',
      'diagram-svg'
    ),
  'P3-G6-A': () => svg('0 0 88 88', `<polygon points="${regularPoly(44, 44, 30, 7, -90)}" class="svg-fill-surface" stroke="currentColor" stroke-width="2"/>`, 'Segi tujuh'),
  'P3-G6-B': () => svg('0 0 88 88', `<polygon points="${regularPoly(44, 44, 30, 8, -67.5)}" class="svg-fill-surface" stroke="currentColor" stroke-width="2"/>`, 'Segi delapan'),
  'P3-G6-C': () => svg('0 0 88 88', `<polygon points="${regularPoly(44, 44, 30, 5, -90)}" class="svg-fill-surface" stroke="currentColor" stroke-width="2"/>`, 'Segi lima'),
  'P3-G6-D': () => svg('0 0 88 88', '<circle cx="44" cy="44" r="30" class="svg-fill-surface" stroke="currentColor" stroke-width="2"/>', 'Lingkaran'),
  'P3-G6-E': () => svg('0 0 88 88', `<polygon points="${regularPoly(44, 44, 30, 3, -90)}" class="svg-fill-surface" stroke="currentColor" stroke-width="2"/>`, 'Segitiga'),

  // P3-G7: Symbol cube net (opposite pairs: dot-sq, tri-x, line-plus)
  'P3-G7-PROMPT': () => {
    const faces = [
      [88, 12, 'dot'],
      [48, 52, 'tri'],
      [88, 52, 'plus'],
      [128, 52, 'x'],
      [88, 92, 'sq'],
      [88, 132, 'line'],
    ];
    const body = faces
      .map(
        ([x, y, sym]) =>
          `<rect x="${x}" y="${y}" width="40" height="40" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>${cubeSym(sym, x + 20, y + 20)}`
      )
      .join('');
    return svg('0 0 216 184', body, 'Jaring-jaring kubus bersimbol geometris', 'diagram-svg');
  },
  'P3-G7-A': () => g7Cube('dot', 'sq', 'tri', 'Kubus A'),
  'P3-G7-B': () => g7Cube('tri', 'x', 'plus', 'Kubus B'),
  'P3-G7-C': () => g7Cube('dot', 'tri', 'plus', 'Kubus C: lingkaran, segitiga, tanda tambah'),
  'P3-G7-D': () => g7Cube('line', 'plus', 'dot', 'Kubus D'),
  'P3-G7-E': () => g7Cube('sq', 'dot', 'x', 'Kubus E'),

  // P3-G8: Horizontal mirror reflection (axis below shape)
  'P3-G8-PROMPT': () =>
    svg(
      '0 0 120 140',
      `<g transform="translate(60,44)">
        <rect x="-32" y="-32" width="64" height="64" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
        <polygon points="0,-24 -12,-4 12,-4" fill="currentColor"/>
        <circle cx="-18" cy="-16" r="6" fill="none" stroke="currentColor" stroke-width="2"/>
        <line x1="20" y1="-22" x2="20" y2="22" stroke="currentColor" stroke-width="2.4"/>
        <rect x="-24" y="12" width="24" height="10" fill="currentColor"/>
      </g>
      <line x1="12" y1="90" x2="108" y2="90" stroke="var(--accent)" stroke-width="2.2" stroke-dasharray="5 3"/>
      <text x="60" y="118" text-anchor="middle" dominant-baseline="central" class="svg-letter svg-unknown">?</text>`,
      'Bangun asimetris dengan garis cermin horizontal di bawahnya',
      'diagram-svg'
    ),
  'P3-G8-A': () => g8Box(false, true, 'Pilihan A: pencerminan vertikal atas-bawah tepat'),
  'P3-G8-B': () => g8Box(true, false, 'Pilihan B: pencerminan kiri-kanan'),
  'P3-G8-C': () => g8Box(true, true, 'Pilihan C: rotasi 180 derajat'),
  'P3-G8-D': () => g8Box(false, false, 'Pilihan D: sama tanpa pencerminan'),
  'P3-G8-E': () =>
    svg(
      '0 0 88 88',
      `<rect x="12" y="12" width="64" height="64" class="svg-fill-surface" stroke="currentColor" stroke-width="1.6"/>
       <polygon points="44,68 32,48 56,48" fill="currentColor"/>
       <circle cx="62" cy="60" r="6" fill="none" stroke="currentColor" stroke-width="2"/>
       <line x1="24" y1="22" x2="24" y2="66" stroke="currentColor" stroke-width="2.4"/>
       <rect x="44" y="22" width="24" height="10" fill="currentColor"/>`,
      'Pilihan E'
    ),

  // P3-G9: Rotation 180 + Color inversion analogy
  'P3-G9-PROMPT': () =>
    svg(
      '0 0 310 176',
      `<polygon points="48,14 78,66 18,66" class="svg-fill-surface" stroke="currentColor" stroke-width="2"/>
       <text x="150" y="46" text-anchor="middle" class="svg-num" style="font-size:22px;">&rarr;</text>
       <polygon points="222,14 282,14 252,66" fill="currentColor" stroke="currentColor" stroke-width="2"/>
       <line x1="16" y1="86" x2="294" y2="86" stroke="var(--border)" stroke-width="1.2"/>
       <polygon points="48,104 78,156 18,156" fill="currentColor" stroke="currentColor" stroke-width="2"/>
       <text x="150" y="136" text-anchor="middle" class="svg-num" style="font-size:22px;">&rarr;</text>
       <rect x="222" y="102" width="60" height="58" fill="none" stroke="currentColor" stroke-dasharray="4 3" opacity="0.55"/>
       <text x="252" y="134" text-anchor="middle" dominant-baseline="central" class="svg-letter svg-unknown">?</text>`,
      'Analogi rotasi 180 derajat dan pembalikan warna hitam putih',
      'diagram-svg'
    ),
  'P3-G9-A': () => svg('0 0 88 80', '<polygon points="44,12 76,68 12,68" class="svg-fill-surface" stroke="currentColor" stroke-width="2"/>', 'Segitiga putih ke atas'),
  'P3-G9-B': () => svg('0 0 88 80', '<polygon points="12,12 76,12 44,68" fill="currentColor" stroke="currentColor" stroke-width="2"/>', 'Segitiga hitam ke bawah'),
  'P3-G9-C': () => svg('0 0 88 80', '<polygon points="14,12 74,40 14,68" class="svg-fill-surface" stroke="currentColor" stroke-width="2"/>', 'Segitiga putih ke kanan'),
  'P3-G9-D': () => svg('0 0 88 80', '<polygon points="12,12 76,12 44,68" class="svg-fill-surface" stroke="currentColor" stroke-width="2"/>', 'Segitiga putih menunjuk ke bawah'),
  'P3-G9-E': () => svg('0 0 88 80', '<polygon points="74,12 14,40 74,68" fill="currentColor" stroke="currentColor" stroke-width="2"/>', 'Segitiga hitam ke kiri'),

  // P3-G10: 3x3 Latin square arrows (direction + fill style)
  'P3-G10-PROMPT': () => {
    const exact = [
      ['up', 'striped'], ['down', 'black'], ['right', 'white'],
      ['down', 'white'], ['right', 'striped'], ['up', 'black'],
      ['right', 'black'], ['up', 'white'], null,
    ];
    const body = exact
      .map((c, idx) => {
        const x = (idx % 3) * 72 + 8;
        const y = Math.floor(idx / 3) * 72 + 8;
        if (!c) {
          return `<rect x="${x + 4}" y="${y + 4}" width="56" height="56" fill="none" stroke="currentColor" stroke-dasharray="4 3" opacity="0.55"/>
                  <text x="${x + 32}" y="${y + 34}" text-anchor="middle" dominant-baseline="central" class="svg-num svg-unknown">?</text>`;
        }
        return `<g transform="translate(${x},${y})">${arrowCell(c[0], c[1], 64)}</g>`;
      })
      .join('');
    return svg('0 0 232 232', body, 'Matriks 3x3 panah dengan variasi arah dan corak', 'diagram-svg');
  },
  'P3-G10-A': () => svg('0 0 64 64', arrowCell('down', 'black', 64), 'Panah bawah hitam'),
  'P3-G10-B': () => svg('0 0 64 64', arrowCell('down', 'striped', 64), 'Panah bawah bergaris arsir'),
  'P3-G10-C': () => svg('0 0 64 64', arrowCell('down', 'white', 64), 'Panah bawah putih'),
  'P3-G10-D': () => svg('0 0 64 64', arrowCell('up', 'striped', 64), 'Panah atas bergaris arsir'),
  'P3-G10-E': () => svg('0 0 64 64', arrowCell('right', 'striped', 64), 'Panah kanan bergaris arsir'),
};
