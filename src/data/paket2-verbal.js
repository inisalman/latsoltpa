export const PAKET2_VERBAL_PASSAGES = {
  'P2-TEKS-1': {
    id: 'P2-TEKS-1',
    title: 'Wacana Paket 2: Transisi Energi & Stabilitas Jaringan Listrik (Untuk Soal No. 31-35)',
    source: 'Naskah Bacaan Latihan TPA Akademis',
    paragraphs: [
      'Peralihan pembangkit listrik dari bahan bakar fosil menuju energi surya dan angin menghadirkan tantangan teknis yang berbeda bagi pengelola jaringan. Berbeda dengan pembangkit termal yang keluarannya dapat diatur sesuai jadwal beban, pembangkit surya dan angin bersifat intermiten karena bergantung pada intensitas cahaya matahari dan kecepatan angin yang berubah sepanjang hari.',
      'Untuk menjaga kestabilan frekuensi jaringan saat pasokan energi terbarukan turun mendadak, operator tidak cukup hanya menambah kapasitas panel surya atau turbin angin. Dibutuhkan kombinasi sistem penyimpanan energi berbasis baterai (BESS), interkoneksi jaringan antardaerah agar wilayah yang sedang berawan dapat ditopang wilayah lain yang cerah, serta skema manajemen beban puncak yang mendorong industri menggeser sebagian aktivitas produksi ke jam berlebih pasokan.',
      'Dengan demikian, ukuran keberhasilan transisi energi bukan semata besarnya kapasitas terpasang energi terbarukan, melainkan kesiapan infrastruktur pendukung untuk menyerap fluktuasi pasokan tanpa mengorbankan keandalan listrik bagi rumah tangga dan sektor manufaktur.',
    ],
  },
};

function q(number, topic, prompt, opts, answer, explanation, extra = {}) {
  const keys = ['A', 'B', 'C', 'D', 'E'];
  return {
    id: `P2-V-${String(number).padStart(2, '0')}`,
    pack: 'paket-2',
    subtest: 'verbal',
    topic,
    number,
    prompt,
    options: opts.map((text, idx) => ({ key: keys[idx], text })),
    answer,
    pdfAnswer: answer,
    explanation,
    passageId: extra.passageId || null,
    errataNote: null,
  };
}

