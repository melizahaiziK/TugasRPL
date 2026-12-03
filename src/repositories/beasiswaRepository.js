// Abstraksi akses data pengajuan beasiswa (menggunakan penyimpanan sementara di memori)
class BeasiswaRepository {
  constructor() {
    this.daftarPengajuan = [];
  }

  // Menyimpan data pengajuan baru
  simpan(dataPengajuan) {
    const dataBaru = {
      id: this.daftarPengajuan.length + 1,
      ...dataPengajuan,
      status: 'Menunggu Verifikasi',
      tanggalPengajuan: new Date().toISOString()
    };
    this.daftarPengajuan.push(dataBaru);
    return dataBaru;
  }

  // Mencari pengajuan berdasarkan NIM untuk mencegah pendaftaran ganda
  cariByNim(nim) {
    return this.daftarPengajuan.find((item) => item.nim === nim);
  }

  // Mengambil semua data pengajuan
  ambilSemua() {
    return this.daftarPengajuan;
  }
}

module.exports = BeasiswaRepository;