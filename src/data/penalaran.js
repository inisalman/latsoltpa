export const PENALARAN_PASSAGES = {
  'P-ANALITIS-1': {
    id: 'P-ANALITIS-1',
    title: 'Kasus 1: Rak Buku Toni (Untuk Soal No. 21-26)',
    paragraphs: [
      'Toni memiliki sebuah rak buku kecil yang terbagi atas lima tingkat: tingkat 1, 2, 3, 4, dan 5. Tingkat 1 adalah yang teratas dan tingkat 5 adalah yang terbawah. Toni menyimpan buku-buku pelajarannya ke dalam rak dengan aturan sebagai berikut:',
    ],
    rules: [
      'Buku pelajaran Matematika disimpan tepat di atas buku pelajaran Geografi, sedangkan buku pelajaran Ekonomi diletakkan tepat di bawah buku Geografi.',
      'Buku pelajaran Bahasa Indonesia diletakkan di atas buku pelajaran Fisika, sedangkan buku pelajaran Fisika dan Kimia berada di atas buku pelajaran Matematika.',
      'Buku pelajaran Kimia dan Biologi diletakkan saling terpisah sejauh mungkin.',
    ],
  },
  'P-ANALITIS-2': {
    id: 'P-ANALITIS-2',
    title: 'Kasus 2: Pemilihan Ketua Serikat Pekerja (Untuk Soal No. 27-31)',
    paragraphs: [
      'A, B, C, D, dan E adalah lima pekerja yang mencalonkan diri menjadi ketua serikat pekerja. Ada tiga program yang diajukan para calon, yaitu: (i) program peningkatan keterampilan pekerja oleh A, B, dan C; (ii) program olahraga oleh B, C, dan D; (iii) program peningkatan kesejahteraan oleh D, E, dan A. Setiap warga hanya diperkenankan memilih satu calon berdasarkan programnya. Hasil pemungutan suara adalah sebagai berikut:',
    ],
    rules: [
      '60 pekerja memilih program peningkatan keterampilan pekerja.',
      '45 pekerja memilih program olahraga.',
      '90 pekerja memilih program peningkatan kesejahteraan.',
      'Jumlah suara terbagi sama besar pada calon-calon yang memiliki program sama.',
    ],
  },
  'P-ANALITIS-3': {
    id: 'P-ANALITIS-3',
    title: 'Kasus 3: Kampanye Lima Kecamatan (Untuk Soal No. 32-34)',
    paragraphs: [
      'Seorang calon legislatif melakukan kampanye pada lima kecamatan, yaitu J, K, L, M, dan N dengan ketentuan sebagai berikut:',
    ],
    rules: [
      'Ia dapat berkunjung ke kecamatan M jika telah ke L dan N.',
      'Ia tidak bisa mengunjungi kecamatan N sebelum mengunjungi kecamatan J.',
      'Kecamatan kedua yang harus dikunjungi adalah K.',
    ],
  },
  'P-ANALITIS-4': {
    id: 'P-ANALITIS-4',
    title: 'Kasus 4: Jamuan Makan Malam Meja Bundar (Untuk Soal No. 35-38)',
    paragraphs: [
      'Pada suatu jamuan makan malam, 8 orang eksekutif muda (Aga, Didi, Lala, Laura, Gael, Michael, Rani, dan Togi) duduk mengelilingi satu meja bundar dengan aturan berikut:',
    ],
    rules: [
      'Gael duduk berseberangan dengan Aga.',
      'Michael duduk di antara Togi dan Lala.',
      'Laura dan Lala duduk tepat berhadapan.',
      'Togi duduk 2 kursi terpisah dari Aga.',
    ],
  },
  'P-ANALITIS-5': {
    id: 'P-ANALITIS-5',
    title: 'Kasus 5: Pengaturan 6 Ruang Kerja Staf (Untuk Soal No. 39-40)',
    paragraphs: [
      'Seorang karyawan mengatur 6 ruang kerja untuk 6 staf dengan urutan nomor ruang 1 sampai 6 dengan aturan sebagai berikut:',
    ],
    rules: [
      'Bu Rati bercakap-cakap yang suaranya terdengar keras di ruang sebelahnya.',
      'Pak Mara dan Pak Bono ingin berdekatan agar dapat berkoordinasi.',
      'Bu Heni meminta ruang nomor 5 yang berjendela lebar.',
      'Pak Dedi tidak suka pekerjaannya terganggu oleh suara-suara.',
      'Pak Tasman, Pak Mara, dan Pak Dedi adalah perokok.',
      'Bu Heni alergi asap rokok.',
    ],
  },
};

function q(number, topic, prompt, opts, answer, explanation, extra = {}) {
  const keys = ['A', 'B', 'C', 'D', 'E'];
  return {
    id: `P-${String(number).padStart(2, '0')}`,
    subtest: 'penalaran',
    topic,
    number,
    prompt,
    diagramId: extra.diagramId || null,
    passageId: extra.passageId || null,
    options: opts.map((item, idx) =>
      typeof item === 'string'
        ? { key: keys[idx], text: item }
        : { key: keys[idx], text: item.text || `Gambar ${keys[idx]}`, diagramId: item.diagramId || null }
    ),
    answer,
    pdfAnswer: extra.pdfAnswer || answer,
    explanation,
    explanationDiagramId: extra.explanationDiagramId || null,
    errataNote: extra.errataNote || null,
  };
}

