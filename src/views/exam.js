import { QUESTION_MAP, SUBTEST_MAP, TOPIC_MAP } from '../data/index.js';
import { formatDuration } from '../engine/scoring.js';
import { icon, renderDiagram } from '../components/diagrams.js';
import { esc, renderPassageCard, renderQuestionBody, renderExplanationBlock } from './shared.js';

export function renderExamView(state) {
  const session = state.activeSession;
  if (!session) return '';

  const total = session.questionIds.length;
  const idx = Math.max(0, Math.min(session.currentIndex || 0, total - 1));
  const qId = session.questionIds[idx];
  const q = QUESTION_MAP[qId];
  const subMeta = SUBTEST_MAP[q.subtest];
  const topicMeta = TOPIC_MAP[q.topic];

  const chosen = session.answers[qId] || null;
  const isFlagged = Boolean(session.flags[qId]);
  const isChecked = session.mode === 'latihan' && Boolean(session.checked[qId]);
  const answeredCount = Object.keys(session.answers).length;
  const flaggedCount = Object.values(session.flags).filter(Boolean).length;

  const isSim = session.mode === 'simulasi';
  const remainingSec = isSim ? Math.max(0, (session.durationSeconds || 0) - (session.elapsedSeconds || 0)) : 0;
  const timerDisplay = isSim ? formatDuration(remainingSec) : formatDuration(session.elapsedSeconds || 0);
  const timerWarning = isSim && remainingSec <= 300;
  const isVisualOptions = q.options.some((o) => Boolean(o.diagramId));

  // Filter navigator cells
  const navFilter = state.examNavFilter || 'all';
  const navIndices = session.questionIds
    .map((id, i) => ({ id, i }))
    .filter(({ id }) => {
      if (navFilter === 'unanswered') return !session.answers[id];
      if (navFilter === 'flagged') return Boolean(session.flags[id]);
      if (navFilter === 'wrong') {
        return session.checked[id] && session.answers[id] !== QUESTION_MAP[id].answer;
      }
      return true;
    });

  const isDark = state.prefs.theme === 'dark';
  const isLargeFont = state.prefs.fontSize === 'large';

  return `
    <header class="exam-bar">
      <div class="container exam-bar-inner">
        <div class="exam-bar-left">
          <button type="button" class="btn btn-secondary btn-sm" data-action="exit-exam-prompt">
            ${icon('back', 16)} <span>Keluar</span>
          </button>
          <div class="exam-title-meta">
            <strong>${esc(session.title)}</strong>
            <span>${isSim ? 'MODE SIMULASI' : 'MODE LATIHAN'} | Terjawab ${answeredCount}/${total}</span>
          </div>
        </div>

        <div class="exam-bar-right">
          <div class="timer-box ${timerWarning ? 'is-warning' : ''}" role="timer" aria-label="${isSim ? 'Sisa waktu ujian' : 'Waktu berjalan'}">
            ${icon('clock', 16)}
            <span id="exam-timer-text">${timerDisplay}</span>
            ${timerWarning ? '<span class="sr-only">Waktu hampir habis</span>' : ''}
          </div>

          ${
            !isSim
              ? `<button type="button" class="btn btn-secondary btn-sm" data-action="toggle-pause" aria-pressed="${state.isPaused ? 'true' : 'false'}">
                   ${icon(state.isPaused ? 'play' : 'pause', 14)} <span>${state.isPaused ? 'Lanjut' : 'Jeda'}</span>
                 </button>`
              : ''
          }

          <button type="button" class="btn btn-secondary btn-sm" data-action="toggle-font" aria-pressed="${isLargeFont ? 'true' : 'false'}" aria-label="Ubah ukuran teks soal">
            ${isLargeFont ? 'Teks Normal' : 'Teks Besar'}
          </button>

          <button type="button" class="btn btn-secondary btn-sm" data-action="toggle-theme" aria-label="Ganti tema tampilan">
            ${icon(isDark ? 'sun' : 'moon', 16)}
          </button>

          <button type="button" class="btn btn-secondary btn-sm mobile-nav-trigger" data-action="toggle-nav-drawer" aria-expanded="${state.examNavOpen ? 'true' : 'false'}">
            ${icon('grid', 16)} <span>Daftar (${answeredCount}/${total})</span>
          </button>

          <button type="button" class="btn btn-accent btn-sm" data-action="finish-exam-prompt">
            Selesai &amp; Analisis
          </button>
        </div>
      </div>
    </header>

    <main id="main-content" class="container exam-layout">
      <div class="question-stage">
        ${q.passageId ? renderPassageCard(q.passageId, state.passageCollapsed) : ''}

        <article class="question-card" aria-label="Soal nomor ${idx + 1}">
          <div class="question-meta-bar">
            <div class="q-breadcrumbs">
              <span class="status-tag tag-cobalt">Soal ${idx + 1} / ${total}</span>
              <span class="status-tag tag-neutral">${q.pack === 'paket-2' ? 'Paket 2' : 'Paket 1'} &middot; ${esc(subMeta.shortTitle)} &middot; ${esc(topicMeta.label)}</span>
              <span class="topic-sub">${q.pack === 'paket-2' ? `No. ${q.number} Paket 2` : `Naskah #${q.number}`}</span>
            </div>

            <button type="button" class="flag-btn" data-action="toggle-flag" aria-pressed="${isFlagged ? 'true' : 'false'}">
              ${icon('flag', 15)}
              <span>${isFlagged ? 'Ditandai Ragu-ragu' : 'Tandai Ragu-ragu'}</span>
            </button>
          </div>

          ${renderQuestionBody(q)}

          <div class="${isVisualOptions ? 'options-grid-visual' : 'options-list'}" role="radiogroup" aria-label="Pilihan jawaban A sampai E">
            ${q.options
              .map((opt) => {
                const isSelected = chosen === opt.key;
                let stateClass = '';
                let verdict = '';
                if (isChecked) {
                  if (opt.key === q.answer) {
                    stateClass = 'is-correct';
                    verdict = 'Kunci Benar';
                  } else if (isSelected && opt.key !== q.answer) {
                    stateClass = 'is-wrong';
                    verdict = 'Pilihan Anda';
                  }
                } else if (isSelected) {
                  stateClass = 'is-selected';
                }

                const content = opt.diagramId
                  ? renderDiagram(opt.diagramId)
                  : opt.html
                  ? opt.html
                  : esc(opt.text);

                return `
                  <button
                    type="button"
                    role="radio"
                    aria-checked="${isSelected ? 'true' : 'false'}"
                    class="option-btn ${isVisualOptions ? 'is-visual' : ''} ${stateClass}"
                    data-action="select-option"
                    data-key="${opt.key}"
                  >
                    <span class="option-key">${opt.key}</span>
                    <span class="option-body">${content}</span>
                    ${verdict ? `<span class="option-verdict">${verdict}</span>` : ''}
                  </button>
                `;
              })
              .join('')}
          </div>

          ${
            !isSim
              ? `
                <div style="margin-top: 16px; display: flex; gap: 10px; flex-wrap: wrap;">
                  <button type="button" class="btn btn-primary btn-sm" data-action="check-answer">
                    ${isChecked ? 'Sembunyikan Pembahasan' : chosen ? 'Cek Jawaban &amp; Pembahasan' : 'Lihat Pembahasan'}
                  </button>
                  ${
                    chosen && !isChecked
                      ? `<button type="button" class="btn btn-ghost btn-sm" data-action="clear-option">Kosongkan Pilihan</button>`
                      : ''
                  }
                </div>
              `
              : chosen
              ? `<div style="margin-top: 12px;"><button type="button" class="btn btn-ghost btn-sm" data-action="clear-option">Kosongkan Pilihan</button></div>`
              : ''
          }

          ${isChecked ? renderExplanationBlock(q, chosen, true) : ''}

          <div class="question-footer">
            <button type="button" class="btn btn-secondary" data-action="prev-question" ${idx === 0 ? 'disabled' : ''}>
              ${icon('chevLeft', 16)} Sebelumnya
            </button>

            ${
              idx === total - 1
                ? `<button type="button" class="btn btn-accent" data-action="finish-exam-prompt">
                     Selesaikan &amp; Lihat Analisis
                   </button>`
                : `<button type="button" class="btn btn-primary" data-action="next-question">
                     Selanjutnya ${icon('chevRight', 16)}
                   </button>`
            }
          </div>

          <p class="kbd-hint">
            Pintasan papan ketik: <span class="kbd">A</span>-<span class="kbd">E</span> pilih jawaban, <span class="kbd">F</span> ragu-ragu, <span class="kbd">&larr;</span> / <span class="kbd">&rarr;</span> pindah soal${!isSim ? ', <span class="kbd">Enter</span> cek pembahasan' : ''}.
          </p>
        </article>
      </div>

      <div class="nav-drawer-backdrop ${state.examNavOpen ? 'is-open' : ''}" data-action="close-nav-drawer"></div>

      <aside class="navigator-panel ${state.examNavOpen ? 'is-open' : ''}" aria-label="Navigator nomor soal">
        <div class="inline-controls">
          <div>
            <strong style="font-size: 0.95rem;">Navigator Soal</strong>
            <div class="topic-sub">${answeredCount} terjawab | ${flaggedCount} ragu-ragu</div>
          </div>
          <button type="button" class="btn btn-secondary btn-sm drawer-close-btn" data-action="close-nav-drawer">
            Tutup
          </button>
        </div>

        <div class="filter-tabs" style="margin-bottom: 0;" role="group" aria-label="Filter nomor soal">
          <button type="button" class="chip-tab" data-action="exam-nav-filter" data-filter="all" aria-pressed="${navFilter === 'all' ? 'true' : 'false'}">Semua</button>
          <button type="button" class="chip-tab" data-action="exam-nav-filter" data-filter="unanswered" aria-pressed="${navFilter === 'unanswered' ? 'true' : 'false'}">Kosong</button>
          <button type="button" class="chip-tab" data-action="exam-nav-filter" data-filter="flagged" aria-pressed="${navFilter === 'flagged' ? 'true' : 'false'}">Ragu (${flaggedCount})</button>
          ${
            !isSim
              ? `<button type="button" class="chip-tab" data-action="exam-nav-filter" data-filter="wrong" aria-pressed="${navFilter === 'wrong' ? 'true' : 'false'}">Salah</button>`
              : ''
          }
        </div>

        <div class="nav-grid-scroll">
          ${
            navIndices.length === 0
              ? `<p class="section-desc" style="padding: 16px 4px;">Tidak ada nomor soal pada filter ini.</p>`
              : `
                <div class="nav-number-grid">
                  ${navIndices
                    .map(({ id, i }) => {
                      const isCur = i === idx;
                      const isAns = Boolean(session.answers[id]);
                      const isFlg = Boolean(session.flags[id]);
                      const isChk = Boolean(session.checked[id]);
                      let cls = '';
                      if (isCur) cls = 'is-current';
                      else if (isChk) {
                        cls = session.answers[id] === QUESTION_MAP[id].answer ? 'is-checked-correct' : 'is-checked-wrong';
                      } else if (isAns) {
                        cls = 'is-answered';
                      }
                      const ariaDesc = `Soal ${i + 1}${isAns ? ', sudah dijawab' : ', belum dijawab'}${isFlg ? ', ditandai ragu-ragu' : ''}`;
                      return `
                        <button
                          type="button"
                          class="nav-cell ${cls} ${isFlg ? 'is-flagged' : ''}"
                          data-action="jump-question"
                          data-index="${i}"
                          aria-label="${ariaDesc}"
                          ${isCur ? 'aria-current="step"' : ''}
                        >
                          ${i + 1}
                        </button>
                      `;
                    })
                    .join('')}
                </div>
              `
          }
        </div>

        <div class="nav-legend" aria-hidden="true">
          <span class="legend-item"><span class="legend-swatch" style="background: var(--cobalt-fill, var(--cobalt));"></span>Aktif</span>
          <span class="legend-item"><span class="legend-swatch" style="background: var(--cobalt-tint); border: 1px solid var(--cobalt);"></span>Terjawab</span>
          <span class="legend-item"><span class="legend-swatch" style="background: var(--flag-border);"></span>Ragu-ragu</span>
        </div>

        <button type="button" class="btn btn-accent" data-action="finish-exam-prompt">
          Selesai &amp; Lihat Analisis
        </button>
      </aside>
    </main>
  `;
}
