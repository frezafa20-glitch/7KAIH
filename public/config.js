/**
 * KONFIGURASI APLIKASI JURNAL 7 KEBIASAAN ANAK INDONESIA HEBAT
 * -----------------------------------------------------------
 * File ini dimuat otomatis oleh index.html saat aplikasi dijalankan di Vercel / lokal.
 *
 * Cara menghubungkan ke database Google Apps Script (backend/code.gs):
 * 1. Deploy Google Apps Script sebagai Web App:
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 2. Salin URL Web App yang berakhiran `/exec` ke `GAS_URL` di bawah ini.
 * 3. Ubah `IS_PREVIEW` menjadi `false`.
 * 4. Commit & push ke GitHub -> Vercel akan otomatis memperbarui aplikasi.
 */
window.APP_CONFIG = {
  // true  = Mode Demo / Preview dengan data contoh (tanpa butuh Google Apps Script)
  // false = Terhubung langsung ke Database Google Sheets via Google Apps Script
  IS_PREVIEW: false,

  // Tempel URL Web App Google Apps Script di sini (contoh: "https://script.google.com/macros/s/AKfycbx.../exec")
  GAS_URL: 'https://script.google.com/macros/s/AKfycbys1UF8OPcK5sKscxrUrkjNtQ4qoRPsMf13lj1kSHdSEhWAl9KKUHJSFVdi2Rl1NRi4fg/exec',

  // Identitas default (otomatis tertimpa oleh data Settings dari Google Sheets saat online)
  APP_NAME: 'Jurnal 7 Kebiasaan',
  APP_SUBTITLE: 'Anak Indonesia Hebat',
  DEFAULT_SCHOOL_NAME: 'SD Negeri Harapan Nusantara',

  // Aturan jurnal bawaan (harus selaras dengan pengaturan di Code.gs)
  MAX_BACKDATE_DAYS: 2, // Siswa maksimal mengisi tanggal mundur 2 hari yang lalu
  STARS_PER_HABIT: 2, // Setiap kebiasaan yang diisi mendapat 2 bintang
  MAX_PHOTO_KB: 180, // Batas target kompresi foto bukti Gemar Belajar (KB)
};
