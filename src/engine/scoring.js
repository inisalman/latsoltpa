import { QUESTION_MAP, SUBTEST_MAP, TOPIC_MAP, SUBTESTS } from '../data/index.js';

export function toTpaScale(correct, total) {
  if (!total || total <= 0) return 200;
  return Math.round(200 + (correct / total) * 600);
}

export function getReadinessBand(score) {
  if (score >= 650) {
    return {
      code: 'sangat-kuat',
      label: 'Sangat Kuat',
      summary: 'Di atas ambang kompetitif seleksi S3, beasiswa unggulan, dan jabatan strategis.',
    };
  }
  if (score >= 550) {
    return {
      code: 'kuat',
      label: 'Kuat (Kompetitif)',
      summary: 'Memenuhi standar kompetitif mayoritas program S2 dan seleksi beasiswa nasional.',
    };
  }
  if (score >= 450) {
    return {
      code: 'cukup',
      label: 'Cukup (Ambang Dasar)',
      summary: 'Sudah memenuhi batas dasar awal, namun perlu menaikkan akurasi pada subtopik lemah.',
    };
  }
  return {
    code: 'penguatan',
    label: 'Perlu Penguatan Dasar',
    summary: 'Disarankan melatih subtopik prioritas secara terarah sebelum simulasi penuh berikutnya.',
  };
}

