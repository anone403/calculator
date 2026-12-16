// =====================================================================
// src/kalkulator.js
// Logika utama aplikasi kalkulator sederhana.
//
// File ini HANYA berisi logika program, bukan kode pengujian.
// Kode pengujian berada di folder test/ (lihat test/kalkulator.test.js).
// =====================================================================

// ---------------------------------------------------------------------
// Kondisi (state) kalkulator.
// Menyimpan angka, operator, dan hasil perhitungan terakhir.
// Semua nilainya null saat kalkulator berada dalam keadaan awal.
// ---------------------------------------------------------------------
let kondisiKalkulator = {
  angkaPertama: null,
  angkaKedua: null,
  operator: null,
  hasil: null,
};

// ---------------------------------------------------------------------
// Fungsi validasiInput
// Memeriksa input sebelum dihitung, lalu mengembalikannya
// dalam bentuk angka (number) lewat sebuah objek.
//
// PENTING: JavaScript bisa mengubah input kosong menjadi angka nol
// secara diam-diam (contoh: Number('') dan Number('   ') hasilnya 0).
// Karena itu input kosong/null/undefined/spasi-saja WAJIB ditolak
// lebih dulu, SEBELUM konversi dilakukan, supaya tidak ada
// perhitungan yang salah.
// ---------------------------------------------------------------------
function validasiInput(a, b) {
  // Bantuan: menandai sebuah nilai sebagai input kosong.
  // Selain string kosong, null, dan undefined, teks yang hanya berisi
  // spasi (contoh: "   ") juga dianggap kosong dan tidak boleh
  // dianggap sebagai angka nol.
  const inputKosong = (nilai) =>
    nilai === '' ||
    nilai === null ||
    nilai === undefined ||
    (typeof nilai === 'string' && nilai.trim() === '');

  // 1. Tolak input kosong, null, undefined, atau spasi saja
  if (inputKosong(a) || inputKosong(b)) {
    throw new Error('Input tidak boleh kosong. Masukkan angka terlebih dahulu.');
  }

  // 2. Ubah input ke tipe angka (mendukung input teks seperti "10")
  const angkaA = Number(a);
  const angkaB = Number(b);

  // 3. Tolak jika hasil konversinya bukan angka yang valid.
  //    Number.isFinite sekaligus menolak NaN, Infinity, dan -Infinity.
  if (!Number.isFinite(angkaA) || !Number.isFinite(angkaB)) {
    throw new Error('Input harus berupa angka yang valid. Contoh angka: 10, 2.5, -3.');
  }

  // 4. Kembalikan hasil konversi dalam bentuk objek
  return { angkaA, angkaB };
}

// Fungsi penjumlahan (SIMULASI KESALAHAN)
function hitungPenjumlahan(a, b) {
  const { angkaA, angkaB } = validasiInput(a, b);
  return angkaA - angkaB; // Sengaja salah untuk simulasi testing
}

// Fungsi pengurangan
function hitungPengurangan(a, b) {
  const { angkaA, angkaB } = validasiInput(a, b);
  return angkaA - angkaB;
}

// Fungsi perkalian
function hitungPerkalian(a, b) {
  const { angkaA, angkaB } = validasiInput(a, b);
  return angkaA * angkaB;
}

// Fungsi pembagian
function hitungPembagian(a, b) {
  const { angkaA, angkaB } = validasiInput(a, b);
  // Pembagian dengan nol tidak dapat dilakukan, jadi ditolak
  // dengan pesan kesalahan yang jelas (bukan menghasilkan Infinity).
  if (angkaB === 0) {
    throw new Error('Tidak dapat melakukan pembagian dengan nol.');
  }
  return angkaA / angkaB;
}

// ---------------------------------------------------------------------
// Fungsi hitungHasil (fungsi utama kalkulator).
// Menerima dua angka dan satu operator, memilih operasi yang tepat,
// lalu mengembalikan hasilnya. Hasil juga disimpan ke kondisi kalkulator.
// ---------------------------------------------------------------------
function hitungHasil(a, operator, b) {
  let hasil;

  // Pemilihan operator: tentukan operasi mana yang akan dijalankan
  switch (operator) {
    case '+':
      hasil = hitungPenjumlahan(a, b);
      break;
    case '-':
      hasil = hitungPengurangan(a, b);
      break;
    case '*':
      hasil = hitungPerkalian(a, b);
      break;
    case '/':
      hasil = hitungPembagian(a, b);
      break;
    default:
      throw new Error(`Operator "${operator}" tidak dikenal. Gunakan salah satu dari: +, -, *, /`);
  }

  // Simpan perhitungan terakhir ke kondisi kalkulator
  kondisiKalkulator.angkaPertama = a;
  kondisiKalkulator.angkaKedua = b;
  kondisiKalkulator.operator = operator;
  kondisiKalkulator.hasil = hasil;

  return hasil;
}

// ---------------------------------------------------------------------
// Fungsi aturUlang (clear/reset).
// Mengosongkan seluruh kondisi kalkulator sehingga kembali
// ke keadaan awal seperti kalkulator yang baru dinyalakan.
// ---------------------------------------------------------------------
function aturUlang() {
  kondisiKalkulator = {
    angkaPertama: null,
    angkaKedua: null,
    operator: null,
    hasil: null,
  };
  return ambilKondisi();
}

// Fungsi ambilKondisi.
// Mengembalikan salinan kondisi kalkulator saat ini.
// Dikembalikan dalam bentuk salinan supaya kondisi asli
// tidak bisa diubah secara langsung dari luar.
function ambilKondisi() {
  return { ...kondisiKalkulator };
}

// Ekspor semua fungsi supaya bisa dipakai oleh file pengujian
// dan aplikasi lain (misalnya tampilan frontend di kemudian hari).
module.exports = {
  validasiInput,
  hitungPenjumlahan,
  hitungPengurangan,
  hitungPerkalian,
  hitungPembagian,
  hitungHasil,
  aturUlang,
  ambilKondisi,
};
