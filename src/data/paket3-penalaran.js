export const PAKET3_PENALARAN_PASSAGES = {
  'P3-ANALITIS-1': {
    id: 'P3-ANALITIS-1',
    title: 'Kasus Paket 3-1: Deretan 6 Rumah Keluarga (Untuk Soal No. 16-19)',
    paragraphs: [
      'Enam keluarga (Adi, Bima, Citra, Dodi, Eka, dan Fajar) tinggal pada enam rumah berderet dengan nomor 1 sampai 6 dari kiri ke kanan dengan ketentuan berikut:',
    ],
    rules: [
      'Adi tinggal di rumah nomor 1.',
      'Bima tinggal tepat di sebelah kanan rumah Citra.',
      'Dodi tinggal di rumah nomor 6.',
      'Eka tinggal tepat di antara rumah Adi dan rumah Citra.',
    ],
  },
  'P3-ANALITIS-2': {
    id: 'P3-ANALITIS-2',
    title: 'Kasus Paket 3-2: Jadwal 5 Pembicara Seminar (Untuk Soal No. 20-23)',
    paragraphs: [
      'Lima pembicara (P, Q, R, S, dan T) tampil bergantian pada sesi 1 sampai sesi 5 dalam sebuah seminar dengan aturan berikut:',
    ],
    rules: [
      'Q tampil lebih awal daripada R, tetapi lebih akhir daripada P.',
      'S tampil pada sesi ke-4.',
      'T tidak boleh tampil pada sesi pertama dan tidak boleh tampil tepat bersebelahan dengan P.',
    ],
  },
  'P3-ANALITIS-3': {
    id: 'P3-ANALITIS-3',
    title: 'Kasus Paket 3-3: Distribusi 5 Mata Kuliah Pilihan (Untuk Soal No. 24-27)',
    paragraphs: [
      'Lima mata kuliah pilihan (K, L, M, N, dan O) dijadwalkan pada tiga hari: Senin, Rabu, dan Jumat dengan aturan sebagai berikut:',
    ],
    rules: [
      'Setiap hari dijadwalkan minimal 1 mata kuliah dan maksimal 2 mata kuliah.',
      'K dan L harus dijadwalkan pada hari yang sama.',
      'M dijadwalkan pada hari Jumat.',
      'N tidak boleh dijadwalkan pada hari yang sama dengan M dan tidak boleh pada hari yang sama dengan O.',
    ],
  },
  'P3-ANALITIS-4': {
    id: 'P3-ANALITIS-4',
    title: 'Kasus Paket 3-4: Meja Bundar 6 Delegasi (Untuk Soal No. 28-31)',
    paragraphs: [
      'Enam delegasi (U, V, W, X, Y, dan Z) duduk mengelilingi sebuah meja bundar berisi 6 kursi berjarak sama dengan ketentuan berikut:',
    ],
    rules: [
      'U duduk tepat berseberangan dengan X.',
      'V duduk tepat di sebelah U dan duduk tepat berseberangan dengan Y.',
      'W duduk tepat di antara V dan X.',
    ],
  },
  'P3-ANALITIS-5': {
    id: 'P3-ANALITIS-5',
    title: 'Kasus Paket 3-5: Tinggi & Berat Badan 5 Atlet (Untuk Soal No. 32-35)',
    paragraphs: [
      'Lima atlet (Aldo, Bagas, Ciko, Dani, dan Erwin) dibandingkan tinggi badan dan berat badannya (seluruhnya memiliki nilai berbeda) dengan informasi berikut:',
    ],
    rules: [
      'Dari segi tinggi badan: Aldo lebih tinggi daripada Bagas, tetapi lebih pendek daripada Ciko.',
      'Dani lebih tinggi daripada Ciko, sedangkan Erwin adalah yang paling pendek.',
      'Dari segi berat badan: urutan dari terberat ke teringan tepat berkebalikan dari urutan tinggi badan, kecuali Aldo dan Bagas yang posisinya saling bertukar.',
    ],
  },
};

