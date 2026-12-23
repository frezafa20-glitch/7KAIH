/**
 * Definisi 7 Kebiasaan Anak Indonesia Hebat, Lencana, Stiker Apresiasi, & Helper Tanggal.
 */

export const HABITS = [
  {
    key: 'bangun_pagi',
    number: 1,
    label: 'Bangun Pagi',
    shortLabel: 'Bangun',
    description: 'Bangun lebih awal dengan semangat dan merapikan tempat tidur.',
    icon: 'Sun',
    color: 'amber',
    bgClass: 'bg-amber-50',
    borderClass: 'border-amber-200',
    activeBorderClass: 'border-amber-400',
    textClass: 'text-amber-700',
    badgeBg: 'bg-amber-100 text-amber-800',
    iconBg: 'bg-amber-400 text-white',
    checkBg: 'bg-amber-500 border-amber-500',
    chartColor: '#F59E0B',
    allowsPhoto: false,
    fields: [
      { name: 'jam', label: 'Jam Bangun', type: 'time', placeholder: '05:30', defaultValue: '05:30' },
    ],
  },
  {
    key: 'beribadah',
    number: 2,
    label: 'Beribadah',
    shortLabel: 'Ibadah',
    description: 'Melaksanakan ibadah tepat waktu sesuai agama dan keyakinan.',
    icon: 'Sparkles',
    color: 'emerald',
    bgClass: 'bg-emerald-50',
    borderClass: 'border-emerald-200',
    activeBorderClass: 'border-emerald-400',
    textClass: 'text-emerald-700',
    badgeBg: 'bg-emerald-100 text-emerald-800',
    iconBg: 'bg-emerald-500 text-white',
    checkBg: 'bg-emerald-500 border-emerald-500',
    chartColor: '#10B981',
    allowsPhoto: false,
    fields: [
      {
        name: 'kegiatan',
        label: 'Kegiatan Ibadah',
        type: 'text',
        placeholder: 'Contoh: Salat Subuh & mengaji / Doa pagi bersama',
      },
    ],
  },
  {
    key: 'berolahraga',
    number: 3,
    label: 'Berolahraga',
    shortLabel: 'Olahraga',
    description: 'Menggerakkan badan agar sehat, bugar, dan ceria.',
    icon: 'Activity',
    color: 'rose',
    bgClass: 'bg-rose-50',
    borderClass: 'border-rose-200',
    activeBorderClass: 'border-rose-400',
    textClass: 'text-rose-700',
    badgeBg: 'bg-rose-100 text-rose-800',
    iconBg: 'bg-rose-500 text-white',
    checkBg: 'bg-rose-500 border-rose-500',
    chartColor: '#F43F5E',
    allowsPhoto: false,
    fields: [
      {
        name: 'jenis',
        label: 'Jenis Olahraga',
        type: 'text',
        placeholder: 'Contoh: Senam Anak Indonesia Hebat, lari pagi, sepeda',
      },
      {
        name: 'durasi',
        label: 'Durasi (menit)',
        type: 'number',
        placeholder: '20',
      },
    ],
  },
  {
    key: 'makan_sehat',
    number: 4,
    label: 'Makan Sehat & Bergizi',
    shortLabel: 'Makan',
    description: 'Makan sayur, buah, lauk bergizi, dan cukup minum air putih.',
    icon: 'Apple',
    color: 'lime',
    bgClass: 'bg-lime-50',
    borderClass: 'border-lime-200',
    activeBorderClass: 'border-lime-500',
    textClass: 'text-lime-700',
    badgeBg: 'bg-lime-100 text-lime-800',
    iconBg: 'bg-lime-500 text-white',
    checkBg: 'bg-lime-600 border-lime-600',
    chartColor: '#65A30D',
    allowsPhoto: false,
    fields: [
      {
        name: 'menu',
        label: 'Menu Makanan Sehat',
        type: 'text',
        placeholder: 'Contoh: Nasi, sayur bayam, ikan goreng, pisang, susu',
      },
    ],
  },
  {
    key: 'gemar_belajar',
    number: 5,
    label: 'Gemar Belajar',
    shortLabel: 'Belajar',
    description: 'Membaca buku, mengulang pelajaran, atau belajar hal baru. Boleh lampirkan foto bukti belajar!',
    icon: 'BookOpen',
    color: 'sky',
    bgClass: 'bg-sky-50',
    borderClass: 'border-sky-200',
    activeBorderClass: 'border-sky-400',
    textClass: 'text-sky-700',
    badgeBg: 'bg-sky-100 text-sky-800',
    iconBg: 'bg-sky-500 text-white',
    checkBg: 'bg-sky-500 border-sky-500',
    chartColor: '#0EA5E9',
    allowsPhoto: true, // HANYA jurnal Gemar Belajar yang memiliki fitur upload foto
    fields: [
      {
        name: 'materi',
        label: 'Apa yang Dipelajari Hari Ini?',
        type: 'textarea',
        placeholder: 'Contoh: Latihan pecahan matematika dan membaca buku cerita 10 menit',
      },
    ],
  },
  {
    key: 'bermasyarakat',
    number: 6,
    label: 'Bermasyarakat',
    shortLabel: 'Sosial',
    description: 'Membantu orang tua, berbuat baik kepada teman, dan peduli lingkungan.',
    icon: 'Users',
    color: 'violet',
    bgClass: 'bg-violet-50',
    borderClass: 'border-violet-200',
    activeBorderClass: 'border-violet-400',
    textClass: 'text-violet-700',
    badgeBg: 'bg-violet-100 text-violet-800',
    iconBg: 'bg-violet-500 text-white',
    checkBg: 'bg-violet-500 border-violet-500',
    chartColor: '#8B5CF6',
    allowsPhoto: false,
    fields: [
      {
        name: 'kegiatan',
        label: 'Kegiatan Baik Hari Ini',
        type: 'text',
        placeholder: 'Contoh: Menyapu halaman, membantu ibu, bermain rukun',
      },
    ],
  },
  {
    key: 'tidur_cepat',
    number: 7,
    label: 'Tidur Cepat',
    shortLabel: 'Tidur',
    description: 'Istirahat malam lebih awal supaya besok bangun segar.',
    icon: 'Moon',
    color: 'indigo',
    bgClass: 'bg-indigo-50',
    borderClass: 'border-indigo-200',
    activeBorderClass: 'border-indigo-400',
    textClass: 'text-indigo-700',
    badgeBg: 'bg-indigo-100 text-indigo-800',
    iconBg: 'bg-indigo-500 text-white',
    checkBg: 'bg-indigo-500 border-indigo-500',
    chartColor: '#6366F1',
    allowsPhoto: false,
    fields: [
      { name: 'jam', label: 'Jam Tidur', type: 'time', placeholder: '21:00', defaultValue: '21:00' },
    ],
  },
];

