export const SUBTESTS = [
  {
    id: 'verbal',
    indexLabel: '01',
    title: 'Tes Kemampuan Verbal',
    shortTitle: 'Verbal',
    totalQuestions: 90,
    durationMinutes: 90,
    description: 'Mengukur perbendaharaan kata, relasi konsep, klasifikasi istilah, dan pemahaman wacana.',
    topics: [
      { id: 'sinonim', label: 'Sinonim', code: 'A', count: 20, range: '1-20' },
      { id: 'antonim', label: 'Antonim', code: 'B', count: 20, range: '21-40' },
      { id: 'analogi', label: 'Analogi', code: 'C', count: 20, range: '41-60' },
      { id: 'pengelompokan', label: 'Pengelompokan Kata', code: 'D', count: 20, range: '61-80' },
      { id: 'wacana', label: 'Pemahaman Wacana', code: 'E', count: 10, range: '81-90' },
    ],
  },
  {
    id: 'numerik',
    indexLabel: '02',
    title: 'Tes Kemampuan Numerik',
    shortTitle: 'Numerik',
    totalQuestions: 100,
    durationMinutes: 90,
    description: 'Mengukur ketajaman pola deret, matriks bilangan, aljabar, aritmetika, dan pemecahan soal cerita.',
    topics: [
      { id: 'deret', label: 'Deret / Pola Bilangan', code: 'A', count: 20, range: '1-20' },
      { id: 'berpola', label: 'Matematika Berpola', code: 'B', count: 20, range: '21-40' },
      { id: 'aritmetika', label: 'Aritmetika & Aljabar', code: 'C', count: 20, range: '41-60' },
      { id: 'cerita', label: 'Soal Cerita', code: 'D', count: 40, range: '61-100' },
    ],
  },
  {
    id: 'penalaran',
    indexLabel: '03',
    title: 'Tes Kemampuan Penalaran',
    shortTitle: 'Penalaran',
    totalQuestions: 60,
    durationMinutes: 50,
    description: 'Mengukur silogisme logis, deduksi analitis berbasis syarat, dan penalaran spasial/gambar.',
    topics: [
      { id: 'logis', label: 'Penalaran Logis', code: 'A', count: 20, range: '1-20' },
      { id: 'analitis', label: 'Penalaran Analitis', code: 'B', count: 20, range: '21-40' },
      { id: 'gambar', label: 'Penalaran Gambar', code: 'C', count: 20, range: '41-60' },
    ],
  },
];

export const SUBTEST_MAP = Object.fromEntries(SUBTESTS.map((s) => [s.id, s]));

export const ALL_TOPICS = SUBTESTS.flatMap((s) =>
  s.topics.map((t) => ({ ...t, subtest: s.id, subtestTitle: s.title, subtestShort: s.shortTitle }))
);

export const TOPIC_MAP = Object.fromEntries(ALL_TOPICS.map((t) => [t.id, t]));

export const FULL_EXAM_CONFIG = {
  totalQuestions: 250,
  durationMinutes: 230, // 90 + 90 + 50 menit sesuai paket PDF
};