export function formatDuration(totalSeconds) {
  const sec = Math.max(0, Math.round(totalSeconds || 0));
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  if (h > 0) {
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function formatShortSeconds(sec) {
  const n = Math.round(sec || 0);
  if (n < 60) return `${n} dtk`;
  const m = Math.floor(n / 60);
  const s = n % 60;
  return s === 0 ? `${m} mnt` : `${m}m ${s}d`;
}

export function computeSessionAnalysis(session) {
  const questionIds = session.questionIds || [];
  const answers = session.answers || {};
  const flags = session.flags || {};
  const timeSpent = session.timeSpent || {};

  let correct = 0;
  let wrong = 0;
  let unanswered = 0;
  let flaggedCount = 0;
  let flaggedCorrect = 0;
  let flaggedWrong = 0;
  let totalTimeSec = 0;
  let correctTimeSum = 0;
  let wrongTimeSum = 0;
  let blankTimeSum = 0;

  const subtestAgg = {};
  const topicAgg = {};
  const items = [];

  for (const id of questionIds) {
    const q = QUESTION_MAP[id];
    if (!q) continue;

    const chosen = answers[id] || null;
    const isFlagged = Boolean(flags[id]);
    const sec = Math.max(0, Math.round(timeSpent[id] || 0));
    totalTimeSec += sec;

    let status = 'unanswered';
    if (chosen) {
      status = chosen === q.answer ? 'correct' : 'wrong';
    }

    if (status === 'correct') {
      correct++;
      correctTimeSum += sec;
    } else if (status === 'wrong') {
      wrong++;
      wrongTimeSum += sec;
    } else {
      unanswered++;
      blankTimeSum += sec;
    }

    if (isFlagged) {
      flaggedCount++;
      if (status === 'correct') flaggedCorrect++;
      else flaggedWrong++;
    }

    if (!subtestAgg[q.subtest]) {
      const meta = SUBTEST_MAP[q.subtest];
      subtestAgg[q.subtest] = {
        id: q.subtest,
        title: meta.title,
        shortTitle: meta.shortTitle,
        total: 0,
        correct: 0,
        wrong: 0,
        unanswered: 0,
        timeSec: 0,
      };
    }
    const sa = subtestAgg[q.subtest];
    sa.total++;
    sa[status]++;
    sa.timeSec += sec;

    if (!topicAgg[q.topic]) {
      const tMeta = TOPIC_MAP[q.topic];
      topicAgg[q.topic] = {
        id: q.topic,
        label: tMeta.label,
        subtest: q.subtest,
        subtestShort: tMeta.subtestShort,
        total: 0,
        correct: 0,
        wrong: 0,
        unanswered: 0,
        timeSec: 0,
        missedIds: [],
      };
    }
    const ta = topicAgg[q.topic];
    ta.total++;
    ta[status]++;
    ta.timeSec += sec;
    if (status !== 'correct') {
      ta.missedIds.push(id);
    }

    items.push({
      question: q,
      chosen,
      status,
      isFlagged,
      timeSec: sec,
      hasErrata: Boolean(q.errataNote),
    });
  }

  const total = items.length;
  const accuracy = total > 0 ? Math.round((correct / total) * 1000) / 10 : 0;
  const avgTimeSec = total > 0 ? Math.round(totalTimeSec / total) : 0;
  const effectiveElapsedSec = session.elapsedSeconds || totalTimeSec;

  const subtestOrder = ['verbal', 'numerik', 'penalaran'];
  const subtestStats = subtestOrder
    .filter((id) => subtestAgg[id])
    .map((id) => {
      const s = subtestAgg[id];
      return {
        ...s,
        accuracy: s.total > 0 ? Math.round((s.correct / s.total) * 1000) / 10 : 0,
        scaleScore: toTpaScale(s.correct, s.total),
        avgTimeSec: s.total > 0 ? Math.round(s.timeSec / s.total) : 0,
      };
    });

  // Standard TPA scoring combines the 3 subtest scale scores by equal average when all 3 are taken.
  const overallScaleScore =
    subtestStats.length === 3
      ? Math.round(subtestStats.reduce((sum, s) => sum + s.scaleScore, 0) / 3)
      : toTpaScale(correct, total);

  const topicStats = Object.values(topicAgg)
    .map((t) => ({
      ...t,
      accuracy: t.total > 0 ? Math.round((t.correct / t.total) * 1000) / 10 : 0,
      avgTimeSec: t.total > 0 ? Math.round(t.timeSec / t.total) : 0,
    }))
    .sort((a, b) => a.accuracy - b.accuracy || b.wrong + b.unanswered - (a.wrong + a.unanswered));

  // Time diagnostic patterns
  const slowThreshold = Math.max(45, Math.round(avgTimeSec * 1.5));
  const fastThreshold = Math.min(12, Math.max(5, Math.round(avgTimeSec * 0.45)));

  const timeDrainers = items
    .filter((it) => it.status !== 'correct' && it.timeSec >= slowThreshold)
    .sort((a, b) => b.timeSec - a.timeSec);

  const hastyMistakes = items.filter(
    (it) => it.status === 'wrong' && it.timeSec > 0 && it.timeSec <= fastThreshold
  );

  // Time buckets for chart
  const buckets = [
    { label: '0-20 dtk', min: 0, max: 20, correct: 0, wrong: 0, unanswered: 0 },
    { label: '21-45 dtk', min: 21, max: 45, correct: 0, wrong: 0, unanswered: 0 },
    { label: '46-90 dtk', min: 46, max: 90, correct: 0, wrong: 0, unanswered: 0 },
    { label: '> 90 dtk', min: 91, max: Infinity, correct: 0, wrong: 0, unanswered: 0 },
  ];
  for (const it of items) {
    const b = buckets.find((x) => it.timeSec >= x.min && it.timeSec <= x.max) || buckets[0];
    b[it.status]++;
  }

  const missedIds = items.filter((it) => it.status !== 'correct').map((it) => it.question.id);
  const weakTopics = topicStats.filter((t) => t.accuracy < 75).slice(0, 3);

  const recommendations = [];
  if (weakTopics.length > 0) {
    const topWeak = weakTopics[0];
    recommendations.push({
      title: `Prioritas utama: ${topWeak.label}`,
      detail: `Akurasi ${topWeak.accuracy}% (${topWeak.correct}/${topWeak.total} benar, rata-rata ${topWeak.avgTimeSec} dtk/soal). Latih ulang ${topWeak.missedIds.length} soal yang meleset pada topik ini.`,
      actionLabel: `Latih ${topWeak.label}`,
      actionType: 'topic',
      topicId: topWeak.id,
    });
  }
  if (timeDrainers.length > 0) {
    recommendations.push({
      title: `${timeDrainers.length} soal menyita waktu dan belum tepat`,
      detail: `Soal-soal ini memakan >= ${slowThreshold} detik namun hasilnya salah atau kosong. Biasakan menandai "Ragu-ragu" bila melewati 50 detik agar jatah waktu soal mudah tidak tergerus.`,
      actionLabel: 'Tinjau soal lambat',
      actionType: 'filter-slow',
    });
  }
  if (hastyMistakes.length >= 2) {
    recommendations.push({
      title: `${hastyMistakes.length} kesalahan terjadi sangat cepat (<= ${fastThreshold} dtk)`,
      detail: 'Terdapat indikasi jawaban dipilih terlalu terburu-buru sebelum mengecek kata kunci negatif ("kecuali", "bukan") atau satuan angka.',
      actionLabel: 'Tinjau jawaban salah',
      actionType: 'filter-wrong',
    });
  }
  if (unanswered > 0) {
    recommendations.push({
      title: `${unanswered} soal masih kosong`,
      detail: 'Pada simulasi TPA ini tidak ada pengurangan nilai (minus) untuk jawaban salah. Pastikan seluruh nomor terisi sebelum waktu berakhir.',
      actionLabel: 'Lihat soal kosong',
      actionType: 'filter-blank',
    });
  }
  if (recommendations.length === 0) {
    recommendations.push({
      title: 'Performa solid di seluruh subtopik sesi ini',
      detail: `Anda meraih akurasi ${accuracy}% dengan estimasi skor ${overallScaleScore}. Tantang diri Anda dengan paket simulasi penuh berbatas waktu.`,
      actionLabel: 'Mulai Simulasi Penuh',
      actionType: 'full-sim',
    });
  }

  return {
    total,
    correct,
    wrong,
    unanswered,
    accuracy,
    overallScaleScore,
    band: getReadinessBand(overallScaleScore),
    elapsedSeconds: effectiveElapsedSec,
    avgTimeSec,
    avgCorrectTimeSec: correct > 0 ? Math.round(correctTimeSum / correct) : 0,
    avgWrongTimeSec: wrong > 0 ? Math.round(wrongTimeSum / wrong) : 0,
    avgBlankTimeSec: unanswered > 0 ? Math.round(blankTimeSum / unanswered) : 0,
    flaggedCount,
    flaggedCorrect,
    flaggedWrong,
    subtestStats,
    topicStats,
    buckets,
    timeDrainers,
    hastyMistakes,
    missedIds,
    recommendations,
    items,
    errataCount: items.filter((i) => i.hasErrata).length,
  };
}

export function computeCumulativeProfile(history, packId = 'all') {
  const packFilter = (q) => Boolean(q) && (packId === 'all' || q.pack === packId);

  if (!history || history.length === 0) {
    return {
      hasData: false,
      sessionsCount: 0,
      latestScore: null,
      bestScore: null,
      totalAnswered: 0,
      uniqueAttempted: 0,
      subtestMastery: SUBTESTS.map((s) => ({
        ...s,
        attempted: 0,
        correct: 0,
        accuracy: null,
        scaleScore: null,
      })),
      topicMastery: {},
    };
  }

  // Track latest outcome per unique question across history so progress reflects current mastery
  const latestByQuestion = {};
  let bestScore = 0;
  let totalAnswered = 0;

  // history is sorted newest first; iterate oldest -> newest so latest wins
  const chronological = [...history].reverse();
  for (const s of chronological) {
    if (s.summary && s.summary.overallScaleScore > bestScore) {
      bestScore = s.summary.overallScaleScore;
    }
    const answers = s.answers || {};
    for (const qId of s.questionIds || []) {
      const q = QUESTION_MAP[qId];
      if (!packFilter(q)) continue;
      if (answers[qId]) {
        totalAnswered++;
        latestByQuestion[qId] = answers[qId] === q.answer;
      } else if (!(qId in latestByQuestion)) {
        latestByQuestion[qId] = false;
      }
    }
  }

  const subtestMastery = SUBTESTS.map((sub) => {
    const qIds = Object.keys(latestByQuestion).filter((id) => QUESTION_MAP[id]?.subtest === sub.id);
    const correct = qIds.filter((id) => latestByQuestion[id]).length;
    const attempted = qIds.length;
    return {
      ...sub,
      attempted,
      correct,
      accuracy: attempted > 0 ? Math.round((correct / attempted) * 100) : null,
      scaleScore: attempted > 0 ? toTpaScale(correct, attempted) : null,
    };
  });

  const topicMastery = {};
  for (const [qId, isCorrect] of Object.entries(latestByQuestion)) {
    const q = QUESTION_MAP[qId];
    if (!q) continue;
    if (!topicMastery[q.topic]) {
      topicMastery[q.topic] = { attempted: 0, correct: 0 };
    }
    topicMastery[q.topic].attempted++;
    if (isCorrect) topicMastery[q.topic].correct++;
  }
  for (const t of Object.values(topicMastery)) {
    t.accuracy = t.attempted > 0 ? Math.round((t.correct / t.attempted) * 100) : null;
  }

  return {
    hasData: true,
    sessionsCount: history.length,
    latestScore: history[0]?.summary?.overallScaleScore ?? null,
    bestScore,
    totalAnswered,
    uniqueAttempted: Object.keys(latestByQuestion).length,
    subtestMastery,
    topicMastery,
  };
}