export const HABIT_MAP = Object.fromEntries(HABITS.map((h) => [h.key, h]));

export const STICKERS = [
  { id: 'hebat', label: 'Anak Hebat!', emoji: '🌟', color: 'bg-amber-100 text-amber-800 border-amber-300' },
  { id: 'rajin', label: 'Sangat Rajin', emoji: '📚', color: 'bg-sky-100 text-sky-800 border-sky-300' },
  { id: 'konsisten', label: 'Konsisten!', emoji: '🔥', color: 'bg-orange-100 text-orange-800 border-orange-300' },
  { id: 'mandiri', label: 'Makin Mandiri', emoji: '💪', color: 'bg-emerald-100 text-emerald-800 border-emerald-300' },
  { id: 'semangat', label: 'Terus Semangat', emoji: '🚀', color: 'bg-violet-100 text-violet-800 border-violet-300' },
];

export const BADGE_DEFINITIONS = [
  {
    kode: 'langkah_pertama',
    nama: 'Langkah Pertama',
    deskripsi: 'Berhasil mengisi jurnal pertama kali.',
    emoji: '🌱',
    color: 'from-emerald-400 to-teal-500',
  },
  {
    kode: 'streak_3',
    nama: 'Pejuang 3 Hari',
    deskripsi: 'Mengisi jurnal 3 hari berturut-turut.',
    emoji: '🔥',
    color: 'from-orange-400 to-amber-500',
  },
  {
    kode: 'streak_7',
    nama: 'Jagoan 7 Hari',
    deskripsi: 'Konsisten mengisi jurnal 7 hari berturut-turut!',
    emoji: '🏆',
    color: 'from-amber-400 to-yellow-500',
  },
  {
    kode: 'bintang_belajar',
    nama: 'Bintang Belajar',
    deskripsi: 'Melakukan kebiasaan Gemar Belajar sebanyak 10 kali.',
    emoji: '📖',
    color: 'from-sky-400 to-blue-500',
  },
  {
    kode: 'sahabat_ortu',
    nama: 'Sahabat Orang Tua',
    deskripsi: 'Jurnal sudah dicek Orang Tua sebanyak 5 kali.',
    emoji: '💖',
    color: 'from-pink-400 to-rose-500',
  },
  {
    kode: 'anak_hebat_5',
    nama: 'Anak Indonesia Hebat',
    deskripsi: 'Menuntaskan 7/7 kebiasaan penuh sebanyak 5 hari.',
    emoji: '🇮🇩',
    color: 'from-red-500 to-rose-600',
  },
  {
    kode: 'kolektor_100',
    nama: 'Kolektor Bintang',
    deskripsi: 'Mengumpulkan minimal 100 bintang.',
    emoji: '⭐',
    color: 'from-violet-400 to-indigo-500',
  },
];

