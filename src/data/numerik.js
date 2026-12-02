function frac(num, den) {
  const plain = (s) => String(s).replace(/<[^>]+>/g, '');
  return `<span class="math-frac" aria-label="${plain(num)} per ${plain(den)}"><span class="math-num">${num}</span><span class="math-den">${den}</span></span>`;
}

function sqrt(expr) {
  return `<span class="math-sqrt"><span class="math-rad">&radic;</span><span class="math-radicand">${expr}</span></span>`;
}

function matrixTable(rows, caption = '') {
  const body = rows
    .map(
      (row) =>
        `<tr>${row
          .map((cell) => {
            const isVar = /^[a-zA-Z?\.]+$/.test(String(cell).trim());
            return `<td class="${isVar ? 'matrix-var' : ''}">${cell}</td>`;
          })
          .join('')}</tr>`
    )
    .join('');
  return `<div class="table-scroll"><table class="num-matrix" aria-label="${caption || 'Tabel pola bilangan'}"><tbody>${body}</tbody></table></div>`;
}

function freqTable(rows) {
  const body = rows
    .map(([nilai, f]) => `<tr><td>${nilai}</td><td>${f}</td></tr>`)
    .join('');
  return `<div class="table-scroll"><table class="data-table"><thead><tr><th>Nilai</th><th>Frekuensi</th></tr></thead><tbody>${body}</tbody></table></div>`;
}

function q(number, topic, prompt, opts, answer, explanation, extra = {}) {
  const keys = ['A', 'B', 'C', 'D', 'E'];
  return {
    id: `N-${String(number).padStart(2, '0')}`,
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
    pdfAnswer: extra.pdfAnswer || answer,
    explanation,
    explanationHtml: extra.explanationHtml || null,
    explanationDiagramId: extra.explanationDiagramId || null,
    errataNote: extra.errataNote || null,
  };
}

const SHARED_MATRIX_24_25 = matrixTable(
  [
    [7, 11, 8, 10, 9],
    [9, 'a', 10, 12, 11],
    [12, 16, 13, 15, 14],
    [16, 20, 17, 'b', 18],
    [21, 25, 22, 24, 23],
  ],
  'Tabel bilangan untuk soal 24 dan 25'
);

