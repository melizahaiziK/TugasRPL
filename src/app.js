const express = require('express');
const path = require('path');
const BeasiswaRepository = require('./repositories/beasiswaRepository');
const BeasiswaService = require('./services/beasiswaService');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware untuk membaca data JSON dan melayani file HTML statis
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// Inisialisasi Repository dan Service
const beasiswaRepo = new BeasiswaRepository();
const beasiswaService = new BeasiswaService(beasiswaRepo);

// Endpoint untuk memproses form pengajuan beasiswa
app.post('/api/beasiswa/ajukan', (req, res) => {
  try {
    const hasil = beasiswaService.ajukanBeasiswa(req.body);
    res.status(201).json(hasil);
  } catch (error) {
    res.status(400).json({
      sukses: false,
      pesan: error.message
    });
  }
});

// Endpoint untuk melihat daftar pengajuan yang masuk
app.get('/api/beasiswa', (req, res) => {
  res.json({
    sukses: true,
    data: beasiswaService.daftarPengajuan()
  });
});

// Jalankan server hanya jika file ini dijalankan langsung (bukan saat unit test)
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
  });
}

module.exports = app;