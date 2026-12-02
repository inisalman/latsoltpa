// Accessible, question-driven custom SVG charts (zero external libraries).
// Every chart answers a specific diagnostic question and meets >= 3:1 non-text contrast.

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function polarToCartesian(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeArc(cx, cy, r, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${largeArc} 0 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

// 1. Semicircular BAPPENAS 200-800 Score Gauge
export function renderScoreGauge(score, targetScore = 550) {
  const hasScore = typeof score === 'number';
  const clamped = hasScore ? clamp(score, 200, 800) : 200;
  const targetClamped = clamp(targetScore, 200, 800);

  // Arc spans -110 deg to +110 deg (220 deg total)
  const startDeg = -110;
  const endDeg = 110;
  const span = endDeg - startDeg;
  const valueDeg = startDeg + ((clamped - 200) / 600) * span;
  const targetDeg = startDeg + ((targetClamped - 200) / 600) * span;

  const cx = 150;
  const cy = 136;
  const r = 84;

  const trackPath = describeArc(cx, cy, r, startDeg, endDeg);
  const activePath = hasScore && clamped > 200 ? describeArc(cx, cy, r, startDeg, valueDeg) : '';

  const tInner = polarToCartesian(cx, cy, r - 12, targetDeg);
  const tOuter = polarToCartesian(cx, cy, r + 13, targetDeg);

  const ticks = [200, 350, 500, 650, 800]
    .map((val) => {
      const deg = startDeg + ((val - 200) / 600) * span;
      const p1 = polarToCartesian(cx, cy, r + 10, deg);
      const p2 = polarToCartesian(cx, cy, r + 16, deg);
      const labelPos = polarToCartesian(cx, cy, r + 29, deg);
      return `
        <line x1="${p1.x.toFixed(1)}" y1="${p1.y.toFixed(1)}" x2="${p2.x.toFixed(1)}" y2="${p2.y.toFixed(1)}" stroke="var(--border-strong)" stroke-width="1.5"/>
        <text x="${labelPos.x.toFixed(1)}" y="${labelPos.y.toFixed(1)}" text-anchor="middle" dominant-baseline="central" class="gauge-tick">${val}</text>
      `;
    })
    .join('');

  const toneClass = !hasScore
    ? 'gauge-empty'
    : clamped >= targetClamped
    ? 'gauge-pass'
    : clamped >= 450
    ? 'gauge-mid'
    : 'gauge-accent';

  return `
    <svg class="score-gauge-svg" viewBox="0 0 300 202" role="img" aria-label="${
      hasScore
        ? `Estimasi skor TPA OTO BAPPENAS ${clamped} dari skala 200 sampai 800 dengan target ${targetClamped}`
        : `Skala TPA OTO BAPPENAS 200 sampai 800 belum terisi, target ${targetClamped}`
    }">
      <path d="${trackPath}" fill="none" stroke="var(--surface-alt)" stroke-width="15" stroke-linecap="butt"/>
      ${
        activePath
          ? `<path d="${activePath}" fill="none" class="gauge-arc ${toneClass}" stroke-width="15" stroke-linecap="butt"/>`
          : ''
      }
      ${ticks}
      <line x1="${tInner.x.toFixed(1)}" y1="${tInner.y.toFixed(1)}" x2="${tOuter.x.toFixed(1)}" y2="${tOuter.y.toFixed(1)}" stroke="var(--accent)" stroke-width="3"/>
      <text x="${cx}" y="${cy - 4}" text-anchor="middle" class="gauge-score">${hasScore ? clamped : '---'}</text>
      <text x="${cx}" y="${cy + 20}" text-anchor="middle" class="gauge-caption">${hasScore ? 'Estimasi Skala BAPPENAS' : 'Belum Ada Sesi Selesai'}</text>
      <text x="${cx}" y="${cy + 40}" text-anchor="middle" class="gauge-target-note">Garis target: ${targetClamped}</text>
    </svg>
  `;
}

// 2. Time-Bucket vs Accuracy Grouped Bar Chart
export function renderTimeDiagnosticChart(buckets) {
  const maxVal = Math.max(1, ...buckets.map((b) => b.correct + b.wrong + b.unanswered));
  const width = 460;
  const height = 208;
  const padL = 42;
  const padR = 16;
  const padT = 28;
  const padB = 42;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const colW = plotW / buckets.length;

  const ySteps = [0, Math.ceil(maxVal / 2), maxVal];
  const grid = ySteps
    .map((v) => {
      const y = padT + plotH - (v / maxVal) * plotH;
      return `
        <line x1="${padL}" y1="${y.toFixed(1)}" x2="${width - padR}" y2="${y.toFixed(1)}" stroke="var(--border)" stroke-width="1"/>
        <text x="${padL - 10}" y="${y.toFixed(1)}" text-anchor="end" dominant-baseline="central" class="chart-axis">${v}</text>
      `;
    })
    .join('');

  const bars = buckets
    .map((b, idx) => {
      const cx = padL + idx * colW + colW / 2;
      const bw = Math.min(26, colW * 0.25);
      const cH = (b.correct / maxVal) * plotH;
      const wH = ((b.wrong + b.unanswered) / maxVal) * plotH;
      const cY = padT + plotH - cH;
      const wY = padT + plotH - wH;
      return `
        <g>
          <rect x="${(cx - bw - 3).toFixed(1)}" y="${cY.toFixed(1)}" width="${bw.toFixed(1)}" height="${cH.toFixed(1)}" rx="2" fill="var(--emerald)"/>
          ${b.correct > 0 ? `<text x="${(cx - bw / 2 - 3).toFixed(1)}" y="${(cY - 5).toFixed(1)}" text-anchor="middle" class="chart-val">${b.correct}</text>` : ''}
          <rect x="${(cx + 3).toFixed(1)}" y="${wY.toFixed(1)}" width="${bw.toFixed(1)}" height="${wH.toFixed(1)}" rx="2" fill="var(--accent)"/>
          ${b.wrong + b.unanswered > 0 ? `<text x="${(cx + bw / 2 + 3).toFixed(1)}" y="${(wY - 5).toFixed(1)}" text-anchor="middle" class="chart-val">${b.wrong + b.unanswered}</text>` : ''}
          <text x="${cx.toFixed(1)}" y="${height - 16}" text-anchor="middle" class="chart-axis">${b.label}</text>
        </g>
      `;
    })
    .join('');

  return `
    <svg class="chart-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik perbandingan jumlah jawaban benar dan salah/kosong berdasarkan rentang waktu per soal">
      ${grid}
      ${bars}
    </svg>
  `;
}

// 3. History Trend Line Chart (Dashboard)
export function renderHistoryTrendChart(history, targetScore = 550) {
  const chronological = [...history].reverse().slice(-12);
  if (chronological.length === 0) return '';

  const width = 560;
  const height = 188;
  const padL = 42;
  const padR = 20;
  const padT = 18;
  const padB = 34;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const yFor = (val) => padT + plotH - ((clamp(val, 200, 800) - 200) / 600) * plotH;
  const xFor = (i) =>
    chronological.length === 1
      ? padL + plotW / 2
      : padL + (i / (chronological.length - 1)) * plotW;

  const yTicks = [200, 400, 600, 800]
    .map((v) => {
      const y = yFor(v);
      return `
        <line x1="${padL}" y1="${y.toFixed(1)}" x2="${width - padR}" y2="${y.toFixed(1)}" stroke="var(--border)" stroke-width="1"/>
        <text x="${padL - 8}" y="${y.toFixed(1)}" text-anchor="end" dominant-baseline="central" class="chart-axis">${v}</text>
      `;
    })
    .join('');

  const targetY = yFor(targetScore);
  const pts = chronological.map((s, i) => ({
    x: xFor(i),
    y: yFor(s.summary.overallScaleScore),
    score: s.summary.overallScaleScore,
    label: `#${i + 1}`,
  }));

  const poly = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const dots = pts
    .map(
      (p) => `
      <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="5" fill="var(--cobalt)" stroke="var(--surface)" stroke-width="2"/>
      <text x="${p.x.toFixed(1)}" y="${(p.y - 10).toFixed(1)}" text-anchor="middle" class="chart-val">${p.score}</text>
      <text x="${p.x.toFixed(1)}" y="${height - 12}" text-anchor="middle" class="chart-axis">${p.label}</text>
    `
    )
    .join('');

  return `
    <svg class="chart-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik tren skor estimasi TPA OTO BAPPENAS dari sesi ke sesi">
      ${yTicks}
      <line x1="${padL}" y1="${targetY.toFixed(1)}" x2="${width - padR}" y2="${targetY.toFixed(1)}" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="5 4"/>
      <text x="${width - padR}" y="${(targetY - 6).toFixed(1)}" text-anchor="end" class="chart-target-label">Target ${targetScore}</text>
      ${pts.length > 1 ? `<polyline points="${poly}" fill="none" stroke="var(--cobalt)" stroke-width="2.5"/>` : ''}
      ${dots}
    </svg>
  `;
}