export const NUMERIK_QUESTIONS = [
  // A. DERET / POLA BILANGAN (1-20)
  q(1, 'deret', '2.048   512   128   ....   8   2', ['64', '32', '16', '8', '4'], 'B',
    'Pola deret angka tersebut adalah dibagi 4 (n : 4) secara berurutan. Jadi, nilai berikutnya adalah 128 : 4 = 32.'),
  q(2, 'deret', '11   22   8   9   20   6   ....   ....   4', ['7 dan 18', '8 dan 16', '9 dan 14', '10 dan 12', '11 dan 10'], 'A',
    'Terdapat 3 larik selang-seling yang masing-masing berkurang 2 (n - 2): larik pertama (11, 9, 7), larik kedua (22, 20, 18), dan larik ketiga (8, 6, 4). Jadi, jawabannya 7 dan 18.'),
  q(3, 'deret', '2   3   4   6   9   12   18   ....   36', ['19', '21', '23', '25', '27'], 'E',
    'Terdapat 3 larik selang-seling dengan pola dikali 3 (n x 3): larik pertama (2, 6, 18), larik kedua (3, 9, 27), dan larik ketiga (4, 12, 36). Jadi, 9 x 3 = 27.'),
  q(4, 'deret', '1   2   3   8   9   10   15   16   ....', ['16', '17', '18', '19', '20'], 'B',
    'Terdapat 3 larik selang-seling yang masing-masing bertambah 7 (n + 7): larik pertama (1, 8, 15), larik kedua (2, 9, 16), dan larik ketiga (3, 10, 17). Jadi, 10 + 7 = 17.'),
  q(5, 'deret', '3   6   7   9   12   14   15   18   ....', ['20', '22', '24', '26', '28'], 'E',
    'Terdapat 3 larik: larik pertama (+6: 3, 9, 15), larik kedua (+6: 6, 12, 18), dan larik ketiga (x2: 7, 14, 28). Jadi, 14 x 2 = 28.'),
  q(6, 'deret', '19   15   22   18   25   21   28   ....   ....', ['22 dan 29', '23 dan 30', '24 dan 31', '25 dan 32', '26 dan 33'], 'C',
    'Pola deret tersebut bergantian -4 dan +7 (19 - 4 = 15, 15 + 7 = 22, dst.). Jadi, 28 - 4 = 24 dan 24 + 7 = 31.'),
  q(7, 'deret', '2   6   18   ....   162   489', ['36', '54', '72', '90', '108'], 'B',
    'Pola deret angka tersebut adalah dikali 3 (n x 3). Jadi, 18 x 3 = 54.', {
      errataNote: 'Catatan cetak PDF: suku terakhir pada soal tercetak 489 (seharusnya 162 x 3 = 486), namun tidak memengaruhi jawaban 54 (B).',
    }),
  q(8, 'deret', '12   9   4   10   7   8   ....   ....   16', ['8 dan 5', '7 dan 4', '6 dan 3', '5 dan 2', '4 dan 1'], 'A',
    'Terdapat 3 larik: larik pertama (-2: 12, 10, 8), larik kedua (-2: 9, 7, 5), dan larik ketiga (x2: 4, 8, 16). Jadi, 8 dan 5.'),
  q(9, 'deret', '6   2   11   9   4   11   ....   ....   11', ['12 dan 5', '12 dan 6', '13 dan 6', '13 dan 7', '14 dan 8'], 'B',
    'Terdapat 3 larik: larik pertama (+3: 6, 9, 12), larik kedua (+2: 2, 4, 6), dan larik ketiga (tetap 11). Jadi, 12 dan 6.'),
  q(10, 'deret', '4   6   1   12   12   1   ....   ....   1', ['36 dan 24', '33 dan 25', '30 dan 26', '27 dan 27', '24 dan 28'], 'A',
    'Terdapat 3 larik: larik pertama (x3: 4, 12, 36), larik kedua (x2: 6, 12, 24), dan larik ketiga (tetap 1). Jadi, 36 dan 24.'),
  q(11, 'deret', '4   12   7   21   16   ....   ....', ['48 dan 43', '47 dan 42', '46 dan 41', '45 dan 40', '44 dan 39'], 'A',
    'Pola deret tersebut bergantian x3 dan -5. Jadi, 16 x 3 = 48 dan 48 - 5 = 43.'),
  q(12, 'deret', '30   29   27   24   ....   ....', ['23 dan 24', '20 dan 15', '23 dan 25', '20 dan 16', '18 dan 14'], 'B',
    'Pola pengurangan bertingkat: -1, -2, -3, -4, -5. Jadi, 24 - 4 = 20 dan 20 - 5 = 15.'),
  q(13, 'deret', '32   21   34   23   36   25   ....   ....', ['38 dan 27', '40 dan 29', '42 dan 31', '44 dan 33', '46 dan 35'], 'A',
    'Terdapat 2 larik selang-seling yang sama-sama bertambah 2 (+2): larik pertama (32, 34, 36, 38) dan larik kedua (21, 23, 25, 27).'),
  q(14, 'deret', '6   12   24   ....   96   192', ['28', '38', '48', '58', '68'], 'C',
    'Pola deret tersebut adalah dikali 2 (n x 2). Jadi, 24 x 2 = 48.'),
  q(15, 'deret', '21   31   40   ....   55   61   66   ....   73', ['46 dan 68', '47 dan 69', '48 dan 70', '49 dan 71', '50 dan 72'], 'C',
    'Pola penambahan menurun berturut-turut: +10, +9, +8, +7, +6, +5, +4, +3. Jadi, 40 + 8 = 48 dan 66 + 4 = 70.'),
  q(16, 'deret', '47   46   44   41   37   40   42   ....', ['43', '44', '45', '46', '47'], 'A',
    'Pola selisih berurutan adalah -1, -2, -3, -4, lalu berbalik +3, +2, +1. Jadi, 42 + 1 = 43.'),
  q(17, 'deret', '9   3   12   15   ....   42   69   ....   180', ['17 dan 70', '19 dan 84', '21 dan 98', '25 dan 100', '27 dan 111'], 'E',
    'Setiap suku merupakan jumlah dua suku sebelumnya (pola Fibonacci): 9 + 3 = 12, 3 + 12 = 15, maka 12 + 15 = 27 dan 42 + 69 = 111.'),
  q(18, 'deret', '39   3   33   6   27   9   ....   ....', ['25 dan 10', '24 dan 11', '23 dan 11', '22 dan 12', '21 dan 12'], 'E',
    'Terdapat 2 larik: larik pertama berkurang 6 (39, 33, 27, 21) dan larik kedua bertambah 3 (3, 6, 9, 12). Jadi, 21 dan 12.'),
  q(19, 'deret', '8   24   12   36   18   ....   ....', ['40 dan 20', '45 dan 22', '47 dan 24', '52 dan 25', '54 dan 27'], 'E',
    'Pola bergantian x3 dan :2. Jadi, 18 x 3 = 54 dan 54 : 2 = 27.'),
  q(20, 'deret', '11   18   27   ....   51   ....', ['38 dan 66', '43 dan 68', '46 dan 70', '48 dan 71', '50 dan 74'], 'A',
    'Pola penambahan bilangan ganjil berurutan: +7, +9, +11, +13, +15. Jadi, 27 + 11 = 38 dan 51 + 15 = 66.'),

  // B. MATEMATIKA BERPOLA (21-40)
  q(21, 'berpola', 'Tentukanlah nilai x pada kolom berikut ini!', ['1', '4', '16', '64', '256'], 'A',
    'Pola bilangan pada tabel adalah dibagi 4 (n : 4) baik secara mendatar maupun menurun. Jadi, x = 4 : 4 = 1.', {
      promptHtml: `<p>Tentukanlah nilai <strong>x</strong> pada kolom berikut ini!</p>${matrixTable([[256, 64, 4], [64, 16, 4], [4, 4, 'x']], 'Tabel soal 21')}`,
    }),
  q(22, 'berpola', 'Tentukanlah nilai x!', ['1', '8', '14', '22', '29'], 'C',
    'Pola secara mendatar: kolom 1 + kolom 2 = kolom 3 (7 + 8 = 15; 15 + 22 = 37). Jadi, 8 + x = 22 sehingga x = 22 - 8 = 14.', {
      promptHtml: `<p>Tentukanlah nilai <strong>x</strong>!</p>${matrixTable([[7, 8, 15], [8, 'x', 22], [15, 22, 37]], 'Tabel soal 22')}`,
    }),
  q(23, 'berpola', 'Berapakah nilai bilangan pada kolom di bawah ini?', ['0', '1', '3', '7', '13'], 'C',
    'Pola tiap baris: (kolom 1 x kolom 2) : kolom 3 = kolom 4. Cek baris 2: (24 x 5) : 4 = 30. Baris 3: (67 x 5) : 5 = 67. Maka baris 1: (9 x 9) : 27 = 3.', {
      promptHtml: `<p>Berapakah nilai bilangan pada kolom yang kosong di bawah ini?</p>${matrixTable([[9, 9, 27, '....'], [24, 5, 4, 30], [67, 5, 5, 67]], 'Tabel soal 23')}`,
    }),
  q(24, 'berpola', 'Berapakah nilai bilangan a pada kolom di atas?', ['9', '10', '11', '12', '13'], 'E',
    'Pola mendatar adalah +4, -3, +2, -1 dan pola menurun adalah +2, +3, +4, +5. Jadi, a = 9 + 4 = 13 (mendatar) atau 11 + 2 = 13 (menurun).', {
      promptHtml: `<p>Perhatikan tabel bilangan berikut (untuk soal no. 24-25), kemudian tentukan nilai <strong>a</strong>!</p>${SHARED_MATRIX_24_25}`,
    }),
  q(25, 'berpola', 'Berapakah nilai bilangan b pada kolom di atas?', ['16', '17', '18', '19', '21'], 'D',
    'Dengan pola yang sama (mendatar +4, -3, +2, -1; menurun +2, +3, +4, +5), nilai b = 17 + 2 = 19 (mendatar) atau 15 + 4 = 19 (menurun).', {
      promptHtml: `<p>Perhatikan tabel bilangan berikut (untuk soal no. 24-25), kemudian tentukan nilai <strong>b</strong>!</p>${SHARED_MATRIX_24_25}`,
    }),
  q(26, 'berpola', 'Berapakah nilai x?', ['6', '10', '13', '17', '20'], 'C',
    'Pola tiap baris: (kolom 1 + kolom 2) : kolom 3 = kolom 4. Cek baris 1: (17 + 17) : 2 = 17. Baris 2: (9 + 12) : 3 = 7. Maka x = (63 + 28) : 7 = 13.', {
      promptHtml: `<p>Berapakah nilai <strong>x</strong>?</p>${matrixTable([[17, 17, 2, 17], [9, 12, 3, 7], [63, 28, 7, 'x']], 'Tabel soal 26')}`,
    }),
  q(27, 'berpola', 'Tentukanlah nilai x pada kolom di bawah ini!', ['11', '12', '16', '17', '20'], 'B',
    'Pola tiap baris: (kolom 1)^2 + kolom 2 = kolom 3. Cek baris 2: 11^2 + 1 = 122. Baris 3: 4^2 + 7 = 23. Maka x = 2^2 + 8 = 12.', {
      promptHtml: `<p>Tentukanlah nilai <strong>x</strong> pada kolom di bawah ini!</p>${matrixTable([[2, 8, 'x'], [11, 1, 122], [4, 7, 23]], 'Tabel soal 27')}`,
    }),
  q(28, 'berpola', 'Berapakah nilai x?', ['66', '77', '88', '99', '111'], 'D',
    'Setiap kolom ke kanan merupakan hasil perkalian 3 (x 3). Cek: 21 x 3 = 63, 63 x 3 = 189; 5 x 3 = 15, 15 x 3 = 45. Maka x = 33 x 3 = 99.', {
      promptHtml: `<p>Berapakah nilai <strong>x</strong>?</p>${matrixTable([[11, 33, 'x'], [21, 63, 189], [5, 15, 45]], 'Tabel soal 28')}`,
    }),
  q(29, 'berpola', 'Berapakah nilai x?', ['2', '4', '8', '16', '32'], 'B',
    'Pola bilangan adalah dibagi 2 (n : 2) baik mendatar maupun menurun. Jadi, x = 8 : 2 = 4.', {
      promptHtml: `<p>Berapakah nilai <strong>x</strong>?</p>${matrixTable([[32, 16, 8], [16, 8, 'X'], [8, 4, 2]], 'Tabel soal 29')}`,
    }),
  q(30, 'berpola', 'Tentukanlah nilai x!', ['8', '9', '10', '11', '12'], 'A',
    'Pola bilangan adalah dikurangi 8 (n - 8) baik mendatar maupun menurun. Jadi, x = 16 - 8 = 8.', {
      promptHtml: `<p>Tentukanlah nilai <strong>x</strong>!</p>${matrixTable([[40, 32, 24], [32, 24, 16], [24, 16, 'x']], 'Tabel soal 30')}`,
    }),
  q(31, 'berpola', 'Perhatikan gambar di bawah ini dan isilah angka yang kosong tersebut!', ['9', '11', '12', '14', '15'], 'B',
    'Polanya adalah (atas kiri + atas kanan) - (bawah kiri + bawah kanan) = tengah. Cek: (4 + 23) - (1 + 6) = 20; (32 + 4) - (27 + 4) = 5. Jadi, (15 + 6) - (8 + 2) = 11.', {
      diagramId: 'N-31',
    }),
  q(32, 'berpola', 'Perhatikan bilangan pada gambar di bawah ini dan isilah bagian yang kosong tersebut!', ['23', '33', '47', '49', '57'], 'C',
    'Polanya adalah jumlah keempat bilangan dalam lingkaran sama dengan bilangan di lonjong kanan: a + b + c + d = x. Cek: 42 + 3 + 6 + 11 = 62. Jadi, 4 + 19 + 21 + 3 = 47.', {
      diagramId: 'N-32',
    }),
  q(33, 'berpola', 'Tentukanlah nilai x pada gambar di bawah ini!', ['51', '70', '80', '90', '95'], 'B',
    'Polanya adalah (bulat kiri + bulat kanan) x kotak tengah = segi enam bawah. Cek: (2 + 3) x 6 = 30; (6 + 11) x 3 = 51. Jadi, (7 + 7) x 5 = 70.', {
      diagramId: 'N-33',
    }),
  q(34, 'berpola', 'Perhatikan gambar di bawah ini, kemudian tentukan nilai angka yang kosong!', ['7', '10', '13', '16', '19'], 'A',
    'Polanya adalah (oval bawah kiri + oval bawah kanan) : oval atas kiri = oval atas kanan. Cek: (3 + 18) : 7 = 3; (20 + 16) : 3 = 12. Jadi, (18 + 24) : 6 = 7.', {
      diagramId: 'N-34',
    }),
  q(35, 'berpola', 'Perhatikan gambar tersebut dan isilah yang kosong!', ['40', '42', '44', '46', '48'], 'A',
    'Polanya adalah (kiri atas - kiri bawah) x (kanan atas - kanan bawah) = tengah. Cek: (16 - 7) x (5 - 4) = 9 x 1 = 9. Jadi, (7 - 3) x (12 - 2) = 4 x 10 = 40.', {
      diagramId: 'N-35',
    }),
  q(36, 'berpola', 'Perhatikan gambar di bawah ini dan isilah angka yang kosong tersebut!', ['9', '10', '11', '12', '13'], 'A',
    'Polanya adalah (oval kiri x oval kanan) : batang tengah = segitiga atas. Cek: (9 x 11) : 33 = 3; (3 x 14) : 6 = 7. Jadi, (12 x 15) : 20 = 9.', {
      diagramId: 'N-36',
    }),
  q(37, 'berpola', 'Tentukanlah nilai x pada gambar di bawah ini!', ['51', '63', '66', '69', '78'], 'B',
    'Polanya adalah bilangan kiri x bilangan kanan = bilangan di tengah segitiga. Cek: 5 x 6 = 30. Jadi, 9 x 7 = 63.', {
      diagramId: 'N-37',
    }),
  q(38, 'berpola', 'Tentukanlah nilai x pada gambar di bawah ini!', ['3', '4', '5', '6', '7'], 'A',
    'Polanya adalah segi enam kiri - segi enam kanan = lingkaran tengah. Cek: 78 - 38 = 40; 5 - 4 = 1. Jadi, 21 - 18 = 3.', {
      diagramId: 'N-38',
    }),
  q(39, 'berpola', 'Tentukanlah nilai x pada gambar di bawah ini!', ['7', '8', '9', '10', '11'], 'A',
    'Polanya adalah akar kuadrat dari jumlah lima bilangan di baris atas menghasilkan bilangan di bawah. Cek: akar(14 + 20 + 63 + 14 + 10) = akar(121) = 11. Jadi, x = akar(15 + 6 + 9 + 7 + 12) = akar(49) = 7.', {
      diagramId: 'N-39',
    }),
  q(40, 'berpola', 'Perhatikan gambar di bawah ini dan isilah angka yang kosong tersebut!', ['7', '8', '11', '12', '16'], 'A',
    'Polanya adalah (baris jendela atas) - (baris jendela bawah) = atap. Cek: (12 + 5) - (6 + 8) = 17 - 14 = 3; (36 + 1) - (23 + 10) = 37 - 33 = 4. Jadi, (6 + 19) - (9 + 9) = 25 - 18 = 7.', {
      diagramId: 'N-40',
    }),

  // C. ARITMETIKA DAN ALJABAR (41-60)
  q(41, 'aritmetika', '√1.681 + 1 = ....', ['42', '36', '14', '19', '21'], 'A',
    'Akar dari 1.681 adalah 41. Maka 41 + 1 = 42.', {
      promptHtml: `<p class="math-expr">${sqrt('1.681')} + 1 = ....</p>`,
    }),
  q(42, 'aritmetika', 'Dari persamaan berikut, 3x + 6 = 18 - 3y maka nilai x = ....', ['6 + y', '3 - 2y', '4 - y', 'y + 1', '4 + y'], 'C',
    '3x + 6 = 18 - 3y => 3x = 12 - 3y => x = (12 - 3y) / 3 = 4 - y.'),
  q(43, 'aritmetika', '(70 - 30) x 15% = ....', ['60', '6', '80', '25', '10'], 'B',
    '(70 - 30) x 15% = 40 x 0,15 = 6.'),
  q(44, 'aritmetika', '1/8 = ....%', ['1,25%', '12,5%', '0,125%', '0,0125%', '0,00125%'], 'B',
    '1/8 x 100% = 12,5%.', {
      promptHtml: `<p class="math-expr">${frac('1', '8')} = ....%</p>`,
    }),
  q(45, 'aritmetika', 'Jika a*b = a² + ab + b² maka 3*x = ....', [
    { text: '9 + 3x³', html: '9 + 3x<sup>3</sup>' },
    { text: '6 + 3x³', html: '6 + 3x<sup>3</sup>' },
    { text: '9 - 3x³', html: '9 - 3x<sup>3</sup>' },
    { text: '6 - 3x³', html: '6 - 3x<sup>3</sup>' },
    { text: '12 + 4x²', html: '12 + 4x<sup>2</sup>' },
  ], 'A', 'Substitusi a = 3 dan b = x: 3*x = 3² + 3x + x² = 9 + 3x + x². Pada buku sumber, suku 3x + x² salah disederhanakan menjadi 3x³ sehingga diarahkan ke opsi A (9 + 3x³).', {
    promptHtml: `<p class="math-expr">Jika a*b = a<sup>2</sup> + ab + b<sup>2</sup> maka 3*x = ....</p>`,
    errataNote: 'Catatan aljabar PDF: secara matematis 3² + 3x + x² = 9 + 3x + x² (suku 3x dan x² tidak sejenis sehingga tidak dapat dijumlahkan menjadi 3x³). Karena seluruh pilihan di PDF memakai format cetak tersebut, kunci mengikuti opsi A.',
  }),
  q(46, 'aritmetika', '1,67 + 5,2 + 3,86 + 0,66 = ....', ['15,11', '11,45', '26,87', '20,68', '11,39'], 'E',
    '1,67 + 5,20 = 6,87; 6,87 + 3,86 = 10,73; 10,73 + 0,66 = 11,39.'),
  q(47, 'aritmetika', 'Dalam 30 hari terdapat .... jam.', ['180 jam', '720 jam', '360 jam', '160 jam', '300 jam'], 'B',
    '1 hari = 24 jam. Maka 30 hari = 30 x 24 = 720 jam.'),
  q(48, 'aritmetika', '22 x 2 = ....', ['44', '24', '144', '56', '81'], 'A',
    '22 x 2 = 44.'),
  q(49, 'aritmetika', '33 + x³ = 49 - x³ maka nilai x adalah ....', ['3', '17', '2', '1', '5'], 'C',
    '33 + x³ = 49 - x³ => x³ + x³ = 49 - 33 => 2x³ = 16 => x³ = 8 => x = 2.', {
      promptHtml: `<p class="math-expr">33 + x<sup>3</sup> = 49 - x<sup>3</sup> maka nilai x adalah ....</p>`,
    }),
  q(50, 'aritmetika', '[(8)² : 4) - (2)³] = ....', ['8', '10', '16', '0', '4'], 'A',
    '(64 : 4) - 8 = 16 - 8 = 8.', {
      promptHtml: `<p class="math-expr">[(8)<sup>2</sup> : 4 - (2)<sup>3</sup>] = ....</p>`,
    }),
  q(51, 'aritmetika', '√(7 - 1,71) - √(2 - 0,31) = ....', ['2', '1', '9', '6', '17'], 'B',
    '√(5,29) - √(1,69) = 2,3 - 1,3 = 1.', {
      promptHtml: `<p class="math-expr">${sqrt('(7 - 1,71)')} - ${sqrt('(2 - 0,31)')} = ....</p>`,
    }),
  q(52, 'aritmetika', 'Jika diketahui p = 2, q = 6, dan r = (p + q) + p², berapakah nilai pqr?', ['100', '144', '216', '361', '420'], 'B',
    'r = (2 + 6) + 2² = 8 + 4 = 12. Maka pqr = 2 x 6 x 12 = 144.', {
      promptHtml: `<p>Jika diketahui p = 2, q = 6, dan r = (p + q) + p<sup>2</sup>, berapakah nilai pqr?</p>`,
    }),
  q(53, 'aritmetika', '0,13 = .... %', ['13%', '16,9%', '27%', '40%', '51%'], 'A',
    '0,13 x 100% = 13%.'),
  q(54, 'aritmetika', '32 x 8,61 = ....', ['275,52', '153,08', '720', '48,14', '30,54'], 'A',
    '32 x 8,61 = 275,52.'),
  q(55, 'aritmetika', 'Sederhanakanlah persamaan [(x + y)(x - y)] / (y² - x²) menjadi ....', ['2x + y', '1', 'x + y', 'y - x', 'y + x'], 'B',
    'Pembahasan PDF menuliskan bentuk pembilang sebagai (x + y)(y - x) lalu memfaktorkan penyebut y² - x² = (y - x)(y + x) sehingga hasilnya (x + y)/(y + x) = 1.', {
      promptHtml: `<p>Sederhanakanlah persamaan berikut:</p><p class="math-expr">${frac('[(x + y)(x - y)]', 'y<sup>2</sup> - x<sup>2</sup>')} menjadi ....</p>`,
      errataNote: 'Catatan aljabar PDF: soal tercetak (x - y) pada pembilang, yang secara tepat bernilai -1. Namun pembahasan PDF menggunakan (y - x) sehingga menghasilkan 1 (opsi B), dan -1 tidak tersedia di pilihan.',
    }),
  q(56, 'aritmetika', 'Manakah di antara nilai berikut yang lebih besar dari 1?', [
    { text: '6/12', html: frac('6', '12') },
    { text: '√1', html: sqrt('1') },
    { text: '(0,5)²', html: '(0,5)<sup>2</sup>' },
    { text: '2/3', html: frac('2', '3') },
    { text: '0,01 / 0,001', html: frac('0,01', '0,001') },
  ], 'E', 'Cek tiap pilihan: 6/12 = 0,5; √1 = 1; (0,5)² = 0,25; 2/3 = 0,67; sedangkan 0,01 / 0,001 = 10 (> 1).'),
  q(57, 'aritmetika', '(1³)² + 3² - 2³ = ....', ['8', '4', '2', '6', '-2'], 'C',
    '1 + 9 - 8 = 2.', {
      promptHtml: `<p class="math-expr">(1<sup>3</sup>)<sup>2</sup> + 3<sup>2</sup> - 2<sup>3</sup> = ....</p>`,
    }),
  q(58, 'aritmetika', 'Tentukan nilai x dari persamaan 12x - 36 = 0', ['8', '3', '24', '48', '2'], 'B',
    '12x = 36 => x = 36 : 12 = 3.'),
  q(59, 'aritmetika', 'Jika x = 1/60 dan y = 60% maka ....', [
    'x > y',
    'x < y',
    'x = y',
    'x dan y tidak dapat ditentukan',
    { text: 'x² > y', html: 'x<sup>2</sup> > y' },
  ], 'B', 'x = 1/60 = 0,0167 dan y = 60% = 0,6. Jadi, x < y.', {
    promptHtml: `<p class="math-expr">Jika x = ${frac('1', '60')} dan y = 60% maka ....</p>`,
  }),
  q(60, 'aritmetika', '√(63 + 40 + 41) x √(9 + 7) = ....', ['16', '44', '36', '48', '64'], 'D',
    '√144 x √16 = 12 x 4 = 48.', {
      promptHtml: `<p class="math-expr">${sqrt('(63 + 40 + 41)')} &times; ${sqrt('(9 + 7)')} = ....</p>`,
    }),

  // D. SOAL CERITA (61-100)
  q(61, 'cerita', 'Skala pada peta 4 : 1.000.000. Jika jarak antara Kota A dan Kota B pada peta 24 cm, berapa jarak sesungguhnya kedua kota tersebut?', ['26 km', '30 km', '45 km', '50 km', '60 km'], 'E',
    'Jarak sesungguhnya = jarak peta : skala = 24 cm x (1.000.000 / 4) = 6.000.000 cm = 60 km (ingat: 1 km = 100.000 cm).'),
  q(62, 'cerita', 'Sumaryadi bekerja selama 6 hari dalam seminggu dengan bayaran Rp31.250 per hari kerja dan Rp20.000 per jam lembur. Dalam sebulan bekerja, ia menerima gaji sebesar Rp1.030.000. Berapa jumlah jam lemburnya dalam sebulan?', ['7 jam', '9 jam', '12 jam', '14 jam', '17 jam'], 'D',
    'Penghasilan normal 1 bulan (4 minggu) = 6 x 4 x Rp31.250 = Rp750.000. Penghasilan lembur = Rp1.030.000 - Rp750.000 = Rp280.000. Lama lembur = Rp280.000 : Rp20.000 = 14 jam.'),
  q(63, 'cerita', 'Ratu mempunyai uang sebesar Rp1.101.500. Uang itu digunakan untuk membeli lemari dengan harga Rp700.950, dibelikan tas Rp215.000, dan sepatu Rp170.000. Sisa uang Ratu adalah ....', ['Rp5.010', 'Rp8.500', 'Rp10.515', 'Rp13.700', 'Rp15.550'], 'E',
    'Total pengeluaran = Rp700.950 + Rp215.000 + Rp170.000 = Rp1.085.950. Sisa uang = Rp1.101.500 - Rp1.085.950 = Rp15.550.'),
  q(64, 'cerita', 'Jika x rupiah dibagi rata kepada n orang, setiap orang memperoleh bagian Rp400. Jika seorang lagi bergabung pada kelompok itu dengan jumlah uang yang sama, setiap orang akan memperoleh Rp300. Berapa rupiahkah uang itu?', ['Rp1.200', 'Rp900', 'Rp870', 'Rp750', 'Rp500'], 'A',
    'x = 400n dan x = 300(n + 1). Maka 400n = 300n + 300 => 100n = 300 => n = 3. Jadi, x = 400 x 3 = Rp1.200.'),
  q(65, 'cerita', 'Umur rata-rata dari suatu kelompok yang terdiri atas siswa dan guru adalah 25 tahun. Jika umur rata-rata siswa adalah 17 tahun dan umur rata-rata guru adalah 41 tahun, berapakah perbandingan banyaknya siswa dan guru?', ['1 : 2', '1 : 3', '2 : 5', '2 : 7', '3 : 1'], 'A',
    'Misalkan jumlah siswa = x dan guru = y. (x + y)25 = 17x + 41y => 25x + 25y = 17x + 41y => 8x = 16y => x = 2y. Kunci PDF memilih A (1 : 2).', {
      errataNote: 'Catatan aljabar PDF: dari persamaan 8x = 16y diperoleh x = 2y, yang secara matematis berarti perbandingan siswa : guru (x : y) = 2 : 1 (sedangkan guru : siswa = 1 : 2). Karena 2 : 1 tidak tersedia pada opsi, kunci tetap mengikuti PDF (A).',
    }),
  q(66, 'cerita', 'Seorang pengusaha menjual jagung dan gula menggunakan truk. Pengusaha tersebut membeli jagung dengan harga Rp5.000 per kilogram dan gula Rp7.000 per kilogram. Modal yang tersedia Rp1.770.000. Jumlah jagung dan gula dalam truk tidak lebih dari 300 kg. Jika harga jual jagung Rp5.500 per kilogram dan gula (tertulis gandum di PDF) Rp7.200 per kilogram maka laba maksimum yang diperoleh adalah ....', ['Rp180.000', 'Rp350.000', 'Rp109.500', 'Rp500.000', 'Rp560.000'], 'C',
    'Dengan eliminasi 5x + 7y = 1.770 dan x + y = 300 diperoleh y = 135 kg dan x = 165 kg. Penjualan = 5.500(165) + 7.200(135) = Rp1.879.500. Laba pada titik potong = Rp1.879.500 - Rp1.770.000 = Rp109.500.', {
      errataNote: 'Catatan program linear: laba di titik pojok (x=300, y=0) sebenarnya Rp150.000 (karena margin jagung Rp500/kg > gula Rp200/kg), namun Rp150.000 tidak ada pada pilihan. Pembahasan PDF menggunakan titik potong kedua kendala yaitu Rp109.500 (C).',
    }),
  q(67, 'cerita', 'Tiga mobil pemadam kebakaran secara bersamaan mampu memadamkan kebakaran dalam waktu 1 jam 20 menit. Berapa waktu yang dibutuhkan untuk menyelesaikan pekerjaan yang sama apabila ada lima mobil pemadam kebakaran pada saat itu?', ['1 jam', '60 menit', '56 menit', '52 menit', '48 menit'], 'E',
    'Perbandingan berbalik nilai: 1 jam 20 menit = 80 menit. 5 x n = 3 x 80 => n = 240 : 5 = 48 menit.'),
  q(68, 'cerita', 'Wisnu meminjam uang pada temannya sebesar Rp650.000. Setelah sebulan Wisnu membayar beserta bunga sebesar Rp715.000. Berapa persentase bunga yang harus dibayarkan pada temannya?', ['10%', '19%', '22%', '31,77%', '33%'], 'A',
    'Besar bunga = Rp715.000 - Rp650.000 = Rp65.000. Persentase bunga = (65.000 / 650.000) x 100% = 10%.'),
  q(69, 'cerita', 'Sebuah tabung mempunyai luas alas 50 cm² dan volume isi tabung 100 liter. Tinggi tabung itu ialah ....', ['2.000 cm', '1.800 cm', '1.780 cm', '1.650 cm', '1.200 cm'], 'A',
    '1 liter = 1.000 cm³, jadi 100 liter = 100.000 cm³. Tinggi = Volume : Luas alas = 100.000 : 50 = 2.000 cm.'),
  q(70, 'cerita', 'Sumaryadi mengambil uang tabungannya sebesar 15% dari total. Jika diperlukan uang sebesar Rp450.000 untuk mengembalikan ke saldo semula maka berapakah tabungan Sumaryadi sebelum diambil?', ['Rp3.000.000', 'Rp2.907.000', 'Rp2.550.000', 'Rp1.004.900', 'Rp1.000.900'], 'A',
    '15% x saldo awal = Rp450.000 => saldo awal = Rp450.000 : 0,15 = Rp3.000.000.'),
  q(71, 'cerita', 'Ibu merencanakan membeli piring dan gelas. Jumlah kedua macam barang tersebut 63 buah dan jumlah gelas adalah enam kali lebih banyak dari jumlah piring. Berapakah jumlah gelas yang akan dibeli Ibu?', ['19', '23', '30', '41', '54'], 'E',
    'Misal piring = x, gelas = y = 6x. Maka x + 6x = 63 => 7x = 63 => x = 9. Jumlah gelas = 6 x 9 = 54.'),
  q(72, 'cerita', 'Berdasarkan tabel di bawah ini, hitunglah nilai rata-ratanya!', ['5', '8,83', '10,83', '13,38', '16,38'], 'E',
    'Titik tengah (xi) tiap kelas: 3, 8, 13, 18, 23, 28. Jumlah f.xi = (4x3) + (8x8) + (2x13) + (6x18) + (9x23) + (5x28) = 12 + 64 + 26 + 108 + 207 + 140 = 557. Total frekuensi = 34. Rata-rata = 557 / 34 = 16,38.', {
      promptHtml: `<p>Berdasarkan tabel di bawah ini, hitunglah nilai rata-ratanya!</p>${freqTable([['1 - 5', 4], ['6 - 10', 8], ['11 - 15', 2], ['16 - 20', 6], ['21 - 25', 9], ['26 - 30', 5]])}`,
    }),
  q(73, 'cerita', 'Toko Rejeki mempunyai stok gandum yang disimpan di empat tempat, masing-masing sebanyak 700 kg, 4,9 ton, 3 ton, dan 1.900 kg. Gandum-gandum tersebut akan dipindahkan dengan truk berdaya angkut 2 1/10 ton. Berapa kalikah truk tersebut harus mengangkut hingga semuanya terangkut?', ['2 kali', '3 kali', '4 kali', '5 kali', '6 kali'], 'D',
    'Total gandum = 0,7 ton + 4,9 ton + 3 ton + 1,9 ton = 10,5 ton. Daya angkut truk = 2 1/10 ton = 2,1 ton. Jumlah angkut = 10,5 : 2,1 = 5 kali.', {
      promptHtml: `<p>Toko Rejeki mempunyai stok gandum yang disimpan di empat tempat, masing-masing menyimpan sebanyak 700 kg, 4,9 ton, 3 ton, dan 1.900 kg. Gandum-gandum tersebut akan dipindahkan dengan menggunakan truk yang mempunyai daya angkut 2${frac('1', '10')} ton. Berapa kalikah truk tersebut harus mengangkut hingga semuanya terangkut?</p>`,
    }),
  q(74, 'cerita', 'Jika bilangan bulat 12 adalah bilangan kelima dari sembilan bilangan bulat berurutan maka jumlah kesembilan bilangan tersebut adalah ....', ['57', '89', '108', '129', '200'], 'C',
    'Kesembilan bilangan berurutan tersebut adalah 8, 9, 10, 11, 12, 13, 14, 15, 16. Karena 12 adalah suku tengah, jumlahnya = 9 x 12 = 108.'),
  q(75, 'cerita', 'Ibu membeli kue yang dapat bertahan selama 1 minggu. Jika kue tersebut sudah disimpan selama tiga hari 18 jam, berapa sisa waktu kue dapat bertahan?', ['1 hari 20 jam', '2 hari semalam', '3 hari 6 jam', '88 jam', 'Seminggu'], 'C',
    '1 minggu = 7 x 24 jam = 168 jam. Sudah disimpan = (3 x 24) + 18 = 90 jam. Sisa waktu = 168 - 90 = 78 jam = 3 hari 6 jam.'),
  q(76, 'cerita', 'Desa Suka Maju sedang mengadakan pemilihan calon RT. Calon RT A mendapat suara 1/2 lebih banyak dari calon RT B, dan calon RT B mendapat suara 2/4 lebih sedikit dari calon RT C. Jika calon RT C mendapat 652 suara, berapakah jumlah suara yang didapat calon RT A?', ['489', '470', '444', '390', '389'], 'A',
    'RT B = (1 - 2/4) x 652 = 1/2 x 652 = 326 suara. RT A = (1 + 1/2) x 326 = 3/2 x 326 = 489 suara.'),
  q(77, 'cerita', 'Angka kelima dari sederet angka adalah 20. Jika mempunyai selisih -4 dari angka sebelumnya maka berapakah nilai angka yang berada dalam posisi kedelapan?', ['4', '5', '12', '15', '20'], 'A',
    'Rumus Un = a + (n - 1)b dengan U5 = 20 dan b = -4 => a = 36. Secara tepat U8 = 20 + 3(-4) = 8; pada pembahasan PDF tertulis salah hitung 32 + (-28) = 4 (opsi A).', {
      errataNote: 'Catatan hitung PDF: dari U5 = 20 dan beda -4, urutan sukunya adalah U5=20, U6=16, U7=12, U8=8. Pembahasan PDF salah menyalin a=36 menjadi 32 sehingga menulis 32 - 28 = 4. Karena 8 tidak ada di opsi, kunci mengikuti PDF (A).',
    }),
  q(78, 'cerita', 'Jika X adalah luas lingkaran berjari-jari 4 m dan Y adalah luas lingkaran berjari-jari 6 m maka ....', ['X < Y', 'X > Y', 'X = Y', 'X >= Y', 'Hubungan X dan Y tidak dapat ditentukan'], 'A',
    'X = pi x 4² = 16 pi, sedangkan Y = pi x 6² = 36 pi. Jadi, X < Y.'),
  q(79, 'cerita', 'Berapakah bilangan bulat terkecil yang merupakan penjumlahan dari tiga bilangan prima berbeda yang masing-masing besarnya lebih dari 6?', ['10', '22', '30', '31', '47'], 'D',
    'Tiga bilangan prima terkecil yang lebih besar dari 6 adalah 7, 11, dan 13. Jumlahnya = 7 + 11 + 13 = 31.'),
  q(80, 'cerita', 'Sebuah roda berdiameter 17 inci berputar 200 kali untuk menempuh jarak tertentu. Jika roda berdiameter 25 inci harus menempuh jarak yang sama, berapa putaran yang harus dilakukan roda kedua?', ['136 putaran', '132 putaran', '129 putaran', '126 putaran', '125 putaran'], 'A',
    'Jarak sama berarti d1 x n1 = d2 x n2 => 17 x 200 = 25 x n2 => 3.400 = 25 n2 => n2 = 136 putaran.'),
  q(81, 'cerita', 'Toko Akbar mampu membuat sepatu sebanyak 112 pasang dalam waktu 16 hari. Sedangkan, Toko Sakti mampu membuat sepatu sebanyak 99 pasang dalam waktu 9 hari. Jika mereka bekerja sama, berapakah waktu yang dibutuhkan untuk membuat 279 pasang sepatu?', ['16 hari', '20 hari', '25 hari', '28 hari', '31 hari'], 'A',
    'Kecepatan Toko Akbar = 112/16 = 7 pasang/hari. Kecepatan Toko Sakti = 99/9 = 11 pasang/hari. Bersama-sama = 18 pasang/hari. Waktu = 279 / 18 = 15,5 hari (dibulatkan 16 hari).'),
  q(82, 'cerita', 'Perbandingan nilai ujian Rama dan Sinta adalah 1 : 3. Jika nilai ujian Rama dan Sinta berjumlah 20, berapakah masing-masing nilai Rama dan Sinta?', [
    'Nilai ujian Rama 5 dan nilai Sinta 15',
    'Nilai ujian Rama 15 dan nilai Sinta 5',
    'Nilai ujian Rama 12,5 dan nilai Sinta 7,5',
    'Nilai ujian Rama 7,5 dan nilai Sinta 12,5',
    'Nilai ujian Rama 10 dan nilai Sinta 10',
  ], 'A', 'Nilai Rama = (1 / 4) x 20 = 5. Nilai Sinta = (3 / 4) x 20 = 15.'),
  q(83, 'cerita', 'Sebuah tiang A memiliki tinggi 3 m menghasilkan bayangan sepanjang 4,1 m. Pada tiang B mempunyai bayangan sepanjang 2 m, berapakah tinggi tiang B sebenarnya?', ['1,79 m', '1,61 m', '1,55 m', '1,46 m', '1,32 m'], 'D',
    'Perbandingan senilai: 3 / 4,1 = x / 2 => x = 6 / 4,1 = 1,46 m.'),
  q(84, 'cerita', 'Ayah memiliki uang Rp380.000. Ayah memberikan uang kepada tiga orang anaknya masing-masing Rp45.000, membeli peralatan memancing seharga Rp160.000, dan membeli umpan Rp5.000. Berapakah sisa uang Ayah sekarang?', ['Rp100.000', 'Rp80.000', 'Rp78.900', 'Rp50.080', 'Rp44.000'], 'B',
    'Total pengeluaran = (3 x Rp45.000) + Rp160.000 + Rp5.000 = Rp135.000 + Rp165.000 = Rp300.000. Sisa = Rp380.000 - Rp300.000 = Rp80.000.'),
  q(85, 'cerita', 'Jumlah dua buah bilangan adalah 25. Apabila yang besar dibagi dengan yang kecil hasilnya adalah 7 dan sisanya 1. Dengan demikian, selisih kedua bilangan tersebut adalah ....', ['19', '20', '21', '22', '23'], 'A',
    'a + b = 25 dan a = 7b + 1. Substitusi: 8b + 1 = 25 => 8b = 24 => b = 3, sehingga a = 22. Selisih a - b = 22 - 3 = 19.'),
  q(86, 'cerita', 'Handoko menabung di bank sebesar Rp340.000 dan mendapat bunga 0,3% per bulan. Tentukan besar tabungan Handoko setelah setahun menabung ....', ['Rp352.240', 'Rp355.000', 'Rp367.909', 'Rp370.000', 'Rp387.000'], 'A',
    'Bunga per bulan = 0,3% x Rp340.000 = Rp1.020. Bunga 12 bulan = 12 x Rp1.020 = Rp12.240. Total tabungan = Rp340.000 + Rp12.240 = Rp352.240.'),
  q(87, 'cerita', 'Pak Yadi memiliki sebidang tanah berbentuk persegi panjang dengan luas 735 m² dan lebar 35 m. Berapakah panjang dari sebidang tanah milik Pak Yadi tersebut?', ['11 m', '18 m', '21 m', '26 m', '29 m'], 'C',
    'Panjang = Luas : lebar = 735 : 35 = 21 m.'),
  q(88, 'cerita', 'Dalam ujian, Ady tidak dapat menjawab 12 pertanyaan. Jika Ady mendapat nilai 50%, berapakah jumlah soal seluruhnya?', ['10 soal', '20 soal', '24 soal', '30 soal', '35 soal'], 'C',
    'Jika tidak terjawab 12 soal dan nilai 50%, berarti 12 soal adalah 50% dari total soal. Jadi total soal = 24 soal.'),
  q(89, 'cerita', 'Jika luas sebuah lingkaran adalah sembilan kali luas lingkaran lainnya, berapakah perbandingan jari-jari lingkaran besar terhadap jari-jari lingkaran kecil?', ['1 : 2', '2 : 1', '3 : 1', '3 : 6', '4 : 2'], 'C',
    'L1 = 9 L2 => pi r1² = 9 pi r2² => (r1 / r2)² = 9 => r1 : r2 = 3 : 1.'),
  q(90, 'cerita', 'Jika 11^x = 1.331 dan 9^y = 6.561, manakah pernyataan berikut yang benar?', ['x < y', 'x > y', 'x = y', 'x dan y tak bisa ditentukan', 'xy < y'], 'A',
    '11³ = 1.331 => x = 3. 9⁴ = 6.561 => y = 4. Jadi, x < y.', {
      promptHtml: `<p>Jika 11<sup>x</sup> = 1.331 dan 9<sup>y</sup> = 6.561, manakah pernyataan berikut yang benar?</p>`,
    }),
  q(91, 'cerita', 'Seorang pedagang membeli gula 5 karung, masing-masing beratnya 1 kuintal. Harga setiap karung Rp100.000,00. Jika gula itu dijual dengan harga Rp1.500,00 tiap kilogram, besar keuntungannya adalah ....', ['Rp220.000,00', 'Rp235.000,00', 'Rp240.000,00', 'Rp245.000,00', 'Rp250.000,00'], 'E',
    'Harga beli = 5 x Rp100.000 = Rp500.000. Berat total = 5 x 100 kg = 500 kg. Harga jual = 500 x Rp1.500 = Rp750.000. Keuntungan = Rp750.000 - Rp500.000 = Rp250.000,00.'),
  q(92, 'cerita', 'Jika x rupiah dibagi rata kepada n orang, setiap orang akan memperoleh bagian Rp180.000,00. Jika dua orang lagi bergabung pada kelompok itu dengan jumlah uang yang sama, setiap orang akan memperoleh Rp150.000,00. Berapa rupiah uang itu?', ['Rp1.700.000,00', 'Rp1.750.000,00', 'Rp1.800.000,00', 'Rp1.850.000,00', 'Rp1.900.000,00'], 'C',
    '180.000n = 150.000(n + 2) => 30.000n = 300.000 => n = 10. Jadi x = 180.000 x 10 = Rp1.800.000,00.'),
  q(93, 'cerita', 'Sebuah hotel merencanakan membeli lemari dan kasur. Jumlah kedua macam barang tersebut adalah 140 buah dan jumlah kasur adalah 6 kali lebih banyak dari jumlah lemari. Berapakah jumlah kasur yang akan dibuat?', ['110 buah', '115 buah', '120 buah', '125 buah', '130 buah'], 'C',
    'Misal kasur = x, lemari = y, dengan x = 6y. Maka 6y + y = 140 => 7y = 140 => y = 20. Jumlah kasur = 6 x 20 = 120 buah.'),
  q(94, 'cerita', 'Kantor Indri berjarak 10 kilometer dari rumahnya. Jika Indri mampu berjalan 4 kilometer setiap jam, berapa waktu yang dibutuhkan oleh Indri untuk berjalan pulang-pergi selama seminggu?', ['30 jam', '32 jam', '33 jam', '34 jam', '35 jam'], 'E',
    'Jarak pulang-pergi per hari = 2 x 10 km = 20 km. Waktu per hari = 20 : 4 = 5 jam. Selama 7 hari = 7 x 5 = 35 jam.'),
  q(95, 'cerita', 'Dalam suatu kelas, nilai ujian praktik Andi termasuk urutan 20 dari atas dan juga urutan 19 dari bawah dalam kelas tersebut. Berapa jumlah siswa yang berada dalam kelas tersebut?', ['36 siswa', '37 siswa', '38 siswa', '39 siswa', '40 siswa'], 'C',
    'Ada 19 siswa di atas Andi dan 18 siswa di bawah Andi. Total siswa = 19 + 18 + 1 = 38 siswa.'),
  q(96, 'cerita', 'Dua buah roda berputar secara bersamaan, tetapi dengan kecepatan putaran yang berbeda. Pada saat roda pertama berputar 12 kali, roda kedua berputar 15 kali. Jika roda pertama berputar 32 kali, berapa kali putaran roda kedua?', ['36 kali', '38 kali', '40 kali', '42 kali', '44 kali'], 'C',
    'Perbandingan senilai: 12 / 15 = 32 / x => x = (32 x 15) / 12 = 480 / 12 = 40 kali.'),
  q(97, 'cerita', 'Doni adalah pedagang baju. Ia menjual baju dengan harga Rp120.000,00 dan memperoleh laba 20% dari harga beli. Berapakah modal awal dari barang tersebut?', ['Rp100.000,00', 'Rp110.000,00', 'Rp120.000,00', 'Rp130.000,00', 'Rp140.000,00'], 'A',
    'Harga jual = 120% dari modal. Modal awal = (100% / 120%) x Rp120.000 = Rp100.000,00.'),
  q(98, 'cerita', 'Sebuah lemari mempunyai panjang 28 cm dengan lebar 15 cm dan tinggi 18 cm. Berapakah volume lemari tersebut?', ['7.540 cm³', '7.550 cm³', '7.560 cm³', '7.570 cm³', '7.580 cm³'], 'C',
    'Volume = p x l x t = 28 x 15 x 18 = 7.560 cm³.'),
  q(99, 'cerita', 'Sebuah toko souvenir mendapat pesanan 8 kodi gelang dan dari setiap gelang ia membutuhkan 15 buah mutiara. Berapa lusin mutiara yang dibutuhkan oleh toko tersebut untuk membuat 8 kodi gelang mutiara?', ['190 lusin', '200 lusin', '210 lusin', '220 lusin', '230 lusin'], 'B',
    '1 kodi = 20 buah, jadi 8 kodi = 160 gelang. Total mutiara = 160 x 15 = 2.400 buah = 2.400 : 12 = 200 lusin.'),
  q(100, 'cerita', 'Toko milik Ibu Tina telah menjual 40 bungkus sabun dan sampo. Harga 1 buah sabun Rp2.000,00 dan satu buah sampo Rp4.000,00. Jika uang yang diterima Rp200.000,00 maka jumlah sampo yang terjual adalah ....', ['55 buah', '57 buah', '59 buah', '60 buah', '63 buah'], 'D',
    'Dari x + y = 40 dan 2.000x + 4.000y = 200.000 diperoleh 2.000(40 - y) + 4.000y = 200.000 => 2.000y = 120.000 => y = 60 buah.', {
      errataNote: 'Catatan konsistensi soal PDF: nilai y = 60 lebih besar daripada total barang 40 (menghasilkan x = -20) karena angka uang di soal melebihi nilai maksimum 40 x Rp4.000 = Rp160.000. Namun perhitungan aljabar pada buku sumber menghasilkan 60 buah (D).',
    }),
];
