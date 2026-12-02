const KEYS = {
  HISTORY: 'tpa_bappenas_history_v1',
  ACTIVE: 'tpa_bappenas_active_v1',
  PREFS: 'tpa_bappenas_prefs_v1',
};

const DEFAULT_PREFS = {
  theme: 'light',
  targetScore: 550,
  fontSize: 'normal', // 'normal' | 'large'
};

function safeRead(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return { ok: true, data: fallback };
    return { ok: true, data: JSON.parse(raw) };
  } catch (err) {
    return { ok: false, data: fallback, error: err.message };
  }
}

function safeWrite(key, value) {
  try {
    if (value === null || value === undefined) {
      window.localStorage.removeItem(key);
    } else {
      window.localStorage.setItem(key, JSON.stringify(value));
    }
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

export function loadPrefs() {
  const res = safeRead(KEYS.PREFS, DEFAULT_PREFS);
  return { ...DEFAULT_PREFS, ...(res.data || {}) };
}

export function savePrefs(prefs) {
  return safeWrite(KEYS.PREFS, { ...DEFAULT_PREFS, ...prefs });
}

export function loadActiveSession() {
  return safeRead(KEYS.ACTIVE, null);
}

export function saveActiveSession(session) {
  return safeWrite(KEYS.ACTIVE, session);
}

export function clearActiveSession() {
  return safeWrite(KEYS.ACTIVE, null);
}

export function loadHistory() {
  return safeRead(KEYS.HISTORY, []);
}

export function appendHistorySession(completedSession) {
  const current = loadHistory();
  const list = Array.isArray(current.data) ? current.data : [];
  const next = [completedSession, ...list.filter((s) => s.id !== completedSession.id)].slice(0, 40);
  const writeRes = safeWrite(KEYS.HISTORY, next);
  return { ...writeRes, history: next };
}

export function deleteHistorySession(sessionId) {
  const current = loadHistory();
  const list = Array.isArray(current.data) ? current.data : [];
  const next = list.filter((s) => s.id !== sessionId);
  const writeRes = safeWrite(KEYS.HISTORY, next);
  return { ...writeRes, history: next };
}

export function clearAllHistory() {
  const writeRes = safeWrite(KEYS.HISTORY, []);
  return { ...writeRes, history: [] };
}

export function exportSessionAsJson(session, analysis) {
  const payload = {
    exportedAt: new Date().toISOString(),
    source: 'Simulasi-TPA-OTO-BAPPENAS.pdf',
    session: {
      id: session.id,
      title: session.title,
      mode: session.mode,
      startedAt: session.startedAt,
      finishedAt: session.finishedAt,
      elapsedSeconds: analysis.elapsedSeconds,
    },
    score: {
      estimatedBappenasScore: analysis.overallScaleScore,
      readinessBand: analysis.band.label,
      accuracyPercent: analysis.accuracy,
      correct: analysis.correct,
      wrong: analysis.wrong,
      unanswered: analysis.unanswered,
      total: analysis.total,
    },
    subtestStats: analysis.subtestStats,
    topicStats: analysis.topicStats,
    details: analysis.items.map((it) => ({
      id: it.question.id,
      subtest: it.question.subtest,
      topic: it.question.topic,
      chosen: it.chosen,
      answer: it.question.answer,
      status: it.status,
      flagged: it.isFlagged,
      timeSec: it.timeSec,
    })),
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `analisis-tpa-${session.id}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