export const PAKET2_VERBAL_QUESTIONS = [
  // Sinonim Akademis (1-10)
  q(1, 'sinonim', 'EFEMERAL', ['Abadi', 'Sementara', 'Berulang', 'Mendalam', 'Terukur'], 'B',
    'Efemeral (KBBI) berarti bersifat sementara, tidak tahan lama, atau berlangsung sangat singkat.'),
  q(2, 'sinonim', 'MITIGASI', ['Perluasan', 'Penundaan', 'Pengurangan dampak', 'Pengabaian', 'Pemulihan total'], 'C',
    'Mitigasi berarti tindakan mengurangi risiko atau memperkecil dampak buruk suatu bencana maupun kejadian.'),
  q(3, 'sinonim', 'RESILIENSI', ['Ketangguhan pulih', 'Kerapuhan', 'Penolakan', 'Kepatuhan', 'Ketergantungan'], 'A',
    'Resiliensi adalah daya lenting atau kemampuan beradaptasi dan pulih secara tangguh setelah menghadapi tekanan.'),
  q(4, 'sinonim', 'PROLIFERASI', ['Penyusutan', 'Pemusnahan', 'Penyeragaman', 'Pertumbuhan pesat', 'Pembatasan'], 'D',
    'Proliferasi berarti pembiakan, penyebaran, atau pertumbuhan jumlah yang berlangsung cepat.'),
  q(5, 'sinonim', 'KOHESI', ['Pemisahan', 'Pertentangan', 'Keterpaduan', 'Penguraian', 'Perbedaan'], 'C',
    'Kohesi bermakna gaya tarik-menarik antarunsur sejenis atau keterpaduan yang erat dalam suatu sistem maupun wacana.'),
  q(6, 'sinonim', 'KONTEMPLASI', ['Perdebatan', 'Pengamatan cepat', 'Pelaporan', 'Pelaksanaan', 'Perenungan'], 'E',
    'Kontemplasi artinya renungan atau perenungan secara mendalam dengan kebulatan pikiran.'),
  q(7, 'sinonim', 'PRAGMATIS', ['Praktis', 'Teoretis', 'Spekulatif', 'Idealis', 'Normatif'], 'A',
    'Pragmatis berarti bersifat praktis dan mengutamakan kegunaan nyata dalam pemecahan masalah.'),
  q(8, 'sinonim', 'ANOMALI', ['Kesesuaian', 'Penyimpangan', 'Keseimbangan', 'Persamaan', 'Keteraturan'], 'B',
    'Anomali adalah penyimpangan atau kelainan dari keadaan normal dan pola yang lazim.'),
  q(9, 'sinonim', 'STAGNASI', ['Percepatan', 'Kemajuan', 'Pergerakan', 'Kemandekan', 'Perubahan'], 'D',
    'Stagnasi berarti keadaan terhenti, tidak bergerak, tidak maju, atau kemandekan.'),
  q(10, 'sinonim', 'AMBIGU', ['Tegas', 'Tunggal', 'Bermakna ganda', 'Lugas', 'Mutlak'], 'C',
    'Ambigu (taksa) berarti bermakna lebih dari satu sehingga dapat menimbulkan keraguan atau tafsiran ganda.'),

  // Antonim Akademis (11-20)
  q(11, 'antonim', 'NOMADIK >< ......', ['Menetap', 'Berpindah', 'Mengembara', 'Terasing', 'Bebas'], 'A',
    'Nomadik berarti selalu berpindah-pindah tempat tinggal. Lawan katanya adalah menetap (sedenter).'),
  q(12, 'antonim', 'KONVERGEN >< ......', ['Memusat', 'Menyatu', 'Memencar', 'Mengumpul', 'Sejajar'], 'C',
    'Konvergen berarti menuju atau memusat ke satu titik. Lawannya adalah divergen (memencar).'),
  q(13, 'antonim', 'ALTRUISTIS >< ......', ['Dermawan', 'Peduli', 'Simpatik', 'Egoistis', 'Kooperatif'], 'D',
    'Altruistis berarti mengutamakan kepentingan orang lain. Lawan katanya adalah egoistis (mementingkan diri sendiri).'),
  q(14, 'antonim', 'ESKALASI >< ......', ['Peningkatan', 'Penurunan', 'Perluasan', 'Penguatan', 'Lonjakan'], 'B',
    'Eskalasi berarti kenaikan atau peningkatan intensitas secara bertahap. Lawannya adalah penurunan (deeskalasi).'),
  q(15, 'antonim', 'SPORADIS >< ......', ['Jarang', 'Acak', 'Terpencar', 'Insidental', 'Teratur'], 'E',
    'Sporadis berarti terjadi kadang-kadang, tidak merata, atau tidak tentu. Lawan katanya adalah teratur (kontinu).'),
  q(16, 'antonim', 'MONOTON >< ......', ['Bervariasi', 'Seragam', 'Berulang', 'Datar', 'Tetap'], 'A',
    'Monoton berarti selalu sama, berulang tanpa perubahan. Lawan katanya adalah bervariasi.'),
  q(17, 'antonim', 'OTONOM >< ......', ['Mandiri', 'Berdaulat', 'Bergantung', 'Swadaya', 'Bebas'], 'C',
    'Otonom berarti berdiri sendiri dengan pemerintahan atau kewenangan mandiri. Lawannya adalah bergantung.'),
  q(18, 'antonim', 'EKSPLISIT >< ......', ['Tersurat', 'Terbuka', 'Gamblang', 'Tersirat', 'Langsung'], 'D',
    'Eksplisit berarti dinyatakan secara gamblang dan tersurat. Lawannya adalah implisit atau tersirat.'),
  q(19, 'antonim', 'EPILOG >< ......', ['Penutup', 'Prolog', 'Ringkasan', 'Simpulan', 'Lampiran'], 'B',
    'Epilog adalah bagian penutup sebuah karya sastra atau drama. Lawannya adalah prolog (pembukaan).'),
  q(20, 'antonim', 'PROGRESIF >< ......', ['Maju', 'Bertahap', 'Inovatif', 'Dinamis', 'Regresif'], 'E',
    'Progresif berarti mengarah pada kemajuan. Lawan katanya adalah regresif (mengalami kemunduran).'),

  // Analogi Lanjutan (21-30)
  q(21, 'analogi', 'BAROMETER : TEKANAN UDARA = _____ : _____', [
    'Termometer : Panas bumi',
    'Speedometer : Jarak tempuh',
    'Higrometer : Kelembapan udara',
    'Kompas : Ketinggian',
    'Anemometer : Curah hujan',
  ], 'C', 'Barometer adalah alat pengukur tekanan udara, sebagaimana higrometer adalah alat pengukur kelembapan udara.'),
  q(22, 'analogi', 'KARDIOLOGI : JANTUNG = _____ : _____', [
    'Botani : Hewan',
    'Dermatologi : Kulit',
    'Geologi : Bintang',
    'Etimologi : Serangga',
    'Ornitologi : Ikan',
  ], 'B', 'Kardiologi adalah cabang ilmu kedokteran tentang jantung, sebagaimana dermatologi mempelajari kulit.'),
  q(23, 'analogi', 'KOMPONIS : SIMFONI = _____ : _____', [
    'Pustakawan : Novel',
    'Kritikus : Lukisan',
    'Konduktor : Biola',
    'Koreografer : Tarian',
    'Penerbit : Puisi',
  ], 'D', 'Komponis adalah pencipta karya simfoni, sebagaimana koreografer adalah pencipta karya tarian.'),
  q(24, 'analogi', 'ANTIBIOTIK : BAKTERI = _____ : _____', [
    'Fungisida : Jamur',
    'Pupuk : Hama',
    'Vitamin : Virus',
    'Klorofil : Cahaya',
    'Enzim : Mineral',
  ], 'A', 'Antibiotik digunakan untuk membasmi atau menghambat bakteri, sebagaimana fungisida digunakan untuk membasmi jamur.'),
  q(25, 'analogi', 'KATALIS : REAKSI = _____ : _____', [
    'Rem : Kecepatan',
    'Bendungan : Arus',
    'Insentif : Produktivitas',
    'Sekring : Arus pendek',
    'Isolator : Panas',
  ], 'C', 'Katalis berfungsi mempercepat laju reaksi, sebagaimana insentif berfungsi mendorong peningkatan produktivitas.'),
  q(26, 'analogi', 'EPIDERMIS : KULIT = _____ : _____', [
    'Kerak : Bumi',
    'Inti : Atom',
    'Sumsum : Tulang',
    'Kuning : Telur',
    'Akar : Pohon',
  ], 'A', 'Epidermis merupakan lapisan terluar dari kulit, sebagaimana kerak merupakan lapisan terluar dari bumi.'),
  q(27, 'analogi', 'ARSIP : DOKUMEN = _____ : _____', [
    'Bengkel : Kendaraan',
    'Pasar : Pedagang',
    'Stadion : Penonton',
    'Herbarium : Tumbuhan kering',
    'Kantin : Makanan',
  ], 'D', 'Arsip adalah kumpulan dokumen yang diawetkan dan diklasifikasikan, sebagaimana herbarium adalah koleksi spesimen tumbuhan kering.'),
  q(28, 'analogi', 'DEFLASI : HARGA = _____ : _____', [
    'Inflasi : Pengangguran',
    'Penyusutan : Volume',
    'Akselerasi : Waktu',
    'Ekspansi : Batas',
    'Kompresi : Massa',
  ], 'B', 'Deflasi adalah penurunan tingkat harga umum, sebagaimana penyusutan adalah penurunan ukuran volume.'),
  q(29, 'analogi', 'HIPOTESIS : EKSPERIMEN = _____ : _____', [
    'Keputusan : Sidang',
    'Fakta : Opini',
    'Teori : Dogma',
    'Rumus : Hafalan',
    'Dugaan : Investigasi',
  ], 'E', 'Hipotesis diuji kebenarannya melalui eksperimen, sebagaimana dugaan diuji kebenarannya melalui investigasi.'),
  q(30, 'analogi', 'DEMOKRASI : PEMILIHAN = _____ : _____', [
    'Republik : Pajak',
    'Federasi : Provinsi',
    'Monarki : Pewarisan takhta',
    'Parlemen : Undang-undang',
    'Konstitusi : Pengadilan',
  ], 'C', 'Dalam sistem demokrasi pemimpin ditentukan melalui pemilihan, sebagaimana dalam sistem monarki pemimpin ditentukan melalui pewarisan takhta.'),

  // Pemahaman Wacana Akademis (31-35)
  q(31, 'wacana', 'Gagasan utama yang disampaikan dalam bacaan di atas adalah ....', [
    'Pembangkit termal harus segera dihentikan seluruhnya demi lingkungan',
    'Keberhasilan transisi energi ditentukan oleh kesiapan infrastruktur pendukung mengatasi fluktuasi pasokan',
    'Panel surya lebih unggul dibandingkan turbin angin dalam menghasilkan listrik stabil',
    'Sektor manufaktur merupakan penyebab utama ketidakstabilan frekuensi jaringan',
    'Baterai BESS dapat menggantikan seluruh fungsi interkoneksi jaringan antardaerah',
  ], 'B', 'Paragraf 1 memaparkan tantangan intermitensi, paragraf 2 menjelaskan solusi infrastruktur, dan paragraf 3 menegaskan inti bahwa keberhasilan transisi bergantung pada kesiapan infrastruktur pendukung.', {
    passageId: 'P2-TEKS-1',
  }),
  q(32, 'wacana', 'Mengapa keluaran pembangkit surya dan angin lebih sulit dijadwalkan dibanding pembangkit termal?', [
    'Karena biaya perawatannya lebih tinggi setiap bulan',
    'Karena hanya dapat dibangun di dekat kawasan industri',
    'Karena bergantung pada intensitas cahaya matahari dan kecepatan angin yang berubah sepanjang hari',
    'Karena kapasitas terpasangnya selalu lebih kecil daripada beban rumah tangga',
    'Karena tidak dapat dihubungkan dengan jaringan listrik antardaerah',
  ], 'C', 'Pada paragraf pertama disebutkan pembangkit surya dan angin bersifat intermiten karena bergantung pada intensitas cahaya matahari dan kecepatan angin yang berubah sepanjang hari.', {
    passageId: 'P2-TEKS-1',
  }),
  q(33, 'wacana', 'Manakah langkah yang TIDAK disebutkan dalam paragraf kedua untuk menjaga kestabilan jaringan listrik?', [
    'Penerapan sistem penyimpanan energi berbasis baterai (BESS)',
    'Interkoneksi jaringan listrik antardaerah',
    'Skema manajemen beban puncak bagi sektor industri',
    'Pemberian subsidi tarif listrik rumah tangga pada malam hari',
    'Menggeser sebagian aktivitas produksi industri ke jam berlebih pasokan',
  ], 'D', 'Paragraf kedua menyebut BESS, interkoneksi antardaerah, dan manajemen beban puncak industri. Subsidi tarif listrik rumah tangga malam hari tidak disebutkan dalam teks.', {
    passageId: 'P2-TEKS-1',
  }),
  q(34, 'wacana', 'Kata "intermiten" pada paragraf pertama paling tepat bermakna ....', [
    'Tersedia terus-menerus tanpa henti',
    'Terputus-putus dan tidak konstan',
    'Ramah lingkungan dan bebas emisi',
    'Dihasilkan dari proses pembakaran',
    'Berbiaya produksi sangat murah',
  ], 'B', 'Konteks kalimat menjelaskan pembangkit surya dan angin bergantung pada matahari dan angin yang berubah-ubah, sehingga intermiten bermakna berselang, terputus-putus, atau tidak konstan.', {
    passageId: 'P2-TEKS-1',
  }),
  q(35, 'wacana', 'Berdasarkan bacaan, pernyataan yang benar adalah ....', [
    'Menambah jumlah panel surya saja sudah cukup menjamin kestabilan frekuensi jaringan',
    'Interkoneksi jaringan membantu wilayah berawan memperoleh dukungan pasokan dari wilayah yang cerah',
    'Transisi energi hanya berdampak pada rumah tangga dan tidak berkaitan dengan manufaktur',
    'Besarnya kapasitas terpasang adalah satu-satunya indikator keberhasilan transisi energi',
    'Pembangkit termal sama sekali tidak dapat diatur jadwal keluarannya',
  ], 'B', 'Paragraf kedua menyatakan secara eksplisit bahwa interkoneksi jaringan antardaerah memungkinkan wilayah yang sedang berawan ditopang oleh wilayah lain yang cerah.', {
    passageId: 'P2-TEKS-1',
  }),
];
