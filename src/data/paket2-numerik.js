function frac(num, den) {
  const plain = (s) => String(s).replace(/<[^>]+>/g, '');
  return `<span class="math-frac" aria-label="${plain(num)} per ${plain(den)}"><span class="math-num">${num}</span><span class="math-den">${den}</span></span>`;
}

function sqrt(expr) {
  return `<span class="math-sqrt"><span class="math-rad">&radic;</span><span class="math-radicand">${expr}</span></span>`;
}

function pqTable(pHtml, qHtml) {
  return `<div class="table-scroll"><table class="data-table pq-table" aria-label="Perbandingan nilai P dan Q"><thead><tr><th>Kolom P</th><th>Kolom Q</th></tr></thead><tbody><tr><td>${pHtml}</td><td>${qHtml}</td></tr></tbody></table></div>`;
}

function dsStatements(s1, s2) {
  return `<ol class="ds-list"><li>${s1}</li><li>${s2}</li></ol>`;
}

const PQ_OPTIONS = [
  'P > Q',
  'P < Q',
  'P = Q',
  'Hubungan P dan Q tidak dapat ditentukan',
  'Nilai P dan Q tidak terdefinisi',
];

const DS_OPTIONS = [
  'Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.',
  'Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.',
  'DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.',
  'Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.',
  'Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.',
];

const SCHOLARSHIP_TABLE = `
<div class="table-scroll">
  <table class="data-table" aria-label="Data pelamar dan kelulusan beasiswa riset di 5 wilayah">
    <thead>
      <tr><th>Wilayah</th><th>Pelamar</th><th>Lulus Administrasi</th><th>Lulus Akhir</th></tr>
    </thead>
    <tbody>
      <tr><td>Sumatera</td><td>400</td><td>260</td><td>65</td></tr>
      <tr><td>Jawa</td><td>900</td><td>540</td><td>135</td></tr>
      <tr><td>Kalimantan</td><td>250</td><td>175</td><td>35</td></tr>
      <tr><td>Sulawesi</td><td>300</td><td>180</td><td>54</td></tr>
      <tr><td>Bali &amp; Nusra</td><td>150</td><td>95</td><td>21</td></tr>
    </tbody>
  </table>
</div>
`;

function q(number, topic, prompt, opts, answer, explanation, extra = {}) {
  const keys = ['A', 'B', 'C', 'D', 'E'];
  return {
    id: `P2-N-${String(number).padStart(2, '0')}`,
    pack: 'paket-2',
    subtest: 'numerik',
    topic,
    number,
    prompt,
    promptHtml: extra.promptHtml || null,
    diagramId: extra.diagramId || null,
    options: opts.map((text, idx) => ({ key: keys[idx], text })),
    answer,
    pdfAnswer: answer,
    explanation,
    errataNote: null,
  };
}

