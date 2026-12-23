import { addDaysISO, getLocalTodayISO, computeJournalSummary } from '../constants/habits';

/**
 * Data dummy realistis untuk Mode Preview (`IS_PREVIEW: true` di `public/config.js`).
 * Tersimpan di localStorage agar perubahan saat demo tetap bertahan saat refresh halaman.
 */
export function createSeedDatabase() {
  const today = getLocalTodayISO();

  const settings = {
    nama_sekolah: 'SD Negeri Harapan Nusantara',
    npsn: '20109988',
    alamat_sekolah: 'Jl. Merdeka Belajar No. 7, Nusantara',
    nama_kepsek: 'Drs. H. Budi Santoso, M.Pd.',
    nip_kepsek: '19700512 199503 1 002',
    tahun_ajaran: '2026/2027',
    semester: 'Ganjil',
    max_backdate_days: 2,
    stars_per_habit: 2,
    logo_url: '',
  };

  const kelas = [
    {
      kelas_id: 'KLS-1A',
      nama_kelas: '1A',
      tingkat: 1,
      wali_kelas_id: 'USR-GURU-1A',
      tahun_ajaran: '2026/2027',
    },
    {
      kelas_id: 'KLS-4A',
      nama_kelas: '4A',
      tingkat: 4,
      wali_kelas_id: 'USR-GURU-4A',
      tahun_ajaran: '2026/2027',
    },
    {
      kelas_id: 'KLS-6A',
      nama_kelas: '6A',
      tingkat: 6,
      wali_kelas_id: 'USR-GURU-6A',
      tahun_ajaran: '2026/2027',
    },
  ];

  const users = [
    {
      user_id: 'USR-ADMIN',
      username: 'admin',
      pin: 'admin2026',
      nama_lengkap: 'Drs. H. Budi Santoso, M.Pd.',
      nip: '19700512 199503 1 002',
      role: 'admin',
      kelas_id: '',
      avatar: 'owl',
      status_aktif: true,
    },
    {
      user_id: 'USR-GURU-4A',
      username: 'guru4a',
      pin: 'guru123',
      nama_lengkap: 'Ibu Ratna Sari, S.Pd.',
      nip: '19860410 201101 2 008',
      role: 'guru',
      kelas_id: 'KLS-4A',
      avatar: 'sunflower',
      status_aktif: true,
    },
    {
      user_id: 'USR-GURU-1A',
      username: 'guru1a',
      pin: 'guru123',
      nama_lengkap: 'Ibu Dewi Lestari, S.Pd.',
      nip: '19910822 201602 2 004',
      role: 'guru',
      kelas_id: 'KLS-1A',
      avatar: 'cat',
      status_aktif: true,
    },
    {
      user_id: 'USR-GURU-6A',
      username: 'guru6a',
      pin: 'guru123',
      nama_lengkap: 'Bapak Arif Hidayat, S.Pd.',
      nip: '19831115 200903 1 005',
      role: 'guru',
      kelas_id: 'KLS-6A',
      avatar: 'lion',
      status_aktif: true,
    },
    // Siswa Kelas 4A
    {
      user_id: 'USR-S-1001',
      username: '1001',
      pin: '1234',
      nama_lengkap: 'Bintang Pratama',
      role: 'siswa',
      kelas_id: 'KLS-4A',
      avatar: 'rocket',
      status_aktif: true,
    },
    {
      user_id: 'USR-S-1002',
      username: '1002',
      pin: '1234',
      nama_lengkap: 'Siti Aisyah',
      role: 'siswa',
      kelas_id: 'KLS-4A',
      avatar: 'star',
      status_aktif: true,
    },
    {
      user_id: 'USR-S-1003',
      username: '1003',
      pin: '1234',
      nama_lengkap: 'Rafi Ramadhan',
      role: 'siswa',
      kelas_id: 'KLS-4A',
      avatar: 'dolphin',
      status_aktif: true,
    },
    {
      user_id: 'USR-S-1004',
      username: '1004',
      pin: '1234',
      nama_lengkap: 'Kirana Putri',
      role: 'siswa',
      kelas_id: 'KLS-4A',
      avatar: 'cat',
      status_aktif: true,
    },
    // Siswa Kelas 1A
    {
      user_id: 'USR-S-2001',
      username: '2001',
      pin: '1234',
      nama_lengkap: 'Alfarizi Hakim',
      role: 'siswa',
      kelas_id: 'KLS-1A',
      avatar: 'panda',
      status_aktif: true,
    },
    {
      user_id: 'USR-S-2002',
      username: '2002',
      pin: '1234',
      nama_lengkap: 'Mikayla Zahra',
      role: 'siswa',
      kelas_id: 'KLS-1A',
      avatar: 'sunflower',
      status_aktif: true,
    },
    // Siswa Kelas 6A
    {
      user_id: 'USR-S-3001',
      username: '3001',
      pin: '1234',
      nama_lengkap: 'Dimas Saputra',
      role: 'siswa',
      kelas_id: 'KLS-6A',
      avatar: 'lion',
      status_aktif: true,
    },
  ];

  const ibadahOpts = ['Salat Subuh & mengaji', 'Salat 5 waktu tepat waktu', 'Doa pagi bersama keluarga', 'Mengaji surat pendek'];
  const olahragaOpts = [
    { jenis: 'Senam Anak Indonesia Hebat', durasi: '15' },
    { jenis: 'Lari pagi di halaman', durasi: '20' },
    { jenis: 'Bersepeda sore', durasi: '25' },
    { jenis: 'Lompat tali', durasi: '15' },
  ];
  const menuOpts = [
    'Nasi, sayur bayam, telur dadar, pisang',
    'Nasi, sop ayam, tempe goreng, jeruk',
    'Roti gandum, susu, telur rebus, apel',
    'Nasi, ikan goreng, tumis buncis, pepaya',
  ];
  const belajarOpts = [
    'Latihan pecahan matematika & membaca 15 menit',
    'Merangkum pelajaran IPAS bab ekosistem',
    'Mengerjakan tugas Bahasa Indonesia & kosakata baru',
    'Latihan perkalian cepat & membaca buku cerita',
  ];
  const sosialOpts = [
    'Membantu ibu menyapu & merapikan meja makan',
    'Berbagi alat tulis dengan teman sebangku',
    'Menyiram tanaman di halaman rumah',
    'Menjaga kebersihan kelas saat piket',
  ];

  const jurnal = [];
  const studentProfiles = [
    { id: 'USR-S-1001', kelas: 'KLS-4A', skipToday: false, rate: 0.92, days: 12 },
    { id: 'USR-S-1002', kelas: 'KLS-4A', skipToday: false, rate: 0.97, days: 14 },
    { id: 'USR-S-1003', kelas: 'KLS-4A', skipToday: true, rate: 0.72, days: 10 },
    { id: 'USR-S-1004', kelas: 'KLS-4A', skipToday: false, rate: 0.85, days: 11 },
    { id: 'USR-S-2001', kelas: 'KLS-1A', skipToday: false, rate: 0.88, days: 9 },
    { id: 'USR-S-2002', kelas: 'KLS-1A', skipToday: true, rate: 0.78, days: 8 },
    { id: 'USR-S-3001', kelas: 'KLS-6A', skipToday: false, rate: 0.9, days: 10 },
  ];

  // Placeholder SVG foto belajar untuk mode preview
  const samplePhotoSvg =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#E0F2FE"/>
            <stop offset="100%" stop-color="#FEF3C7"/>
          </linearGradient>
        </defs>
        <rect width="600" height="400" fill="url(#g)"/>
        <rect x="110" y="95" width="380" height="220" rx="20" fill="#FFFFFF" stroke="#0EA5E9" stroke-width="4"/>
        <rect x="145" y="135" width="140" height="16" rx="8" fill="#BAE6FD"/>
        <rect x="145" y="168" width="290" height="12" rx="6" fill="#E2E8F0"/>
        <rect x="145" y="192" width="250" height="12" rx="6" fill="#E2E8F0"/>
        <rect x="145" y="216" width="210" height="12" rx="6" fill="#E2E8F0"/>
        <circle cx="430" cy="145" r="24" fill="#FBBF24"/>
        <text x="300" y="355" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="bold" fill="#0369A1">Contoh Bukti Foto Gemar Belajar</text>
      </svg>`
    );

  studentProfiles.forEach((sp, sIdx) => {
    for (let offset = sp.days - 1; offset >= 0; offset -= 1) {
      if (offset === 0 && sp.skipToday) continue;
      const dateISO = addDaysISO(today, -offset);
      const seed = (sIdx + 1) * 31 + offset * 7;
      const pick = (arr) => arr[seed % arr.length];
      const doneIf = (mod) => ((seed + mod * 13) % 100) < sp.rate * 100;
      const sport = pick(olahragaOpts);

      const detail = {
        bangun_pagi: { done: doneIf(1), jam: offset % 2 === 0 ? '05:15' : '05:30' },
        beribadah: { done: doneIf(2), kegiatan: pick(ibadahOpts) },
        berolahraga: { done: doneIf(3), jenis: sport.jenis, durasi: sport.durasi },
        makan_sehat: { done: doneIf(4), menu: pick(menuOpts) },
        gemar_belajar: { done: doneIf(5), materi: pick(belajarOpts) },
        bermasyarakat: { done: doneIf(6), kegiatan: pick(sosialOpts) },
        tidur_cepat: { done: doneIf(7), jam: offset % 2 === 0 ? '20:45' : '21:00' },
      };

      // Pastikan setidaknya 4 kebiasaan selesai pada hari contoh untuk data yang hidup
      if (offset === 0 || offset === 1) {
        detail.bangun_pagi.done = true;
        detail.beribadah.done = true;
        detail.makan_sehat.done = true;
        detail.gemar_belajar.done = true;
      }

      const summary = computeJournalSummary(detail, settings.stars_per_habit);
      if (summary.jml_selesai === 0) continue;

      const parentChecked = offset > 0 ? ((seed % 5) !== 0) : (sIdx === 0 || sIdx === 1);
      jurnal.push({
        jurnal_id: `JRN-${sp.id}-${dateISO}`,
        tanggal: dateISO,
        user_id: sp.id,
        kelas_id: sp.kelas,
        tahun_ajaran: settings.tahun_ajaran,
        detail,
        jml_selesai: summary.jml_selesai,
        poin_harian: summary.poin_harian,
        foto_belajar_url: detail.gemar_belajar.done && (offset === 0 || offset === 2) && sIdx < 2 ? samplePhotoSvg : '',
        checked_by_parent: parentChecked,
        parent_note: parentChecked ? 'Sudah didampingi dan dicek di rumah.' : '',
        checked_by_parent_at: parentChecked ? `${dateISO}T20:15:00` : '',
        updated_at: `${dateISO}T20:30:00`,
      });
    }
  });

  const apresiasi = [
    {
      apresiasi_id: 'APR-1',
      tanggal: addDaysISO(today, -1),
      siswa_id: 'USR-S-1001',
      guru_id: 'USR-GURU-4A',
      guru_nama: 'Ibu Ratna Sari, S.Pd.',
      stiker: 'hebat',
      catatan: 'Hebat sekali Bintang! Bangun pagi dan belajarnya makin konsisten minggu ini.',
      bonus_poin: 4,
      created_at: `${addDaysISO(today, -1)}T08:00:00`,
    },
    {
      apresiasi_id: 'APR-2',
      tanggal: addDaysISO(today, -2),
      siswa_id: 'USR-S-1002',
      guru_id: 'USR-GURU-4A',
      guru_nama: 'Ibu Ratna Sari, S.Pd.',
      stiker: 'konsisten',
      catatan: 'Luar biasa Aisyah, jurnalmu lengkap 7/7 terus! Pertahankan ya.',
      bonus_poin: 5,
      created_at: `${addDaysISO(today, -2)}T09:15:00`,
    },
    {
      apresiasi_id: 'APR-3',
      tanggal: addDaysISO(today, -1),
      siswa_id: 'USR-S-2001',
      guru_id: 'USR-GURU-1A',
      guru_nama: 'Ibu Dewi Lestari, S.Pd.',
      stiker: 'semangat',
      catatan: 'Terima kasih Ayah/Bunda sudah mendampingi Alfarizi mengisi jurnal setiap hari.',
      bonus_poin: 3,
      created_at: `${addDaysISO(today, -1)}T09:00:00`,
    },
  ];

  return {
    settings,
    kelas,
    users,
    jurnal,
    apresiasi,
  };
}
