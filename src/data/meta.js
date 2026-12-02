export const PACKAGES = [
  {
    id: 'paket-1',
    shortLabel: 'Paket 1',
    title: 'Paket 1: Simulasi Dasar',
    subtitle: '250 soal (90 Verbal, 100 Numerik, 60 Penalaran)',
    totalQuestions: 250,
    durationMinutes: 230,
    subtestDurations: { verbal: 90, numerik: 90, penalaran: 50 },
    description: 'Paket inti lengkap mencakup 12 subtopik dasar Verbal, Numerik, dan Penalaran.',
  },
  {
    id: 'paket-2',
    shortLabel: 'Paket 2',
    title: 'Paket 2: TPA Lanjutan & Skolastik',
    subtitle: '180 soal (95 Verbal, 50 Numerik, 35 Penalaran)',
    totalQuestions: 180,
    durationMinutes: 145,
    subtestDurations: { verbal: 70, numerik: 45, penalaran: 30 },
    description: 'Paket pengayaan berisi Sinonim & Antonim ekstra, Perbandingan P vs Q, Kecukupan Data, Interpretasi Grafik, dan Logika Lanjutan.',
  },
  {
    id: 'paket-3',
    shortLabel: 'Paket 3',
    title: 'Paket 3: Intensif & HOTS',
    subtitle: '170 soal (65 Verbal, 60 Numerik, 45 Penalaran)',
    totalQuestions: 170,
    durationMinutes: 145,
    subtestDurations: { verbal: 50, numerik: 55, penalaran: 40 },
    description: 'Paket latihan intensif HOTS mencakup aljabar cepat, soal cerita peluang/kecepatan/himpunan, 5 kasus analitis baru, dan 10 soal spasial SVG.',
  },
];

export const PACKAGE_MAP = Object.fromEntries(PACKAGES.map((p) => [p.id, p]));

export const SUBTESTS = [
  {
    id: 'verbal',
    indexLabel: '01',
    title: 'Tes Kemampuan Verbal',
    shortTitle: 'Verbal',
    totalQuestions: 250,
    durationMinutes: 90,
    description: 'Mengukur perbendaharaan kata akademis, relasi konsep, klasifikasi istilah, dan pemahaman wacana.',
    topics: [
      { id: 'sinonim', label: 'Sinonim', code: 'A' },
      { id: 'antonim', label: 'Antonim', code: 'B' },
      { id: 'analogi', label: 'Analogi', code: 'C' },
      { id: 'pengelompokan', label: 'Pengelompokan Kata', code: 'D' },
      { id: 'wacana', label: 'Pemahaman Wacana', code: 'E' },
    ],
  },
  {
    id: 'numerik',
    indexLabel: '02',
    title: 'Tes Kemampuan Numerik',
    shortTitle: 'Numerik',
    totalQuestions: 210,
    durationMinutes: 90,
    description: 'Mengukur pola deret, matriks bilangan, aljabar, soal cerita, perbandingan P vs Q, kecukupan data, dan interpretasi grafik.',
    topics: [
      { id: 'deret', label: 'Deret / Pola Bilangan', code: 'A' },
      { id: 'berpola', label: 'Matematika Berpola', code: 'B' },
      { id: 'aritmetika', label: 'Aritmetika & Aljabar', code: 'C' },
      { id: 'cerita', label: 'Soal Cerita', code: 'D' },
      { id: 'kuantitatif-pq', label: 'Perbandingan Kuantitatif (P vs Q)', code: 'E' },
      { id: 'kecukupan-data', label: 'Kecukupan Data', code: 'F' },
      { id: 'interpretasi-data', label: 'Interpretasi Tabel & Grafik', code: 'G' },
    ],
  },
  {
    id: 'penalaran',
    indexLabel: '03',
    title: 'Tes Kemampuan Penalaran',
    shortTitle: 'Penalaran',
    totalQuestions: 140,
    durationMinutes: 50,
    description: 'Mengukur silogisme logis, kontraposisi, deduksi analitis berbasis syarat, dan penalaran spasial/gambar.',
    topics: [
      { id: 'logis', label: 'Penalaran Logis', code: 'A' },
      { id: 'analitis', label: 'Penalaran Analitis', code: 'B' },
      { id: 'gambar', label: 'Penalaran Gambar', code: 'C' },
    ],
  },
];

export const SUBTEST_MAP = Object.fromEntries(SUBTESTS.map((s) => [s.id, s]));

export const ALL_TOPICS = SUBTESTS.flatMap((s) =>
  s.topics.map((t) => ({ ...t, subtest: s.id, subtestTitle: s.title, subtestShort: s.shortTitle }))
);

export const TOPIC_MAP = Object.fromEntries(ALL_TOPICS.map((t) => [t.id, t]));

export const FULL_EXAM_CONFIG = {
  totalQuestions: 600,
  durationMinutes: 520,
};