export const PAKET2_NUMERIK_QUESTIONS = [
  // A. Deret Lanjutan (1-10)
  q(1, 'deret', '3   5   9   17   33   ....', ['49', '65', '67', '75', '99'], 'B',
    'Selisih antar suku berlipat dua: +2, +4, +8, +16, maka selisih berikutnya +32. Jadi 33 + 32 = 65.'),
  q(2, 'deret', '4   1   9   2   19   3   ....', ['35', '37', '39', '41', '43'], 'C',
    'Terdapat 2 larik: larik ganjil berpola (2n + 1): 4 -> 9 -> 19 -> 39, sedangkan larik genap bertambah 1: 1, 2, 3. Jadi suku ke-7 adalah 39.'),
  q(3, 'deret', '2   6   12   20   30   42   ....', ['48', '52', '54', '56', '60'], 'D',
    'Pola perkalian dua bilangan berurutan n(n + 1): 1x2=2, 2x3=6, 3x4=12, 4x5=20, 5x6=30, 6x7=42, maka berikutnya 7x8 = 56.'),
  q(4, 'deret', '100   96   88   76   60   ....', ['40', '42', '44', '48', '50'], 'A',
    'Pola pengurangan kelipatan 4: -4, -8, -12, -16, berikutnya -20. Jadi 60 - 20 = 40.'),
  q(5, 'deret', '2   3   5   7   11   13   17   ....', ['18', '19', '20', '21', '23'], 'B',
    'Barisan tersebut merupakan urutan bilangan prima berurutan. Bilangan prima setelah 17 adalah 19.'),
  q(6, 'deret', '1   4   9   16   25   36   ....', ['42', '45', '47', '48', '49'], 'E',
    'Barisan bilangan kuadrat sempurna: 1², 2², 3², 4², 5², 6², maka berikutnya 7² = 49.'),
  q(7, 'deret', '5   10   8   16   14   28   26   ....', ['24', '48', '50', '52', '54'], 'D',
    'Pola bergantian x2 lalu -2: 5x2=10, 10-2=8, 8x2=16, 16-2=14, 14x2=28, 28-2=26, maka berikutnya 26x2 = 52.'),
  q(8, 'deret', '720   120   24   6   2   ....', ['1', '0', '2', '0,5', '4'], 'A',
    'Pola pembagian menurun: :6, :5, :4, :3, maka berikutnya :2. Jadi 2 : 2 = 1.'),
  q(9, 'deret', '2   5   11   23   47   ....', ['93', '95', '96', '97', '99'], 'B',
    'Setiap suku diperoleh dari (2 x suku sebelumnya) + 1. Jadi (2 x 47) + 1 = 95.'),
  q(10, 'deret', '1   2   6   24   120   ....', ['240', '360', '480', '600', '720'], 'E',
    'Barisan faktorial (x2, x3, x4, x5, x6): 120 x 6 = 720.'),

  // B. Perbandingan Kuantitatif P vs Q (11-25)
  q(11, 'kuantitatif-pq', 'Bandingkan nilai P dan Q berikut:', PQ_OPTIONS, 'B',
    'Gunakan identitas selisih kuadrat: P = 123 x 125 = (124 - 1)(124 + 1) = 124² - 1. Karena Q = 124², maka P < Q.', {
      promptHtml: `<p>Bandingkan nilai P dan Q berikut:</p>${pqTable('123 &times; 125', '124<sup>2</sup>')}`,
    }),
  q(12, 'kuantitatif-pq', 'Bandingkan nilai P dan Q berikut:', PQ_OPTIONS, 'C',
    'P = 35% x 80 = (35 x 80) / 100 = 28. Q = 80% x 35 = (80 x 35) / 100 = 28. Maka P = Q.', {
      promptHtml: `<p>Bandingkan nilai P dan Q berikut:</p>${pqTable('35% dari 80', '80% dari 35')}`,
    }),
  q(13, 'kuantitatif-pq', 'Diketahui x > 1. Bandingkan nilai P dan Q berikut:', PQ_OPTIONS, 'B',
    'Karena x > 1, mengalikan kedua ruas x > 1 dengan x² (> 0) menghasilkan x³ > x². Jadi P < Q.', {
      promptHtml: `<p>Diketahui <strong>x &gt; 1</strong>. Bandingkan nilai P dan Q berikut:</p>${pqTable('x<sup>2</sup>', 'x<sup>3</sup>')}`,
    }),
  q(14, 'kuantitatif-pq', 'Diketahui 0 < x < 1. Bandingkan nilai P dan Q berikut:', PQ_OPTIONS, 'B',
    'Untuk pecahan positif antara 0 dan 1 (misal x = 1/4), x² = 1/16 sedangkan akar(x) = 1/2. Jadi selalu berlaku x² < akar(x), maka P < Q.', {
      promptHtml: `<p>Diketahui <strong>0 &lt; x &lt; 1</strong>. Bandingkan nilai P dan Q berikut:</p>${pqTable('x<sup>2</sup>', sqrt('x'))}`,
    }),
  q(15, 'kuantitatif-pq', 'Diketahui a + b = 10 dan a - b = 4. Bandingkan nilai P dan Q:', PQ_OPTIONS, 'A',
    'Jumlahkan kedua persamaan: 2a = 14 => a = 7, sehingga b = 3. Maka P = a x b = 21, sedangkan Q = 20. Jadi P > Q.', {
      promptHtml: `<p>Diketahui <strong>a + b = 10</strong> dan <strong>a - b = 4</strong>. Bandingkan nilai P dan Q:</p>${pqTable('a &times; b', '20')}`,
    }),
  q(16, 'kuantitatif-pq', 'Diketahui x adalah bilangan real dengan x² = 16. Bandingkan nilai P dan Q:', PQ_OPTIONS, 'D',
    'Persamaan x² = 16 memiliki dua solusi: x = 4 (menyebabkan P = Q) atau x = -4 (menyebabkan P < Q). Jadi hubungan P dan Q tidak dapat ditentukan.', {
      promptHtml: `<p>Diketahui x adalah bilangan real dengan <strong>x<sup>2</sup> = 16</strong>. Bandingkan nilai P dan Q:</p>${pqTable('x', '4')}`,
    }),
  q(17, 'kuantitatif-pq', 'Bandingkan nilai P dan Q berikut:', PQ_OPTIONS, 'A',
    'P = 7/12 + 5/8 = 14/24 + 15/24 = 29/24 = 1,2083... sedangkan Q = 1,2 = 28,8/24. Jadi P > Q.', {
      promptHtml: `<p>Bandingkan nilai P dan Q berikut:</p>${pqTable(`${frac('7', '12')} + ${frac('5', '8')}`, '1,2')}`,
    }),
  q(18, 'kuantitatif-pq', 'Suatu persegi memiliki keliling 36 cm. Bandingkan nilai P dan Q:', PQ_OPTIONS, 'A',
    'Sisi persegi = 36 : 4 = 9 cm. Luas persegi P = 9 x 9 = 81 cm², sedangkan Q = 80 cm². Jadi P > Q.', {
      promptHtml: `<p>Suatu persegi memiliki keliling <strong>36 cm</strong>. Bandingkan nilai P dan Q:</p>${pqTable('Luas persegi (cm<sup>2</sup>)', '80')}`,
    }),
  q(19, 'kuantitatif-pq', 'Bandingkan nilai P dan Q berikut:', PQ_OPTIONS, 'B',
    'P = (-2)⁵ = -32 (pangkat ganjil bernilai negatif), sedangkan Q = (-2)⁴ = 16 (pangkat genap bernilai positif). Jadi P < Q.', {
      promptHtml: `<p>Bandingkan nilai P dan Q berikut:</p>${pqTable('(-2)<sup>5</sup>', '(-2)<sup>4</sup>')}`,
    }),
  q(20, 'kuantitatif-pq', 'Sebuah jaket seharga Rp200.000 dijual dengan dua skema diskon. Bandingkan P dan Q:', PQ_OPTIONS, 'A',
    'Diskon bertingkat 20% lalu 10%: P = 200.000 x 0,8 x 0,9 = Rp144.000. Diskon tunggal 30%: Q = 200.000 x 0,7 = Rp140.000. Jadi P > Q.', {
      promptHtml: `<p>Sebuah jaket seharga <strong>Rp200.000</strong> dijual dengan dua skema diskon. Bandingkan harga akhir P dan Q:</p>${pqTable('Harga setelah diskon 20% lalu 10%', 'Harga setelah diskon tunggal 30%')}`,
    }),
  q(21, 'kuantitatif-pq', 'Diketahui 3x - 2y = 12. Bandingkan nilai P dan Q berikut:', PQ_OPTIONS, 'C',
    'P = 6x - 4y = 2(3x - 2y) = 2 x 12 = 24. Karena Q = 24, maka P = Q.', {
      promptHtml: `<p>Diketahui <strong>3x - 2y = 12</strong>. Bandingkan nilai P dan Q:</p>${pqTable('6x - 4y', '24')}`,
    }),
  q(22, 'kuantitatif-pq', 'Rata-rata 4 bilangan adalah 15. Setelah ditambah satu bilangan kelima, rata-ratanya menjadi 17. Bandingkan P dan Q:', PQ_OPTIONS, 'A',
    'Jumlah 4 bilangan awal = 4 x 15 = 60. Jumlah 5 bilangan = 5 x 17 = 85. Maka bilangan kelima P = 85 - 60 = 25 > Q (24). Jadi P > Q.', {
      promptHtml: `<p>Rata-rata 4 bilangan adalah <strong>15</strong>. Setelah ditambah satu bilangan kelima, rata-ratanya menjadi <strong>17</strong>. Bandingkan P dan Q:</p>${pqTable('Nilai bilangan kelima', '24')}`,
    }),
  q(23, 'kuantitatif-pq', 'Diketahui m dan n adalah bilangan bulat positif dengan m < n. Bandingkan P dan Q:', PQ_OPTIONS, 'B',
    'Hitung selisih P - Q = m/n - (m + 1)/(n + 1) = (m(n + 1) - n(m + 1)) / (n(n + 1)) = (m - n) / (n(n + 1)). Karena m < n dan penyebut positif, maka P - Q < 0 sehingga P < Q.', {
      promptHtml: `<p>Diketahui m dan n adalah bilangan bulat positif dengan <strong>m &lt; n</strong>. Bandingkan P dan Q:</p>${pqTable(frac('m', 'n'), frac('m + 1', 'n + 1'))}`,
    }),
  q(24, 'kuantitatif-pq', 'Diketahui a > 0 dan b < 0. Bandingkan nilai P dan Q berikut:', PQ_OPTIONS, 'A',
    'P - Q = (a - b) - (a + b) = -2b. Karena b negatif, -2b bernilai positif (> 0). Jadi P > Q.', {
      promptHtml: `<p>Diketahui <strong>a &gt; 0</strong> dan <strong>b &lt; 0</strong>. Bandingkan P dan Q:</p>${pqTable('a - b', 'a + b')}`,
    }),
  q(25, 'kuantitatif-pq', 'Sebuah kelas terdiri atas x siswa laki-laki dan y siswa perempuan dengan x + y = 30. Bandingkan P dan Q:', PQ_OPTIONS, 'D',
    'Persamaan x + y = 30 memungkinkan x > y (misal 20 dan 10), x = y (15 dan 15), maupun x < y (10 dan 20). Hubungan P dan Q tidak dapat ditentukan.', {
      promptHtml: `<p>Sebuah kelas terdiri atas x siswa laki-laki dan y siswa perempuan dengan <strong>x + y = 30</strong>. Bandingkan P dan Q:</p>${pqTable('x', 'y')}`,
    }),

  // C. Kecukupan Data / Data Sufficiency (26-40)
  q(26, 'kecukupan-data', 'Berapakah nilai dari bilangan x?', DS_OPTIONS, 'B',
    'Dari (1) x² = 25 menghasilkan dua nilai (5 atau -5), tidak cukup. Dari (2) x + 3 = 8 menghasilkan satu nilai pasti x = 5. Jadi pernyataan (2) SAJA cukup.', {
      promptHtml: `<p>Berapakah nilai dari bilangan <strong>x</strong>?</p>${dsStatements('x<sup>2</sup> = 25', 'x + 3 = 8')}<p>Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.</p>`,
    }),
  q(27, 'kecukupan-data', 'Berapakah luas persegi panjang ABCD?', DS_OPTIONS, 'C',
    'Pernyataan (1) hanya memberi panjang (12 cm). Pernyataan (2) hanya memberi p + l = 17 cm. Jika digabungkan diperoleh l = 5 cm sehingga luas = 12 x 5 = 60 cm². Jadi keduanya bersama-sama cukup.', {
      promptHtml: `<p>Berapakah luas persegi panjang ABCD?</p>${dsStatements('Panjang AB = 12 cm.', 'Keliling persegi panjang ABCD = 34 cm.')}`,
    }),
  q(28, 'kecukupan-data', 'Apakah bilangan bulat n merupakan bilangan genap?', DS_OPTIONS, 'A',
    'Dari (1): n + 3 ganjil berarti n pasti genap (cukup menjawab "Ya"). Dari (2): 2n selalu genap baik untuk n ganjil maupun genap (tidak cukup). Jadi (1) SAJA cukup.', {
      promptHtml: `<p>Apakah bilangan bulat <strong>n</strong> merupakan bilangan genap?</p>${dsStatements('n + 3 adalah bilangan ganjil.', '2n adalah bilangan genap.')}`,
    }),
  q(29, 'kecukupan-data', 'Berapakah usia Andi sekarang?', DS_OPTIONS, 'D',
    'Dari (1): usia sekarang = 18 + 5 = 23 tahun (cukup). Dari (2): usia sekarang = 26 - 3 = 23 tahun (cukup). Jadi masing-masing pernyataan SAJA sudah cukup.', {
      promptHtml: `<p>Berapakah usia Andi sekarang?</p>${dsStatements('Lima tahun yang lalu usia Andi adalah 18 tahun.', 'Tiga tahun mendatang usia Andi menjadi 26 tahun.')}`,
    }),
  q(30, 'kecukupan-data', 'Berapakah nilai x + y?', DS_OPTIONS, 'A',
    'Dari (1): 2x + 2y = 30 => x + y = 15 (langsung cukup!). Dari (2): x - y = 5 tidak menentukan nilai x + y. Jadi (1) SAJA cukup.', {
      promptHtml: `<p>Berapakah nilai <strong>x + y</strong>?</p>${dsStatements('2x + 2y = 30', 'x - y = 5')}`,
    }),
  q(31, 'kecukupan-data', 'Apakah a > b?', DS_OPTIONS, 'C',
    'Dari (1) saja: bisa a = -5, b = 2 (a < b) atau a = 5, b = 2 (a > b). Dari (2) saja tidak cukup. Bersama-sama: a dan b positif serta a² > b² pasti menjamin a > b.', {
      promptHtml: `<p>Apakah <strong>a &gt; b</strong>?</p>${dsStatements('a<sup>2</sup> &gt; b<sup>2</sup>', 'a dan b keduanya merupakan bilangan positif.')}`,
    }),
  q(32, 'kecukupan-data', 'Berapakah harga 1 buah buku tulis?', DS_OPTIONS, 'E',
    'Persamaan (1): 2b + p = 11.000. Persamaan (2): 4b + 2p = 22.000, yang merupakan kelipatan 2 dari persamaan (1) sehingga tidak memberi informasi baru. Keduanya tidak cukup.', {
      promptHtml: `<p>Berapakah harga 1 buah buku tulis?</p>${dsStatements('Harga 2 buku tulis dan 1 pensil adalah Rp11.000.', 'Harga 4 buku tulis dan 2 pensil adalah Rp22.000.')}`,
    }),
  q(33, 'kecukupan-data', 'Berapakah rata-rata dari tiga bilangan p, q, dan r?', DS_OPTIONS, 'C',
    'Rata-rata = (p + q + r) / 3. Pernyataan (1) memberi p + q = 24, pernyataan (2) memberi r = 12. Keduanya bersama-sama menghasilkan (24 + 12) / 3 = 12.', {
      promptHtml: `<p>Berapakah rata-rata dari tiga bilangan <strong>p, q, dan r</strong>?</p>${dsStatements('p + q = 24', 'r = 12')}`,
    }),
  q(34, 'kecukupan-data', 'Berapakah keliling sebuah lingkaran?', DS_OPTIONS, 'D',
    'Dari (1): pi r² = 49 pi => r = 7 => K = 14 pi cm (cukup). Dari (2): d = 14 => K = 14 pi cm (cukup). Jadi masing-masing pernyataan SAJA sudah cukup.', {
      promptHtml: `<p>Berapakah keliling sebuah lingkaran?</p>${dsStatements('Luas lingkaran tersebut adalah 49&pi; cm<sup>2</sup>.', 'Diameter lingkaran tersebut adalah 14 cm.')}`,
    }),
  q(35, 'kecukupan-data', 'Apakah x > 0?', DS_OPTIONS, 'A',
    'Dari (1): x³ < 0 berarti x pasti negatif (menjawab pertanyaan secara pasti: "Tidak", sehingga CUKUP). Dari (2): x² > 0 bisa x positif atau negatif (tidak cukup). Jadi (1) SAJA cukup.', {
      promptHtml: `<p>Apakah <strong>x &gt; 0</strong>?</p>${dsStatements('x<sup>3</sup> &lt; 0', 'x<sup>2</sup> &gt; 0')}`,
    }),
  q(36, 'kecukupan-data', 'Berapakah jarak antara Kota P dan Kota Q?', DS_OPTIONS, 'C',
    'Pernyataan (1) hanya memberi kecepatan (80 km/jam). Pernyataan (2) hanya memberi waktu tempuh (2,5 jam). Bersama-sama diperoleh jarak = 80 x 2,5 = 200 km.', {
      promptHtml: `<p>Berapakah jarak antara Kota P dan Kota Q?</p>${dsStatements('Sebuah kereta menempuh rute P ke Q dengan kecepatan rata-rata 80 km/jam.', 'Kereta tersebut berangkat pukul 07.00 dan tiba pukul 09.30 tanpa berhenti.')}`,
    }),
  q(37, 'kecukupan-data', 'Berapakah jumlah siswa perempuan di kelas 12A?', DS_OPTIONS, 'E',
    'Rasio L : P = 3 : 5 berarti total siswa kelipatan 8 (8, 16, 24, atau 32 karena kurang dari 40). Jumlah siswa perempuan bisa 5, 10, 15, atau 20, sehingga tidak tunggal. Keduanya tidak cukup.', {
      promptHtml: `<p>Berapakah jumlah siswa perempuan di kelas 12A?</p>${dsStatements('Perbandingan banyak siswa laki-laki dan perempuan adalah 3 : 5.', 'Total siswa di kelas 12A kurang dari 40 orang.')}`,
    }),
  q(38, 'kecukupan-data', 'Jika m adalah bilangan bulat positif, berapakah nilai m?', DS_OPTIONS, 'C',
    'Dari (1): m bisa 2, 3, 5, atau 7. Dari (2): m bisa 2, 4, 6, dst. Jika digabungkan, satu-satunya bilangan prima genap adalah m = 2. Jadi keduanya bersama-sama cukup.', {
      promptHtml: `<p>Jika <strong>m</strong> adalah bilangan bulat positif, berapakah nilai m?</p>${dsStatements('m adalah bilangan prima yang kurang dari 10.', 'm adalah bilangan genap.')}`,
    }),
  q(39, 'kecukupan-data', 'Berapakah sisa pembagian bilangan bulat positif k oleh 5?', DS_OPTIONS, 'A',
    'Dari (1): setiap kelipatan 10 pasti habis dibagi 5, sehingga sisa pembagiannya pasti 0 (cukup!). Dari (2): k = 2 bersisa 2, k = 4 bersisa 4 (tidak cukup). Jadi (1) SAJA cukup.', {
      promptHtml: `<p>Berapakah sisa pembagian bilangan bulat positif <strong>k</strong> oleh 5?</p>${dsStatements('k habis dibagi 10.', 'k habis dibagi 2.')}`,
    }),
  q(40, 'kecukupan-data', 'Berapakah besar sudut terbesar pada segitiga PQR?', DS_OPTIONS, 'B',
    'Dari (1) saja tidak diketahui besar sudutnya. Dari (2): karena jumlah tiga sudut segitiga adalah 180 derajat dan satu sudutnya 100 derajat, maka jumlah dua sudut lainnya hanya 80 derajat. Jadi sudut 100 derajat PASTI merupakan sudut terbesar. Pernyataan (2) SAJA cukup.', {
      promptHtml: `<p>Berapakah besar sudut terbesar pada segitiga PQR?</p>${dsStatements('Segitiga PQR merupakan segitiga sama kaki.', 'Salah satu sudut segitiga PQR besarnya 100&deg;.')}`,
    }),

  // D. Interpretasi Tabel & Grafik Data (41-50)
  q(41, 'interpretasi-data', 'Berdasarkan grafik volume produksi dan ekspor kopi Koperasi Nusantara (2020-2024), berapakah persentase kenaikan produksi dari tahun 2020 ke tahun 2021?', ['20%', '25%', '30%', '35%', '40%'], 'B',
    'Produksi 2020 = 120 ton, produksi 2021 = 150 ton. Persentase kenaikan = ((150 - 120) / 120) x 100% = (30 / 120) x 100% = 25%.', {
      diagramId: 'P2-CHART-1',
    }),
  q(42, 'interpretasi-data', 'Pada tahun berapakah rasio volume ekspor terhadap total produksi mencapai persentase tertinggi?', ['2020', '2021', '2022', '2023', '2024'], 'E',
    'Hitung rasio ekspor/produksi tiap tahun: 2020 = 72/120 (60%), 2021 = 90/150 (60%), 2022 = 98/140 (70%), 2023 = 126/180 (70%), 2024 = 168/210 (80%). Tertinggi pada 2024.', {
      diagramId: 'P2-CHART-1',
    }),
  q(43, 'interpretasi-data', 'Berapakah rata-rata volume produksi kopi Koperasi Nusantara selama periode 2020 sampai 2024?', ['150 ton', '155 ton', '160 ton', '165 ton', '170 ton'], 'C',
    'Total produksi 5 tahun = 120 + 150 + 140 + 180 + 210 = 800 ton. Rata-rata = 800 : 5 = 160 ton.', {
      diagramId: 'P2-CHART-1',
    }),
  q(44, 'interpretasi-data', 'Jika selisih antara produksi dan ekspor diserap pasar domestik, berapakah total kopi untuk pasar domestik sepanjang 2020-2024?', ['216 ton', '226 ton', '236 ton', '246 ton', '256 ton'], 'D',
    'Total produksi = 800 ton. Total ekspor = 72 + 90 + 98 + 126 + 168 = 554 ton. Total pasar domestik = 800 - 554 = 246 ton.', {
      diagramId: 'P2-CHART-1',
    }),
  q(45, 'interpretasi-data', 'Kenaikan absolut (dalam ton) volume ekspor terbesar terjadi pada pergantian tahun ....', [
    '2020 ke 2021',
    '2021 ke 2022',
    '2022 ke 2023',
    '2020 ke 2022 (rata-rata tahunan)',
    '2023 ke 2024',
  ], 'E', 'Selisih ekspor tiap tahun: 2020->2021 (+18 ton), 2021->2022 (+8 ton), 2022->2023 (+28 ton), 2023->2024 (+42 ton). Terbesar pada 2023 ke 2024 (+42 ton).', {
    diagramId: 'P2-CHART-1',
  }),

  q(46, 'interpretasi-data', 'Berdasarkan tabel data beasiswa riset di 5 wilayah, wilayah manakah yang memiliki persentase kelulusan administrasi tertinggi?', ['Sumatera', 'Jawa', 'Kalimantan', 'Sulawesi', 'Bali & Nusra'], 'C',
    'Persentase lulus administrasi: Sumatera = 260/400 (65%), Jawa = 540/900 (60%), Kalimantan = 175/250 (70%), Sulawesi = 180/300 (60%), Bali & Nusra = 95/150 (63,3%). Tertinggi adalah Kalimantan (70%).', {
      promptHtml: `<p>Perhatikan tabel data pelamar dan kelulusan program beasiswa riset berikut:</p>${SCHOLARSHIP_TABLE}<p>Wilayah manakah yang memiliki persentase kelulusan administrasi tertinggi?</p>`,
    }),
  q(47, 'interpretasi-data', 'Wilayah manakah yang memiliki persentase kelulusan akhir terhadap jumlah pelamar awal paling tinggi?', ['Sumatera', 'Jawa', 'Kalimantan', 'Sulawesi', 'Bali & Nusra'], 'D',
    'Rasio lulus akhir/pelamar: Sumatera = 65/400 (16,25%), Jawa = 135/900 (15%), Kalimantan = 35/250 (14%), Sulawesi = 54/300 (18%), Bali & Nusra = 21/150 (14%). Tertinggi adalah Sulawesi (18%).', {
      promptHtml: `<p>Perhatikan tabel data pelamar dan kelulusan program beasiswa riset berikut:</p>${SCHOLARSHIP_TABLE}<p>Wilayah manakah yang memiliki persentase kelulusan akhir terhadap jumlah pelamar awal paling tinggi?</p>`,
    }),
  q(48, 'interpretasi-data', 'Berapakah persentase total peserta lulus akhir terhadap total seluruh pelamar dari kelima wilayah?', ['14,5%', '15,5%', '16,0%', '16,5%', '17,2%'], 'B',
    'Total pelamar = 400 + 900 + 250 + 300 + 150 = 2.000 orang. Total lulus akhir = 65 + 135 + 35 + 54 + 21 = 310 orang. Persentase = (310 / 2.000) x 100% = 15,5%.', {
      promptHtml: `<p>Perhatikan tabel data pelamar dan kelulusan program beasiswa riset berikut:</p>${SCHOLARSHIP_TABLE}<p>Berapakah persentase total peserta lulus akhir terhadap total seluruh pelamar dari kelima wilayah?</p>`,
    }),
  q(49, 'interpretasi-data', 'Berapakah selisih jumlah pelamar yang gugur pada tahap administrasi antara wilayah Jawa dan Sumatera?', ['220 orang', '240 orang', '260 orang', '280 orang', '300 orang'], 'A',
    'Gugur administrasi di Jawa = 900 - 540 = 360 orang. Gugur administrasi di Sumatera = 400 - 260 = 140 orang. Selisihnya = 360 - 140 = 220 orang.', {
      promptHtml: `<p>Perhatikan tabel data pelamar dan kelulusan program beasiswa riset berikut:</p>${SCHOLARSHIP_TABLE}<p>Berapakah selisih jumlah pelamar yang gugur pada tahap administrasi antara wilayah Jawa dan Sumatera?</p>`,
    }),
  q(50, 'interpretasi-data', 'Dari seluruh peserta yang lulus administrasi di wilayah Sulawesi, berapa persen yang berhasil lulus tahap akhir?', ['20%', '25%', '30%', '35%', '40%'], 'C',
    'Di Sulawesi, lulus administrasi = 180 orang dan lulus akhir = 54 orang. Persentase = (54 / 180) x 100% = 30%.', {
      promptHtml: `<p>Perhatikan tabel data pelamar dan kelulusan program beasiswa riset berikut:</p>${SCHOLARSHIP_TABLE}<p>Dari seluruh peserta yang lulus administrasi di wilayah Sulawesi, berapa persen yang berhasil lulus tahap akhir?</p>`,
    }),
];