export const AVATAR_OPTIONS = [
  { id: 'rocket', emoji: '🚀', label: 'Roket', bg: 'bg-sky-100' },
  { id: 'star', emoji: '🌟', label: 'Bintang', bg: 'bg-amber-100' },
  { id: 'lion', emoji: '🦁', label: 'Singa', bg: 'bg-orange-100' },
  { id: 'cat', emoji: '🐱', label: 'Kucing', bg: 'bg-pink-100' },
  { id: 'panda', emoji: '🐼', label: 'Panda', bg: 'bg-emerald-100' },
  { id: 'owl', emoji: '🦉', label: 'Burung Hantu', bg: 'bg-violet-100' },
  { id: 'dolphin', emoji: '🐬', label: 'Lumba-lumba', bg: 'bg-cyan-100' },
  { id: 'sunflower', emoji: '🌻', label: 'Bunga Matahari', bg: 'bg-lime-100' },
];

export const getAvatarMeta = (avatarId) =>
  AVATAR_OPTIONS.find((a) => a.id === avatarId) || AVATAR_OPTIONS[1];

export function createEmptyDetail() {
  return {
    bangun_pagi: { done: false, jam: '' },
    beribadah: { done: false, kegiatan: '' },
    berolahraga: { done: false, jenis: '', durasi: '' },
    makan_sehat: { done: false, menu: '' },
    gemar_belajar: { done: false, materi: '' },
    bermasyarakat: { done: false, kegiatan: '' },
    tidur_cepat: { done: false, jam: '' },
  };
}

export function getLocalTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDaysISO(dateISO, delta) {
  const [y, m, d] = dateISO.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + delta);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
}

export function getCurrentMonthISO() {
  return getLocalTodayISO().slice(0, 7);
}

export function getDaysInMonth(monthISO) {
  const [y, m] = monthISO.split('-').map(Number);
  return new Date(y, m, 0).getDate();
}

export function getMinAllowedDateISO(maxBackdateDays = 2) {
  return addDaysISO(getLocalTodayISO(), -Math.abs(maxBackdateDays));
}

export function isDateAllowedForStudent(dateISO, maxBackdateDays = 2) {
  const today = getLocalTodayISO();
  const minDate = getMinAllowedDateISO(maxBackdateDays);
  return dateISO >= minDate && dateISO <= today;
}

const BULAN_ID = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];
const HARI_ID = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

export function formatTanggalID(dateISO, withDay = false) {
  if (!dateISO || !/^\d{4}-\d{2}-\d{2}$/.test(dateISO)) return dateISO || '-';
  const [y, m, d] = dateISO.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  const base = `${d} ${BULAN_ID[m - 1]} ${y}`;
  return withDay ? `${HARI_ID[dt.getDay()]}, ${base}` : base;
}

export function formatBulanID(monthISO) {
  if (!monthISO || !/^\d{4}-\d{2}$/.test(monthISO)) return monthISO || '-';
  const [y, m] = monthISO.split('-').map(Number);
  return `${BULAN_ID[m - 1]} ${y}`;
}

export function computeJournalSummary(detail, starsPerHabit = 2) {
  const safe = detail || {};
  let completed = 0;
  for (const h of HABITS) {
    if (safe[h.key]?.done) completed += 1;
  }
  return {
    jml_selesai: completed,
    poin_harian: completed * starsPerHabit,
  };
}

/**
 * Hitung streak harian berturut-turut (mundur dari hari ini atau kemarin jika hari ini belum diisi).
 */
export function computeStreak(journals) {
  const filledDates = new Set(
    (journals || []).filter((j) => Number(j.jml_selesai) > 0).map((j) => j.tanggal)
  );
  const today = getLocalTodayISO();
  let cursor = filledDates.has(today) ? today : addDaysISO(today, -1);
  let streak = 0;
  while (filledDates.has(cursor)) {
    streak += 1;
    cursor = addDaysISO(cursor, -1);
  }
  return streak;
}

export function computeEarnedBadges({ journals = [], totalStars = 0, streak = 0 }) {
  const totalEntries = journals.filter((j) => Number(j.jml_selesai) > 0).length;
  const fullDays = journals.filter((j) => Number(j.jml_selesai) === 7).length;
  const belajarCount = journals.filter((j) => j.detail?.gemar_belajar?.done).length;
  const parentCheckedCount = journals.filter((j) => Boolean(j.checked_by_parent)).length;

  const unlockedMap = {
    langkah_pertama: totalEntries >= 1,
    streak_3: streak >= 3 || totalEntries >= 3 && hasConsecutive(journals, 3),
    streak_7: streak >= 7 || hasConsecutive(journals, 7),
    bintang_belajar: belajarCount >= 10,
    sahabat_ortu: parentCheckedCount >= 5,
    anak_hebat_5: fullDays >= 5,
    kolektor_100: totalStars >= 100,
  };

  return BADGE_DEFINITIONS.map((b) => ({
    ...b,
    unlocked: Boolean(unlockedMap[b.kode]),
  }));
}

function hasConsecutive(journals, target) {
  const dates = Array.from(
    new Set(journals.filter((j) => Number(j.jml_selesai) > 0).map((j) => j.tanggal))
  ).sort();
  let run = 0;
  let prev = null;
  for (const d of dates) {
    if (prev && addDaysISO(prev, 1) === d) {
      run += 1;
    } else {
      run = 1;
    }
    if (run >= target) return true;
    prev = d;
  }
  return false;
}
