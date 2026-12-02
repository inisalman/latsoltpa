import { ALL_PASSAGES, PACKAGE_MAP } from '../data/index.js';
import { icon, renderDiagram } from '../components/diagrams.js';

export function packShortLabel(packId) {
  return PACKAGE_MAP[packId]?.shortLabel || 'Paket 1';
}

export function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function formatDateId(iso) {
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return iso || '';
  }
}

export function renderTopbar({ view, historyCount, theme, mobileMenuOpen }) {
  const isDark = theme === 'dark';
  return `
    <header class="topbar">
      <div class="container topbar-inner">
        <button type="button" class="brand-btn" data-action="go-dashboard" aria-label="Kembali ke Dasbor Latihan Soal TPA">
          <span class="hex-stamp" aria-hidden="true">TPA</span>
          <span class="brand-text">
            <span class="brand-title">Latihan Soal TPA</span>
            <span class="brand-sub">600 Soal &middot; 3 Paket Latihan</span>
          </span>
        </button>

        <button type="button" class="mobile-menu-toggle" data-action="toggle-mobile-menu" aria-expanded="${mobileMenuOpen ? 'true' : 'false'}" aria-controls="primary-nav">
          ${icon('grid', 16)}
          <span>Menu</span>
        </button>

        <nav id="primary-nav" class="nav-links ${mobileMenuOpen ? 'is-open' : ''}" aria-label="Navigasi utama">
          <button type="button" class="nav-btn" data-action="go-dashboard" ${view === 'dashboard' ? 'aria-current="page"' : ''}>
            Dasbor
          </button>
          <button type="button" class="nav-btn" data-action="go-history-analysis" ${view === 'analysis' ? 'aria-current="page"' : ''}>
            <span>Analisis &amp; Riwayat</span>
            <span class="nav-count">${historyCount}</span>
          </button>
          <button type="button" class="nav-btn" data-action="go-bank" ${view === 'bank' ? 'aria-current="page"' : ''}>
            ${icon('book', 16)}
            <span>Bank Pembahasan</span>
          </button>
          <button type="button" class="theme-toggle" data-action="toggle-theme" aria-pressed="${isDark ? 'true' : 'false'}">
            ${icon(isDark ? 'sun' : 'moon', 16)}
            <span>${isDark ? 'Mode Terang' : 'Mode Gelap'}</span>
          </button>
        </nav>
      </div>
    </header>
  `;
}

export function renderFooter() {
  return `
    <footer class="site-footer">
      <div class="container footer-inner">
        <span>Latihan Soal TPA: 600 soal terverifikasi (Paket 1: 250, Paket 2: 180, Paket 3: 170 soal).</span>
        <span>Data riwayat dan progres tersimpan lokal di peramban Anda.</span>
      </div>
    </footer>
  `;
}

export function renderPassageCard(passageId, collapsed = false, showToggle = true) {
  const p = ALL_PASSAGES[passageId];
  if (!p) return '';
  const paras = (p.paragraphs || []).map((t) => `<p>${esc(t)}</p>`).join('');
  const rules = p.rules
    ? `<ol class="passage-rules">${p.rules.map((r) => `<li>${esc(r)}</li>`).join('')}</ol>`
    : '';
  return `
    <section class="passage-card" aria-label="${esc(p.title)}">
      <div class="passage-head">
        <div>
          <h2 class="passage-title">${esc(p.title)}</h2>
          ${p.source ? `<p class="passage-source">${esc(p.source)}</p>` : ''}
        </div>
        ${
          showToggle
            ? `<button type="button" class="btn btn-secondary btn-sm" data-action="toggle-passage" aria-expanded="${collapsed ? 'false' : 'true'}">
                 ${collapsed ? 'Tampilkan Wacana' : 'Sembunyikan Wacana'}
               </button>`
            : ''
        }
      </div>
      ${collapsed ? '' : `<div class="passage-body">${paras}${rules}</div>`}
    </section>
  `;
}

export function renderQuestionBody(q) {
  const promptBlock = q.promptHtml
    ? `<div class="question-prompt">${q.promptHtml}</div>`
    : q.topic === 'deret'
    ? `<div class="question-prompt"><div class="prompt-deret">${esc(q.prompt)}</div></div>`
    : `<div class="question-prompt">${esc(q.prompt)}</div>`;

  const diagramBlock = q.diagramId
    ? `<div class="diagram-box">${renderDiagram(q.diagramId)}</div>`
    : '';

  return `${promptBlock}${diagramBlock}`;
}

export function renderExplanationBlock(q, chosen = null, showStatusTag = true) {
  const isCorrect = chosen && chosen === q.answer;
  const statusTag = !showStatusTag
    ? `<span class="status-tag tag-correct">${icon('check', 14)} Kunci: ${q.answer}</span>`
    : chosen === null
    ? `<span class="status-tag tag-neutral">${icon('minus', 14)} Tidak dijawab (Kunci: ${q.answer})</span>`
    : isCorrect
    ? `<span class="status-tag tag-correct">${icon('check', 14)} Jawaban Benar (${q.answer})</span>`
    : `<span class="status-tag tag-wrong">${icon('cross', 14)} Jawaban Anda ${chosen}, Kunci: ${q.answer}</span>`;

  const diagram = q.explanationDiagramId
    ? `<div class="diagram-box">${renderDiagram(q.explanationDiagramId)}</div>`
    : '';

  const errata = q.errataNote
    ? `<div class="errata-box">
         <strong>Catatan Verifikasi Naskah PDF:</strong> ${esc(q.errataNote)}
         ${q.pdfAnswer !== q.answer ? ` <span>(Kunci cetak asli PDF: ${q.pdfAnswer}; penilaian memakai kunci terverifikasi: ${q.answer}.)</span>` : ''}
       </div>`
    : '';

  return `
    <div class="explanation-box">
      <div class="explanation-head">
        <strong>Pembahasan</strong>
        ${statusTag}
      </div>
      <p class="explanation-text">${esc(q.explanation)}</p>
      ${diagram}
      ${errata}
    </div>
  `;
}
