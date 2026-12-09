// cronJob.js
const cron = require('node-cron');
const absensiModel = require('./models/absensiModel'); // sesuaikan path-nya jika beda folder

// Jalankan setiap 5 menit
cron.schedule('*/5 * * * *', async () => {
  try {
    const sekarang = new Date();
    console.log(`[CRON] Cek peserta tidak aktif - ${sekarang.toLocaleString()}`);
    await absensiModel.updateWaktuKeluarPesertaTidakAktif();
  } catch (error) {
    console.error('[CRON] Gagal update peserta tidak aktif:', error);
  }
});

// Setiap hari 20:00 WIB: tandai Dinas Luar bila total jam < 1, selain itu Normal
cron.schedule('0 20 * * *', async () => {
  try {
    const sekarang = new Date();
    console.log(`[CRON] Hitung status kehadiran - ${sekarang.toLocaleString()}`);
    await absensiModel.updateStatusHariIni();
  } catch (error) {
    console.error('[CRON] Gagal hitung status kehadiran:', error);
  }
}, { timezone: 'Asia/Jakarta' });