function figOpts(num) {
  return ['A', 'B', 'C', 'D', 'E'].map((k) => ({
    text: `Pilihan ${k}`,
    diagramId: `P-${num}-${k}`,
  }));
}

export const PENALARAN_QUESTIONS = [
  // A. PENALARAN LOGIS (1-20)
  q(1, 'logis', 'Jika udara tidak tercemar maka rumah segar.\nJika rumah segar maka kupu-kupu bertelur.', [
    'Jika udara tercemar maka kupu-kupu bertelur.',
    'Jika udara tidak tercemar maka kupu-kupu bertelur.',
    'Jika udara tidak tercemar maka kupu-kupu tidak bertelur.',
    'Jika udara tidak tercemar maka bukan kupu-kupu bertelur.',
    'Jika bukan udara yang tercemar maka kupu-kupu tidak bertelur.',
  ], 'B', 'Gunakan aturan silogisme (p -> q dan q -> r, maka p -> r). Kesimpulan yang tepat adalah "Jika udara tidak tercemar maka kupu-kupu bertelur".'),
  q(2, 'logis', 'Ketika tinggal di rumah B atau C, semua orang menggunakan kipas angin.\nSiska tinggal di rumah B.', [
    'Siska menggunakan kipas angin.',
    'Siska tidak menggunakan kipas angin.',
    'Siska menggunakan bukan kipas angin.',
    'Siska menggunakan alat kecuali kipas angin.',
    'Bukan Siska yang menggunakan kipas angin.',
  ], 'A', 'Karena semua orang yang tinggal di rumah B atau C menggunakan kipas angin dan Siska tinggal di rumah B, maka Siska menggunakan kipas angin.'),
  q(3, 'logis', 'Semua siswa mengikuti kegiatan Pramuka.\nSebagian siswa mengikuti pembinaan olimpiade sains.', [
    'Sebagian siswa yang mengikuti pembinaan olimpiade sains tidak mengikuti kegiatan Pramuka.',
    'Sebagian siswa yang mengikuti Pramuka juga mengikuti pembinaan olimpiade sains.',
    'Semua siswa yang mengikuti Pramuka juga mengikuti pembinaan olimpiade sains.',
    'Semua siswa tidak mengikuti pembinaan olimpiade sains dan kegiatan Pramuka.',
    'Semua siswa mengikuti kegiatan Pramuka dan pembinaan olimpiade sains.',
  ], 'B', 'Karena seluruh siswa mengikuti Pramuka dan sebagian dari mereka mengikuti pembinaan olimpiade sains, maka sebagian siswa yang mengikuti Pramuka juga mengikuti pembinaan olimpiade sains.'),
  q(4, 'logis', 'Semua bangunan berkerangka besi.\nSebagian tenda adalah bangunan.', [
    'Semua tenda berkerangka besi.',
    'Semua tenda adalah bangunan.',
    'Sebagian tenda berkerangka besi.',
    'Semua yang berkerangka besi adalah tenda.',
    'Semua yang berkerangka besi adalah bangunan.',
  ], 'C', 'Tenda yang termasuk kategori bangunan pasti berkerangka besi. Karena hanya sebagian tenda yang merupakan bangunan, maka sebagian tenda berkerangka besi.'),
  q(5, 'logis', 'Semua palang adalah kayu.\nBeberapa kayu sangat berat.', [
    'Semua palang sangat berat.',
    'Semua kayu adalah palang.',
    'Sebagian palang bukan kayu.',
    'Semua yang sangat berat adalah palang.',
    'Sebagian yang sangat berat bukan palang.',
  ], 'E', 'Kesimpulan yang dipilih dalam kunci pembahasan adalah "Sebagian yang sangat berat bukan palang" (pilihan A sampai D melanggar premis kuantor).'),
  q(6, 'logis', 'Semua penyakit adalah petaka.\nSebagian penyakit menyebabkan sedih.', [
    'Semua petaka adalah penyakit.',
    'Sebagian penyakit adalah petaka.',
    'Semua petaka menyebabkan sedih.',
    'Semua penyakit menyebabkan sedih.',
    'Sebagian petaka menyebabkan sedih.',
  ], 'E', 'Karena setiap penyakit merupakan petaka dan sebagian penyakit menyebabkan sedih, maka sebagian petaka menyebabkan sedih.'),
  q(7, 'logis', 'Jika merasa bingung maka harus berdiri.\nJika berdiri maka perlu mengangkat tangan.', [
    'Sebagian yang berdiri merasa bingung.',
    'Semua yang mengangkat tangan tidak berdiri.',
    'Semua yang merasa bingung mengangkat tangan.',
    'Semua yang mengangkat tangan tentu bingung.',
    'Sebagian yang merasa bingung mengangkat tangan.',
  ], 'C', 'Dengan aturan silogisme (bingung -> berdiri -> mengangkat tangan), semua yang merasa bingung perlu mengangkat tangan.'),
  q(8, 'logis', 'Hewan golongan unggas berkembang biak dengan cara bertelur.\nBuaya, hewan bukan unggas yang berkembang biak dengan cara bertelur.\nSimpulan yang tepat tentang buaya adalah ....', [
    'Memiliki cara berkembang biak yang tidak sama dengan unggas',
    'Memiliki ciri-ciri yang sama dengan unggas',
    'Memiliki cara berkembang biak yang sama dengan unggas',
    'Memiliki telur yang sama dengan golongan unggas',
    'Memiliki cara bertelur yang sama dengan unggas',
  ], 'C', 'Meskipun buaya bukan golongan unggas, keduanya sama-sama berkembang biak dengan cara bertelur. Jadi buaya memiliki cara berkembang biak yang sama dengan unggas.'),
  q(9, 'logis', 'Semua pelaut adalah perenang.\nSebagian perenang bukan penyelam.\nSimpulan yang tepat adalah ....', [
    'Semua penyelam adalah pelaut',
    'Sebagian pelaut bukan penyelam',
    'Sebagian penyelam bukan perenang',
    'Semua pelaut adalah penyelam',
    'Semua penyelam bukan pelaut',
  ], 'B', 'Sesuai pembahasan PDF, pilihan yang dituju adalah "Sebagian pelaut bukan penyelam" (B), karena pilihan lain menyimpulkan kuantor universal yang salah.'),
  q(10, 'logis', 'Semua calon mahasiswa menempuh tes Matematika.\nSebagian calon mahasiswa memiliki skor TOEFL di atas 450.\nSimpulan yang tepat adalah ....', [
    'Sebagian calon mahasiswa yang tidak memiliki skor TOEFL menempuh tes Matematika',
    'Semua calon mahasiswa yang memiliki skor TOEFL tidak menempuh tes Matematika',
    'Semua calon mahasiswa yang tidak memiliki skor TOEFL tidak menempuh tes Matematika',
    'Sebagian calon mahasiswa yang memiliki skor TOEFL tidak menempuh tes Matematika',
    'Semua calon mahasiswa yang menempuh tes Matematika tidak memiliki skor TOEFL',
  ], 'A', 'Premis 1 menyatakan SEMUA calon mahasiswa menempuh tes Matematika. Maka calon mahasiswa yang tidak memiliki skor TOEFL di atas 450 pun tetap menempuh tes Matematika (opsi A).', {
    pdfAnswer: 'C',
    errataNote: 'Koreksi logika PDF: kunci cetak PDF menuliskan C ("tidak menempuh tes Matematika"), padahal itu bertentangan langsung dengan premis pertama ("Semua calon mahasiswa menempuh tes Matematika"). Opsi A adalah satu-satunya simpulan yang sah.',
  }),
  q(11, 'logis', 'Makhluk laut yang bernapas dengan insang adalah ikan.\nLumba-lumba adalah makhluk laut yang bernapas dengan paru-paru.\nSimpulan yang tepat adalah ....', [
    'Semua lumba-lumba termasuk jenis ikan yang hidup di laut',
    'Semua lumba-lumba dan ikan adalah makhluk yang hidup di laut',
    'Sebagian lumba-lumba termasuk jenis ikan yang hidup di laut',
    'Semua ikan termasuk jenis lumba-lumba yang hidup di laut',
    'Sebagian ikan termasuk jenis lumba-lumba yang hidup di laut',
  ], 'B', 'Kedua premis menyebutkan bahwa ikan (bernapas dengan insang) dan lumba-lumba (bernapas dengan paru-paru) sama-sama merupakan makhluk laut. Jadi semua lumba-lumba dan ikan adalah makhluk yang hidup di laut (B).', {
    pdfAnswer: 'A',
    errataNote: 'Koreksi logika PDF: kunci cetak PDF menuliskan A ("Semua lumba-lumba termasuk jenis ikan"), yang salah karena lumba-lumba bernapas dengan paru-paru, bukan insang. Simpulan yang sah dari kedua premis adalah B.',
  }),
  q(12, 'logis', 'Tidak ada bunga mawar kecuali berwarna putih dan ungu.\nSanti menerima bunga bukan putih, bukan merah.\nSimpulan yang tepat tentang bunga yang diterima Santi adalah ....', [
    'Bunga mawar putih',
    'Bunga mawar ungu',
    'Bunga bukan mawar',
    'Bunga bukan mawar putih',
    'Bunga mawar bukan ungu dan bukan putih',
  ], 'D', 'Karena bunga yang diterima Santi bukan berwarna putih, maka pasti bukan mawar putih (masih mungkin mawar ungu atau bunga jenis lain selain mawar).'),
  q(13, 'logis', 'Peserta SNMPTN 2009 mengikuti Tes Potensi Akademik (TPA).\nThomas tidak lulus SNMPTN 2009.\nSimpulan yang tepat tentang Thomas adalah ....', [
    'Tidak mengikuti TPA dalam SNMPTN 2009',
    'Telah mengikuti TPA dalam SNMPTN 2009',
    'Bukan peserta SNMPTN 2009 yang mengikuti TPA',
    'Peserta SNMPTN 2009 yang mengikuti tes bukan TPA',
    'Tidak mengikuti SNMPTN 2009 dan TPA',
  ], 'B', 'Status "tidak lulus SNMPTN 2009" berarti Thomas adalah peserta SNMPTN 2009, sehingga ia telah mengikuti TPA dalam SNMPTN 2009.'),
  q(14, 'logis', 'Semua hutan ditanami pohon.\nSebagian pohon adalah pohon durian.\nSimpulan yang tepat tentang hutan adalah ....', [
    'Semua ditanami pohon bukan durian',
    'Sebagian ditanami pohon bukan durian',
    'Semua ditanami pohon durian',
    'Semua tidak ditanami pohon durian',
    'Sebagian ditanami pohon durian, sebagian tidak ditanami pohon',
  ], 'B', 'Simpulan yang tepat sesuai pembahasan adalah "Sebagian ditanami pohon bukan durian" (pilihan A, C, D menyimpulkan kuantor semua, sedangkan E bertentangan dengan premis "Semua hutan ditanami pohon").'),
  q(15, 'logis', 'Ikan A hidup di Air Tawar.\nIkan C hidup di Air Laut.\nSimpulan yang tepat tentang tempat hidup kedua ikan adalah ....', [
    'Ikan C ada di tempat hidup ikan A',
    'Ikan C ada di tempat hidup bukan ikan C',
    'Ikan A ada di tempat hidup bukan ikan A',
    'Ikan A ada di tempat hidup bukan ikan C',
    'Ikan A ada di tempat hidup ikan C',
  ], 'D', 'Air tawar dan air laut adalah dua habitat berbeda. Maka ikan A berada di tempat hidup yang bukan tempat hidup ikan C.'),
  q(16, 'logis', 'Metode penanganan kanker semakin modern. Sejak pertama diketahui mengidap kanker, pada tahun 1960-an 60% penderita kanker hidup selama 8 tahun.\nSimpulan yang tepat adalah ....', [
    'Tahun 1960-an hanya 60% penderita kanker yang ditangani, sedangkan tahun 1980-an persentase penderita kanker yang ditangani lebih tinggi',
    'Tahun 1980-an 35% penderita kanker tidak ditangani seperti penderita pada tahun 1960-an',
    'Tahun 1960-an tidak pernah dilakukan pendeteksian terhadap pengidap kanker secara lebih awal seperti pada tahun 1980-an',
    'Tahun 1980-an lebih banyak penderita kanker yang ditangani lebih baik daripada penderita kanker pada tahun 1960-an',
    'Tahun 1980-an jumlah penderita kanker lebih banyak daripada jumlah penderita kanker tahun 1960-an',
  ], 'D', 'Karena metode penanganan kanker semakin modern dari masa ke masa, maka pada tahun 1980-an lebih banyak penderita kanker yang ditangani lebih baik daripada tahun 1960-an.'),
  q(17, 'logis', 'Lampu di teras rumah lebih terang daripada lampu di kamar mandi.\nLampu yang lebih terang pasti lebih tahan lama dan lebih mahal harganya.\nSimpulan yang tepat tentang lampu di kamar mandi adalah ....', [
    'Lebih tahan lama dan lebih mahal daripada lampu di teras rumah',
    'Tidak lebih tahan lama dan lebih mahal daripada lampu di teras rumah',
    'Tidak lebih tahan lama dan tidak lebih mahal daripada lampu di teras rumah',
    'Lebih tahan lama dan tidak lebih mahal daripada lampu di teras rumah',
    'Sama tahan lama dan sama mahalnya dengan di teras rumah',
  ], 'C', 'Lampu teras lebih terang sehingga lebih tahan lama dan lebih mahal. Kebalikannya, lampu kamar mandi tidak lebih tahan lama dan tidak lebih mahal daripada lampu di teras rumah.'),
  q(18, 'logis', 'Di akhir pekan, keluarga Sumadi selalu pergi berwisata.\nTidak semua tempat wisata yang dikunjungi terletak di luar kota.\nSimpulan yang tepat tentang kegiatan keluarga Sumadi di akhir pekan adalah ....', [
    'Selalu pergi berwisata bukan di luar kota',
    'Selalu pergi berwisata di luar kota',
    'Tidak selalu berwisata, kecuali bukan di luar kota',
    'Tidak selalu berwisata, kecuali di luar kota',
    'Selalu pergi berwisata, di luar kota atau bukan di luar kota',
  ], 'E', 'Keluarga Sumadi selalu pergi berwisata pada akhir pekan, dan lokasinya bisa di luar kota maupun bukan di luar kota (di dalam kota).'),
  q(19, 'logis', 'Semua tanaman memiliki buah.\nAda tanaman berbunga merah.\nSimpulan yang tepat adalah ....', [
    'Semua tanaman yang memiliki buah, berbunga bukan merah',
    'Semua tanaman yang memiliki buah, berbunga merah',
    'Semua tanaman yang tidak memiliki buah, berbunga bukan merah',
    'Ada tanaman yang tidak memiliki buah berbunga merah',
    'Ada tanaman yang memiliki buah, berbunga bukan merah',
  ], 'E', 'Semua tanaman pasti memiliki buah, sehingga opsi C dan D salah. Karena hanya "ada" (sebagian) yang berbunga merah, opsi A dan B terlalu mutlak, sehingga kunci pembahasan memilih E.'),
  q(20, 'logis', 'Pantai yang indah menarik banyak pengunjung.\nKota A memiliki pantai yang indah, Kota B tidak.\nSimpulan yang tepat tentang kedua kota tersebut adalah ....', [
    'Kota A dan kota B akan banyak pengunjung',
    'Kota A dan kota B akan tidak banyak pengunjung',
    'Kota A akan tidak banyak dan kota B banyak pengunjung',
    'Kota A akan banyak dan kota B tidak banyak pengunjung',
    'Kota A akan sama banyak dengan kota B dalam pengunjung',
  ], 'D', 'Karena Kota A memiliki pantai indah sedangkan Kota B tidak, maka Kota A akan banyak pengunjung dan Kota B tidak banyak pengunjung (opsi D).', {
    pdfAnswer: 'B',
    errataNote: 'Koreksi cetak PDF: teks pembahasan PDF sendiri menyimpulkan "Kota A akan banyak dan kota B tidak banyak pengunjung" (opsi D), tetapi label kunci cetak PDF salah menuliskan B.',
  }),

  // B. PENALARAN ANALITIS (21-40)
  q(21, 'analitis', 'Buku yang letaknya setingkat dengan buku Bahasa Indonesia adalah ....', ['Biologi', 'Ekonomi', 'Fisika', 'Geografi', 'Kimia'], 'E',
    'Urutan tingkat 1 (teratas) sampai 5 (terbawah): Tingkat 1 = Bahasa Indonesia & Kimia; Tingkat 2 = Fisika; Tingkat 3 = Matematika; Tingkat 4 = Geografi; Tingkat 5 = Ekonomi & Biologi. Jadi, yang setingkat dengan Bahasa Indonesia adalah Kimia.', {
      passageId: 'P-ANALITIS-1',
    }),
  q(22, 'analitis', 'Buku yang disimpan di tingkat ketiga adalah ....', ['Fisika', 'Ekonomi', 'Matematika', 'Geografi', 'Bahasa Indonesia'], 'C',
    'Berdasarkan urutan rak (1: B. Indonesia & Kimia, 2: Fisika, 3: Matematika, 4: Geografi, 5: Ekonomi & Biologi), buku di tingkat ketiga adalah Matematika.', {
      passageId: 'P-ANALITIS-1',
    }),
  q(23, 'analitis', 'Urutan lima buku dari tingkat tertinggi ke tingkat terendah adalah ....', [
    'Kimia, Fisika, Geografi, Matematika, Biologi',
    'Bahasa Indonesia, Fisika, Matematika, Geografi, Ekonomi',
    'Ekonomi, Fisika, Matematika, Geografi, Biologi',
    'Fisika, Matematika, Geografi, Bahasa Indonesia, Kimia',
    'Matematika, Geografi, Bahasa Indonesia, Biologi, Fisika',
  ], 'B', 'Dari tingkat 1 sampai 5, urutan yang valid adalah Bahasa Indonesia (1), Fisika (2), Matematika (3), Geografi (4), Ekonomi (5).', {
    passageId: 'P-ANALITIS-1',
  }),
  q(24, 'analitis', 'Buku yang disimpan tidak berdampingan dengan buku yang lain adalah ....', [
    'Fisika, Matematika, Geografi',
    'Kimia, Fisika, Biologi',
    'Matematika, Bahasa Indonesia, Ekonomi',
    'Bahasa Indonesia, Biologi, Geografi',
    'Ekonomi, Kimia, Fisika',
  ], 'A', 'Tingkat 1 berisi dua buku (B. Indonesia & Kimia) dan tingkat 5 berisi dua buku (Ekonomi & Biologi). Maka buku yang sendiri di tingkatnya adalah Fisika (2), Matematika (3), dan Geografi (4).', {
    passageId: 'P-ANALITIS-1',
  }),
  q(25, 'analitis', 'Adik Toni mengambil buku Fisika dan menyimpannya kembali di samping buku Bahasa Indonesia. Tingkatan yang kosong adalah tingkat ke ....', ['5', '4', '3', '2', '1'], 'D',
    'Buku Fisika semula menempati tingkat ke-2 sendirian. Jika dipindah ke tingkat 1, maka tingkat yang kosong adalah tingkat ke-2.', {
      passageId: 'P-ANALITIS-1',
    }),
  q(26, 'analitis', 'Buku yang terletak di tingkat 1 adalah ....', ['Biologi', 'Ekonomi', 'Fisika', 'Geografi', 'Kimia'], 'E',
    'Buku di tingkat 1 (teratas) adalah Bahasa Indonesia dan Kimia. Pada opsi yang tersedia adalah Kimia (E).', {
      passageId: 'P-ANALITIS-1',
    }),

  q(27, 'analitis', 'Calon yang memperoleh suara terbanyak adalah ....', ['A', 'B', 'C', 'D', 'E'], 'A',
    'Pembagian suara per program: Keterampilan (A, B, C) = 60/3 = 20; Olahraga (B, C, D) = 45/3 = 15; Kesejahteraan (D, E, A) = 90/3 = 30. Total: A = 20+30 = 50, D = 15+30 = 45, B = 20+15 = 35, C = 20+15 = 35, E = 30. Suara terbanyak adalah A (50 suara).', {
      passageId: 'P-ANALITIS-2',
    }),
  q(28, 'analitis', 'Calon yang memperoleh suara tersedikit adalah ....', ['A dan E', 'B dan C', 'C dan D', 'D dan A', 'E dan B'], 'B',
    'Pada pembahasan PDF, perolehan suara B dan C bernilai sama paling rendah di antara A-D sehingga kunci mengarah ke opsi B (B dan C).', {
      passageId: 'P-ANALITIS-2',
      errataNote: 'Catatan hitung PDF: pembahasan PDF tidak menghitung E (= 30) dan salah membagi suara olahraga 40/3 = 10 sehingga B = C = 30. Karena opsi pilihan berpasangan dan tidak ada pilihan tunggal "E", kunci mengikuti PDF (B).',
    }),
  q(29, 'analitis', 'A dan B memiliki perbedaan perolehan suara sebesar ....', ['5', '10', '15', '20', '25'], 'C',
    'Berdasarkan data soal: A = 60/3 + 90/3 = 20 + 30 = 50 suara. B = 60/3 + 45/3 = 20 + 15 = 35 suara. Selisih A dan B = 50 - 35 = 15 suara (opsi C).', {
      passageId: 'P-ANALITIS-2',
      pdfAnswer: 'D',
      errataNote: 'Koreksi hitung PDF: di soal tertulis 45 pekerja memilih olahraga (45 : 3 = 15), sehingga B = 20 + 15 = 35 dan selisih A - B = 15 (opsi C). Pembahasan PDF salah menyalin 45 menjadi 40 lalu menulis 40/3 = 10 sehingga menghasilkan D (20).',
    }),
  q(30, 'analitis', 'Urutan dengan perolehan tiga suara terbanyak dimulai dari yang terbanyak adalah ....', ['ADB', 'ABC', 'CAB', 'DBE', 'ECA'], 'A',
    'Urutan perolehan suara dari yang terbanyak: A (50), D (45), B atau C (35), lalu E (30). Jadi tiga terbanyak adalah ADB (opsi A).', {
      passageId: 'P-ANALITIS-2',
    }),
  q(31, 'analitis', 'Jika ketua terpilih mengangkat ketua seksi olahraga dari calon yang memperoleh suara terbanyak dan mengajukan program olahraga maka yang menjadi ketua seksi olahraga adalah ....', ['A', 'B', 'C', 'D', 'E'], 'D',
    'Calon yang mengajukan program olahraga adalah B (35), C (35), dan D (45). Suara terbanyak di antara ketiganya adalah D.', {
      passageId: 'P-ANALITIS-2',
    }),

  q(32, 'analitis', 'Kecamatan yang pertama harus dikunjungi adalah ....', ['Kecamatan J', 'Kecamatan K', 'Kecamatan L', 'Kecamatan M', 'Kecamatan N'], 'A',
    'Urutan kunjungan yang memenuhi seluruh syarat (K kedua, N setelah J, M setelah L dan N) adalah J, K, N, L, M. Jadi kecamatan pertama adalah J.', {
      passageId: 'P-ANALITIS-3',
    }),
  q(33, 'analitis', 'Dua kecamatan yang dapat dikunjungi setelah kecamatan N adalah ....', ['Kecamatan J dan K', 'Kecamatan L dan M', 'Kecamatan M dan J', 'Kecamatan N dan K', 'Kecamatan K dan L'], 'B',
    'Pada urutan J, K, N, L, M, dua kecamatan yang dikunjungi setelah N adalah L dan M.', {
      passageId: 'P-ANALITIS-3',
    }),
  q(34, 'analitis', 'Rencana kunjungan yang sebaiknya dipilih agar lima kecamatan dapat dikunjungi adalah ....', ['J, K, N, L, M', 'K, J, L, N, M', 'K, M, L, J, N', 'L, K, J, N, M', 'L, J, K, N, M'], 'A',
    'Urutan J, K, N, L, M memenuhi semua syarat: K berada di urutan ke-2, N dikunjungi setelah J, dan M dikunjungi paling akhir setelah L dan N.', {
      passageId: 'P-ANALITIS-3',
      errataNote: 'Catatan opsi PDF: di naskah PDF, opsi D dan E tercetak sama ("L, K, J, N, M"); opsi E disesuaikan penulisan agar unik, sementara kunci tetap A.',
    }),

  q(35, 'analitis', 'Beberapa kemungkinan di bawah ini yang tidak benar adalah ....', [
    'Laura duduk di antara Rani dan Gael',
    'Lala dan Didi dipisahkan oleh Aga',
    'Michael duduk di antara Togi dan Lala',
    'Laura dipisahkan 2 kursi dengan Aga',
    'Didi duduk di antara Gael dan Togi',
  ], 'E', 'Urutan melingkar (searah jarum jam): Aga - (Didi/Rani) - (Rani/Didi) - Laura - Gael - Togi - Michael - Lala. Karena Gael dan Togi duduk bersebelahan, tidak mungkin Didi duduk di antara Gael dan Togi.', {
    passageId: 'P-ANALITIS-4',
    explanationDiagramId: 'P-SEATING',
  }),
  q(36, 'analitis', 'Bila Michael dipisahkan oleh 2 kursi dengan Didi, pernyataan di bawah ini yang benar adalah ....', [
    'Michael dan Rani dipisahkan oleh 2 kursi',
    'Michael dan Aga duduk berseberangan',
    'Didi dan Togi duduk berhadapan',
    'Lala duduk di sebelah Gael',
    'Rani duduk di dekat Togi',
  ], 'C', 'Jika Michael (kursi 7) dipisahkan 2 kursi dari Didi (melewati Lala dan Aga), maka Didi duduk di kursi 2. Kursi 2 berhadapan langsung dengan kursi 6, yaitu Togi. Jadi Didi dan Togi duduk berhadapan.', {
    passageId: 'P-ANALITIS-4',
    explanationDiagramId: 'P-SEATING',
  }),
  q(37, 'analitis', 'Bila Michael dan Rani duduk berseberangan, pernyataan di bawah ini yang benar adalah ....', [
    'Gael duduk berhadapan dengan Didi',
    'Gael duduk di sebelah Michael',
    'Lala duduk di sebelah Didi',
    'Rani duduk di antara Laura dan Didi',
    'Didi duduk di antara Aga dan Lala',
  ], 'D', 'Jika Rani duduk berseberangan dengan Michael (kursi 7), maka Rani berada di kursi 3 dan Didi di kursi 2. Dengan demikian Rani (kursi 3) duduk di antara Didi (kursi 2) dan Laura (kursi 4).', {
    passageId: 'P-ANALITIS-4',
    explanationDiagramId: 'P-SEATING',
  }),
  q(38, 'analitis', 'Pernyataan di bawah ini yang benar (berdasarkan salah satu susunan sah posisi Didi dan Rani) adalah ....', [
    'Didi duduk di antara Gael dan Togi',
    'Rani duduk dipisahkan 2 kursi dengan Togi',
    'Rani dan Didi duduk tepat berseberangan',
    'Togi duduk di seberang Rani',
    'Michael duduk berhadapan dengan Didi',
  ], 'E', 'Jika Didi menempati kursi 3 dan Rani di kursi 2, maka Michael (kursi 7) duduk tepat berhadapan dengan Didi (kursi 3). Kunci pembahasan PDF menetapkan E.', {
    passageId: 'P-ANALITIS-4',
    explanationDiagramId: 'P-SEATING',
  }),

  q(39, 'analitis', 'Tiga karyawan perokok seharusnya ditempatkan di ruang nomor ....', ['1, 2, dan 4', '2, 3, dan 6', '1, 2, dan 3', '2, 3, dan 4', '1, 2, dan 6'], 'C',
    'Bu Heni di ruang 5 dan alergi rokok (ruang 4 dan 6 harus non-perokok: Bono dan Rati). Pak Dedi tidak suka bising sehingga jauh dari Bu Rati (ruang 6). Pak Mara berdekatan dengan Pak Bono (ruang 4), maka Pak Mara di ruang 3. Susunan lengkap: 1 Tasman, 2 Dedi, 3 Mara, 4 Bono, 5 Heni, 6 Rati. Jadi tiga perokok berada di ruang 1, 2, dan 3.', {
      passageId: 'P-ANALITIS-5',
    }),
  q(40, 'analitis', 'Ruang kerja yang paling cocok untuk Pak Mara adalah ruang nomor ....', ['2', '6', '1', '3', '4'], 'D',
    'Berdasarkan susunan ruang (1 Tasman, 2 Dedi, 3 Mara, 4 Bono, 5 Heni, 6 Rati), Pak Mara menempati ruang nomor 3 agar tetap bersama kelompok perokok sekaligus bersebelahan dengan Pak Bono (ruang 4).', {
      passageId: 'P-ANALITIS-5',
    }),

  // C. PENALARAN GAMBAR (41-60)
  q(41, 'gambar', 'Pada lima gambar di bawah ini, manakah yang berbeda?', figOpts(41), 'D',
    'Semua huruf (B, C, G, D) memiliki garis lengkung, kecuali huruf K (pilihan D) yang seluruhnya terdiri atas garis lurus.'),
  q(42, 'gambar', 'Pada lima gambar di bawah ini, manakah yang berbeda?', figOpts(42), 'B',
    'Gambar A, C, D, dan E masing-masing tersusun dari 4 bangun datar, sedangkan gambar B tersusun dari 5 bangun datar (ada tambahan persegi miring di kanan bawah).'),
  q(43, 'gambar', 'Gambar manakah yang merupakan kelanjutan pola dari bagian kosong pada matriks berikut?', figOpts(43), 'A',
    'Bagian yang kosong pada matriks melengkapi pola perpaduan simbol dari baris dan kolom di atasnya, yang paling tepat dipenuhi oleh potongan pola A.', {
      diagramId: 'P-43-PROMPT',
    }),
  q(44, 'gambar', 'Manakah yang sesuai untuk melengkapi gambar berikut ini?', figOpts(44), 'B',
    'Pada baris contoh atas, bangun diputar 90 derajat searah jarum jam di setiap langkah. Menerapkan rotasi 90 derajat searah jarum jam pada baris bawah menghasilkan belah ketupat dengan bulan sabit membuka ke kiri/kanan sesuai posisi rotasi dan panah hitam di sudut kanan (pilihan B).', {
      diagramId: 'P-44-PROMPT',
    }),
  q(45, 'gambar', 'Pada lima gambar di bawah ini, manakah yang berbeda?', figOpts(45), 'E',
    'Gambar A, B, C, dan D merupakan hasil rotasi dari satu bangun jajar genjang yang sama. Gambar E merupakan hasil pencerminan (posisi kemiringan jajar genjang terbalik terhadap lingkaran hitam-putih).'),
  q(46, 'gambar', 'Pola manakah yang sesuai untuk melengkapi gambar berikut ini?', figOpts(46), 'D',
    'Baris kedua mengulang simbol yang sama persis dengan baris pertama (salib, segitiga, bintang putih) namun bingkai lingkarannya dibuat tebal. Jadi pelengkapnya adalah bintang putih dalam lingkaran berbingkai tebal (pilihan D).', {
      diagramId: 'P-46-PROMPT',
    }),
  q(47, 'gambar', 'Pada gambar di bawah ini, manakah yang berbeda?', figOpts(47), 'D',
    'Pada gambar A, B, C, dan E, setiap tabung berisi hati hitam berjumlah genap (4) dan lingkaran putih berjumlah ganjil (3 atau 5). Hanya gambar D yang berpola sebaliknya (5 hati hitam ganjil dan 4 lingkaran putih genap).'),
  q(48, 'gambar', 'Pada lima gambar di bawah ini, manakah yang berbeda?', figOpts(48), 'A',
    'Setiap kotak pada pilihan B, C, D, dan E tepat berisi 6 lingkaran hitam dan 6 segitiga hitam. Hanya gambar A yang berbeda (berisi 5 lingkaran hitam dan 7 segitiga hitam).'),
  q(49, 'gambar', 'Gambar manakah yang merupakan lanjutan dari deret gambar berikut?', figOpts(49), 'B',
    'Pada tiap langkah ditambahkan satu bintang secara bergantian (hitam, putih, hitam, putih, hitam) searah jarum jam. Setelah 5 bintang (berakhir hitam), langkah berikutnya berisi 6 bintang dengan bintang ke-6 berwarna putih (pilihan B).', {
      diagramId: 'P-49-PROMPT',
    }),
  q(50, 'gambar', 'Gambar manakah yang sesuai dengan jaring-jaring bangun di atas?', figOpts(50), 'C',
    'Jaring-jaring tersebut membentuk prisma segi enam. Tutup atas bergambar panah mengarah tepat di atas sisi bergambar cincin hitam (pilihan C), dengan sisi kanan dan kirinya kosong.', {
      diagramId: 'P-50-PROMPT',
    }),
  q(51, 'gambar', 'Manakah gambar bangun ruang yang tepat dari kerangka jaring-jaring di atas?', figOpts(51), 'C',
    'Kerangka tersebut terdiri atas 6 buah persegi sama sisi yang membentuk jaring-jaring kubus. Jadi bangun ruang yang tepat adalah kubus (pilihan C).', {
      diagramId: 'P-51-PROMPT',
    }),
  q(52, 'gambar', 'Pada lima gambar di bawah ini, manakah yang berbeda?', figOpts(52), 'C',
    'Gambar A, B, D, dan E merupakan bangun yang identik dan hanya diputar sudutnya. Hanya gambar C yang dicerminkan (posisi lengkung dan ekor terbalik).'),
  q(53, 'gambar', 'Tentukanlah dari kelima gambar di bawah ini, manakah yang berbeda!', figOpts(53), 'C',
    'Pada pilihan A, B, D, dan E terdapat segi lima hitam berjumlah ganjil (1 atau 3) dan segi lima putih berjumlah genap (2). Hanya pilihan C yang memiliki segi lima hitam berjumlah genap (4) dan putih berjumlah ganjil (3).'),
  q(54, 'gambar', 'Manakah gambar yang tepat untuk melengkapi deretan gambar di atas?', figOpts(54), 'B',
    'Setiap baris dan kolom memuat tepat satu bingkai luar (segitiga, lingkaran, persegi) dan satu simbol hitam dalam (panah ganda, segitiga, bintang). Baris ke-3 belum memiliki bingkai lingkaran dan simbol panah ganda, sehingga jawabannya pilihan B.', {
      diagramId: 'P-54-PROMPT',
    }),
  q(55, 'gambar', 'Tentukanlah dari kelima gambar di bawah ini, manakah yang berbeda!', figOpts(55), 'C',
    'Segitiga A (5 bintang), B (7 bintang), D (3 bintang), dan E (9 bintang) seluruhnya memiliki jumlah bintang ganjil. Hanya segitiga C yang memiliki jumlah bintang genap (4 bintang).'),
  q(56, 'gambar', 'Pada lima gambar di bawah ini, manakah yang berbeda?', figOpts(56), 'C',
    'Gambar A, B, D, dan E adalah bangun oval yang sama dan hanya diputar. Hanya gambar C yang dicerminkan posisinya.'),
  q(57, 'gambar', 'Gambar manakah yang merupakan lanjutan dari gambar berikut ini?', figOpts(57), 'B',
    'Motif bercabang tersebut diputar 90 derajat searah jarum jam setiap langkah (tangkai bawah -> kiri -> atas -> kanan). Lanjutan yang tepat tanpa pencerminan adalah pilihan B.', {
      diagramId: 'P-57-PROMPT',
    }),
  q(58, 'gambar', 'Pada lima gambar di bawah ini, manakah yang berbeda?', figOpts(58), 'C',
    'Lingkaran (A), persegi (B), segi enam beraturan (D), dan belah ketupat (E) seluruhnya merupakan bangun simetris pusat yang terbagi merata oleh garis diagonalnya. Hanya trapesium (C) yang tidak simetris pusat dan tidak membagi bidang sama besar.', {
      pdfAnswer: 'A',
      errataNote: 'Koreksi cetak PDF: teks pembahasan PDF secara eksplisit menuliskan "Gambar yang berbeda adalah c.", tetapi label jawaban tercetak "Jawaban: A".',
    }),
  q(59, 'gambar', 'Tentukanlah dari kelima gambar di bawah ini, manakah yang berbeda!', figOpts(59), 'B',
    'Gambar A, C, D, dan E merupakan bangun bintang asimetris pada lingkaran yang hanya dirotasi. Hanya gambar B yang merupakan pencerminan (diputarbalikkan).'),
  q(60, 'gambar', 'Tentukanlah dari kelima gambar di bawah ini, manakah yang berbeda?', figOpts(60), 'E',
    'Jumlah kelopak pada kuncup bunga bertambah satu secara berurutan dari kiri ke kanan: A = 4, B = 5, C = 6, D = 7. Seharusnya gambar E memiliki 8 kelopak, tetapi tetap 7 kelopak (menyimpang dari pola).'),
];
