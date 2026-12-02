import {
  PACKAGES,
  PACKAGE_MAP,
  SUBTESTS,
  ALL_TOPICS,
  FULL_EXAM_CONFIG,
  getQuestionsByPack,
  getQuestionsBySubtest,
  getTopicCountsForPack,
} from '../data/index.js';
import { computeCumulativeProfile, formatDuration, getReadinessBand } from '../engine/scoring.js';
import { renderScoreGauge, renderHistoryTrendChart } from '../components/charts.js';
import { icon } from '../components/diagrams.js';
import { esc, formatDateId, renderTopbar, renderFooter } from './shared.js';

export function renderDashboardView(state) {
  const packId = state.activePack || 'all';
  const activePackMeta = packId === 'all' ? null : PACKAGE_MAP[packId];
  const packQuestions = getQuestionsByPack(packId);
  const packTotal = packQuestions.length;
  const packDuration = activePackMeta ? activePackMeta.durationMinutes : FULL_EXAM_CONFIG.durationMinutes;

  const profile = computeCumulativeProfile(state.history, packId);
  const target = state.prefs.targetScore || 550;
  const band = profile.latestScore !== null ? getReadinessBand(profile.latestScore) : null;
  const topicCounts = getTopicCountsForPack(packId);

  const topicsInPack = ALL_TOPICS.filter((t) => (topicCounts[t.id] || 0) > 0).map((t) => ({
    ...t,
    count: topicCounts[t.id],
  }));

  const filteredTopics =
    state.dashboardTopicFilter === 'all'
      ? topicsInPack
      : topicsInPack.filter((t) => t.subtest === state.dashboardTopicFilter);

  const selectedTopicSet = new Set(state.builder.topics);
  const availableInBuilder = topicsInPack
    .filter((t) => selectedTopicSet.has(t.id))
    .reduce((sum, t) => sum + t.count, 0);
  const plannedCount =
    state.builder.limit === 'all'
      ? availableInBuilder
      : Math.min(availableInBuilder, Number(state.builder.limit) || availableInBuilder);

  const resumeBanner = state.activeSession
    ? `
      <div class="alert-bar alert-resume" role="region" aria-label="Sesi yang belum selesai">
        <div>
          <strong>Sesi belum selesai tersimpan: ${esc(state.activeSession.title)}</strong>
          <div class="topic-sub">
            Mode ${state.activeSession.mode === 'simulasi' ? 'Simulasi Ujian' : 'Latihan Bebas'} | Terjawab ${Object.keys(state.activeSession.answers || {}).length} dari ${state.activeSession.questionIds.length} soal
          </div>
        </div>
        <div class="alert-actions">
          <button type="button" class="btn btn-primary btn-sm" data-action="resume-session">
            ${icon('play', 14)} Lanjutkan Sesi
          </button>
          <button type="button" class="btn btn-secondary btn-sm" data-action="discard-active-prompt">
            Batalkan
          </button>
        </div>
      </div>
    `
    : '';

  const errorBanner = state.storageError
    ? `
      <div class="alert-bar alert-error" role="alert">
        <div>
          <strong>Penyimpanan lokal mengalami kendala:</strong> ${esc(state.storageError)}
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-action="dismiss-error">Tutup</button>
      </div>
    `
    : '';

  const subtestBandData = profile.subtestMastery.map((sub) => {
    const qCount = getQuestionsBySubtest(sub.id, packId).length;
    const duration = activePackMeta
      ? activePackMeta.subtestDurations[sub.id]
      : PACKAGES.reduce((sum, p) => sum + p.subtestDurations[sub.id], 0);
    return { ...sub, packQuestionsCount: qCount, packDuration: duration };
  });

  const simCtaLabel = activePackMeta
    ? `Mulai Simulasi ${activePackMeta.shortLabel} (${packTotal} Soal, ${packDuration} Menit)`
    : `Mulai Simulasi Gabungan (${packTotal} Soal, ${packDuration} Menit)`;

  return `
    ${renderTopbar({
      view: 'dashboard',
      historyCount: state.history.length,
      theme: state.prefs.theme,
      mobileMenuOpen: state.mobileMenuOpen,
    })}

    <main id="main-content" class="container page-main">
      ${errorBanner}
      ${resumeBanner}

      <!-- Package Switcher -->
      <div class="pack-bar" role="group" aria-label="Pilih paket soal">
        <button type="button" class="chip-tab" data-action="select-pack" data-pack="all" aria-pressed="${packId === 'all' ? 'true' : 'false'}">
          Semua Paket (${FULL_EXAM_CONFIG.totalQuestions} Soal)
        </button>
        ${PACKAGES.map(
          (p) => `
            <button type="button" class="chip-tab" data-action="select-pack" data-pack="${p.id}" aria-pressed="${packId === p.id ? 'true' : 'false'}">
              ${esc(p.title)} (${p.totalQuestions})
            </button>
          `
        ).join('')}
      </div>

      <!-- Section 1: Asymmetric Readiness Hero (7:5) -->
      <section class="hero-grid" aria-label="Ringkasan kesiapan dan mulai latihan">
        <div class="focal-panel">
          <div>
            <p class="section-kicker">${activePackMeta ? esc(activePackMeta.title.toUpperCase()) : `2 PAKET TERVERIFIKASI (${FULL_EXAM_CONFIG.totalQuestions} SOAL)`}</p>
            <h1 class="hero-headline">Latihan Soal TPA &amp; Analisis Jawaban</h1>
            <p class="hero-lead">
              ${
                activePackMeta
                  ? esc(activePackMeta.description)
                  : 'Gabungan Paket 1 (250 soal dasar) dan Paket 2 (180 soal lanjutan: 60 Sinonim & 60 Antonim total, Perbandingan P vs Q, Kecukupan Data, Interpretasi Grafik, dan Logika Lanjutan).'
              }
            </p>
          </div>

          <div class="hero-gauge-row">
            <div>
              ${renderScoreGauge(profile.latestScore, target)}
            </div>
            <div class="readiness-summary">
              ${
                profile.hasData
                  ? `
                    <div class="readiness-metrics">
                      <div class="mini-stat">
                        <span class="mini-stat-label">Skor Terakhir</span>
                        <span class="mini-stat-val">${profile.latestScore}</span>
                      </div>
                      <div class="mini-stat">
                        <span class="mini-stat-label">Skor Tertinggi</span>
                        <span class="mini-stat-val">${profile.bestScore}</span>
                      </div>
                      <div class="mini-stat">
                        <span class="mini-stat-label">Cakupan Paket</span>
                        <span class="mini-stat-val">${profile.uniqueAttempted}/${packTotal}</span>
                      </div>
                    </div>
                    <p class="section-desc" style="margin-bottom: 12px;">
                      <strong>${esc(band.label)}:</strong> ${esc(band.summary)}
                    </p>
                  `
                  : `
                    <p class="section-desc" style="margin-bottom: 12px;">
                      Skala estimasi skor TPA (200 sampai 800) akan terisi otomatis begitu Anda menyelesaikan satu sesi simulasi atau latihan pertama.
                    </p>
                  `
              }
              <div class="target-control">
                <div class="target-control-head">
                  <label for="target-score-range">Target Skor Anda</label>
                  <span style="font-family: var(--font-mono); color: var(--ink);">${target}</span>
                </div>
                <input id="target-score-range" type="range" min="450" max="750" step="25" value="${target}" data-action="change-target">
              </div>
            </div>
          </div>

          <div class="hero-cta-row">
            <button type="button" class="btn btn-accent" data-action="start-full-sim">
              ${simCtaLabel}
            </button>
            <a href="#perakit-latihan" class="btn btn-secondary">
              ${icon('sliders', 16)} Susun Latihan Kustom
            </a>
          </div>
        </div>

        <div class="subtest-stack" aria-label="Daftar 3 subtes Latihan Soal TPA">
          ${subtestBandData
            .map((sub) => {
              const pct = sub.accuracy ?? 0;
              const fillClass =
                sub.accuracy === null
                  ? ''
                  : sub.accuracy >= 75
                  ? 'progress-fill-emerald'
                  : sub.accuracy < 50
                  ? 'progress-fill-accent'
                  : '';
              return `
                <article class="subtest-band">
                  <div class="subtest-band-top">
                    <div class="subtest-band-title-wrap">
                      <span class="hex-stamp hex-stamp-sm" aria-hidden="true">${sub.indexLabel}</span>
                      <div>
                        <h2 class="subtest-band-title">${esc(sub.title)}</h2>
                        <div class="subtest-band-meta">${sub.packQuestionsCount} soal | ${sub.packDuration} menit</div>
                      </div>
                    </div>
                    <span class="subtest-score-chip">
                      ${sub.scaleScore !== null ? `Skor ${sub.scaleScore}` : 'Belum diuji'}
                    </span>
                  </div>
                  <div>
                    <div class="topic-meter-label">
                      <span>${sub.attempted > 0 ? `Terkoreksi ${sub.correct}/${sub.attempted} soal unik` : 'Belum ada rekaman jawaban'}</span>
                      <span>${sub.accuracy !== null ? `${sub.accuracy}%` : '0%'}</span>
                    </div>
                    <div class="progress-track" aria-hidden="true">
                      <div class="progress-fill ${fillClass}" style="width: ${pct}%"></div>
                    </div>
                  </div>
                  <div class="subtest-band-actions">
                    <button type="button" class="btn btn-primary btn-sm" data-action="start-subtest" data-subtest="${sub.id}" data-mode="simulasi">
                      Simulasi (${sub.packDuration} mnt)
                    </button>
                    <button type="button" class="btn btn-secondary btn-sm" data-action="start-subtest" data-subtest="${sub.id}" data-mode="latihan">
                      Latihan Bebas
                    </button>
                  </div>
                </article>
              `;
            })
            .join('')}
        </div>
      </section>

      <!-- Section 2: Subtopic Explorer + Custom Quiz Builder -->
      <section id="perakit-latihan" class="section-block" aria-label="Peta subtopik dan perakit latihan">
        <div class="section-header">
          <div>
            <p class="section-kicker">LATIHAN TERFOKUS PER MATERI</p>
            <h2 class="section-title">${topicsInPack.length} Subtopik Tersedia &amp; Perakit Sesi Kustom</h2>
            <p class="section-desc">Pilih satu subtopik untuk berlatih langsung, atau gabungkan beberapa materi pada ${activePackMeta ? esc(activePackMeta.shortLabel) : 'semua paket'} sesuai kebutuhan.</p>
          </div>
        </div>

        <div class="topic-builder-grid">
          <div class="panel">
            <div class="filter-tabs" role="group" aria-label="Filter subtes">
              <button type="button" class="chip-tab" data-action="filter-dashboard-topics" data-filter="all" aria-pressed="${state.dashboardTopicFilter === 'all' ? 'true' : 'false'}">
                Semua (${topicsInPack.length})
              </button>
              ${SUBTESTS.map((s) => {
                const count = topicsInPack.filter((t) => t.subtest === s.id).length;
                return `
                  <button type="button" class="chip-tab" data-action="filter-dashboard-topics" data-filter="${s.id}" aria-pressed="${state.dashboardTopicFilter === s.id ? 'true' : 'false'}">
                    ${esc(s.shortTitle)} (${count})
                  </button>
                `;
              }).join('')}
            </div>

            <div class="topic-list">
              ${filteredTopics
                .map((t) => {
                  const m = profile.topicMastery[t.id];
                  const acc = m ? m.accuracy : null;
                  const fillClass =
                    acc === null ? '' : acc >= 75 ? 'progress-fill-emerald' : acc < 50 ? 'progress-fill-accent' : '';
                  const isNewTopic = ['kuantitatif-pq', 'kecukupan-data', 'interpretasi-data'].includes(t.id);
                  return `
                    <div class="topic-row">
                      <div>
                        <div class="topic-name">
                          ${esc(t.label)}
                          ${isNewTopic ? '<span class="status-tag tag-cobalt" style="margin-left: 6px; padding: 2px 6px; font-size: 0.7rem;">Paket 2</span>' : ''}
                        </div>
                        <div class="topic-sub">${esc(t.subtestShort)} | ${t.count} soal</div>
                      </div>
                      <div class="topic-meter">
                        <div class="topic-meter-label">
                          <span>${m ? `${m.correct}/${m.attempted} benar` : 'Belum diuji'}</span>
                          <span>${acc !== null ? `${acc}%` : '-'}</span>
                        </div>
                        <div class="progress-track" aria-hidden="true">
                          <div class="progress-fill ${fillClass}" style="width: ${acc ?? 0}%"></div>
                        </div>
                      </div>
                      <button type="button" class="btn btn-secondary btn-sm" data-action="start-topic" data-topic="${t.id}">
                        Latih
                      </button>
                    </div>
                  `;
                })
                .join('')}
            </div>
          </div>

          <div class="panel">
            <h3 class="section-title" style="font-size: 1.2rem; margin-bottom: 16px;">Perakit Sesi Kustom</h3>
            <form class="builder-form" data-action="submit-builder" novalidate>
              <div>
                <span class="field-label">1. Mode Pengerjaan</span>
                <div class="segmented">
                  <div class="seg-opt">
                    <input id="mode-latihan" type="radio" name="builderMode" value="latihan" ${state.builder.mode === 'latihan' ? 'checked' : ''} data-action="builder-mode">
                    <label for="mode-latihan">Latihan Bebas<span>Cek pembahasan per soal</span></label>
                  </div>
                  <div class="seg-opt">
                    <input id="mode-simulasi" type="radio" name="builderMode" value="simulasi" ${state.builder.mode === 'simulasi' ? 'checked' : ''} data-action="builder-mode">
                    <label for="mode-simulasi">Simulasi Ujian<span>Timer ketat, analisis di akhir</span></label>
                  </div>
                </div>
              </div>

              <div>
                <div class="inline-controls">
                  <span class="field-label" style="margin-bottom: 0;">2. Pilih Subtopik (${topicsInPack.filter((t) => selectedTopicSet.has(t.id)).length}/${topicsInPack.length})</span>
                  <div>
                    <button type="button" class="text-link-btn" data-action="builder-select-all">Pilih semua</button>
                    <button type="button" class="text-link-btn" data-action="builder-clear-all" style="margin-left: 8px;">Kosongkan</button>
                  </div>
                </div>
                <div class="topic-check-grid" role="group" aria-label="Daftar pilihan subtopik">
                  ${topicsInPack
                    .map(
                      (t) => `
                        <label class="check-item">
                          <input type="checkbox" value="${t.id}" ${selectedTopicSet.has(t.id) ? 'checked' : ''} data-action="builder-toggle-topic">
                          <span>${esc(t.label)} (${t.count})</span>
                        </label>
                      `
                    )
                    .join('')}
                </div>
              </div>

              <div class="form-row-2">
                <div>
                  <label class="field-label" for="builder-limit">3. Jumlah Soal</label>
                  <select id="builder-limit" class="select-input" data-action="builder-limit">
                    <option value="10" ${state.builder.limit === '10' ? 'selected' : ''}>10 soal</option>
                    <option value="20" ${state.builder.limit === '20' ? 'selected' : ''}>20 soal</option>
                    <option value="30" ${state.builder.limit === '30' ? 'selected' : ''}>30 soal</option>
                    <option value="50" ${state.builder.limit === '50' ? 'selected' : ''}>50 soal</option>
                    <option value="all" ${state.builder.limit === 'all' ? 'selected' : ''}>Semua tersedia (${availableInBuilder})</option>
                  </select>
                </div>
                <div>
                  <span class="field-label">4. Urutan Soal</span>
                  <label class="check-item" style="border: 1px solid var(--border-strong); border-radius: var(--radius-md); padding: 0 12px; min-height: 44px; background: var(--surface);">
                    <input type="checkbox" ${state.builder.shuffle ? 'checked' : ''} data-action="builder-shuffle">
                    <span>Acak urutan soal</span>
                  </label>
                </div>
              </div>

              ${state.builderError ? `<p class="form-error" role="alert">${esc(state.builderError)}</p>` : ''}

              <button type="submit" class="btn btn-primary">
                Mulai Sesi Terpilih (${plannedCount} Soal)
              </button>
            </form>
          </div>
        </div>
      </section>

      <!-- Section 3: History & Progress Trend -->
      <section class="section-block" aria-label="Riwayat pengerjaan dan tren skor">
        <div class="section-header">
          <div>
            <p class="section-kicker">REKAM JEJAK &amp; EVALUASI</p>
            <h2 class="section-title">Tren Skor &amp; Riwayat Sesi</h2>
            <p class="section-desc">Klik sesi mana saja untuk membuka studio analisis jawaban, grafik waktu, dan pembahasan penuh.</p>
          </div>
          ${
            state.history.length > 0
              ? `<button type="button" class="btn btn-danger-outline btn-sm" data-action="clear-history-prompt">
                   ${icon('trash', 15)} Hapus Semua Riwayat
                 </button>`
              : ''
          }
        </div>

        ${
          state.history.length === 0
            ? `
              <div class="empty-state">
                <h3 class="empty-state-title">Belum ada riwayat pengerjaan</h3>
                <p class="empty-state-body">
                  Selesaikan satu sesi latihan atau simulasi untuk melihat grafik perkembangan skor skala 200 sampai 800, pemetaan subtopik lemah, serta analisis waktu menjawab Anda.
                </p>
                <button type="button" class="btn btn-primary" data-action="start-quick-sample">
                  Mulai Latihan Cepat 15 Soal Campuran
                </button>
              </div>
            `
            : `
              <div class="history-layout">
                <div class="panel">
                  <h3 class="section-title" style="font-size: 1.05rem; margin-bottom: 12px;">
                    Perkembangan Skor Estimasi TPA (${Math.min(state.history.length, 12)} sesi terakhir)
                  </h3>
                  ${renderHistoryTrendChart(state.history, target)}
                </div>

                <div class="session-list">
                  ${state.history
                    .map(
                      (s) => `
                        <article class="session-item">
                          <div class="session-score-badge" aria-label="Skor estimasi ${s.summary.overallScaleScore}">
                            <strong>${s.summary.overallScaleScore}</strong>
                            <span>${s.summary.accuracy}%</span>
                          </div>
                          <div class="session-info">
                            <h3>${esc(s.title)}</h3>
                            <p class="session-meta">
                              ${s.mode === 'simulasi' ? 'Simulasi' : 'Latihan'} | ${s.summary.correct}/${s.summary.total} benar | ${formatDuration(s.summary.elapsedSeconds)} | ${esc(formatDateId(s.finishedAt))}
                            </p>
                          </div>
                          <div class="alert-actions">
                            <button type="button" class="btn btn-primary btn-sm" data-action="open-analysis" data-session-id="${esc(s.id)}">
                              Buka Analisis
                            </button>
                            <button type="button" class="btn btn-ghost btn-sm" data-action="delete-session-prompt" data-session-id="${esc(s.id)}" aria-label="Hapus sesi ${esc(s.title)}">
                              ${icon('trash', 16)}
                            </button>
                          </div>
                        </article>
                      `
                    )
                    .join('')}
                </div>
              </div>
            `
        }
      </section>
    </main>

    ${renderFooter()}
  `;
}
