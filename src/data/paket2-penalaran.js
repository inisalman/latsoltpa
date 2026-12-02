export const PAKET2_PENALARAN_PASSAGES = {
  'P2-ANALITIS-1': {
    id: 'P2-ANALITIS-1',
    title: 'Kasus Paket 2-1: Jadwal Piket Laboratorium (Untuk Soal No. 16-19)',
    paragraphs: [
      'Lima peneliti (A, B, C, D, dan E) mendapat jadwal piket laboratorium secara bergiliran dari hari Senin sampai Jumat (masing-masing satu hari berbeda) dengan aturan berikut:',
    ],
    rules: [
      'D wajib piket pada hari Rabu.',
      'B harus piket tepat sehari sebelum C.',
      'A tidak boleh piket pada hari Senin.',
      'E tidak boleh piket pada hari Jumat.',
    ],
  },
  'P2-ANALITIS-2': {
    id: 'P2-ANALITIS-2',
    title: 'Kasus Paket 2-2: Peringkat 6 Finalis Kompetisi Riset (Untuk Soal No. 20-23)',
    paragraphs: [
      'Enam finalis kompetisi riset (F, G, H, I, J, dan K) memperoleh skor akhir yang seluruhnya berbeda (peringkat 1 tertinggi hingga peringkat 6 terendah) dengan informasi sebagai berikut:',
    ],
    rules: [
      'Skor F lebih tinggi daripada G, tetapi lebih rendah daripada H.',
      'Peringkat I tepat satu tingkat di atas peringkat J.',
      'Skor K lebih tinggi daripada skor H.',
      'G tidak berada di peringkat terakhir (peringkat ke-6).',
    ],
  },
  'P2-ANALITIS-3': {
    id: 'P2-ANALITIS-3',
    title: 'Kasus Paket 2-3: Pembentukan Tim Proyek (Untuk Soal No. 24-27)',
    paragraphs: [
      'Dari 6 kandidat (M, N, O, P, Q, dan R) akan dipilih tepat 4 orang untuk membentuk sebuah tim proyek dengan syarat berikut:',
    ],
    rules: [
      'Jika M dipilih, maka N harus dipilih.',
      'O dan P tidak boleh berada dalam tim yang sama.',
      'Q dan R harus selalu bersama (keduanya dipilih atau keduanya tidak dipilih).',
      'Minimal satu dari O atau P harus masuk ke dalam tim.',
    ],
  },
};

function q(number, topic, prompt, opts, answer, explanation, extra = {}) {
  const keys = ['A', 'B', 'C', 'D', 'E'];
  return {
    id: `P2-P-${String(number).padStart(2, '0')}`,
    pack: 'paket-2',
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
    errataNote: null,
  };
}

function figOpts(code) {
  return ['A', 'B', 'C', 'D', 'E'].map((k) => ({
    text: `Pilihan ${k}`,
    diagramId: `P2-${code}-${k}`,
  }));
}

