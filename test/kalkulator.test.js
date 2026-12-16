// =====================================================================
// test/kalkulator.test.js
// Automated testing untuk aplikasi kalkulator sederhana.
//
// File ini berisi EMPAT jenis pengujian:
//   1. Unit Testing        -> menguji setiap fungsi perhitungan secara terpisah
//   2. Integration Testing -> menguji kerja sama antarbagian logika kalkulator
//   3. Functional Testing  -> menguji apakah fitur berjalan sesuai kebutuhan
//   4. Regression Testing  -> memastikan fungsi lama tetap benar setelah perubahan kode
//
// Cara menjalankan: npm test
// =====================================================================

const {
  validasiInput,
  hitungPenjumlahan,
  hitungPengurangan,
  hitungPerkalian,
  hitungPembagian,
  hitungHasil,
  aturUlang,
  ambilKondisi,
} = require('../src/kalkulator');

// Reset kondisi kalkulator sebelum setiap test dijalankan,
// supaya hasil test sebelumnya tidak memengaruhi test berikutnya.
beforeEach(() => {
  aturUlang();
});

// =====================================================================
// 1. UNIT TESTING
// Menguji setiap fungsi perhitungan secara terpisah satu per satu.
// =====================================================================
describe('Unit Testing - menguji setiap fungsi perhitungan secara terpisah', () => {
  describe('Fungsi hitungPenjumlahan', () => {
    test('10 + 5 menghasilkan 15', () => {
      expect(hitungPenjumlahan(10, 5)).toBe(15);
    });

    test('-4 + 6 (angka negatif) menghasilkan 2', () => {
      expect(hitungPenjumlahan(-4, 6)).toBe(2);
    });

    test('2.5 + 1.5 (angka desimal) menghasilkan 4', () => {
      expect(hitungPenjumlahan(2.5, 1.5)).toBe(4);
    });

    test('0 + 7 menghasilkan 7 (angka 0 sah dipakai, berbeda dengan input kosong)', () => {
      expect(hitungPenjumlahan(0, 7)).toBe(7);
    });
  });

  describe('Fungsi hitungPengurangan', () => {
    test('10 - 5 menghasilkan 5', () => {
      expect(hitungPengurangan(10, 5)).toBe(5);
    });

    test('5 - 10 menghasilkan -5 (hasil negatif)', () => {
      expect(hitungPengurangan(5, 10)).toBe(-5);
    });
  });

  describe('Fungsi hitungPerkalian', () => {
    test('10 * 5 menghasilkan 50', () => {
      expect(hitungPerkalian(10, 5)).toBe(50);
    });

    test('7 * 0 menghasilkan 0', () => {
      expect(hitungPerkalian(7, 0)).toBe(0);
    });
  });

  describe('Fungsi hitungPembagian', () => {
    test('10 / 5 menghasilkan 2', () => {
      expect(hitungPembagian(10, 5)).toBe(2);
    });

    test('10 / 4 menghasilkan 2.5 (hasil desimal)', () => {
      expect(hitungPembagian(10, 4)).toBe(2.5);
    });

    test('pembagian dengan nol ditolak dan menimbulkan pesan kesalahan', () => {
      expect(() => hitungPembagian(10, 0)).toThrow('Tidak dapat melakukan pembagian dengan nol');
    });
  });

  describe('Fungsi validasiInput', () => {
    test('input string kosong ditolak', () => {
      expect(() => validasiInput('', 5)).toThrow('tidak boleh kosong');
    });

    test('input null dan undefined ditolak', () => {
      expect(() => validasiInput(null, 5)).toThrow('tidak boleh kosong');
      expect(() => validasiInput(undefined, 5)).toThrow('tidak boleh kosong');
    });

    test('input bukan angka (huruf) ditolak', () => {
      expect(() => validasiInput('abc', 5)).toThrow('harus berupa angka');
    });

    test('teks angka seperti "10" dikonversi menjadi angka 10', () => {
      expect(validasiInput('10', '5')).toEqual({ angkaA: 10, angkaB: 5 });
    });

    test('input berisi spasi saja ditolak dan tidak dianggap angka nol', () => {
      // Tanpa pemeriksaan ini, Number('   ') hasilnya 0 sehingga
      // input spasi bisa lolos sebagai angka nol.
      expect(() => validasiInput('   ', 5)).toThrow('tidak boleh kosong');
      expect(() => validasiInput(5, '   ')).toThrow('tidak boleh kosong');
    });

    test('nilai NaN ditolak', () => {
      expect(() => validasiInput(NaN, 5)).toThrow('harus berupa angka');
      expect(() => validasiInput(10, NaN)).toThrow('harus berupa angka');
    });

    test('nilai Infinity dan -Infinity ditolak', () => {
      expect(() => validasiInput(Infinity, 5)).toThrow('harus berupa angka');
      expect(() => validasiInput(-Infinity, 5)).toThrow('harus berupa angka');
      expect(() => validasiInput(10, Infinity)).toThrow('harus berupa angka');
      expect(() => validasiInput(10, -Infinity)).toThrow('harus berupa angka');
    });

    test('teks angka dengan spasi di awal/akhir tetap diterima', () => {
      // Spasi di sekitar angka bukan masalah: " 10 " tetap bernilai 10.
      expect(validasiInput(' 10 ', ' 5 ')).toEqual({ angkaA: 10, angkaB: 5 });
    });
  });
});

