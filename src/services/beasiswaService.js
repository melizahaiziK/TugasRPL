// Menangani logika bisnis dan validasi formulir pengajuan beasiswa
class BeasiswaService {
  constructor(beasiswaRepository) {
    this.beasiswaRepository = beasiswaRepository;
  }

  ajukanBeasiswa(input) {
    // 1. Validasi kelengkapan data wajib
    if (!input || !input.nim || !input.nama || !input.jenisBeasiswa || input.ipk === undefined || input.ipk === '') {
      throw new Error('Semua kolom wajib diisi.');
    }

    // 2. Validasi format NIM (harus angka dan minimal 8 digit)
    if (!/^\d{8,15}$/.test(String(input.nim).trim())) {
      throw new Error('NIM harus berupa angka antara 8 hingga 15 digit.');
    }

    // 3. Validasi rentang nilai IPK (0.00 - 4.00) dan syarat minimal IPK 3.00
    const nilaiIpk = parseFloat(input.ipk);
    if (isNaN(nilaiIpk) || nilaiIpk < 0 || nilaiIpk > 4.0) {
      throw new Error('Nilai IPK tidak valid (harus antara 0.00 - 4.00).');
    }
    if (nilaiIpk < 3.0) {
      throw new Error('Maaf, syarat minimal IPK untuk pengajuan beasiswa adalah 3.00.');
    }

    // 4. Penanganan khusus: cek apakah mahasiswa dengan NIM tersebut sudah pernah mendaftar
    const sudahAda = this.beasiswaRepository.cariByNim(String(input.nim).trim());
    if (sudahAda) {
      throw new Error('Mahasiswa dengan NIM ini sudah pernah mengajukan beasiswa.');
    }

    // 5. Simpan pengajuan jika seluruh validasi lolos
    const hasilSimpan = this.beasiswaRepository.simpan({
      nim: String(input.nim).trim(),
      nama: String(input.nama).trim(),
      ipk: nilaiIpk,
      jenisBeasiswa: String(input.jenisBeasiswa).trim()
    });

    return {
      sukses: true,
      pesan: 'Pengajuan beasiswa berhasil dikirim!',
      data: hasilSimpan
    };
  }

  daftarPengajuan() {
    return this.beasiswaRepository.ambilSemua();
  }
}

module.exports = BeasiswaService;