function q(number, topic, prompt, opts, answer, explanation, extra = {}) {
  const keys = ['A', 'B', 'C', 'D', 'E'];
  return {
    id: `P3-P-${String(number).padStart(2, '0')}`,
    pack: 'paket-3',
    subtest: 'penalaran',
    topic,
    number,
    prompt,
    diagramId: extra.diagramId || null,
    passageId: extra.passageId || null,
    options: opts.map((item, idx) =>
      typeof item === 'string'
        ? { key: keys[idx], text: item }
        : { key: keys[idx], text: item.text || `Pilihan ${keys[idx]}`, diagramId: item.diagramId || null }
    ),
    answer,
    pdfAnswer: answer,
    explanation,
    explanationDiagramId: extra.explanationDiagramId || null,
    errataNote: null,
  };
}

function figOpts(code) {
  return ['A', 'B', 'C', 'D', 'E'].map((k) => ({
    text: `Pilihan ${k}`,
    diagramId: `P3-${code}-${k}`,
  }));
}

export const PAKET3_PENALARAN_QUESTIONS = [
  // A. Penalaran Logis Lanjutan (1-15)
  q(1, 'logis', 'Jika data cadangan tidak diperbarui, maka sistem gagal pulih.\nJika sistem gagal pulih, maka layanan berhenti beroperasi.\nLayanan tetap beroperasi normal.\nSimpulan yang sah adalah ....', [
    'Sistem gagal pulih namun layanan tetap berjalan.',
    'Data cadangan diperbarui.',
    'Data cadangan tidak diperbarui.',
    'Layanan berhenti beroperasi sebagian.',
    'Tidak dapat ditentukan apakah data cadangan diperbarui.',
  ], 'B', 'Rantai implikasi: (~perbarui -> gagal pulih -> berhenti). Karena layanan TIDAK berhenti, dengan Modus Tollens diperoleh ~(~perbarui), yaitu data cadangan diperbarui.'),
  q(2, 'logis', 'Semua peserta yang lolos tahap akhir wajib mengikuti orientasi.\nSebagian peserta yang mengikuti orientasi berasal dari luar pulau.\nSimpulan yang sah adalah ....', [
    'Semua peserta dari luar pulau lolos tahap akhir.',
    'Sebagian peserta yang lolos tahap akhir pasti berasal dari luar pulau.',
    'Tidak ada peserta dari luar pulau yang mengikuti orientasi.',
    'Peserta yang tidak mengikuti orientasi tidak lolos tahap akhir.',
    'Semua peserta orientasi berasal dari luar pulau.',
  ], 'D', 'Premis 1 adalah implikasi (lolos tahap akhir -> wajib orientasi). Kontraposisinya yang pasti sah adalah: jika tidak mengikuti orientasi, maka tidak lolos tahap akhir.'),
  q(3, 'logis', 'Tidak semua buku di rak referensi boleh dipinjam pulang.\nSemua kamus besar diletakkan di rak referensi.\nSimpulan yang PASTI benar adalah ....', [
    'Semua kamus besar boleh dipinjam pulang.',
    'Tidak ada kamus besar yang boleh dipinjam pulang.',
    'Ada buku di rak referensi yang tidak boleh dipinjam pulang.',
    'Sebagian kamus besar tidak berada di rak referensi.',
    'Semua buku yang boleh dipinjam pulang adalah kamus besar.',
  ], 'C', '"Tidak semua X bersifat P" berarti secara pasti "Ada X yang tidak bersifat P". Maka pasti ada buku di rak referensi yang tidak boleh dipinjam pulang.'),
  q(4, 'logis', 'Budi akan membeli laptop baru jika dan hanya jika bonus cair.\nBulan ini bonus tidak cair.\nSimpulan yang sah adalah ....', [
    'Budi tetap membeli laptop baru.',
    'Budi tidak membeli laptop baru.',
    'Budi mungkin membeli laptop baru dengan cicilan.',
    'Bonus akan cair bulan depan.',
    'Tidak ada simpulan yang sah.',
  ], 'B', 'Biimplikasi (p <-> q) berarti p dan q selalu bernilai sama. Karena bonus tidak cair (~q), maka Budi tidak membeli laptop baru (~p).'),
  q(5, 'logis', 'Jika jalan tol lancar, waktu tempuh kurang dari 2 jam.\nJika waktu tempuh kurang dari 2 jam, rombongan tiba sebelum pukul 10.00.\nJalan tol lancar.\nSimpulan yang sah adalah ....', [
    'Rombongan tiba tepat pukul 10.30.',
    'Waktu tempuh lebih dari 2 jam.',
    'Rombongan tiba sebelum pukul 10.00.',
    'Jalan tol lancar tetapi rombongan terlambat.',
    'Rombongan berangkat pukul 08.00.',
  ], 'C', 'Dengan silogisme (tol lancar -> < 2 jam -> tiba sebelum 10.00) dan fakta jalan tol lancar (Modus Ponens), rombongan tiba sebelum pukul 10.00.'),
  q(6, 'logis', 'Ingkaran (negasi) yang tepat dari pernyataan "Ada mahasiswa yang tidak menyukai statistika" adalah ....', [
    'Semua mahasiswa menyukai statistika.',
    'Semua mahasiswa tidak menyukai statistika.',
    'Sebagian mahasiswa menyukai statistika.',
    'Ada mahasiswa yang menyukai statistika.',
    'Tidak semua mahasiswa menyukai statistika.',
  ], 'A', 'Negasi dari kuantor eksistensial "Ada X yang tidak P" adalah kuantor universal "Semua X bersifat P". Jadi "Semua mahasiswa menyukai statistika".'),
  q(7, 'logis', 'Semua kendaraan listrik tidak menghasilkan asap knalpot.\nSebagian bus kota di Jakarta adalah kendaraan listrik.\nSimpulan yang sah adalah ....', [
    'Semua bus kota di Jakarta tidak menghasilkan asap knalpot.',
    'Sebagian bus kota di Jakarta tidak menghasilkan asap knalpot.',
    'Semua yang tidak menghasilkan asap knalpot adalah bus kota.',
    'Sebagian kendaraan listrik menghasilkan asap knalpot.',
    'Tidak ada bus kota yang menggunakan listrik.',
  ], 'B', 'Bus kota yang merupakan kendaraan listrik pasti tidak menghasilkan asap knalpot. Karena jumlahnya sebagian, maka sebagian bus kota di Jakarta tidak menghasilkan asap knalpot.'),
  q(8, 'logis', 'Apabila cuaca berkabut tebal, seluruh jadwal penerbangan ditunda.\nHari ini terdapat penerbangan yang berangkat tepat waktu.\nSimpulan yang sah adalah ....', [
    'Cuaca hari ini berkabut tebal.',
    'Sebagian penerbangan ditunda karena hujan.',
    'Cuaca hari ini tidak berkabut tebal.',
    'Seluruh jadwal penerbangan hari ini tepat waktu.',
    'Tidak dapat disimpulkan kondisi cuaca hari ini.',
  ], 'C', 'Fakta "terdapat penerbangan berangkat tepat waktu" adalah negasi dari "seluruh jadwal ditunda". Dengan Modus Tollens, cuaca hari ini tidak berkabut tebal.'),
  q(9, 'logis', 'Setiap pelamar yang diterima kerja telah lulus tes tertulis dan wawancara.\nAndi tidak lulus tes tertulis.\nSimpulan yang sah adalah ....', [
    'Andi diterima kerja melalui jalur wawancara.',
    'Andi lulus wawancara.',
    'Andi mungkin diterima kerja.',
    'Andi tidak diterima kerja.',
    'Andi tidak mengikuti tes wawancara.',
  ], 'D', 'Syarat diterima adalah (lulus tertulis DAN wawancara). Karena Andi tidak lulus tes tertulis, gabungan syarat tidak terpenuhi sehingga Andi tidak diterima kerja.'),
  q(10, 'logis', 'Pernyataan: "Mahasiswa boleh mengambil mata kuliah Skripsi hanya jika sudah lulus Metodologi Penelitian."\nNadia mengambil mata kuliah Skripsi semester ini.\nSimpulan yang tepat adalah ....', [
    'Nadia belum lulus Metodologi Penelitian.',
    'Nadia sudah lulus Metodologi Penelitian.',
    'Semua yang lulus Metodologi Penelitian mengambil Skripsi semester ini.',
    'Nadia pasti lulus Skripsi semester ini.',
    'Nadia mengambil Metodologi Penelitian bersamaan dengan Skripsi.',
  ], 'B', '"P hanya jika Q" ekuivalen dengan "Jika P, maka Q" (mengambil Skripsi -> sudah lulus Metodologi Penelitian). Karena Nadia mengambil Skripsi, ia pasti sudah lulus Metodologi Penelitian.'),
  q(11, 'logis', 'Ingkaran (negasi) dari pernyataan "Siswa wajib membawa penggaris atau jangka" adalah ....', [
    'Siswa tidak wajib membawa penggaris atau tidak wajib membawa jangka.',
    'Siswa tidak wajib membawa penggaris dan tidak wajib membawa jangka.',
    'Siswa wajib membawa penggaris dan jangka.',
    'Jika siswa membawa penggaris maka ia tidak membawa jangka.',
    'Ada siswa yang membawa penggaris.',
  ], 'B', 'Menurut Hukum De Morgan, negasi dari disjungsi ~(p atau q) adalah (~p dan ~q). Jadi "tidak wajib membawa penggaris dan tidak wajib membawa jangka".'),
  q(12, 'logis', 'Tidak ada ruang rapat di lantai 3 yang berkapasitas lebih dari 20 orang.\nRuang Merapi berkapasitas 35 orang.\nSimpulan yang sah adalah ....', [
    'Ruang Merapi terletak di lantai 3.',
    'Ruang Merapi terletak di lantai 2.',
    'Ruang Merapi bukan ruang rapat di lantai 3.',
    'Semua ruang rapat berkapasitas 35 orang.',
    'Ruang Merapi bukan merupakan ruang rapat.',
  ], 'C', 'Karena seluruh ruang rapat di lantai 3 berkapasitas <= 20 orang sedangkan Ruang Merapi berkapasitas 35 orang, maka Ruang Merapi pasti bukan ruang rapat di lantai 3.'),
  q(13, 'logis', 'Jika permintaan meningkat, maka produsen menambah jam lembur atau merekrut tenaga baru.\nPermintaan meningkat, namun produsen tidak menambah jam lembur.\nSimpulan yang sah adalah ....', [
    'Produsen merekrut tenaga baru.',
    'Produsen menurunkan produksi.',
    'Permintaan sebenarnya tidak meningkat.',
    'Produsen tidak merekrut tenaga baru.',
    'Harga jual otomatis turun.',
  ], 'A', 'Karena permintaan meningkat, berlaku (tambah lembur ATAU rekrut tenaga baru). Karena tidak menambah jam lembur, maka produsen pasti merekrut tenaga baru.'),
  q(14, 'logis', 'Semua anggota tim inti menguasai bahasa Inggris.\nTidak ada anggota tim inti yang pernah absen latihan.\nReno pernah absen latihan.\nSimpulan yang sah adalah ....', [
    'Reno tidak menguasai bahasa Inggris.',
    'Reno adalah anggota tim inti.',
    'Reno bukan anggota tim inti.',
    'Sebagian anggota tim inti pernah absen.',
    'Reno menguasai bahasa Inggris.',
  ], 'C', 'Premis 2 menyatakan tidak ada anggota tim inti yang pernah absen. Karena Reno pernah absen, maka Reno pasti bukan anggota tim inti.'),
  q(15, 'logis', 'Jika suatu bilangan bulat habis dibagi 4, maka bilangan itu genap.\nJika suatu bilangan genap, maka kuadratnya juga genap.\nKuadrat dari bilangan bulat k adalah ganjil.\nSimpulan yang sah adalah ....', [
    'k habis dibagi 4.',
    'k adalah bilangan genap.',
    'k tidak habis dibagi 4 dan k ganjil.',
    'k habis dibagi 2 tetapi tidak habis dibagi 4.',
    'Tidak dapat ditentukan sifat genap-ganjil dari k.',
  ], 'C', 'Kuadrat k ganjil (bukan genap) => dengan Modus Tollens k bukan genap (ganjil) => dengan Modus Tollens lagi k tidak habis dibagi 4.'),

  // B. Penalaran Analitis Intensif (16-35)
  q(16, 'analitis', 'Keluarga yang menempati rumah nomor 5 adalah ....', ['Adi', 'Bima', 'Citra', 'Eka', 'Fajar'], 'E',
    'Urutan tunggal dari kiri (1) ke kanan (6): 1 Adi, 2 Eka (di antara Adi dan Citra), 3 Citra, 4 Bima (tepat kanan Citra), 5 Fajar (sisa), 6 Dodi. Jadi rumah nomor 5 ditempati Fajar.', {
      passageId: 'P3-ANALITIS-1',
    }),
  q(17, 'analitis', 'Penghuni rumah nomor 3 dan nomor 4 berturut-turut adalah ....', [
    'Eka dan Citra',
    'Citra dan Bima',
    'Bima dan Fajar',
    'Citra dan Fajar',
    'Eka dan Bima',
  ], 'B', 'Berdasarkan urutan tunggal (1 Adi, 2 Eka, 3 Citra, 4 Bima, 5 Fajar, 6 Dodi), rumah nomor 3 dan 4 ditempati Citra dan Bima.', {
    passageId: 'P3-ANALITIS-1',
  }),
  q(18, 'analitis', 'Dua keluarga yang tinggal tepat mengapit rumah Bima adalah ....', [
    'Adi dan Citra',
    'Eka dan Fajar',
    'Citra dan Fajar',
    'Fajar dan Dodi',
    'Eka dan Citra',
  ], 'C', 'Bima menempati rumah nomor 4, sehingga dua tetangga yang mengapitnya adalah nomor 3 (Citra) dan nomor 5 (Fajar).', {
    passageId: 'P3-ANALITIS-1',
  }),
  q(19, 'analitis', 'Jika Fajar dan Eka bertukar rumah, siapakah yang tinggal tepat di sebelah kiri rumah Citra?', ['Adi', 'Bima', 'Dodi', 'Fajar', 'Eka'], 'D',
    'Semula nomor 2 (tepat di sebelah kiri Citra di nomor 3) ditempati Eka. Setelah bertukar dengan Fajar, rumah nomor 2 ditempati Fajar.', {
      passageId: 'P3-ANALITIS-1',
    }),

  q(20, 'analitis', 'Pembicara yang PASTI tampil pada sesi pertama adalah ....', ['P', 'Q', 'R', 'S', 'T'], 'A',
    'Karena P < Q < R, S = 4, dan T tidak boleh di sesi 1, maka satu-satunya pembicara yang dapat mengisi sesi 1 adalah P.', {
      passageId: 'P3-ANALITIS-2',
    }),
  q(21, 'analitis', 'Pembicara yang PASTI tampil pada sesi kedua adalah ....', ['P', 'Q', 'R', 'S', 'T'], 'B',
    'P pasti di sesi 1. Karena T tidak boleh bersebelahan dengan P, T tidak bisa di sesi 2. Karena Q < R, maka sesi 2 pasti ditempati Q. Dua jadwal sah: (P, Q, T, S, R) atau (P, Q, R, S, T).', {
      passageId: 'P3-ANALITIS-2',
    }),
  q(22, 'analitis', 'Jika R tampil lebih awal daripada S, siapakah yang tampil pada sesi kelima (terakhir)?', ['P', 'Q', 'R', 'S', 'T'], 'E',
    'Jika R tampil sebelum S (sesi 4), maka R menempati sesi 3 dan T menempati sesi 5 (urutan: P, Q, R, S, T). Jadi sesi terakhir adalah T.', {
      passageId: 'P3-ANALITIS-2',
    }),
  q(23, 'analitis', 'Pembicara mana saja yang MUNGKIN tampil tepat sebelum S (pada sesi ke-3)?', ['P atau Q', 'Q atau R', 'Q atau T', 'R atau T', 'P atau T'], 'D',
    'Dari dua jadwal sah (P-Q-T-S-R dan P-Q-R-S-T), sesi ke-3 dapat diisi oleh R atau T.', {
      passageId: 'P3-ANALITIS-2',
    }),

  q(24, 'analitis', 'Mata kuliah yang PASTI dijadwalkan pada hari yang sama dengan M (Jumat) adalah ....', ['K', 'L', 'M saja', 'N', 'O'], 'E',
    'Karena pasangan {K, L} mengisi penuh 2 slot pada Senin atau Rabu dan M sudah di Jumat, maka tersisa N dan O. Karena N tidak boleh di Jumat dan tidak boleh bersama O, maka N menempati hari yang kosong sendirian dan O pasti bersama M pada hari Jumat.', {
      passageId: 'P3-ANALITIS-3',
    }),
  q(25, 'analitis', 'Mata kuliah yang PASTI dijadwalkan sendirian (hanya 1 mata kuliah pada harinya) adalah ....', ['K', 'L', 'M', 'N', 'O'], 'D',
    'Dua susunan sah adalah (Senin: K, L; Rabu: N; Jumat: M, O) atau (Senin: N; Rabu: K, L; Jumat: M, O). Pada keduanya, N selalu berdiri sendiri pada harinya.', {
      passageId: 'P3-ANALITIS-3',
    }),
  q(26, 'analitis', 'Jika K dijadwalkan pada hari Senin, mata kuliah apa yang dijadwalkan pada hari Rabu?', ['L', 'M', 'O', 'N', 'K dan N'], 'D',
    'Jika K di Senin maka L juga di Senin (2 mata kuliah penuh). Jumat diisi M dan O. Maka Rabu hanya diisi oleh N.', {
      passageId: 'P3-ANALITIS-3',
    }),
  q(27, 'analitis', 'Manakah pernyataan yang PASTI benar berdasarkan aturan jadwal tersebut?', [
    'K selalu dijadwalkan pada hari Senin.',
    'O selalu dijadwalkan pada hari Jumat.',
    'N selalu dijadwalkan pada hari Rabu.',
    'L dan O selalu berada pada hari yang sama.',
    'Rabu selalu berisi tepat 2 mata kuliah.',
  ], 'B', 'Baik ketika {K, L} di Senin maupun di Rabu, hari Jumat selalu berisi pasangan {M, O}. Jadi O selalu dijadwalkan pada hari Jumat.', {
    passageId: 'P3-ANALITIS-3',
  }),

  q(28, 'analitis', 'Delegasi yang duduk tepat berseberangan dengan W adalah ....', ['U', 'V', 'X', 'Y', 'Z'], 'E',
    'Susunan melingkar 6 kursi: 1 U, 2 V, 3 W, 4 X, 5 Y, 6 Z (atau cerminannya dengan urutan berlawanan). Pasangan berseberangan: (U-X), (V-Y), dan (W-Z). Jadi seberang W adalah Z.', {
      passageId: 'P3-ANALITIS-4',
      explanationDiagramId: 'P3-SEATING',
    }),
  q(29, 'analitis', 'Delegasi yang duduk tepat di antara U dan Y adalah ....', ['V', 'W', 'Z', 'X', 'Tidak ada'], 'C',
    'Pada susunan 1 U, 2 V, 3 W, 4 X, 5 Y, 6 Z, kursi yang mengapit antara U (kursi 1) dan Y (kursi 5) adalah kursi 6, yaitu Z.', {
      passageId: 'P3-ANALITIS-4',
      explanationDiagramId: 'P3-SEATING',
    }),
  q(30, 'analitis', 'Dua delegasi yang duduk tepat mengapit X adalah ....', ['U dan V', 'W dan Y', 'V dan Z', 'W dan Z', 'Y dan Z'], 'B',
    'X menempati kursi 4, diapit tepat oleh W (kursi 3) dan Y (kursi 5).', {
      passageId: 'P3-ANALITIS-4',
      explanationDiagramId: 'P3-SEATING',
    }),
  q(31, 'analitis', 'Manakah pernyataan berikut yang SALAH mengenai posisi duduk keenam delegasi?', [
    'U duduk tepat di antara Z dan V.',
    'Y duduk tepat di antara X dan Z.',
    'W dan Z duduk saling berseberangan.',
    'V duduk tepat di sebelah Z.',
    'X dan U duduk saling berseberangan.',
  ], 'D', 'V (kursi 2) diapit oleh U (kursi 1) dan W (kursi 3), sedangkan Z berada di kursi 6 (terpisah 1 kursi yaitu U dari V). Jadi pernyataan D salah.', {
    passageId: 'P3-ANALITIS-4',
    explanationDiagramId: 'P3-SEATING',
  }),

  q(32, 'analitis', 'Atlet yang paling tinggi sekaligus paling ringan adalah ....', ['Aldo', 'Bagas', 'Ciko', 'Dani', 'Erwin'], 'D',
    'Urutan tinggi (tertinggi -> terpendek): Dani, Ciko, Aldo, Bagas, Erwin. Urutan berat (terberat -> teringan): Erwin, Aldo, Bagas, Ciko, Dani. Maka Dani paling tinggi sekaligus paling ringan.', {
      passageId: 'P3-ANALITIS-5',
    }),
  q(33, 'analitis', 'Atlet yang paling berat sekaligus paling pendek adalah ....', ['Aldo', 'Bagas', 'Ciko', 'Dani', 'Erwin'], 'E',
    'Erwin menempati urutan ke-5 (paling pendek) pada tinggi badan dan urutan ke-1 (paling berat) pada berat badan.', {
      passageId: 'P3-ANALITIS-5',
    }),
  q(34, 'analitis', 'Atlet yang menempati urutan kedua terberat adalah ....', ['Aldo', 'Bagas', 'Ciko', 'Dani', 'Erwin'], 'A',
    'Kebalikan dari urutan tinggi adalah Erwin, Bagas, Aldo, Ciko, Dani. Setelah posisi Aldo dan Bagas bertukar, urutan berat menjadi: 1 Erwin, 2 Aldo, 3 Bagas, 4 Ciko, 5 Dani. Jadi kedua terberat adalah Aldo.', {
      passageId: 'P3-ANALITIS-5',
    }),
  q(35, 'analitis', 'Atlet yang lebih tinggi daripada Bagas SEKALIGUS lebih berat daripada Ciko adalah ....', ['Dani', 'Erwin', 'Aldo', 'Ciko', 'Bagas'], 'C',
    'Yang lebih tinggi daripada Bagas: {Dani, Ciko, Aldo}. Yang lebih berat daripada Ciko: {Erwin, Aldo, Bagas}. Irisan keduanya hanya Aldo.', {
      passageId: 'P3-ANALITIS-5',
    }),

  // C. Penalaran Gambar / Spasial Baru (36-45)
  q(36, 'gambar', 'Pada lingkaran berikut terdapat jarum panjang (berputar 90 derajat searah jarum jam) dan jarum pendek (berputar 45 derajat berlawanan arah jarum jam) di tiap langkah. Manakah posisi langkah ke-4?', figOpts('G1'), 'B',
    'Jarum panjang bergerak: 12 -> 3 -> 6 -> 9 (ke kiri). Jarum pendek bergerak berlawanan arah jarum jam 45 derajat per langkah: 12 -> 10.30 (kiri atas) -> 9 (kiri) -> 7.30 (kiri bawah). Hasilnya adalah pilihan B.', {
      diagramId: 'P3-G1-PROMPT',
    }),
  q(37, 'gambar', 'Pada matriks 3x3 berikut, kolom ketiga merupakan hasil PENGURANGAN ruas garis kolom pertama oleh kolom kedua. Manakah gambar pengganti tanda tanya?', figOpts('G2'), 'D',
    'Baris 1: persegi penuh - sisi atas & bawah = dua sisi vertikal. Baris 2: persegi dengan tanda tambah - persegi = tanda tambah (+). Baris 3: persegi dengan tanda silang (X) - diagonal kiri-kanan = persegi dengan satu diagonal kanan atas ke kiri bawah (pilihan D).', {
      diagramId: 'P3-G2-PROMPT',
    }),
  q(38, 'gambar', 'Perhatikan pola jumlah titik pada kartu domino berikut (bagian atas bertambah 1, bagian bawah berkurang 1). Manakah kartu ke-4?', figOpts('G3'), 'A',
    'Bagian atas: 1 -> 2 -> 3 -> 4 titik. Bagian bawah: 6 -> 5 -> 4 -> 3 titik. Jadi kartu berikutnya memiliki 4 titik di atas dan 3 titik di bawah (pilihan A).', {
      diagramId: 'P3-G3-PROMPT',
    }),
  q(39, 'gambar', 'Selembar kertas persegi dilipat dua secara vertikal lalu dilipat dua secara horizontal menjadi seperempat ukuran, kemudian dilubangi satu lubang bulat tepat di sudut lipatan dalam (tengah kertas). Jika kertas dibuka kembali, pola lubang manakah yang terbentuk?', figOpts('G4'), 'C',
    'Melubangi sudut lipatan dalam (pertemuan keempat lapisan di pusat persegi) akan menghasilkan satu lubang besar tepat di tengah kertas saat dibuka (pilihan C).', {
      diagramId: 'P3-G4-PROMPT',
    }),
  q(40, 'gambar', 'Dari lima huruf/bangun geometris di bawah ini, manakah yang TIDAK memiliki sumbu simetri lipat?', figOpts('G5'), 'E',
    'Persegi panjang (A), segitiga sama kaki (B), huruf H (C), dan belah ketupat (D) semuanya memiliki sumbu simetri lipat. Hanya jajar genjang miring (E) yang tidak memiliki sumbu simetri lipat.', {}),
  q(41, 'gambar', 'Perhatikan deret jumlah ruas garis pada bangun berikut. Bangun manakah yang melanjutkan pola secara tepat?', figOpts('G6'), 'B',
    'Jumlah ruas garis penyusun bangun bertambah 2 setiap langkah: 2 ruas (sudut V) -> 4 ruas (persegi) -> 6 ruas (segi enam) -> 8 ruas (segi delapan, pilihan B).', {
      diagramId: 'P3-G6-PROMPT',
    }),
  q(42, 'gambar', 'Perhatikan jaring-jaring kubus bersimbol di atas. Kubus manakah yang MUNGKIN dibentuk jika jaring-jaring dilipat?', figOpts('G7'), 'C',
    'Pasangan sisi berhadapan adalah (lingkaran hitam <-> kotak hitam), (segitiga <-> tanda silang X), dan (garis horizontal <-> tanda tambah +). Pilihan A (lingkaran-kotak), B (segitiga-X), D (garis-+), dan E (lingkaran-kotak) melanggar pasangan lawan. Hanya pilihan C (lingkaran, segitiga, +) yang sah.', {
      diagramId: 'P3-G7-PROMPT',
    }),
  q(43, 'gambar', 'Manakah hasil pencerminan yang tepat jika bangun di atas dicerminkan terhadap garis cermin HORIZONTAL di bawahnya?', figOpts('G8'), 'A',
    'Pencerminan terhadap garis horizontal membalik posisi atas-bawah sambil mempertahankan arah kiri-kanan: segitiga puncak ke atas menjadi menunjuk ke bawah, lingkaran di kiri atas pindah ke kiri bawah, dan garis vertikal kanan tetap di sisi kanan (pilihan A).', {
      diagramId: 'P3-G8-PROMPT',
    }),
  q(44, 'gambar', 'Perhatikan pasangan analogi gambar pada baris atas. Gambar manakah yang melengkapi baris bawah?', figOpts('G9'), 'D',
    'Aturannya: bangun diputar 180 derajat (terbalik atas-bawah) DAN warna isian dibalik (hitam menjadi putih, putih menjadi hitam). Segitiga hitam menunjuk ke atas berubah menjadi segitiga putih menunjuk ke bawah (pilihan D).', {
      diagramId: 'P3-G9-PROMPT',
    }),
  q(45, 'gambar', 'Pada matriks 3x3 berikut, setiap baris dan kolom memuat tepat satu panah arah atas, satu arah kanan, dan satu arah bawah, dengan warna hitam, abu/garis, dan putih yang masing-masing muncul sekali. Manakah pelengkap tanda tanya?', figOpts('G10'), 'B',
    'Baris ke-3 sudah memiliki panah kanan (hitam) dan panah atas (putih/bergaris tipis). Yang belum ada pada baris ke-3 adalah panah menghadap BAWAH dengan isian garis arsir/putih berbingkai tebal sesuai kolom ke-3 (pilihan B).', {
      diagramId: 'P3-G10-PROMPT',
    }),
];
