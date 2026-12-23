# Jurnal 7 Kebiasaan Anak Indonesia Hebat (SD)

Aplikasi web jurnal harian karakter untuk siswa SD dengan arsitektur:
- **Frontend**: React + Vite + Tailwind CSS (GitHub → Vercel)
- **Konfigurasi Penghubung**: `public/config.js` (`GAS_URL` & `IS_PREVIEW`)
- **Backend / Database**: Google Apps Script (`backend/code.gs`) + Google Sheets + Google Drive

## Fitur Utama
- **3 Peran Pengguna**:
  - **Siswa / Orang Tua**: isi jurnal 7 kebiasaan harian (+2 bintang per kebiasaan), upload bukti foto **khusus Gemar Belajar**, konfirmasi **"Sudah Dicek Orang Tua"**, isi susulan maksimal **2 hari yang lalu**, riwayat & kalender bulanan, koleksi lencana (*badges*), cetak rapor PDF A4, dan ganti avatar/PIN.
  - **Guru / Wali Kelas**: dashboard keterisian harian kelas, pantau detail jurnal & foto belajar siswa, filter status cek Orang Tua, kirim stiker/catatan/bonus bintang apresiasi, rekap matriks 1–31, export PDF & Excel/CSV.
  - **Admin / Kepala Sekolah**: dashboard seluruh sekolah, pengaturan sekolah & tahun ajaran, kelola kelas & guru, kelola siswa (CRUD, reset PIN, import massal Excel/CSV), rekap & export seluruh sekolah.
- **Anti-CORS & Hemat Kuota**:
  - Request ke GAS menggunakan `Content-Type: text/plain;charset=utf-8` sehingga aman dari blokir preflight CORS di Vercel.
  - Foto Gemar Belajar dikompresi otomatis di browser (max 800px JPEG) sebelum dikirim ke Google Drive.

## Struktur Folder
```text
├── public/
│   └── config.js          # Penghubung frontend ke URL Google Apps Script
├── backend/
│   └── code.gs            # Kode backend Google Apps Script + setupDatabase()
├── src/                   # Kode aplikasi React + Vite
├── vercel.json            # Konfigurasi routing SPA & no-cache config.js
└── package.json
```

## Akun Uji Coba (Mode Preview)
Saat `IS_PREVIEW: true` di `public/config.js`, Anda bisa mencoba langsung tanpa setup backend:
| Role | Username / NISN | PIN / Password |
| :--- | :--- | :--- |
| Siswa (Kelas 4A) | `1001` | `1234` |
| Siswa (Kelas 1A) | `2001` | `1234` |
| Guru / Wali Kelas 4A | `guru4a` | `guru123` |
| Admin / Kepala Sekolah | `admin` | `admin2026` |

## Menjalankan di Komputer Lokal
```bash
npm install
npm run dev
```

## Panduan Menghubungkan ke Google Sheets & Deploy ke Vercel

### Langkah 1: Siapkan Database Google Apps Script (`backend/code.gs`)
1. Buat **Google Spreadsheet** baru di Google Drive sekolah.
2. Buka menu **Extensions (Ekstensi) → Apps Script**.
3. Hapus kode bawaan, lalu salin seluruh isi file [`backend/code.gs`](./backend/code.gs) ke `Code.gs` dan klik **Save**.
4. Pilih fungsi **`setupDatabase`** di dropdown atas, lalu klik **Run (Jalankan)**.
   - Setujui permintaan izin akses Google Sheets & Google Drive.
   - Semua sheet (`Settings`, `Users`, `Kelas`, `Jurnal`, `Apresiasi`, `Log`), folder Drive `Foto Jurnal 7KAIH`, dan akun Admin default (`admin` / `admin2026`) akan dibuat otomatis.
5. Klik **Deploy → New deployment** → pilih tipe **Web app**:
   - **Execute as**: `Me`
   - **Who has access**: `Anyone`
6. Klik **Deploy**, lalu salin **Web app URL** yang berakhiran `/exec`.

### Langkah 2: Hubungkan di `public/config.js`
Buka file [`public/config.js`](./public/config.js), lalu ubah:
```js
window.APP_CONFIG = {
  IS_PREVIEW: false,
  GAS_URL: 'https://script.google.com/macros/s/ID_DEPLOY_ANDA/exec',
  // ...
};
```

### Langkah 3: Push ke GitHub & Deploy di Vercel
1. Push repositori ini ke GitHub.
2. Buka [Vercel](https://vercel.com), klik **Add New → Project**, pilih repo GitHub Anda.
3. Pengaturan otomatis terdeteksi:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Klik **Deploy**. Setiap kali Anda mengedit `public/config.js` di GitHub, Vercel akan otomatis memperbarui aplikasi Anda.

### Catatan Penting Saat Update `code.gs`
Jika suatu saat Anda mengubah `backend/code.gs`, lakukan **Deploy → Manage deployments → Edit (ikon pensil) → Version: New version → Deploy** agar URL Web App tetap sama.
