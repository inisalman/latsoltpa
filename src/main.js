import {
  ALL_QUESTIONS,
  ALL_TOPICS,
  PACKAGES,
  PACKAGE_MAP,
  SUBTEST_MAP,
  TOPIC_MAP,
  FULL_EXAM_CONFIG,
  getQuestionsByPack,
  getQuestionsBySubtest,
  getQuestionsByTopics,
  getTopicCountsForPack,
} from './data/index.js';
import { computeSessionAnalysis, formatDuration } from './engine/scoring.js';
import {
  loadPrefs,
  savePrefs,
  loadActiveSession,
  saveActiveSession,
  clearActiveSession,
  loadHistory,
  appendHistorySession,
  deleteHistorySession,
  clearAllHistory,
  exportSessionAsJson,
} from './engine/storage.js';
import { renderDashboardView } from './views/dashboard.js';
import { renderExamView } from './views/exam.js';
import { renderAnalysisView } from './views/analysis.js';
import { renderBankView } from './views/bank.js';
import { esc } from './views/shared.js';

const appEl = document.getElementById('app');
const modalRoot = document.getElementById('modal-root');

const initialHistoryRes = loadHistory();
const initialActiveRes = loadActiveSession();

const state = {
  view: 'dashboard', // 'dashboard' | 'exam' | 'analysis' | 'bank'
  prefs: loadPrefs(),
  history: Array.isArray(initialHistoryRes.data) ? initialHistoryRes.data : [],
  activeSession: initialActiveRes.data || null,
  storageError: !initialHistoryRes.ok
    ? initialHistoryRes.error
    : !initialActiveRes.ok
    ? initialActiveRes.error
    : null,
  mobileMenuOpen: false,

  // Dashboard state
  activePack: 'all', // 'all' | 'paket-1' | 'paket-2'
  dashboardTopicFilter: 'all',
  builder: {
    mode: 'latihan',
    topics: ['sinonim', 'kuantitatif-pq', 'kecukupan-data', 'logis'],
    limit: '20',
    shuffle: true,
  },
  builderError: null,

  // Exam state
  isPaused: false,
  examNavOpen: false,
  examNavFilter: 'all',
  passageCollapsed: false,

  // Analysis state
  selectedAnalysisId: null,
  analysisFilter: {
    status: 'all',
    topic: 'all',
    search: '',
  },

  // Bank state
  bank: {
    pack: 'all',
    subtest: 'all',
    topic: 'all',
    onlyErrata: false,
    search: '',
    revealAll: false,
    revealedIds: {},
    page: 1,
  },

  // Modal state
  modal: null,
};

let timerHandle = null;
let lastTickAt = Date.now();

function applyThemeAndFont() {
  document.documentElement.setAttribute('data-theme', state.prefs.theme);
  if (state.prefs.fontSize === 'large') {
    document.documentElement.setAttribute('data-font', 'large');
  } else {
    document.documentElement.removeAttribute('data-font');
  }
}

function stopTimer() {
  if (timerHandle) {
    clearInterval(timerHandle);
    timerHandle = null;
  }
}

function flushActiveTime() {
  if (state.view !== 'exam' || !state.activeSession || state.isPaused) return;
  const now = Date.now();
  const deltaSec = Math.floor((now - lastTickAt) / 1000);
  if (deltaSec <= 0) return;

  lastTickAt += deltaSec * 1000;
  const session = state.activeSession;
  session.elapsedSeconds = (session.elapsedSeconds || 0) + deltaSec;
  const qId = session.questionIds[session.currentIndex];
  if (qId) {
    session.timeSpent[qId] = (session.timeSpent[qId] || 0) + deltaSec;
  }

  saveActiveSession(session);

  if (session.mode === 'simulasi' && session.elapsedSeconds >= session.durationSeconds) {
    finalizeActiveSession(true);
    return;
  }

  const timerTextEl = document.getElementById('exam-timer-text');
  if (timerTextEl) {
    const remaining = Math.max(0, (session.durationSeconds || 0) - session.elapsedSeconds);
    timerTextEl.textContent =
      session.mode === 'simulasi' ? formatDuration(remaining) : formatDuration(session.elapsedSeconds);
    const box = timerTextEl.closest('.timer-box');
    if (box && session.mode === 'simulasi') {
      box.classList.toggle('is-warning', remaining <= 300);
    }
  }
}

