const BeasiswaRepository = require('../src/repositories/beasiswaRepository');
const BeasiswaService = require('../src/services/beasiswaService');

describe('Unit Test Fitur Ajukan Beasiswa', () => {
  let repo;
  let service;

  beforeEach(() => {
    repo = new BeasiswaRepository();
    service = new BeasiswaService(repo);
  });

  // Kasus 1: Input valid
  test('Kasus 1: Berhasil mengajukan beasiswa ketika seluruh data valid', () => {
    const inputValid = {
      nim: '2341720001',
      nama: 'Meliza Haizi',
      ipk: 3.85,
      jenisBeasiswa: 'Beasiswa Prestasi Akademik'
    };

    const hasil = service.ajukanBeasiswa(inputValid);

    expect(hasil.sukses).toBe(true);
    expect(hasil.pesan).toBe('Pengajuan beasiswa berhasil dikirim!');
    expect(hasil.data.nim).toBe('2341720001');
    expect(repo.ambilSemua().length).toBe(1);
  });

  // Kasus 2: Input tidak valid (kolom kosong)
  test('Kasus 2: Gagal mengajukan beasiswa jika ada kolom wajib yang kosong', () => {
    const inputKosong = {
      nim: '2341720001',
      nama: '',
      ipk: 3.5,
      jenisBeasiswa: 'Beasiswa KIP Kuliah'
    };

    expect(() => service.ajukanBeasiswa(inputKosong)).toThrow('Semua kolom wajib diisi.');
  });

  // Kasus 3: Input tidak valid (IPK di bawah syarat minimal 3.00)
  test('Kasus 3: Gagal mengajukan beasiswa jika IPK di bawah 3.00', () => {
    const inputIpkRendah = {
      nim: '2341720002',
      nama: 'Budi Santoso',
      ipk: 2.75,
      jenisBeasiswa: 'Beasiswa Bantuan UKT'
    };

    expect(() => service.ajukanBeasiswa(inputIpkRendah)).toThrow(
      'Maaf, syarat minimal IPK untuk pengajuan beasiswa adalah 3.00.'
    );
  });

  // Kasus 4: Penanganan khusus (NIM duplikat / sudah pernah mendaftar)
  test('Kasus 4: Gagal mengajukan beasiswa jika NIM sudah terdaftar sebelumnya', () => {
    const dataMahasiswa = {
      nim: '254107060160',
      nama: 'Meliza Haizi',
      ipk: 3.85,
      jenisBeasiswa: 'Beasiswa Prestasi Akademik'
    };

    service.ajukanBeasiswa(dataMahasiswa);

    expect(() => service.ajukanBeasiswa(dataMahasiswa)).toThrow(
      'Mahasiswa dengan NIM ini sudah pernah mengajukan beasiswa.'
    );
  });
});