import { TOPIC_MAP } from '../data/index.js';
import { computeSessionAnalysis, formatDuration, formatShortSeconds } from '../engine/scoring.js';
import { renderScoreGauge, renderTimeDiagnosticChart } from '../components/charts.js';
import { icon, renderDiagram } from '../components/diagrams.js';
import {
  esc,
  packShortLabel,
  formatDateId,
  renderTopbar,
  renderFooter,
  renderPassageCard,
  renderQuestionBody,
  renderExplanationBlock,
} from './shared.js';

export function renderAnalysisView(state) {
  const session =
    state.history.find((s) => s.id === state.selectedAnalysisId) || state.history[0] || null;

  if (!session) {
    return `
      ${renderTopbar({
        view: 'analysis',
        historyCount: 0,
        theme: state.prefs.theme,
        mobileMenuOpen: state.mobileMenuOpen,
      })}
      <main id="main-content" class="container page-main">
        <div class="empty-state">
          <h1 class="empty-state-title">Belum ada hasil analisis untuk ditampilkan</h1>
          <p class="empty-state-body">
            Selesaikan satu sesi latihan atau simulasi TPA terlebih dahulu agar sistem dapat menghitung estimasi skor skala TPA (200-800), peta subtopik lemah, dan analisis waktu menjawab Anda.
          </p>
          <div class="hero-cta-row" style="justify-content: center;">
            <button type="button" class="btn btn-primary" data-action="start-quick-sample">
              Mulai Latihan Cepat 15 Soal
            </button>
            <button type="button" class="btn btn-secondary" data-action="go-dashboard">
              Kembali ke Dasbor
            </button>
          </div>
        </div>
      </main>
      ${renderFooter()}
    `;
  }

  const analysis = computeSessionAnalysis(session);
  const target = state.prefs.targetScore || 550;
  const f = state.analysisFilter;

  const slowSet = new Set(analysis.timeDrainers.map((d) => d.question.id));
  const query = (f.search || '').trim().toLowerCase();

  const filteredItems = analysis.items.filter((it) => {
    if (f.status === 'wrong' && it.status !== 'wrong') return false;
    if (f.status === 'unanswered' && it.status !== 'unanswered') return false;
    if (f.status === 'correct' && it.status !== 'correct') return false;
    if (f.status === 'flagged' && !it.isFlagged) return false;
    if (f.status === 'slow' && !slowSet.has(it.question.id)) return false;
    if (f.status === 'errata' && !it.hasErrata) return false;
    if (f.topic !== 'all' && it.question.topic !== f.topic) return false;
    if (query) {
      const hay = `${it.question.id} ${it.question.prompt} ${it.question.explanation} ${TOPIC_MAP[it.question.topic].label}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  const deltaTarget = analysis.overallScaleScore - target;

  return `
    ${renderTopbar({
      view: 'analysis',
      historyCount: state.history.length,
      theme: state.prefs.theme,
      mobileMenuOpen: state.mobileMenuOpen,
    })}

    <main id="main-content" class="container page-main">
      <!-- Top Bar Controls -->
      <div class="section-header no-print">
        <div>
          <p class="section-kicker">STUDIO ANALISIS JAWABAN</p>
          <h1 class="section-title">${esc(session.title)}</h1>
          <p class="section-desc">
            Mode ${session.mode === 'simulasi' ? 'Simulasi Ujian' : 'Latihan Bebas'} | Selesai ${esc(formatDateId(session.finishedAt))} | Durasi ${formatDuration(analysis.elapsedSeconds)}
          </p>
        </div>

        <div class="alert-actions">
          ${
            state.history.length > 1
              ? `
                <label class="sr-only" for="session-switcher">Pilih sesi riwayat</label>
                <select id="session-switcher" class="select-input" style="width: auto; max-width: 240px;" data-action="switch-analysis-session">
                  ${state.history
                    .map(
                      (h) =>
                        `<option value="${esc(h.id)}" ${h.id === session.id ? 'selected' : ''}>${esc(h.title)} (${h.summary.overallScaleScore})</option>`
                    )
                    .join('')}
                </select>
              `
              : ''
          }
          ${
            analysis.missedIds.length > 0
              ? `<button type="button" class="btn btn-accent btn-sm" data-action="retry-missed" data-session-id="${esc(session.id)}">
                   ${icon('repeat', 15)} Latih Ulang Salah/Kosong (${analysis.missedIds.length})
                 </button>`
              : ''
          }
          <button type="button" class="btn btn-secondary btn-sm" data-action="export-analysis" data-session-id="${esc(session.id)}">
            ${icon('download', 15)} Ekspor JSON
          </button>
          <button type="button" class="btn btn-secondary btn-sm" data-action="print-analysis">
            ${icon('printer', 15)} Cetak
          </button>
        </div>
      </div>

      <!-- Executive Score & Core Breakdown -->
      <section class="analysis-header-grid" aria-label="Ringkasan skor dan akurasi">
        <div class="focal-panel" style="align-items: center; text-align: center;">
          ${renderScoreGauge(analysis.overallScaleScore, target)}
          <div>
            <span class="status-tag ${deltaTarget >= 0 ? 'tag-correct' : 'tag-wrong'}">
              ${esc(analysis.band.label)} (${deltaTarget >= 0 ? `+${deltaTarget}` : deltaTarget} dari target ${target})
            </span>
            <p class="section-desc" style="margin-top: 8px;">${esc(analysis.band.summary)}</p>
          </div>
        </div>

        <div class="panel" style="display: flex; flex-direction: column; justify-content: space-between; gap: 20px;">
          <div class="stat-grid-6">
            <div class="stat-tile">
              <div class="stat-tile-label">Benar</div>
              <div class="stat-tile-val" style="color: var(--emerald);">${analysis.correct}</div>
              <div class="stat-tile-sub">dari ${analysis.total} soal</div>
            </div>
            <div class="stat-tile">
              <div class="stat-tile-label">Salah</div>
              <div class="stat-tile-val" style="color: var(--accent);">${analysis.wrong}</div>
              <div class="stat-tile-sub">perlu peninjauan</div>
            </div>
            <div class="stat-tile">
              <div class="stat-tile-label">Kosong</div>
              <div class="stat-tile-val">${analysis.unanswered}</div>
              <div class="stat-tile-sub">tanpa penalti minus</div>
            </div>
            <div class="stat-tile">
              <div class="stat-tile-label">Akurasi</div>
              <div class="stat-tile-val">${analysis.accuracy}%</div>
              <div class="stat-tile-sub">ketepatan total</div>
            </div>
            <div class="stat-tile">
              <div class="stat-tile-label">Kecepatan Rata-rata</div>
              <div class="stat-tile-val">${formatShortSeconds(analysis.avgTimeSec)}</div>
              <div class="stat-tile-sub">per soal (${formatDuration(analysis.elapsedSeconds)})</div>
            </div>
            <div class="stat-tile">
              <div class="stat-tile-label">Soal Ragu-ragu</div>
              <div class="stat-tile-val">${analysis.flaggedCount}</div>
              <div class="stat-tile-sub">${analysis.flaggedCount > 0 ? `${analysis.flaggedCorrect} benar, ${analysis.flaggedWrong} meleset` : 'tidak ada tanda'}</div>
            </div>
          </div>

          <!-- Subtest Scale Comparison -->
          <div>
            <h2 style="margin: 0 0 10px; font-size: 0.95rem; font-weight: 700;">
              Skala Estimasi per Subtes (Formula linear TPA: 200 + persentase benar x 600)
            </h2>
            <div class="stat-grid-6">
              ${analysis.subtestStats
                .map(
                  (s) => `
                    <div class="stat-tile" style="background: var(--canvas);">
                      <div class="stat-tile-label">${esc(s.title)}</div>
                      <div class="stat-tile-val">${s.scaleScore}</div>
                      <div class="stat-tile-sub">${s.correct}/${s.total} benar (${s.accuracy}%) | ${s.avgTimeSec} dtk/soal</div>
                    </div>
                  `
                )
                .join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- Diagnostic Charts Row -->
      <section class="section-block diag-grid" aria-label="Grafik diagnostik subtopik dan waktu">
        <div class="panel">
          <h2 class="section-title" style="font-size: 1.15rem;">
            Akurasi per Subtopik: Materi Mana yang Paling Perlu Ditingkatkan?
          </h2>
          <p class="section-desc" style="margin-bottom: 14px;">
            Diurutkan dari akurasi terendah ke tertinggi. Klik subtopik mana saja untuk menyaring pembahasan di bawah.
          </p>

          <div>
            ${analysis.topicStats
              .map((t) => {
                const active = f.topic === t.id;
                const fillClass =
                  t.accuracy >= 75 ? 'progress-fill-emerald' : t.accuracy < 50 ? 'progress-fill-accent' : '';
                return `
                  <button type="button" class="topic-bar-btn" data-action="analysis-pick-topic" data-topic="${t.id}" aria-pressed="${active ? 'true' : 'false'}">
                    <div class="topic-bar-head">
                      <strong>${esc(t.label)} <span class="topic-sub">(${esc(t.subtestShort)})</span></strong>
                      <span class="topic-sub">${t.correct}/${t.total} (${t.accuracy}%) &middot; ${t.avgTimeSec} dtk/soal</span>
                    </div>
                    <div class="progress-track" aria-hidden="true">
                      <div class="progress-fill ${fillClass}" style="width: ${t.accuracy}%"></div>
                    </div>
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>

        <div class="panel">
          <h2 class="section-title" style="font-size: 1.15rem;">
            Waktu Menjawab vs Ketepatan: Soal Mana yang Menguras Waktu?
          </h2>
          <p class="section-desc" style="margin-bottom: 12px;">
            Rata-rata waktu jawaban benar: <strong>${formatShortSeconds(analysis.avgCorrectTimeSec)}</strong> | jawaban salah: <strong>${formatShortSeconds(analysis.avgWrongTimeSec)}</strong>.
          </p>
          ${renderTimeDiagnosticChart(analysis.buckets)}
          <div class="chart-legend">
            <span class="legend-item"><span class="legend-swatch" style="background: var(--emerald);"></span>Jawaban Benar</span>
            <span class="legend-item"><span class="legend-swatch" style="background: var(--accent);"></span>Salah / Kosong</span>
          </div>
        </div>
      </section>

      <!-- Actionable Data-Driven Recommendations -->
      <section class="section-block" aria-label="Rekomendasi perbaikan belajar">
        <div class="section-header">
          <div>
            <p class="section-kicker">TINDAK LANJUT BERBASIS DATA SESI INI</p>
            <h2 class="section-title">Rekomendasi Prioritas Belajar</h2>
          </div>
        </div>
        <div class="rec-list">
          ${analysis.recommendations
            .map(
              (rec) => `
                <article class="rec-card">
                  <div>
                    <h3>${esc(rec.title)}</h3>
                    <p>${esc(rec.detail)}</p>
                  </div>
                  <div>
                    <button
                      type="button"
                      class="btn btn-secondary btn-sm"
                      data-action="rec-action"
                      data-rec-type="${rec.actionType}"
                      ${rec.topicId ? `data-topic="${rec.topicId}"` : ''}
                    >
                      ${esc(rec.actionLabel)}
                    </button>
                  </div>
                </article>
              `
            )
            .join('')}
        </div>
      </section>

      <!-- Filterable Question-by-Question Review & Pembahasan -->
      <section id="inspektor-pembahasan" class="section-block" aria-label="Inspektor jawaban dan pembahasan lengkap">
        <div class="section-header">
          <div>
            <p class="section-kicker">PENINJAUAN DETAIL PER NOMOR</p>
            <h2 class="section-title">Pembahasan &amp; Koreksi Jawaban (${filteredItems.length} dari ${analysis.total} soal)</h2>
          </div>
        </div>

        <div class="review-controls no-print">
          <div class="filter-tabs" style="margin-bottom: 0;" role="group" aria-label="Filter status jawaban">
            ${[
              ['all', `Semua (${analysis.total})`],
              ['wrong', `Salah (${analysis.wrong})`],
              ['unanswered', `Kosong (${analysis.unanswered})`],
              ['flagged', `Ragu (${analysis.flaggedCount})`],
              ['correct', `Benar (${analysis.correct})`],
              ['slow', `Lambat & Meleset (${analysis.timeDrainers.length})`],
              ...(analysis.errataCount > 0 ? [['errata', `Catatan PDF (${analysis.errataCount})`]] : []),
            ]
              .map(
                ([val, label]) => `
                  <button type="button" class="chip-tab" data-action="analysis-filter-status" data-status="${val}" aria-pressed="${f.status === val ? 'true' : 'false'}">
                    ${label}
                  </button>
                `
              )
              .join('')}
          </div>

          <label class="sr-only" for="analysis-topic-select">Filter subtopik</label>
          <select id="analysis-topic-select" class="select-input" style="width: auto; min-width: 190px;" data-action="analysis-filter-topic">
            <option value="all" ${f.topic === 'all' ? 'selected' : ''}>Semua Subtopik</option>
            ${analysis.topicStats
              .map(
                (t) => `<option value="${t.id}" ${f.topic === t.id ? 'selected' : ''}>${esc(t.label)} (${t.correct}/${t.total})</option>`
              )
              .join('')}
          </select>

          <label class="sr-only" for="analysis-search">Cari kata pada soal atau pembahasan</label>
          <input id="analysis-search" type="search" class="text-input review-search" placeholder="Cari kata kunci soal atau pembahasan..." value="${esc(f.search || '')}" data-action="analysis-search">
        </div>

        ${
          filteredItems.length === 0
            ? `
              <div class="empty-state">
                <h3 class="empty-state-title">Tidak ada soal yang cocok dengan filter aktif</h3>
                <p class="empty-state-body">Ubah status filter, subtopik, atau kata pencarian untuk melihat daftar soal dan pembahasan lainnya.</p>
                <button type="button" class="btn btn-secondary" data-action="analysis-reset-filters">Reset Semua Filter</button>
              </div>
            `
            : filteredItems
                .map((it) => {
                  const q = it.question;
                  const tMeta = TOPIC_MAP[q.topic];
                  const isVisual = q.options.some((o) => Boolean(o.diagramId));
                  const statusBadge =
                    it.status === 'correct'
                      ? `<span class="status-tag tag-correct">${icon('check', 14)} Benar</span>`
                      : it.status === 'wrong'
                      ? `<span class="status-tag tag-wrong">${icon('cross', 14)} Salah (Anda: ${it.chosen})</span>`
                      : `<span class="status-tag tag-neutral">${icon('minus', 14)} Kosong</span>`;
                  return `
                    <article class="review-card">
                      <div class="question-meta-bar">
                        <div class="q-breadcrumbs">
                          ${statusBadge}
                          <span class="status-tag tag-cobalt">${esc(q.id)}</span>
                          <span class="status-tag tag-neutral">${esc(packShortLabel(q.pack))} &middot; ${esc(tMeta.subtestShort)} &middot; ${esc(tMeta.label)}</span>
                          ${it.isFlagged ? `<span class="status-tag tag-flag">${icon('flag', 13)} Ragu-ragu</span>` : ''}
                        </div>
                        <span class="topic-sub">${icon('clock', 14)} ${formatShortSeconds(it.timeSec)}</span>
                      </div>

                      ${q.passageId ? `<details style="margin-bottom: 12px;"><summary class="text-link-btn" style="cursor: pointer; list-style: none;">Buka Wacana / Aturan Soal</summary>${renderPassageCard(q.passageId, false, false)}</details>` : ''}

                      ${renderQuestionBody(q)}

                      <div class="review-opt-list ${isVisual ? 'review-opt-visual' : ''}">
                        ${q.options
                          .map((opt) => {
                            const isAns = opt.key === q.answer;
                            const isUserWrong = it.chosen === opt.key && !isAns;
                            const cls = isAns ? 'opt-answer' : isUserWrong ? 'opt-user-wrong' : '';
                            const content = opt.diagramId
                              ? renderDiagram(opt.diagramId)
                              : opt.html
                              ? opt.html
                              : esc(opt.text);
                            return `
                              <div class="review-opt ${isVisual ? 'is-visual' : ''} ${cls}">
                                <strong>${opt.key}.</strong>
                                <span>${content}</span>
                                ${isAns ? '<span class="option-verdict" style="margin-left: auto;">Kunci</span>' : ''}
                                ${isUserWrong ? '<span class="option-verdict" style="margin-left: auto;">Pilihan Anda</span>' : ''}
                              </div>
                            `;
                          })
                          .join('')}
                      </div>

                      ${renderExplanationBlock(q, it.chosen, false)}
                    </article>
                  `;
                })
                .join('')
        }
      </section>
    </main>

    ${renderFooter()}
  `;
}
