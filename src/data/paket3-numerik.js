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

function q(number, topic, prompt, opts, answer, explanation, extra = {}) {
  const keys = ['A', 'B', 'C', 'D', 'E'];
  return {
    id: `P3-N-${String(number).padStart(2, '0')}`,
    pack: 'paket-3',
    subtest: 'numerik',
    topic,
    number,
    prompt,
    promptHtml: extra.promptHtml || null,
    diagramId: extra.diagramId || null,
    options: opts.map((item, idx) =>
      typeof item === 'string'
        ? { key: keys[idx], text: item }
        : { key: keys[idx], text: item.text, html: item.html }
    ),
    answer,
    pdfAnswer: answer,
    explanation,
    errataNote: null,
  };
}

export const PAKET3_NUMERIK_QUESTIONS = [
  // A. Deret Lanjutan (1-10)
  q(1, 'deret', '1   8   27   64   125   ....', ['196', '200', '216', '225', '256'], 'C',
    'Barisan pangkat tiga (n³): 1³, 2³, 3³, 4³, 5³, maka suku ke-6 adalah 6³ = 216.'),
  q(2, 'deret', '2   5   10   17   26   37   ....', ['46', '48', '49', '50', '52'], 'D',
    'Pola kuadrat ditambah 1 (n² + 1) atau selisih bilangan ganjil (+3, +5, +7, +9, +11, +13). Jadi 37 + 13 = 50.'),
  q(3, 'deret', '1   1   2   3   5   8   13   21   ....', ['31', '34', '35', '38', '42'], 'B',
    'Barisan Fibonacci (jumlah dua suku sebelumnya): 13 + 21 = 34.'),
  q(4, 'deret', '3   6   18   72   360   ....', ['1.080', '1.440', '1.800', '1.920', '2.160'], 'E',
    'Pola perkalian meningkat: x2, x3, x4, x5, maka berikutnya x6. Jadi 360 x 6 = 2.160.'),
  q(5, 'deret', '80   40   44   22   26   13   ....', ['17', '15', '19', '26', '9'], 'A',
    'Pola bergantian dibagi 2 (:2) lalu ditambah 4 (+4): 80:2=40, 40+4=44, 44:2=22, 22+4=26, 26:2=13, maka berikutnya 13 + 4 = 17.'),
  q(6, 'deret', '1/2   2/3   3/4   4/5   5/6   ....', ['5/7', '6/8', '6/7', '7/8', '7/9'], 'C',
    'Pembilang dan penyebut masing-masing bertambah 1 (pola n / (n + 1)). Maka suku berikutnya 6/7.'),
  q(7, 'deret', '4   7   13   25   49   ....', ['73', '85', '95', '97', '99'], 'D',
    'Pola selisih dikali 2 (+3, +6, +12, +24, +48) atau (2n - 1). Jadi 49 + 48 = 97.'),
  q(8, 'deret', '15   18   14   17   13   16   ....', ['11', '12', '13', '14', '19'], 'B',
    'Pola bergantian +3 dan -4: 15+3=18, 18-4=14, 14+3=17, 17-4=13, 13+3=16, maka berikutnya 16 - 4 = 12.'),
  q(9, 'deret', '2   4   12   48   240   ....', ['720', '960', '1.200', '1.280', '1.440'], 'E',
    'Pola perkalian berturut-turut x2, x3, x4, x5, x6. Jadi 240 x 6 = 1.440.'),
  q(10, 'deret', '1   3   7   15   31   63   ....', ['127', '125', '126', '128', '129'], 'A',
    'Pola (2 x suku sebelumnya) + 1 atau 2^n - 1. Jadi (2 x 63) + 1 = 127.'),

  // B. Aritmetika & Aljabar Cepat (11-25)
  q(11, 'aritmetika', '87² - 86² = ....', ['163', '171', '173', '183', '193'], 'C',
    'Gunakan identitas a² - b² = (a - b)(a + b): (87 - 86)(87 + 86) = 1 x 173 = 173.', {
      promptHtml: '<p class="math-expr">87<sup>2</sup> - 86<sup>2</sup> = ....</p>',
    }),
  q(12, 'aritmetika', '25% dari 40% dari 600 adalah ....', ['45', '60', '75', '90', '120'], 'B',
    '0,25 x 0,40 x 600 = 0,10 x 600 = 60.'),
  q(13, 'aritmetika', 'Jika 2^(x + 1) = 32, maka nilai x² + 1 adalah ....', ['10', '13', '15', '17', '26'], 'D',
    '32 = 2⁵, sehingga x + 1 = 5 => x = 4. Maka x² + 1 = 16 + 1 = 17.', {
      promptHtml: '<p>Jika 2<sup>x + 1</sup> = 32, maka nilai x<sup>2</sup> + 1 adalah ....</p>',
    }),
  q(14, 'aritmetika', '(3/4 + 5/6) : (19/12) = ....', ['1', '1,5', '2', '19/24', '12/19'], 'A',
    '3/4 + 5/6 = 9/12 + 10/12 = 19/12. Maka (19/12) : (19/12) = 1.', {
      promptHtml: `<p class="math-expr">(${frac('3', '4')} + ${frac('5', '6')}) : ${frac('19', '12')} = ....</p>`,
    }),
  q(15, 'aritmetika', 'Jika a + b = 9 dan ab = 14, berapakah nilai a² + b²?', ['45', '49', '53', '67', '81'], 'C',
    'Gunakan identitas a² + b² = (a + b)² - 2ab = 9² - 2(14) = 81 - 28 = 53.', {
      promptHtml: '<p>Jika a + b = 9 dan ab = 14, berapakah nilai a<sup>2</sup> + b<sup>2</sup>?</p>',
    }),
  q(16, 'aritmetika', '√75 + √48 - √27 = ....', [
    { text: '5√3', html: `5${sqrt('3')}` },
    { text: '6√3', html: `6${sqrt('3')}` },
    { text: '7√3', html: `7${sqrt('3')}` },
    { text: '8√3', html: `8${sqrt('3')}` },
    { text: '9√3', html: `9${sqrt('3')}` },
  ], 'B', 'Sederhanakan tiap akar: √75 = 5√3, √48 = 4√3, √27 = 3√3. Jadi (5 + 4 - 3)√3 = 6√3.', {
    promptHtml: `<p class="math-expr">${sqrt('75')} + ${sqrt('48')} - ${sqrt('27')} = ....</p>`,
  }),
  q(17, 'aritmetika', 'Jika x/y = 3/5, berapakah nilai (2x + y) / (x + y)?', [
    { text: '7/8', html: frac('7', '8') },
    { text: '8/11', html: frac('8', '11') },
    { text: '9/8', html: frac('9', '8') },
    { text: '10/8', html: frac('10', '8') },
    { text: '11/8', html: frac('11', '8') },
  ], 'E', 'Substitusikan perbandingan x = 3k dan y = 5k: (2(3k) + 5k) / (3k + 5k) = 11k / 8k = 11/8.', {
    promptHtml: `<p class="math-expr">Jika ${frac('x', 'y')} = ${frac('3', '5')}, berapakah nilai ${frac('2x + y', 'x + y')}?</p>`,
  }),
  q(18, 'aritmetika', '0,375 x 64 + 0,125 x 64 = ....', ['32', '24', '28', '36', '48'], 'A',
    'Gunakan sifat distributif: (0,375 + 0,125) x 64 = 0,5 x 64 = 32.'),
  q(19, 'aritmetika', 'Jika |2x - 5| = 9 dan x > 0, maka nilai x adalah ....', ['2', '4', '5', '7', '9'], 'D',
    'Persamaan nilai mutlak memberi 2x - 5 = 9 (x = 7) atau 2x - 5 = -9 (x = -2). Karena x > 0, maka x = 7.'),
  q(20, 'aritmetika', '(3⁴ x 3⁵) / 3⁷ = ....', ['3', '9', '27', '81', '243'], 'B',
    'Gunakan sifat eksponen: 3^(4 + 5 - 7) = 3² = 9.', {
      promptHtml: `<p class="math-expr">${frac('3<sup>4</sup> &times; 3<sup>5</sup>', '3<sup>7</sup>')} = ....</p>`,
    }),
  q(21, 'aritmetika', 'Jika f(x) = 3x - 4, berapakah nilai f(5) - f(2)?', ['3', '6', '9', '11', '15'], 'C',
    'f(5) = 3(5) - 4 = 11 dan f(2) = 3(2) - 4 = 2. Jadi f(5) - f(2) = 11 - 2 = 9.'),
  q(22, 'aritmetika', 'Jika 40% dari suatu bilangan adalah 72, berapakah 75% dari bilangan tersebut?', ['108', '120', '125', '135', '150'], 'D',
    'Bilangan awal = 72 : 0,4 = 180. Maka 75% x 180 = (3/4) x 180 = 135.'),
  q(23, 'aritmetika', 'Hasil dari 101 x 99 adalah ....', ['9.899', '9.901', '9.989', '9.991', '9.999'], 'E',
    '101 x 99 = (100 + 1)(100 - 1) = 100² - 1² = 10.000 - 1 = 9.999.'),
  q(24, 'aritmetika', 'Jika x - 2y = 5 dan 2x + y = 15, berapakah nilai x + y?', ['6', '8', '9', '10', '12'], 'B',
    'Dari persamaan (1), x = 5 + 2y. Substitusi ke (2): 2(5 + 2y) + y = 15 => 10 + 5y = 15 => y = 1 dan x = 7. Jadi x + y = 8.'),
  q(25, 'aritmetika', 'Berapakah sisa pembagian 2¹⁰ oleh 5?', ['1', '2', '3', '4', '0'], 'D',
    '2¹⁰ = 1.024. Karena kelipatan 5 terdekat di bawahnya adalah 1.020, maka sisa pembagiannya adalah 4.', {
      promptHtml: '<p>Berapakah sisa pembagian 2<sup>10</sup> oleh 5?</p>',
    }),

  // C. Soal Cerita HOTS (26-40)
  q(26, 'cerita', 'Kota A dan Kota B berjarak 240 km. Pukul 08.00 mobil P berangkat dari A menuju B dengan kecepatan 55 km/jam. Pada waktu yang sama mobil Q berangkat dari B menuju A dengan kecepatan 65 km/jam. Pukul berapakah keduanya berpapasan?', ['09.30', '09.45', '10.00', '10.15', '10.30'], 'C',
    'Waktu berpapasan = jarak : jumlah kecepatan = 240 : (55 + 65) = 240 : 120 = 2 jam. Jadi keduanya berpapasan pukul 08.00 + 2 jam = 10.00.'),
  q(27, 'cerita', 'Budi berangkat mengendarai motor pukul 07.00 dengan kecepatan 40 km/jam. Satu jam kemudian Anton berangkat menyusul lewat rute sama dengan kecepatan 60 km/jam. Pukul berapakah Anton berhasil menyusul Budi?', ['09.30', '10.00', '10.30', '11.00', '11.30'], 'B',
    'Saat Anton berangkat pukul 08.00, Budi sudah menempuh 40 km. Waktu menyusul = selisih jarak : selisih kecepatan = 40 : (60 - 40) = 2 jam. Jadi Anton menyusul pukul 08.00 + 2 jam = 10.00.'),
  q(28, 'cerita', 'Mesin A dapat menyelesaikan suatu pesanan dalam 6 jam, sedangkan Mesin B dapat menyelesaikan pesanan yang sama dalam 3 jam. Jika kedua mesin bekerja bersamaan, berapa jam waktu yang dibutuhkan?', ['2 jam', '2,5 jam', '3 jam', '4 jam', '4,5 jam'], 'A',
    'Kecepatan gabungan = 1/6 + 1/3 = 3/6 = 1/2 pesanan per jam. Jadi waktu selesai = 2 jam.'),
  q(29, 'cerita', 'Pipa pengisi dapat mengisi penuh tangki dalam 4 jam, sedangkan pipa pembuangan dapat mengosongkan tangki penuh dalam 12 jam. Jika tangki kosong dan kedua pipa dibuka bersamaan, berapa jam tangki akan penuh?', ['3 jam', '4,5 jam', '5 jam', '6 jam', '8 jam'], 'D',
    'Laju bersih = 1/4 - 1/12 = 3/12 - 1/12 = 2/12 = 1/6 tangki per jam. Maka tangki penuh dalam 6 jam.'),
  q(30, 'cerita', 'Dari 40 mahasiswa, 24 orang menyukai pemrograman, 18 orang menyukai statistika, dan 6 orang tidak menyukai keduanya. Berapa banyak mahasiswa yang menyukai keduanya?', ['6 orang', '8 orang', '10 orang', '12 orang', '14 orang'], 'B',
    'Yang menyukai minimal satu bidang = 40 - 6 = 34 orang. Irisan (suka keduanya) = 24 + 18 - 34 = 8 orang.'),
  q(31, 'cerita', 'Sebuah kotak berisi 5 bola merah, 3 bola biru, dan 2 bola hijau. Jika diambil 1 bola secara acak, berapakah peluang terambilnya bola merah atau hijau?', ['0,3', '0,4', '0,5', '0,6', '0,7'], 'E',
    'Total bola = 10. Kejadian merah atau hijau = 5 + 2 = 7 bola. Peluang = 7/10 = 0,7.'),
  q(32, 'cerita', 'Dalam suatu pertemuan hadir 8 peserta. Jika setiap peserta berjabat tangan tepat satu kali dengan setiap peserta lainnya, berapa total jabat tangan yang terjadi?', ['16', '24', '28', '36', '56'], 'C',
    'Banyak pasangan jabat tangan adalah kombinasi C(8, 2) = (8 x 7) / 2 = 28 jabat tangan.'),
  q(33, 'cerita', 'Berapa banyak susunan berbeda yang dapat dibuat untuk menata 4 buku yang berbeda secara berjajar pada sebuah rak?', ['12', '24', '16', '32', '64'], 'B',
    'Banyak permutasi 4 objek berbeda adalah 4! = 4 x 3 x 2 x 1 = 24 susunan.'),
  q(34, 'cerita', 'Harga suatu komoditas naik 25% pada hari Senin, lalu turun 20% pada hari Selasa. Dibandingkan harga sebelum hari Senin, harga akhir pada hari Selasa adalah ....', [
    'Naik 5%',
    'Turun 5%',
    'Tetap (sama dengan harga awal)',
    'Naik 4%',
    'Turun 4%',
  ], 'C', 'Misalkan harga awal 100. Setelah naik 25% menjadi 125. Setelah turun 20% menjadi 125 x 0,8 = 100. Jadi harga akhirnya tetap sama dengan harga awal.'),
  q(35, 'cerita', 'Sebuah tangga sepanjang 13 meter disandarkan pada dinding vertikal. Jika jarak kaki tangga ke dinding adalah 5 meter, berapakah tinggi ujung atas tangga dari permukaan tanah?', ['8 meter', '9 meter', '10 meter', '12 meter', '12,5 meter'], 'D',
    'Dengan teorema Pythagoras: tinggi = akar(13² - 5²) = akar(169 - 25) = akar(144) = 12 meter.'),
  q(36, 'cerita', 'Sebuah kebun pada denah berskala 1 : 500 berbentuk persegi panjang berukuran 6 cm x 4 cm. Berapakah luas sebenarnya kebun tersebut?', ['120 m²', '240 m²', '300 m²', '480 m²', '600 m²'], 'E',
    'Panjang sebenarnya = 6 x 500 cm = 30 m. Lebar sebenarnya = 4 x 500 cm = 20 m. Luas sebenarnya = 30 x 20 = 600 m².'),
  q(37, 'cerita', 'Rata-rata nilai 12 siswa kelompok A adalah 75, sedangkan rata-rata nilai 8 siswa kelompok B adalah 85. Berapakah rata-rata nilai gabungan ke-20 siswa tersebut?', ['77', '78', '79', '80', '81'], 'C',
    'Total nilai = (12 x 75) + (8 x 85) = 900 + 680 = 1.580. Rata-rata gabungan = 1.580 : 20 = 79.'),
  q(38, 'cerita', 'Enam tahun yang lalu usia Ibu tiga kali usia Rina. Jika sekarang jumlah usia mereka adalah 60 tahun, berapakah usia Rina sekarang?', ['18 tahun', '20 tahun', '22 tahun', '24 tahun', '26 tahun'], 'A',
    'Enam tahun lalu jumlah usia mereka = 60 - 12 = 48 tahun. Misal usia Rina 6 tahun lalu = x, maka x + 3x = 48 => 4x = 48 => x = 12. Usia Rina sekarang = 12 + 6 = 18 tahun.'),
  q(39, 'cerita', 'Sebanyak 20 liter larutan garam berkadar 15% dicampur dengan 10 liter air murni. Berapakah kadar garam pada larutan campuran tersebut sekarang?', ['7,5%', '10%', '11%', '12%', '12,5%'], 'B',
    'Volume garam murni = 15% x 20 = 3 liter. Volume campuran = 20 + 10 = 30 liter. Kadar garam baru = (3 / 30) x 100% = 10%.'),
  q(40, 'cerita', 'Sebuah mobil menempuh perjalanan pergi sejauh 60 km dengan kecepatan 30 km/jam, lalu pulang lewat rute yang sama dengan kecepatan 60 km/jam. Berapakah kecepatan rata-rata seluruh perjalanan pulang-pergi tersebut?', ['45 km/jam', '42 km/jam', '38 km/jam', '40 km/jam', '48 km/jam'], 'D',
    'Waktu pergi = 60/30 = 2 jam; waktu pulang = 60/60 = 1 jam; total waktu = 3 jam. Total jarak = 120 km. Kecepatan rata-rata = 120 : 3 = 40 km/jam.'),

  // D. Perbandingan Kuantitatif P vs Q (41-50)
  q(41, 'kuantitatif-pq', 'Bandingkan nilai P dan Q berikut:', PQ_OPTIONS, 'A',
    'P = 2¹⁰ = 1.024, sedangkan Q = 10³ = 1.000. Maka P > Q.', {
      promptHtml: `<p>Bandingkan nilai P dan Q berikut:</p>${pqTable('2<sup>10</sup>', '10<sup>3</sup>')}`,
    }),
  q(42, 'kuantitatif-pq', 'Diberikan data: 4, 6, 8, 8, 14. Bandingkan P dan Q berikut:', PQ_OPTIONS, 'C',
    'Rata-rata P = (4 + 6 + 8 + 8 + 14) / 5 = 40 / 5 = 8. Data sudah terurut, sehingga median (suku ke-3) Q = 8. Maka P = Q.', {
      promptHtml: `<p>Diberikan data: <strong>4, 6, 8, 8, 14</strong>. Bandingkan P dan Q berikut:</p>${pqTable('Rata-rata data', 'Median data')}`,
    }),
  q(43, 'kuantitatif-pq', 'Diketahui x dan y adalah bilangan bulat dengan -3 < x < 2 dan -1 < y < 4. Bandingkan P dan Q:', PQ_OPTIONS, 'A',
    'Bilangan bulat terbesar x < 2 adalah 1 (P = 1). Bilangan bulat terkecil y > -1 adalah 0 (Q = 0). Maka P > Q.', {
      promptHtml: `<p>Diketahui x dan y bilangan bulat dengan <strong>-3 &lt; x &lt; 2</strong> dan <strong>-1 &lt; y &lt; 4</strong>. Bandingkan P dan Q:</p>${pqTable('Nilai maksimum x', 'Nilai minimum y')}`,
    }),
  q(44, 'kuantitatif-pq', 'Bandingkan nilai P dan Q berikut:', PQ_OPTIONS, 'C',
    'P = 1/2 + 1/3 + 1/6 = 3/6 + 2/6 + 1/6 = 6/6 = 1. Karena Q = 1, maka P = Q.', {
      promptHtml: `<p>Bandingkan nilai P dan Q berikut:</p>${pqTable(`${frac('1', '2')} + ${frac('1', '3')} + ${frac('1', '6')}`, '1')}`,
    }),
  q(45, 'kuantitatif-pq', 'Dua dadu seimbang dilempar sekali secara bersamaan. Bandingkan peluang P dan Q:', PQ_OPTIONS, 'A',
    'Jumlah 7 memiliki 6 pasangan: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) => P = 6/36. Jumlah 8 memiliki 5 pasangan: (2,6),(3,5),(4,4),(5,3),(6,2) => Q = 5/36. Maka P > Q.', {
      promptHtml: `<p>Dua dadu seimbang dilempar sekali bersamaan. Bandingkan peluang P dan Q:</p>${pqTable('Peluang jumlah mata dadu = 7', 'Peluang jumlah mata dadu = 8')}`,
    }),
  q(46, 'kuantitatif-pq', 'Diketahui x < 0. Bandingkan nilai P dan Q berikut:', PQ_OPTIONS, 'D',
    'Jika x = -2 maka P = 4 dan Q = 2 (P > Q). Namun jika x = -0,5 maka P = 0,25 dan Q = 0,5 (P < Q). Jadi hubungan P dan Q tidak dapat ditentukan.', {
      promptHtml: `<p>Diketahui <strong>x &lt; 0</strong>. Bandingkan nilai P dan Q berikut:</p>${pqTable('x<sup>2</sup>', '-x')}`,
    }),
  q(47, 'kuantitatif-pq', 'Suatu segitiga siku-siku memiliki panjang kedua sisi tegaknya 6 cm dan 8 cm. Bandingkan P dan Q:', PQ_OPTIONS, 'B',
    'Sisi miring P = akar(6² + 8²) = 10 cm. Keliling = 6 + 8 + 10 = 24 cm, sehingga setengah keliling Q = 12 cm. Jadi P < Q.', {
      promptHtml: `<p>Suatu segitiga siku-siku memiliki panjang dua sisi tegaknya <strong>6 cm</strong> dan <strong>8 cm</strong>. Bandingkan P dan Q:</p>${pqTable('Panjang sisi miring (cm)', 'Setengah keliling segitiga (cm)')}`,
    }),
  q(48, 'kuantitatif-pq', 'Bandingkan nilai P dan Q berikut:', PQ_OPTIONS, 'A',
    'P = akar(0,09) = 0,3, sedangkan Q = 0,09. Karena 0,3 > 0,09, maka P > Q.', {
      promptHtml: `<p>Bandingkan nilai P dan Q berikut:</p>${pqTable(sqrt('0,09'), '0,09')}`,
    }),
  q(49, 'kuantitatif-pq', 'Diketahui 5a = 15 dan 3b = 12. Bandingkan nilai P dan Q berikut:', PQ_OPTIONS, 'A',
    'Diperoleh a = 3 dan b = 4. Maka P = 3⁴ = 81 dan Q = 4³ = 64. Jadi P > Q.', {
      promptHtml: `<p>Diketahui <strong>5a = 15</strong> dan <strong>3b = 12</strong>. Bandingkan nilai P dan Q:</p>${pqTable('a<sup>b</sup>', 'b<sup>a</sup>')}`,
    }),
  q(50, 'kuantitatif-pq', 'Bandingkan nilai P dan Q berikut:', PQ_OPTIONS, 'B',
    'Karena 1/99 > 1/100, maka pengurang pada P lebih besar daripada pengurang pada Q. Akibatnya 1 - 1/99 < 1 - 1/100, jadi P < Q.', {
      promptHtml: `<p>Bandingkan nilai P dan Q berikut:</p>${pqTable(`1 - ${frac('1', '99')}`, `1 - ${frac('1', '100')}`)}`,
    }),

  // E. Kecukupan Data (51-60)
  q(51, 'kecukupan-data', 'Apakah bilangan bulat positif n habis dibagi 6?', DS_OPTIONS, 'C',
    'Suatu bilangan habis dibagi 6 jika dan hanya jika habis dibagi 2 dan habis dibagi 3. Pernyataan (1) saja (misal 4) tidak cukup, pernyataan (2) saja (misal 9) tidak cukup. Bersama-sama pasti cukup.', {
      promptHtml: `<p>Apakah bilangan bulat positif <strong>n</strong> habis dibagi 6?</p>${dsStatements('n habis dibagi 2.', 'n habis dibagi 3.')}`,
    }),
  q(52, 'kecukupan-data', 'Berapakah nilai x - y?', DS_OPTIONS, 'A',
    'Dari (1): 3x - 3y = 21 => x - y = 7 (langsung cukup). Dari (2): x + y = 11 tidak menentukan selisih x - y. Jadi (1) SAJA cukup.', {
      promptHtml: `<p>Berapakah nilai <strong>x - y</strong>?</p>${dsStatements('3x - 3y = 21', 'x + y = 11')}`,
    }),
  q(53, 'kecukupan-data', 'Berapakah median dari lima bilangan bulat berurutan?', DS_OPTIONS, 'D',
    'Dari (1): bilangannya 10, 11, 12, 13, 14 sehingga median = 12 (cukup). Dari (2): pada 5 bilangan bulat berurutan, median sama dengan rata-ratanya = 60 : 5 = 12 (cukup). Masing-masing pernyataan SAJA cukup.', {
      promptHtml: `<p>Berapakah median dari lima bilangan bulat berurutan?</p>${dsStatements('Bilangan terkecilnya adalah 10.', 'Jumlah kelima bilangan tersebut adalah 60.')}`,
    }),
  q(54, 'kecukupan-data', 'Apakah xy > 0?', DS_OPTIONS, 'C',
    'Pernyataan (1) saja tidak menyebut tanda y; pernyataan (2) saja tidak menyebut tanda x. Bersama-sama: x positif dan y negatif menjamin xy < 0 (menjawab "Tidak" secara pasti). Jadi keduanya bersama-sama cukup.', {
      promptHtml: `<p>Apakah <strong>xy &gt; 0</strong>?</p>${dsStatements('x &gt; 0', 'y &lt; 0')}`,
    }),
  q(55, 'kecukupan-data', 'Berapakah besar sudut C pada segitiga ABC?', DS_OPTIONS, 'B',
    'Pernyataan (1) hanya memberi sudut A = 50 derajat (tidak cukup). Pernyataan (2) memberi A + B = 115 derajat, sehingga C = 180 - 115 = 65 derajat (cukup!). Jadi (2) SAJA cukup.', {
      promptHtml: `<p>Berapakah besar sudut C pada segitiga ABC?</p>${dsStatements('Besar sudut A adalah 50&deg;.', 'Jumlah besar sudut A dan sudut B adalah 115&deg;.')}`,
    }),
  q(56, 'kecukupan-data', 'Berapakah saldo tabungan Budi setelah 1 tahun dengan sistem bunga tunggal?', DS_OPTIONS, 'C',
    'Untuk menghitung saldo akhir dibutuhkan modal awal (1) sekaligus suku bunga tahunan (2). Bersama-sama diperoleh Rp5.000.000 + 6% = Rp5.300.000.', {
      promptHtml: `<p>Berapakah saldo tabungan Budi setelah 1 tahun dengan sistem bunga tunggal?</p>${dsStatements('Tabungan awal Budi adalah Rp5.000.000.', 'Suku bunga tabungan adalah 6% per tahun.')}`,
    }),
  q(57, 'kecukupan-data', 'Apakah p merupakan bilangan prima?', DS_OPTIONS, 'C',
    'Dari (1): p berada dalam himpunan {11, 13, 15, 17, 19}, namun masih ada 15 (bukan prima), belum cukup. Dari (2) saja: bisa 7 (prima) atau 49 (bukan prima). Bersama-sama: membuang kelipatan 3 dan 5 menyisakan {11, 13, 17, 19} yang seluruhnya prima!', {
      promptHtml: `<p>Apakah bilangan bulat positif <strong>p</strong> merupakan bilangan prima?</p>${dsStatements('p adalah bilangan ganjil di antara 10 dan 20.', 'p tidak habis dibagi 3 maupun 5.')}`,
    }),
  q(58, 'kecukupan-data', 'Berapakah panjang diagonal persegi PQRS?', DS_OPTIONS, 'D',
    'Dari (1): s² = 50 => diagonal d = s akar(2) = akar(100) = 10 cm (cukup). Dari (2): keliling = 20 akar(2) => s = 5 akar(2) => d = 10 cm (cukup). Masing-masing pernyataan SAJA cukup.', {
      promptHtml: `<p>Berapakah panjang diagonal persegi PQRS?</p>${dsStatements('Luas persegi PQRS adalah 50 cm<sup>2</sup>.', `Keliling persegi PQRS adalah 20${sqrt('2')} cm.`)}`,
    }),
  q(59, 'kecukupan-data', 'Berapakah nilai bilangan real a?', DS_OPTIONS, 'C',
    'Dari (1): a² = 9 memberi a = 3 atau a = -3 (tidak tunggal). Dari (2): (a - 1)(a - 3) = 0 memberi a = 1 atau a = 3 (tidak tunggal). Bersama-sama, satu-satunya nilai yang memenuhi keduanya adalah a = 3.', {
      promptHtml: `<p>Berapakah nilai bilangan real <strong>a</strong>?</p>${dsStatements('a<sup>2</sup> - 9 = 0', 'a<sup>2</sup> - 4a + 3 = 0')}`,
    }),
  q(60, 'kecukupan-data', 'Berapakah harga total 1 pensil dan 1 penghapus?', DS_OPTIONS, 'C',
    'Satu persamaan saja tidak cukup. Jika persamaan (1) dan (2) dijumlahkan: (3p + 2h) + (2p + 3h) = 25.000 => 5(p + h) = 25.000 => p + h = Rp5.000. Jadi keduanya bersama-sama cukup.', {
      promptHtml: `<p>Berapakah harga total 1 pensil dan 1 penghapus?</p>${dsStatements('Harga 3 pensil dan 2 penghapus adalah Rp13.000.', 'Harga 2 pensil dan 3 penghapus adalah Rp12.000.')}`,
    }),
];