// =====================================================================
// 2. INTEGRATION TESTING
// Menguji hubungan/kerja sama antarbagian logika kalkulator:
// fungsi utama (hitungHasil), fungsi operasi, dan validasiInput.
// Bukan sekadar mengulang unit test, tetapi menguji alurnya.
// =====================================================================
describe('Integration Testing - menguji kerja sama antarbagian logika kalkulator', () => {
  test('fungsi utama memilih operasi penjumlahan dengan benar', () => {
    expect(hitungHasil(10, '+', 5)).toBe(15);
  });

  test('fungsi utama memilih operasi pengurangan dengan benar (urutan angka berpengaruh)', () => {
    // 5 - 10 = -5 sedangkan 10 - 5 = 5. Jika hitungHasil salah memilih
    // operasi (misalnya keliru memanggil perkalian), hasilnya tidak akan
    // cocok, sehingga test ini membuktikan hitungHasil benar-benar
    // terhubung ke hitungPengurangan dengan urutan operand yang tepat.
    expect(hitungHasil(5, '-', 10)).toBe(-5);
    expect(hitungHasil(10, '-', 5)).toBe(5);
  });

  test('fungsi utama memilih operasi perkalian dengan benar', () => {
    expect(hitungHasil(10, '*', 5)).toBe(50);
  });

  test('fungsi utama memilih operasi pembagian dengan benar', () => {
    expect(hitungHasil(10, '/', 5)).toBe(2);
  });

  test('alur lengkap: kesalahan dari validasiInput sampai ke fungsi utama', () => {
    // Alur: hitungHasil -> hitungPenjumlahan -> validasiInput.
    // Input kosong yang diberikan ke fungsi utama harus ditolak
    // oleh validasiInput (bagian kecil) dan kesalahannya muncul
    // sampai ke fungsi utama (permukaan).
    expect(() => hitungHasil('', '+', 5)).toThrow('tidak boleh kosong');
  });

  test('alur lengkap: teks angka dikonversi oleh validasiInput sebelum dihitung', () => {
    // Alur: hitungHasil -> hitungPenjumlahan -> validasiInput.
    // Input teks "12" dan "8" harus dikonversi menjadi angka
    // terlebih dahulu, bukan digabungkan menjadi "128".
    expect(hitungHasil('12', '+', '8')).toBe(20);
  });

  test('hasil perhitungan tersimpan ke kondisi kalkulator', () => {
    // Menguji kerja sama antara hitungHasil dan penyimpanan kondisi
    hitungHasil(8, '*', 7);
    const kondisi = ambilKondisi();
    expect(kondisi.hasil).toBe(56);
    expect(kondisi.operator).toBe('*');
  });

  test('operator yang tidak dikenal ditolak oleh fungsi utama', () => {
    expect(() => hitungHasil(10, '%', 5)).toThrow('tidak dikenal');
  });
});

