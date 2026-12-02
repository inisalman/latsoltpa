import { ALL_QUESTIONS, SUBTESTS, ALL_TOPICS, TOPIC_MAP } from '../data/index.js';
import { icon, renderDiagram } from '../components/diagrams.js';
import {
  esc,
  renderTopbar,
  renderFooter,
  renderPassageCard,
  renderQuestionBody,
  renderExplanationBlock,
} from './shared.js';

const PAGE_SIZE = 15;

export function renderBankView(state) {
  const b = state.bank;
  const query = (b.search || '').trim().toLowerCase();

  const filtered = ALL_QUESTIONS.filter((q) => {
    if (b.subtest !== 'all' && q.subtest !== b.subtest) return false;
    if (b.topic !== 'all' && q.topic !== b.topic) return false;
    if (b.onlyErrata && !q.errataNote) return false;
    if (query) {
      const hay = `${q.id} ${q.prompt} ${q.explanation} ${TOPIC_MAP[q.topic].label}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const page = Math.max(1, Math.min(b.page || 1, totalPages));
  const slice = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const topicsForSelect =
    b.subtest === 'all' ? ALL_TOPICS : ALL_TOPICS.filter((t) => t.subtest === b.subtest);

  return `
    ${renderTopbar({
      view: 'bank',
      historyCount: state.history.length,
      theme: state.prefs.theme,
      mobileMenuOpen: state.mobileMenuOpen,
    })}

    <main id="main-content" class="container page-main">
      <div class="section-header">
        <div>
          <p class="section-kicker">ARSIP LENGKAP 250 SOAL + PEMBAHASAN</p>
          <h1 class="section-title">Bank Soal &amp; Pembahasan PDF</h1>
          <p class="section-desc">
            Pelajari seluruh soal beserta pembahasan dan 17 catatan verifikasi kunci cetak PDF secara langsung tanpa timer.
          </p>
        </div>

        <button type="button" class="btn btn-secondary btn-sm" data-action="bank-toggle-reveal" aria-pressed="${b.revealAll ? 'true' : 'false'}">
          ${b.revealAll ? 'Sembunyikan Pembahasan (Mode Uji Diri)' : 'Tampilkan Semua Pembahasan'}
        </button>
      </div>

      <div class="panel panel-tight" style="margin-bottom: 24px;">
        <div class="review-controls" style="margin-bottom: 0;">
          <div class="filter-tabs" style="margin-bottom: 0;" role="group" aria-label="Filter subtes bank soal">
            <button type="button" class="chip-tab" data-action="bank-subtest" data-subtest="all" aria-pressed="${b.subtest === 'all' ? 'true' : 'false'}">
              Semua (250)
            </button>
            ${SUBTESTS.map(
              (s) => `
                <button type="button" class="chip-tab" data-action="bank-subtest" data-subtest="${s.id}" aria-pressed="${b.subtest === s.id ? 'true' : 'false'}">
                  ${esc(s.shortTitle)} (${s.totalQuestions})
                </button>
              `
            ).join('')}
          </div>

          <label class="sr-only" for="bank-topic-select">Pilih subtopik</label>
          <select id="bank-topic-select" class="select-input" style="width: auto; min-width: 190px;" data-action="bank-topic">
            <option value="all" ${b.topic === 'all' ? 'selected' : ''}>Semua Subtopik</option>
            ${topicsForSelect
              .map(
                (t) => `<option value="${t.id}" ${b.topic === t.id ? 'selected' : ''}>${esc(t.label)} (${t.count})</option>`
              )
              .join('')}
          </select>

          <label class="check-item" style="border: 1px solid var(--border-strong); border-radius: var(--radius-md); padding: 0 12px; min-height: 44px; background: var(--surface);">
            <input type="checkbox" ${b.onlyErrata ? 'checked' : ''} data-action="bank-errata-toggle">
            <span>Catatan Koreksi PDF saja (17)</span>
          </label>

          <label class="sr-only" for="bank-search">Cari soal</label>
          <input id="bank-search" type="search" class="text-input review-search" placeholder="Cari istilah, rumus, atau nomor..." value="${esc(b.search || '')}" data-action="bank-search">
        </div>
      </div>

      <p class="topic-sub" style="margin: 0 0 14px;">
        Menampilkan ${filtered.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1} sampai ${Math.min(page * PAGE_SIZE, filtered.length)} dari ${filtered.length} soal.
      </p>

      ${
        slice.length === 0
          ? `
            <div class="empty-state">
              <h2 class="empty-state-title">Tidak ditemukan soal yang sesuai</h2>
              <p class="empty-state-body">Coba hapus kata kunci pencarian atau pilih subtes lainnya.</p>
              <button type="button" class="btn btn-secondary" data-action="bank-reset">Reset Pencarian</button>
            </div>
          `
          : slice
              .map((q) => {
                const tMeta = TOPIC_MAP[q.topic];
                const isVisual = q.options.some((o) => Boolean(o.diagramId));
                const revealed = b.revealAll || Boolean(b.revealedIds[q.id]);
                return `
                  <article class="review-card">
                    <div class="question-meta-bar">
                      <div class="q-breadcrumbs">
                        <span class="status-tag tag-cobalt">${esc(q.id)}</span>
                        <span class="status-tag tag-neutral">${esc(tMeta.subtestShort)} &middot; ${esc(tMeta.label)}</span>
                        <span class="topic-sub">No. ${q.number} PDF</span>
                        ${q.errataNote ? `<span class="status-tag tag-flag">${icon('info', 13)} Catatan Verifikasi</span>` : ''}
                      </div>
                      <button type="button" class="btn btn-secondary btn-sm" data-action="bank-toggle-one" data-qid="${esc(q.id)}" aria-expanded="${revealed ? 'true' : 'false'}">
                        ${revealed ? 'Tutup Pembahasan' : 'Lihat Kunci &amp; Pembahasan'}
                      </button>
                    </div>

                    ${q.passageId ? `<details style="margin-bottom: 12px;"><summary class="text-link-btn" style="cursor: pointer; list-style: none;">Buka Wacana / Aturan Soal</summary>${renderPassageCard(q.passageId, false, false)}</details>` : ''}

                    ${renderQuestionBody(q)}

                    <div class="review-opt-list ${isVisual ? 'review-opt-visual' : ''}">
                      ${q.options
                        .map((opt) => {
                          const isAns = revealed && opt.key === q.answer;
                          const content = opt.diagramId
                            ? renderDiagram(opt.diagramId)
                            : opt.html
                            ? opt.html
                            : esc(opt.text);
                          return `
                            <div class="review-opt ${isVisual ? 'is-visual' : ''} ${isAns ? 'opt-answer' : ''}">
                              <strong>${opt.key}.</strong>
                              <span>${content}</span>
                              ${isAns ? '<span class="option-verdict" style="margin-left: auto;">Kunci</span>' : ''}
                            </div>
                          `;
                        })
                        .join('')}
                    </div>

                    ${revealed ? renderExplanationBlock(q, null, false) : ''}
                  </article>
                `;
              })
              .join('')
      }

      ${
        totalPages > 1
          ? `
            <nav class="question-footer" aria-label="Navigasi halaman bank soal">
              <button type="button" class="btn btn-secondary" data-action="bank-page" data-page="${page - 1}" ${page <= 1 ? 'disabled' : ''}>
                ${icon('chevLeft', 16)} Halaman Sebelumnya
              </button>
              <span class="topic-sub">Halaman ${page} dari ${totalPages}</span>
              <button type="button" class="btn btn-secondary" data-action="bank-page" data-page="${page + 1}" ${page >= totalPages ? 'disabled' : ''}>
                Halaman Berikutnya ${icon('chevRight', 16)}
              </button>
            </nav>
          `
          : ''
      }
    </main>

    ${renderFooter()}
  `;
}