function startTimer() {
  stopTimer();
  lastTickAt = Date.now();
  timerHandle = setInterval(flushActiveTime, 1000);
}

function createSession({ title, mode, questions, durationMinutes }) {
  const durationSeconds =
    mode === 'simulasi'
      ? Math.max(60, Math.round((durationMinutes || Math.ceil(questions.length * 0.9)) * 60))
      : 0;

  const session = {
    id: `sesi-${Date.now()}`,
    title,
    mode,
    startedAt: new Date().toISOString(),
    finishedAt: null,
    durationSeconds,
    elapsedSeconds: 0,
    currentIndex: 0,
    questionIds: questions.map((q) => q.id),
    answers: {},
    flags: {},
    checked: {},
    timeSpent: {},
  };

  state.activeSession = session;
  state.view = 'exam';
  state.isPaused = false;
  state.examNavOpen = false;
  state.examNavFilter = 'all';
  state.passageCollapsed = false;
  state.mobileMenuOpen = false;
  state.modal = null;

  const res = saveActiveSession(session);
  if (!res.ok) state.storageError = res.error;

  startTimer();
  render();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function finalizeActiveSession(autoTimeUp = false) {
  flushActiveTime();
  stopTimer();

  const session = state.activeSession;
  if (!session) return;

  session.finishedAt = new Date().toISOString();
  const analysis = computeSessionAnalysis(session);
  const completed = {
    ...session,
    summary: {
      total: analysis.total,
      correct: analysis.correct,
      wrong: analysis.wrong,
      unanswered: analysis.unanswered,
      accuracy: analysis.accuracy,
      overallScaleScore: analysis.overallScaleScore,
      elapsedSeconds: analysis.elapsedSeconds,
    },
  };

  const saved = appendHistorySession(completed);
  if (saved.ok) {
    state.history = saved.history;
  } else {
    state.storageError = saved.error;
    state.history = [completed, ...state.history];
  }

  clearActiveSession();
  state.activeSession = null;
  state.selectedAnalysisId = completed.id;
  state.analysisFilter = { status: 'all', topic: 'all', search: '' };
  state.view = 'analysis';
  state.modal = autoTimeUp
    ? {
        title: 'Waktu Simulasi Berakhir',
        body: 'Batas waktu pengerjaan telah habis. Seluruh jawaban Anda otomatis disimpan dan dianalisis.',
        confirmLabel: 'Lihat Hasil Analisis',
        cancelLabel: null,
        onConfirm: () => {
          state.modal = null;
          renderModal();
        },
      }
    : null;

  render();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function renderModal() {
  if (!state.modal) {
    modalRoot.innerHTML = '';
    return;
  }
  const m = state.modal;
  modalRoot.innerHTML = `
    <div class="modal-backdrop" data-action="modal-backdrop">
      <div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="modal-title-el">
        <h2 id="modal-title-el" class="modal-title">${esc(m.title)}</h2>
        <p class="modal-body">${esc(m.body)}</p>
        <div class="modal-actions">
          ${
            m.cancelLabel !== null
              ? `<button type="button" class="btn btn-secondary" data-action="modal-cancel">${esc(m.cancelLabel || 'Batal')}</button>`
              : ''
          }
          <button type="button" class="btn ${m.danger ? 'btn-accent' : 'btn-primary'}" data-action="modal-confirm">
            ${esc(m.confirmLabel || 'Lanjutkan')}
          </button>
        </div>
      </div>
    </div>
  `;
  const confirmBtn = modalRoot.querySelector('[data-action="modal-confirm"]');
  if (confirmBtn) confirmBtn.focus();
}

function render(preserveFocusId = null) {
  applyThemeAndFont();

  if (state.view === 'exam' && state.activeSession) {
    appEl.innerHTML = renderExamView(state);
  } else if (state.view === 'analysis') {
    appEl.innerHTML = renderAnalysisView(state);
  } else if (state.view === 'bank') {
    appEl.innerHTML = renderBankView(state);
  } else {
    state.view = 'dashboard';
    appEl.innerHTML = renderDashboardView(state);
  }

  renderModal();

  if (preserveFocusId) {
    const el = document.getElementById(preserveFocusId);
    if (el) {
      el.focus();
      if (el.setSelectionRange && typeof el.value === 'string') {
        const len = el.value.length;
        el.setSelectionRange(len, len);
      }
    }
  }
}

function openConfirmModal(config) {
  state.modal = config;
  renderModal();
}

function handleAction(action, target, event) {
  switch (action) {
    case 'toggle-mobile-menu':
      state.mobileMenuOpen = !state.mobileMenuOpen;
      render();
      break;

    case 'toggle-theme':
      state.prefs.theme = state.prefs.theme === 'dark' ? 'light' : 'dark';
      savePrefs(state.prefs);
      render();
      break;

    case 'toggle-font':
      state.prefs.fontSize = state.prefs.fontSize === 'large' ? 'normal' : 'large';
      savePrefs(state.prefs);
      render();
      break;

    case 'dismiss-error':
      state.storageError = null;
      render();
      break;

    case 'go-dashboard':
      flushActiveTime();
      stopTimer();
      state.view = 'dashboard';
      state.mobileMenuOpen = false;
      render();
      window.scrollTo({ top: 0, behavior: 'instant' });
      break;

    case 'go-history-analysis':
      flushActiveTime();
      stopTimer();
      state.view = 'analysis';
      state.mobileMenuOpen = false;
      if (!state.selectedAnalysisId && state.history[0]) {
        state.selectedAnalysisId = state.history[0].id;
      }
      render();
      window.scrollTo({ top: 0, behavior: 'instant' });
      break;

    case 'go-bank':
      flushActiveTime();
      stopTimer();
      state.view = 'bank';
      state.mobileMenuOpen = false;
      render();
      window.scrollTo({ top: 0, behavior: 'instant' });
      break;

    case 'select-pack': {
      const nextPack = target.dataset.pack || 'all';
      state.activePack = nextPack;
      const counts = getTopicCountsForPack(nextPack);
      const validSelected = state.builder.topics.filter((id) => (counts[id] || 0) > 0);
      if (validSelected.length === 0) {
        state.builder.topics = Object.keys(counts).slice(0, 3);
      } else {
        state.builder.topics = validSelected;
      }
      state.builderError = null;
      render();
      break;
    }

    case 'start-full-sim': {
      const packId = state.activePack || 'all';
      const meta = packId === 'all' ? null : PACKAGE_MAP[packId];
      const qs = getQuestionsByPack(packId);
      createSession({
        title: meta
          ? `Simulasi ${meta.title} (${qs.length} Soal)`
          : `Simulasi Gabungan Latihan Soal TPA (${qs.length} Soal)`,
        mode: 'simulasi',
        questions: qs,
        durationMinutes: meta ? meta.durationMinutes : FULL_EXAM_CONFIG.durationMinutes,
      });
      break;
    }

    case 'start-subtest': {
      const subId = target.dataset.subtest;
      const mode = target.dataset.mode || 'latihan';
      const meta = SUBTEST_MAP[subId];
      if (!meta) break;
      const packId = state.activePack || 'all';
      const packMeta = packId === 'all' ? null : PACKAGE_MAP[packId];
      const qs = getQuestionsBySubtest(subId, packId);
      const dur = packMeta
        ? packMeta.subtestDurations[subId]
        : PACKAGES.reduce((sum, p) => sum + p.subtestDurations[subId], 0);
      createSession({
        title: `${mode === 'simulasi' ? 'Simulasi' : 'Latihan'} ${meta.title}${packMeta ? ` (${packMeta.shortLabel})` : ''}`,
        mode,
        questions: qs,
        durationMinutes: dur,
      });
      break;
    }

    case 'start-topic': {
      const topicId = target.dataset.topic;
      const meta = TOPIC_MAP[topicId];
      if (!meta) break;
      const packId = state.activePack || 'all';
      const packMeta = packId === 'all' ? null : PACKAGE_MAP[packId];
      const qs = getQuestionsByTopics([topicId], { packId });
      createSession({
        title: `Latihan ${meta.label}${packMeta ? ` (${packMeta.shortLabel})` : ''}`,
        mode: 'latihan',
        questions: qs,
        durationMinutes: Math.ceil(qs.length * 0.9),
      });
      break;
    }

    case 'start-quick-sample': {
      const packId = state.activePack || 'all';
      const qs = getQuestionsByTopics(
        ALL_TOPICS.map((t) => t.id),
        { packId, shuffle: true, limit: 15 }
      );
      createSession({
        title: 'Latihan Cepat 15 Soal Campuran',
        mode: 'latihan',
        questions: qs,
        durationMinutes: 15,
      });
      break;
    }

    case 'resume-session':
      if (!state.activeSession) break;
      state.view = 'exam';
      state.isPaused = false;
      startTimer();
      render();
      window.scrollTo({ top: 0, behavior: 'instant' });
      break;

    case 'discard-active-prompt':
      openConfirmModal({
        title: 'Batalkan sesi tersimpan?',
        body: 'Progres jawaban pada sesi yang belum selesai ini akan dihapus permanen.',
        confirmLabel: 'Ya, Batalkan Sesi',
        danger: true,
        onConfirm: () => {
          clearActiveSession();
          state.activeSession = null;
          state.modal = null;
          render();
        },
      });
      break;

    case 'filter-dashboard-topics':
      state.dashboardTopicFilter = target.dataset.filter || 'all';
      render();
      break;

    case 'builder-select-all': {
      const counts = getTopicCountsForPack(state.activePack || 'all');
      state.builder.topics = Object.keys(counts);
      state.builderError = null;
      render();
      break;
    }

    case 'builder-clear-all':
      state.builder.topics = [];
      render();
      break;

    case 'open-analysis':
      state.selectedAnalysisId = target.dataset.sessionId;
      state.analysisFilter = { status: 'all', topic: 'all', search: '' };
      state.view = 'analysis';
      render();
      window.scrollTo({ top: 0, behavior: 'instant' });
      break;

    case 'delete-session-prompt': {
      const sid = target.dataset.sessionId;
      openConfirmModal({
        title: 'Hapus riwayat sesi ini?',
        body: 'Data skor dan catatan jawaban sesi ini akan dihapus dari riwayat peramban Anda.',
        confirmLabel: 'Hapus Riwayat',
        danger: true,
        onConfirm: () => {
          const res = deleteHistorySession(sid);
          state.history = res.history;
          if (state.selectedAnalysisId === sid) {
            state.selectedAnalysisId = state.history[0]?.id || null;
          }
          state.modal = null;
          render();
        },
      });
      break;
    }

    case 'clear-history-prompt':
      openConfirmModal({
        title: 'Hapus seluruh riwayat latihan?',
        body: 'Semua rekaman skor dan analisis pada peramban ini akan dibersihkan dan grafik progres akan kembali ke kondisi awal.',
        confirmLabel: 'Hapus Semua',
        danger: true,
        onConfirm: () => {
          clearAllHistory();
          state.history = [];
          state.selectedAnalysisId = null;
          state.modal = null;
          render();
        },
      });
      break;

    // Exam controls
    case 'exit-exam-prompt':
      flushActiveTime();
      openConfirmModal({
        title: 'Keluar ke Dasbor?',
        body: 'Progres jawaban dan waktu sesi ini tetap tersimpan otomatis. Anda dapat melanjutkannya kapan saja dari Dasbor.',
        confirmLabel: 'Simpan & Keluar',
        onConfirm: () => {
          stopTimer();
          state.view = 'dashboard';
          state.modal = null;
          render();
        },
      });
      break;

    case 'finish-exam-prompt': {
      flushActiveTime();
      const s = state.activeSession;
      if (!s) break;
      const unanswered = s.questionIds.length - Object.keys(s.answers).length;
      const flagged = Object.values(s.flags).filter(Boolean).length;
      const note =
        unanswered > 0 || flagged > 0
          ? `Masih ada ${unanswered} soal belum dijawab dan ${flagged} soal ditandai ragu-ragu. Yakin ingin mengakhiri sesi sekarang?`
          : 'Seluruh soal sudah terjawab. Akhiri sesi dan buka hasil analisis sekarang?';
      openConfirmModal({
        title: 'Akhiri Sesi & Buka Analisis?',
        body: note,
        confirmLabel: 'Selesaikan Sesi',
        danger: unanswered > 0,
        onConfirm: () => finalizeActiveSession(false),
      });
      break;
    }

    case 'toggle-pause':
      flushActiveTime();
      state.isPaused = !state.isPaused;
      lastTickAt = Date.now();
      render();
      break;

    case 'toggle-passage':
      state.passageCollapsed = !state.passageCollapsed;
      render();
      break;

    case 'toggle-nav-drawer':
      state.examNavOpen = !state.examNavOpen;
      render();
      break;

    case 'close-nav-drawer':
      state.examNavOpen = false;
      render();
      break;

    case 'exam-nav-filter':
      state.examNavFilter = target.dataset.filter || 'all';
      render();
      break;

    case 'select-option': {
      const s = state.activeSession;
      if (!s) break;
      flushActiveTime();
      const qId = s.questionIds[s.currentIndex];
      s.answers[qId] = target.dataset.key;
      saveActiveSession(s);
      render();
      break;
    }

    case 'clear-option': {
      const s = state.activeSession;
      if (!s) break;
      const qId = s.questionIds[s.currentIndex];
      delete s.answers[qId];
      saveActiveSession(s);
      render();
      break;
    }

    case 'toggle-flag': {
      const s = state.activeSession;
      if (!s) break;
      const qId = s.questionIds[s.currentIndex];
      s.flags[qId] = !s.flags[qId];
      saveActiveSession(s);
      render();
      break;
    }

    case 'check-answer': {
      const s = state.activeSession;
      if (!s || s.mode !== 'latihan') break;
      flushActiveTime();
      const qId = s.questionIds[s.currentIndex];
      s.checked[qId] = !s.checked[qId];
      saveActiveSession(s);
      render();
      break;
    }

    case 'prev-question': {
      const s = state.activeSession;
      if (!s || s.currentIndex <= 0) break;
      flushActiveTime();
      s.currentIndex--;
      saveActiveSession(s);
      render();
      window.scrollTo({ top: 0, behavior: 'instant' });
      break;
    }

    case 'next-question': {
      const s = state.activeSession;
      if (!s || s.currentIndex >= s.questionIds.length - 1) break;
      flushActiveTime();
      s.currentIndex++;
      saveActiveSession(s);
      render();
      window.scrollTo({ top: 0, behavior: 'instant' });
      break;
    }

    case 'jump-question': {
      const s = state.activeSession;
      if (!s) break;
      const idx = Number(target.dataset.index);
      if (Number.isNaN(idx) || idx < 0 || idx >= s.questionIds.length) break;
      flushActiveTime();
      s.currentIndex = idx;
      state.examNavOpen = false;
      saveActiveSession(s);
      render();
      window.scrollTo({ top: 0, behavior: 'instant' });
      break;
    }

    // Analysis controls
    case 'analysis-pick-topic': {
      const t = target.dataset.topic;
      state.analysisFilter.topic = state.analysisFilter.topic === t ? 'all' : t;
      render();
      const el = document.getElementById('inspektor-pembahasan');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      break;
    }

    case 'analysis-filter-status':
      state.analysisFilter.status = target.dataset.status || 'all';
      render();
      break;

    case 'analysis-reset-filters':
      state.analysisFilter = { status: 'all', topic: 'all', search: '' };
      render();
      break;

    case 'rec-action': {
      const type = target.dataset.recType;
      if (type === 'topic' && target.dataset.topic) {
        const tMeta = TOPIC_MAP[target.dataset.topic];
        if (tMeta) {
          const qs = getQuestionsByTopics([tMeta.id]);
          createSession({
            title: `Latihan Perbaikan: ${tMeta.label}`,
            mode: 'latihan',
            questions: qs,
            durationMinutes: Math.ceil(qs.length * 0.9),
          });
        }
      } else if (type === 'full-sim') {
        createSession({
          title: `Simulasi Gabungan Latihan Soal TPA (${ALL_QUESTIONS.length} Soal)`,
          mode: 'simulasi',
          questions: ALL_QUESTIONS,
          durationMinutes: FULL_EXAM_CONFIG.durationMinutes,
        });
      } else {
        state.analysisFilter.status =
          type === 'filter-slow' ? 'slow' : type === 'filter-blank' ? 'unanswered' : 'wrong';
        state.analysisFilter.topic = 'all';
        render();
        const el = document.getElementById('inspektor-pembahasan');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      break;
    }

    case 'retry-missed': {
      const s = state.history.find((h) => h.id === target.dataset.sessionId);
      if (!s) break;
      const analysis = computeSessionAnalysis(s);
      const missedQuestions = analysis.items
        .filter((it) => it.status !== 'correct')
        .map((it) => it.question);
      if (missedQuestions.length === 0) break;
      createSession({
        title: `Latih Ulang Soal Meleset (${missedQuestions.length} Soal)`,
        mode: 'latihan',
        questions: missedQuestions,
        durationMinutes: Math.max(10, missedQuestions.length),
      });
      break;
    }

    case 'export-analysis': {
      const s = state.history.find((h) => h.id === target.dataset.sessionId);
      if (!s) break;
      exportSessionAsJson(s, computeSessionAnalysis(s));
      break;
    }

    case 'print-analysis':
      window.print();
      break;

    // Bank Pembahasan controls
    case 'bank-pack':
      state.bank.pack = target.dataset.pack || 'all';
      state.bank.topic = 'all';
      state.bank.page = 1;
      render();
      break;

    case 'bank-toggle-reveal':
      state.bank.revealAll = !state.bank.revealAll;
      render();
      break;

    case 'bank-subtest':
      state.bank.subtest = target.dataset.subtest || 'all';
      state.bank.topic = 'all';
      state.bank.page = 1;
      render();
      break;

    case 'bank-toggle-one': {
      const qid = target.dataset.qid;
      state.bank.revealedIds[qid] = !state.bank.revealedIds[qid];
      render();
      break;
    }

    case 'bank-page': {
      const p = Number(target.dataset.page);
      if (!Number.isNaN(p) && p >= 1) {
        state.bank.page = p;
        render();
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
      break;
    }

    case 'bank-reset':
      state.bank = {
        ...state.bank,
        pack: 'all',
        subtest: 'all',
        topic: 'all',
        onlyErrata: false,
        search: '',
        page: 1,
      };
      render();
      break;

    // Modal controls
    case 'modal-cancel':
      state.modal = null;
      renderModal();
      break;

    case 'modal-backdrop':
      if (event.target === target && state.modal && state.modal.cancelLabel !== null) {
        state.modal = null;
        renderModal();
      }
      break;

    case 'modal-confirm':
      if (state.modal && typeof state.modal.onConfirm === 'function') {
        state.modal.onConfirm();
      } else {
        state.modal = null;
        renderModal();
      }
      break;
  }
}

// Event delegation for clicks
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action;
  // Ignore input/select/form events handled by change/input/submit
  if (
    el.tagName === 'INPUT' ||
    el.tagName === 'SELECT' ||
    el.tagName === 'FORM'
  ) {
    return;
  }
  handleAction(action, el, e);
});

// Change & Input events
document.addEventListener('change', (e) => {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action;

  if (action === 'change-target') {
    state.prefs.targetScore = Number(el.value) || 550;
    savePrefs(state.prefs);
    render('target-score-range');
  } else if (action === 'builder-mode') {
    state.builder.mode = el.value;
    render();
  } else if (action === 'builder-toggle-topic') {
    const id = el.value;
    const set = new Set(state.builder.topics);
    if (el.checked) set.add(id);
    else set.delete(id);
    state.builder.topics = [...set];
    state.builderError = null;
    render();
  } else if (action === 'builder-limit') {
    state.builder.limit = el.value;
    render();
  } else if (action === 'builder-shuffle') {
    state.builder.shuffle = el.checked;
    render();
  } else if (action === 'switch-analysis-session') {
    state.selectedAnalysisId = el.value;
    state.analysisFilter = { status: 'all', topic: 'all', search: '' };
    render();
  } else if (action === 'analysis-filter-topic') {
    state.analysisFilter.topic = el.value;
    render();
  } else if (action === 'bank-topic') {
    state.bank.topic = el.value;
    state.bank.page = 1;
    render();
  } else if (action === 'bank-errata-toggle') {
    state.bank.onlyErrata = el.checked;
    state.bank.page = 1;
    render();
  }
});

document.addEventListener('input', (e) => {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action;

  if (action === 'change-target') {
    state.prefs.targetScore = Number(el.value) || 550;
    savePrefs(state.prefs);
    render('target-score-range');
  } else if (action === 'analysis-search') {
    state.analysisFilter.search = el.value;
    render('analysis-search');
  } else if (action === 'bank-search') {
    state.bank.search = el.value;
    state.bank.page = 1;
    render('bank-search');
  }
});

document.addEventListener('submit', (e) => {
  const form = e.target.closest('[data-action="submit-builder"]');
  if (!form) return;
  e.preventDefault();
  if (state.builder.topics.length === 0) {
    state.builderError = 'Pilih minimal satu subtopik sebelum memulai sesi.';
    render();
    return;
  }
  const limit = state.builder.limit === 'all' ? null : Number(state.builder.limit);
  const packId = state.activePack || 'all';
  const packMeta = packId === 'all' ? null : PACKAGE_MAP[packId];
  const questions = getQuestionsByTopics(state.builder.topics, {
    packId,
    shuffle: state.builder.shuffle,
    limit,
  });
  if (questions.length === 0) {
    state.builderError = 'Tidak ada soal tersedia pada kombinasi subtopik ini.';
    render();
    return;
  }
  state.builderError = null;
  const label =
    state.builder.topics.length === 1
      ? TOPIC_MAP[state.builder.topics[0]].label
      : `${state.builder.topics.length} Subtopik Pilihan`;
  createSession({
    title: `${state.builder.mode === 'simulasi' ? 'Simulasi' : 'Latihan'} Kustom: ${label}${packMeta ? ` (${packMeta.shortLabel})` : ''}`,
    mode: state.builder.mode,
    questions,
    durationMinutes: Math.max(5, Math.ceil(questions.length * 0.9)),
  });
});

// Keyboard accessibility & exam shortcuts (R-32)
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (state.modal && state.modal.cancelLabel !== null) {
      state.modal = null;
      renderModal();
      return;
    }
    if (state.examNavOpen) {
      state.examNavOpen = false;
      render();
      return;
    }
    if (state.mobileMenuOpen) {
      state.mobileMenuOpen = false;
      render();
      return;
    }
  }

  if (state.view !== 'exam' || !state.activeSession || state.modal) return;
  const tag = (e.target.tagName || '').toLowerCase();
  if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

  const key = e.key.toUpperCase();
  const s = state.activeSession;
  const qId = s.questionIds[s.currentIndex];

  if (['A', 'B', 'C', 'D', 'E'].includes(key)) {
    e.preventDefault();
    flushActiveTime();
    s.answers[qId] = key;
    saveActiveSession(s);
    render();
  } else if (['1', '2', '3', '4', '5'].includes(key)) {
    e.preventDefault();
    const mapped = ['A', 'B', 'C', 'D', 'E'][Number(key) - 1];
    flushActiveTime();
    s.answers[qId] = mapped;
    saveActiveSession(s);
    render();
  } else if (key === 'F') {
    e.preventDefault();
    s.flags[qId] = !s.flags[qId];
    saveActiveSession(s);
    render();
  } else if (e.key === 'ArrowRight' && s.currentIndex < s.questionIds.length - 1) {
    e.preventDefault();
    flushActiveTime();
    s.currentIndex++;
    saveActiveSession(s);
    render();
  } else if (e.key === 'ArrowLeft' && s.currentIndex > 0) {
    e.preventDefault();
    flushActiveTime();
    s.currentIndex--;
    saveActiveSession(s);
    render();
  } else if (e.key === 'Enter' && s.mode === 'latihan' && tag !== 'button') {
    e.preventDefault();
    flushActiveTime();
    s.checked[qId] = !s.checked[qId];
    saveActiveSession(s);
    render();
  }
});

// Initial mount
render();