// =====================================================================
// 3. FUNCTIONAL TESTING
// Menguji apakah kalkulator berjalan sesuai kebutuhan (fitur),
// dilihat dari "permukaan" fungsi utama, bukan bagian dalamnya.
// =====================================================================
describe('Functional Testing - menguji fitur kalkulator sesuai kebutuhan', () => {
  test('kalkulator menghasilkan hasil perhitungan yang benar untuk semua operator', () => {
    expect(hitungHasil(10, '+', 5)).toBe(15);
    expect(hitungHasil(10, '-', 5)).toBe(5);
    expect(hitungHasil(10, '*', 5)).toBe(50);
    expect(hitungHasil(10, '/', 5)).toBe(2);
  });

  test('input kosong ditangani dengan pesan kesalahan yang jelas', () => {
    expect(() => hitungHasil('', '/', 4)).toThrow('Input tidak boleh kosong');
  });

  test('input bukan angka ditangani dengan pesan kesalahan yang jelas', () => {
    expect(() => hitungHasil('abc', '+', 4)).toThrow('Input harus berupa angka yang valid');
  });

  test('input spasi saja ditolak lewat fungsi utama dan tidak dianggap angka nol', () => {
    // Jika spasi saja keliru dianggap angka nol, hitungHasil('   ', '+', 5)
    // akan menghasilkan 5 (dihitung 0 + 5). Dengan validasi yang benar,
    // input ini harus ditolak.
    expect(() => hitungHasil('   ', '+', 5)).toThrow('tidak boleh kosong');
  });

  test('pembagian dengan nol ditolak dengan pesan kesalahan yang jelas', () => {
    expect(() => hitungHasil(10, '/', 0)).toThrow('Tidak dapat melakukan pembagian dengan nol');
  });

  test('operator tidak dikenal ditangani dengan pesan kesalahan yang jelas', () => {
    expect(() => hitungHasil(10, '^', 5)).toThrow('tidak dikenal');
  });

  test('fungsi clear/reset mengembalikan kondisi kalkulator ke keadaan awal', () => {
    // Lakukan perhitungan terlebih dahulu supaya kondisi kalkulator terisi
    hitungHasil(20, '*', 3);
    expect(ambilKondisi().hasil).toBe(60);

    // Reset kalkulator, lalu pastikan seluruh kondisi kembali ke keadaan awal
    const kondisiAwal = {
      angkaPertama: null,
      angkaKedua: null,
      operator: null,
      hasil: null,
    };
    expect(aturUlang()).toEqual(kondisiAwal);
    expect(ambilKondisi()).toEqual(kondisiAwal);
  });
});

// =====================================================================
// 4. REGRESSION TESTING
// Memastikan fungsi yang sebelumnya sudah benar TETAP benar
// setelah ada perubahan kode.
//
// Skenario: misalnya suatu saat fungsi hitungPembagian diubah/diperbaiki.
// Test di bawah ini memastikan perubahan tersebut TIDAK merusak
// penjumlahan, pengurangan, perkalian, maupun penanganan kesalahan lama.
// Pada praktiknya, GitHub Actions akan menjalankan test ini otomatis
// setiap kali ada push atau pull request.
// =====================================================================
describe('Regression Testing - memastikan fungsi lama tetap benar setelah perubahan kode', () => {
  test('penjumlahan tetap benar setelah ada perubahan pada fungsi pembagian', () => {
    expect(hitungPenjumlahan(10, 5)).toBe(15);
    expect(hitungPenjumlahan(7, 3)).toBe(10);
  });

  test('pengurangan tetap benar setelah ada perubahan pada fungsi pembagian', () => {
    expect(hitungPengurangan(10, 5)).toBe(5);
    expect(hitungPengurangan(20, 8)).toBe(12);
  });

  test('perkalian tetap benar setelah ada perubahan pada fungsi pembagian', () => {
    expect(hitungPerkalian(10, 5)).toBe(50);
    expect(hitungPerkalian(6, 7)).toBe(42);
  });

  test('pembagian tetap menghasilkan nilai yang benar setelah diubah', () => {
    expect(hitungPembagian(10, 5)).toBe(2);
    expect(hitungPembagian(9, 3)).toBe(3);
  });

  test('penanganan kesalahan yang sudah ada tetap berjalan (pembagian nol dan input kosong)', () => {
    expect(() => hitungPembagian(10, 0)).toThrow('Tidak dapat melakukan pembagian dengan nol');
    expect(() => hitungPenjumlahan('', 5)).toThrow('tidak boleh kosong');
  });
});