export const PAKET2_PENALARAN_QUESTIONS = [
  // A. Penalaran Logis Lanjutan (1-15)
  q(1, 'logis', 'Pernyataan: "Jika curah hujan tinggi, maka debit sungai meningkat."\nPernyataan yang ekuivalen (setara secara logika) dengan pernyataan tersebut adalah ....', [
    'Jika curah hujan tidak tinggi, maka debit sungai tidak meningkat.',
    'Jika debit sungai meningkat, maka curah hujan tinggi.',
    'Jika debit sungai tidak meningkat, maka curah hujan tidak tinggi.',
    'Curah hujan tinggi dan debit sungai tidak meningkat.',
    'Debit sungai meningkat hanya jika curah hujan tidak tinggi.',
  ], 'C', 'Suatu implikasi (p -> q) selalu ekuivalen dengan kontraposisinya (~q -> ~p). Jadi "Jika debit sungai tidak meningkat, maka curah hujan tidak tinggi".'),
  q(2, 'logis', 'Jika karyawan mencapai target tahunan, maka ia mendapat bonus.\nRaka tidak mendapat bonus.\nSimpulan yang sah adalah ....', [
    'Raka mencapai target tahunan.',
    'Raka tidak mencapai target tahunan.',
    'Sebagian karyawan tidak mendapat bonus.',
    'Raka mendapat bonus pada tahun berikutnya.',
    'Tidak dapat ditarik simpulan tentang target Raka.',
  ], 'B', 'Menggunakan kaidah Modus Tollens (p -> q dan ~q, maka ~p): karena Raka tidak mendapat bonus, maka Raka tidak mencapai target tahunan.'),
  q(3, 'logis', 'Ingkaran (negasi) yang tepat dari pernyataan "Semua peserta seminar membawa kartu identitas" adalah ....', [
    'Semua peserta seminar tidak membawa kartu identitas.',
    'Tidak ada peserta seminar yang membawa kartu identitas.',
    'Sebagian peserta seminar membawa kartu identitas.',
    'Ada peserta seminar yang tidak membawa kartu identitas.',
    'Bukan peserta seminar yang membawa kartu identitas.',
  ], 'D', 'Negasi dari kuantor universal "Semua X bersifat P" adalah kuantor eksistensial "Ada/Beberapa X yang tidak bersifat P".'),
  q(4, 'logis', 'Ingkaran (negasi) dari pernyataan "Ruangan ini sejuk dan pencahayaannya terang" adalah ....', [
    'Ruangan ini tidak sejuk atau pencahayaannya tidak terang.',
    'Ruangan ini tidak sejuk dan pencahayaannya tidak terang.',
    'Ruangan ini sejuk atau pencahayaannya tidak terang.',
    'Jika ruangan ini sejuk, maka pencahayaannya tidak terang.',
    'Ruangan ini tidak sejuk tetapi pencahayaannya tetap terang.',
  ], 'A', 'Menurut Hukum De Morgan, negasi dari konjungsi ~(p dan q) adalah (~p atau ~q). Jadi "Ruangan ini tidak sejuk atau pencahayaannya tidak terang".'),
  q(5, 'logis', 'Jika harga bahan baku naik, maka biaya produksi meningkat.\nJika biaya produksi meningkat, maka harga jual dinaikkan.\nHarga jual tidak dinaikkan.\nSimpulan yang sah adalah ....', [
    'Harga bahan baku naik tetapi biaya produksi tetap.',
    'Biaya produksi meningkat meskipun harga jual tetap.',
    'Harga bahan baku mungkin naik atau tetap.',
    'Biaya produksi tetap meskipun harga bahan baku naik.',
    'Harga bahan baku tidak naik.',
  ], 'E', 'Dari silogisme diperoleh: harga bahan baku naik -> harga jual dinaikkan. Dengan Modus Tollens (harga jual tidak dinaikkan), maka harga bahan baku tidak naik.'),
  q(6, 'logis', 'Hari Minggu Dina pergi ke perpustakaan atau mengunjungi nenek.\nHari Minggu Dina tidak mengunjungi nenek.\nSimpulan yang tepat adalah ....', [
    'Hari Minggu Dina pergi ke perpustakaan.',
    'Hari Minggu Dina tidak pergi ke perpustakaan.',
    'Hari Minggu Dina tetap di rumah.',
    'Hari Minggu Dina pergi ke perpustakaan dan mengunjungi nenek.',
    'Tidak dapat ditentukan kegiatan Dina pada hari Minggu.',
  ], 'A', 'Dengan silogisme disjungtif (p atau q; tidak q; maka p): karena Dina tidak mengunjungi nenek, maka ia pasti pergi ke perpustakaan.'),
  q(7, 'logis', 'Jika proyek selesai tepat waktu, maka tim mendapat sertifikat dan insentif.\nTernyata tim tidak mendapat insentif.\nSimpulan yang sah adalah ....', [
    'Proyek selesai tepat waktu tanpa insentif.',
    'Tim tetap mendapat sertifikat meskipun proyek terlambat.',
    'Proyek tidak selesai tepat waktu.',
    'Tim tidak mendapat sertifikat dan proyek tepat waktu.',
    'Tidak dapat disimpulkan apakah proyek selesai tepat waktu.',
  ], 'C', 'Konsekuennya adalah (sertifikat DAN insentif). Karena insentif tidak didapat, maka gabungan (sertifikat dan insentif) bernilai salah. Dengan Modus Tollens, proyek tidak selesai tepat waktu.'),
  q(8, 'logis', 'Semua peneliti di laboratorium A memahami statistik.\nTidak ada orang yang memahami statistik yang mengabaikan ukuran sampel.\nSimpulan yang sah adalah ....', [
    'Sebagian peneliti di laboratorium A mengabaikan ukuran sampel.',
    'Tidak ada peneliti di laboratorium A yang mengabaikan ukuran sampel.',
    'Semua orang yang memperhatikan ukuran sampel adalah peneliti laboratorium A.',
    'Sebagian orang yang tidak mengabaikan ukuran sampel bukan peneliti.',
    'Semua peneliti memahami ukuran sampel tanpa belajar statistik.',
  ], 'B', 'Semua peneliti lab A memahami statistik, dan siapa pun yang memahami statistik tidak mengabaikan ukuran sampel. Jadi tidak ada peneliti lab A yang mengabaikan ukuran sampel.'),
  q(9, 'logis', 'Pernyataan "Jika layanan server terganggu, maka transaksi tertunda" ekuivalen dengan ....', [
    'Layanan server terganggu dan transaksi tertunda.',
    'Layanan server terganggu atau transaksi tidak tertunda.',
    'Layanan server tidak terganggu dan transaksi tidak tertunda.',
    'Layanan server tidak terganggu atau transaksi tertunda.',
    'Transaksi tertunda dan layanan server tidak terganggu.',
  ], 'D', 'Secara logika proposisional, implikasi (p -> q) ekuivalen dengan disjungsi (~p atau q). Jadi "Layanan server tidak terganggu atau transaksi tertunda".'),
  q(10, 'logis', 'Ingkaran (negasi) dari pernyataan "Jika peserta lulus wawancara, maka ia diterima magang" adalah ....', [
    'Jika peserta tidak lulus wawancara, maka ia tidak diterima magang.',
    'Peserta tidak lulus wawancara dan ia tidak diterima magang.',
    'Jika peserta diterima magang, maka ia lulus wawancara.',
    'Peserta tidak lulus wawancara atau ia diterima magang.',
    'Peserta lulus wawancara dan ia tidak diterima magang.',
  ], 'E', 'Negasi dari implikasi ~(p -> q) adalah (p dan ~q). Jadi ingkarannya adalah "Peserta lulus wawancara dan ia tidak diterima magang".'),
  q(11, 'logis', 'Semua anggota klub robotika mahir pemrograman.\nSebagian anggota klub robotika adalah siswa kelas X.\nSimpulan yang sah adalah ....', [
    'Semua siswa kelas X mahir pemrograman.',
    'Sebagian siswa kelas X mahir pemrograman.',
    'Semua yang mahir pemrograman adalah siswa kelas X.',
    'Sebagian siswa kelas X tidak mahir pemrograman.',
    'Tidak ada siswa kelas X yang mahir pemrograman.',
  ], 'B', 'Ada siswa kelas X yang merupakan anggota klub robotika, dan semua anggota klub robotika mahir pemrograman. Maka pasti ada (sebagian) siswa kelas X yang mahir pemrograman.'),
  q(12, 'logis', 'Hanya peserta yang memiliki surat rekomendasi yang boleh mendaftar beasiswa X.\nSinta mendaftar beasiswa X.\nSimpulan yang tepat tentang Sinta adalah ....', [
    'Sinta memiliki surat rekomendasi.',
    'Sinta pasti lulus beasiswa X.',
    'Sinta tidak memerlukan surat rekomendasi.',
    'Semua pemilik surat rekomendasi pasti mendaftar beasiswa X.',
    'Sinta mungkin tidak memiliki surat rekomendasi.',
  ], 'A', 'Kalimat "Hanya P yang boleh Q" berarti "Jika Q, maka P" (mendaftar -> memiliki surat rekomendasi). Karena Sinta mendaftar, maka Sinta pasti memiliki surat rekomendasi.'),
  q(13, 'logis', 'Jika mesin terlalu panas, maka alarm berbunyi.\nJika alarm berbunyi, maka operator mematikan sakelar utama.\nSaat ini mesin terlalu panas.\nSimpulan yang sah adalah ....', [
    'Operator tidak mematikan sakelar utama.',
    'Alarm berbunyi tetapi mesin sudah dingin.',
    'Sakelar utama dimatikan sebelum alarm berbunyi.',
    'Operator mematikan sakelar utama.',
    'Mesin tetap beroperasi normal tanpa intervensi operator.',
  ], 'D', 'Dengan silogisme (panas -> alarm -> matikan sakelar) dan fakta mesin terlalu panas (Modus Ponens), maka operator mematikan sakelar utama.'),
  q(14, 'logis', 'Tidak ada atlet renang yang takut air.\nSebagian siswa SMA Melati takut air.\nSimpulan yang sah adalah ....', [
    'Semua siswa SMA Melati bukan atlet renang.',
    'Sebagian atlet renang adalah siswa SMA Melati.',
    'Sebagian siswa SMA Melati bukan atlet renang.',
    'Semua yang tidak takut air adalah atlet renang.',
    'Sebagian siswa SMA Melati adalah atlet renang yang takut air.',
  ], 'C', 'Siswa SMA Melati yang takut air tidak mungkin merupakan atlet renang (karena tidak ada atlet renang yang takut air). Jadi sebagian siswa SMA Melati bukan atlet renang.'),
  q(15, 'logis', 'Jika anggaran disetujui atau ada sponsor baru, maka acara pameran tetap dilaksanakan.\nTernyata acara pameran tidak dilaksanakan.\nSimpulan yang sah adalah ....', [
    'Anggaran disetujui tetapi tidak ada sponsor baru.',
    'Anggaran tidak disetujui tetapi ada sponsor baru.',
    'Anggaran tidak disetujui atau tidak ada sponsor baru.',
    'Acara pameran ditunda karena kelebihan sponsor.',
    'Anggaran tidak disetujui dan tidak ada sponsor baru.',
  ], 'E', 'Bentuk logika: (p atau q) -> r. Karena ~r terjadi, maka ~(p atau q) bernilai benar. Menurut Hukum De Morgan, ~(p atau q) ekuivalen dengan (~p DAN ~q).'),

  // B. Penalaran Analitis Lanjutan (16-27)
  q(16, 'analitis', 'Jika C mendapat jadwal piket pada hari Selasa, siapakah yang piket pada hari Jumat?', ['A', 'B', 'C', 'D', 'E'], 'A',
    'Karena D = Rabu dan B tepat sebelum C, jika C = Selasa maka B = Senin. Tersisa Kamis dan Jumat untuk A dan E. Karena E tidak boleh hari Jumat, maka E = Kamis dan A = Jumat.', {
      passageId: 'P2-ANALITIS-1',
    }),
  q(17, 'analitis', 'Jika E mendapat jadwal piket pada hari Senin, siapakah yang piket pada hari Kamis?', ['A', 'B', 'C', 'D', 'E'], 'B',
    'Jika E = Senin dan D = Rabu, maka pasangan berurutan (B, C) hanya dapat menempati (Kamis, Jumat), sedangkan A mengisi Selasa. Susunan lengkap: Senin E, Selasa A, Rabu D, Kamis B, Jumat C. Jadi Kamis = B.', {
      passageId: 'P2-ANALITIS-1',
    }),
  q(18, 'analitis', 'Manakah pernyataan berikut yang PASTI benar untuk semua kemungkinan susunan jadwal yang sah?', [
    'B selalu piket pada hari Senin.',
    'C selalu piket pada hari Jumat.',
    'E selalu piket pada hari Kamis.',
    'A selalu piket tepat sehari setelah E.',
    'B selalu piket tepat sebelum D.',
  ], 'D', 'Hanya ada 2 jadwal sah: (1) B, C, D, E, A dan (2) E, A, D, B, C. Pada kedua jadwal tersebut, A selalu berada tepat sehari setelah E (Jumat setelah Kamis, atau Selasa setelah Senin).', {
    passageId: 'P2-ANALITIS-1',
  }),
  q(19, 'analitis', 'Siapa saja peneliti yang MUNGKIN mendapatkan giliran piket pada hari Senin?', ['A atau B', 'B atau C', 'B atau E', 'D atau E', 'A atau E'], 'C',
    'Dari dua jadwal yang memenuhi seluruh syarat (B-C-D-E-A dan E-A-D-B-C), peneliti yang dapat menempati hari Senin hanyalah B atau E.', {
      passageId: 'P2-ANALITIS-1',
    }),

  q(20, 'analitis', 'Finalis yang meraih peringkat pertama (skor tertinggi) adalah ....', ['F', 'G', 'H', 'I', 'K'], 'E',
    'Dari aturan (1) dan (3) diperoleh rantai K > H > F > G. Karena G tidak boleh peringkat 6 dan I tepat di atas J, maka satu-satunya posisi pasangan (I, J) adalah peringkat 5 dan 6. Urutan tunggal: 1 K, 2 H, 3 F, 4 G, 5 I, 6 J.', {
      passageId: 'P2-ANALITIS-2',
    }),
  q(21, 'analitis', 'Finalis yang berada di peringkat keempat adalah ....', ['F', 'G', 'H', 'I', 'J'], 'B',
    'Berdasarkan urutan tunggal yang memenuhi seluruh syarat (1 K, 2 H, 3 F, 4 G, 5 I, 6 J), peringkat keempat adalah G.', {
      passageId: 'P2-ANALITIS-2',
    }),
  q(22, 'analitis', 'Finalis yang berada di peringkat terakhir (ke-6) adalah ....', ['F', 'G', 'I', 'J', 'K'], 'D',
    'Karena K > H > F > G dan G bukan peringkat 6, maka posisi ke-6 hanya bisa diisi oleh J (dengan I tepat di atasnya di posisi ke-5).', {
      passageId: 'P2-ANALITIS-2',
    }),
  q(23, 'analitis', 'Urutan tiga peringkat teratas dari tertinggi ke terendah adalah ....', [
    'H, K, F',
    'K, F, H',
    'K, H, F',
    'K, H, I',
    'I, J, K',
  ], 'C', 'Tiga peringkat teratas adalah 1 K, 2 H, dan 3 F (urutan K, H, F).', {
    passageId: 'P2-ANALITIS-2',
  }),

  q(24, 'analitis', 'Kandidat yang TIDAK MUNGKIN terpilih masuk ke dalam tim beranggotakan 4 orang adalah ....', ['M', 'N', 'O', 'P', 'Q'], 'A',
    'Aturan (2) dan (4) berarti tepat 1 orang diambil dari {O, P}, sehingga harus dipilih 3 orang dari {M, N, Q, R}. Karena Q dan R berpasangan, keduanya wajib terpilih (2 orang) dan tersisa 1 kursi dari {M, N}. Jika M dipilih, N wajib ikut sehingga melebihi 4 orang. Jadi M tidak mungkin terpilih.', {
      passageId: 'P2-ANALITIS-3',
    }),
  q(25, 'analitis', 'Tiga kandidat yang PASTI masuk ke dalam tim proyek adalah ....', [
    'M, N, dan O',
    'M, Q, dan R',
    'N, O, dan P',
    'N, Q, dan R',
    'O, Q, dan R',
  ], 'D', 'Karena tepat 1 dari {O, P} dipilih dan M tidak mungkin dipilih, maka N, Q, dan R pasti terpilih pada setiap kombinasi tim yang sah.', {
    passageId: 'P2-ANALITIS-3',
  }),
  q(26, 'analitis', 'Jika O tidak terpilih masuk tim, susunan lengkap keempat anggota tim adalah ....', [
    'M, N, P, dan Q',
    'N, P, Q, dan R',
    'N, O, Q, dan R',
    'M, P, Q, dan R',
    'M, N, Q, dan R',
  ], 'B', 'Jika O tidak dipilih, maka aturan (4) mewajibkan P dipilih. Digabungkan dengan tiga anggota pasti (N, Q, R), tim lengkapnya adalah N, P, Q, dan R.', {
    passageId: 'P2-ANALITIS-3',
  }),
  q(27, 'analitis', 'Berapa banyak kombinasi susunan tim berbeda yang memenuhi seluruh aturan?', [
    '1 kombinasi',
    '2 kombinasi',
    '3 kombinasi',
    '4 kombinasi',
    '6 kombinasi',
  ], 'B', 'Hanya ada 2 kombinasi tim yang memenuhi seluruh syarat, yaitu {N, Q, R, O} dan {N, Q, R, P}.', {
    passageId: 'P2-ANALITIS-3',
  }),

  // C. Penalaran Gambar / Spasial Baru (28-35)
  q(28, 'gambar', 'Perhatikan deret bangun berikut. Gambar manakah yang paling tepat melanjutkan pola tersebut?', figOpts('G1'), 'C',
    'Jumlah sisi poligon bertambah 1 tiap langkah (segitiga -> persegi -> segi lima -> segi enam) dan titik hitam di dalam berputar 90 derajat searah jarum jam (atas -> kanan -> bawah -> kiri). Pelengkapnya adalah segi enam dengan titik hitam di sisi kiri (pilihan C).', {
      diagramId: 'P2-G1-PROMPT',
    }),
  q(29, 'gambar', 'Pada matriks 3x3 berikut, kolom ketiga merupakan gabungan (superposisi) garis dari kolom pertama dan kedua. Manakah gambar yang melengkapi tanda tanya?', figOpts('G2'), 'B',
    'Baris 1: garis vertikal + horizontal = tanda tambah (+). Baris 2: diagonal kanan + diagonal kiri = tanda silang (X). Baris 3: bingkai persegi + tanda tambah (+) = persegi terbagi empat kotak (pilihan B).', {
      diagramId: 'P2-G2-PROMPT',
    }),
  q(30, 'gambar', 'Dari lima bangun panah bercabang berikut, manakah yang berbeda dari keempat lainnya?', figOpts('G3'), 'D',
    'Pilihan A, B, C, dan E adalah bangun asimetris yang identik (cabang samping selalu berada di sisi kanan arah panah) dan hanya diputar sudutnya. Pilihan D adalah pencerminan (cabang berada di sisi kiri arah panah).'),
  q(31, 'gambar', 'Perhatikan jaring-jaring kubus bernomor 1 sampai 6 di atas. Kubus manakah yang MUNGKIN dibentuk dari jaring-jaring tersebut?', figOpts('G4'), 'A',
    'Pada jaring-jaring tersebut, pasangan sisi yang saling berhadapan (tidak mungkin bertemu pada satu sudut) adalah (1 dan 4), (2 dan 5), serta (3 dan 6). Pilihan B menampilkan 1-4, C menampilkan 2-5, D menampilkan 3-6, dan E menampilkan 1-4. Hanya pilihan A (menampilkan 1, 2, dan 3) yang sah.', {
      diagramId: 'P2-G4-PROMPT',
    }),
  q(32, 'gambar', 'Perhatikan pasangan analogi gambar pada baris atas. Gambar manakah yang melengkapi analogi baris bawah?', figOpts('G5'), 'E',
    'Aturan transformasinya: bangun dalam keluar menjadi bingkai luar berwarna putih/garis tebal dan bangun luar mengecil masuk ke dalam berwarna hitam penuh (bertukar posisi dan warna isian). Dari segitiga hitam di dalam persegi putih berubah menjadi persegi hitam di dalam segitiga putih (pilihan E).', {
      diagramId: 'P2-G5-PROMPT',
    }),
  q(33, 'gambar', 'Perhatikan pergerakan lingkaran hitam dan kotak silang pada kisi 3x3 berikut. Manakah posisi langkah ke-4?', figOpts('G6'), 'B',
    'Lingkaran hitam bergerak searah jarum jam di sudut kisi: kiri atas -> kanan atas -> kanan bawah -> kiri bawah. Kotak silang bergerak vertikal ke bawah lalu ke atas di kolom tengah: baris 1 -> baris 2 -> baris 3 -> baris 2 (tengah). Hasilnya adalah pilihan B.', {
      diagramId: 'P2-G6-PROMPT',
    }),
  q(34, 'gambar', 'Dari lima bangun terarsir di bawah ini, manakah yang memiliki proporsi luas arsiran berbeda dari keempat lainnya?', figOpts('G7'), 'C',
    'Bangun A (persegi dibagi 2), B (lingkaran dibagi 2), D (persegi dibagi 4 dengan 2 terarsir), dan E (segi enam dibagi 6 dengan 3 terarsir) seluruhnya terarsir tepat 1/2 (50%). Hanya pilihan C (lingkaran dibagi 4 dengan 1 juring terarsir) yang terarsir 1/4 (25%).'),
  q(35, 'gambar', 'Manakah bayangan cermin yang tepat jika gambar di atas dicerminkan terhadap garis cermin vertikal di sebelah kanannya?', figOpts('G8'), 'D',
    'Pencerminan terhadap sumbu vertikal membalik arah kiri-kanan sambil mempertahankan posisi atas-bawah: panah yang menunjuk ke kanan berbalik ke kiri, lingkaran hitam di kiri atas pindah ke kanan atas, dan segitiga di kanan bawah pindah ke kiri bawah (pilihan D).', {
      diagramId: 'P2-G8-PROMPT',
    }),
];
