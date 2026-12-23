import React from 'react';
import {
  Star,
  Flame,
  Trophy,
  CheckCircle2,
  ArrowRight,
  HeartHandshake,
  MessageCircleHeart,
} from 'lucide-react';
import {
  HABITS,
  STICKERS,
  computeEarnedBadges,
  computeStreak,
  formatTanggalID,
  getLocalTodayISO,
} from '../../constants/habits';
import { HabitIcon } from '../../components/HabitCard';

export default function SiswaDashboard({ user, settings, journals = [], apresiasi = [], onGoToJurnal, onGoToBadges }) {
  const today = getLocalTodayISO();
  const todayJournal = journals.find((j) => j.tanggal === today);
  const doneToday = Number(todayJournal?.jml_selesai || 0);
  const percentToday = Math.round((doneToday / 7) * 100);
  const starsPerHabit = Number(settings?.stars_per_habit ?? 2);

  const journalStars = journals.reduce((sum, j) => sum + Number(j.poin_harian || 0), 0);
  const bonusStars = apresiasi.reduce((sum, a) => sum + Number(a.bonus_poin || 0), 0);
  const totalStars = journalStars + bonusStars;
  const streak = computeStreak(journals);
  const badges = computeEarnedBadges({ journals, totalStars, streak });
  const unlockedCount = badges.filter((b) => b.unlocked).length;

  const firstName = (user?.nama_lengkap || 'Sahabat').split(' ')[0];
  const latestNote = apresiasi[0];
  const stickerMeta = STICKERS.find((s) => s.id === latestNote?.stiker) || STICKERS[0];

  return (
    <div className="space-y-6 animate-pop-in">
      {/* Hero Banner */}
      <div className="rounded-[2rem] bg-gradient-to-br from-sky-500 via-sky-600 to-teal-500 text-white p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-amber-300/25 blur-2xl" />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <p className="text-sky-100 text-xs sm:text-sm font-bold">
              {formatTanggalID(today, true)}
            </p>
            <h1 className="text-2xl sm:text-3xl font-black font-display mt-1">
              Halo, {firstName}! Semangat Ya! 👋
            </h1>
            <p className="text-sky-50 text-sm mt-1.5 max-w-lg">
              {doneToday === 7
                ? 'Hebat sekali! Semua 7 kebiasaan hari ini sudah kamu selesaikan!'
                : `Hari ini kamu sudah menyelesaikan ${doneToday} dari 7 kebiasaan. Yuk lengkapi dan raih +${starsPerHabit} bintang tiap kebiasaan!`}
            </p>
          </div>
          <button
            onClick={() => onGoToJurnal(today)}
            className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-amber-300 hover:bg-amber-200 text-amber-950 font-black text-sm shadow-lg transition-all active:scale-95 cursor-pointer"
          >
            {doneToday > 0 ? 'Lanjutkan Jurnal' : 'Isi Jurnal Hari Ini'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="relative z-10 mt-6">
          <div className="flex items-center justify-between text-xs font-extrabold mb-1.5">
            <span>Progres Hari Ini ({doneToday}/7 Kebiasaan)</span>
            <span>{percentToday}%</span>
          </div>
          <div className="h-3.5 w-full rounded-full bg-white/25 overflow-hidden">
            <div
              className="h-full rounded-full bg-amber-300 transition-all duration-500"
              style={{ width: `${percentToday}%` }}
            />
          </div>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-100 shadow-card">
          <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mb-3">
            <Star className="w-5 h-5 fill-amber-500" />
          </div>
          <p className="text-xs font-bold text-slate-500">Total Bintang</p>
          <p className="text-2xl sm:text-3xl font-black text-slate-900 font-display">{totalStars}</p>
          <p className="text-[11px] text-slate-400 mt-0.5">Termasuk +{bonusStars} bonus guru</p>
        </div>

        <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-100 shadow-card">
          <div className="w-10 h-10 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center mb-3">
            <Flame className="w-5 h-5 fill-orange-500" />
          </div>
          <p className="text-xs font-bold text-slate-500">Streak Aktif</p>
          <p className="text-2xl sm:text-3xl font-black text-slate-900 font-display">{streak} Hari</p>
          <p className="text-[11px] text-slate-400 mt-0.5">Terus isi setiap hari!</p>
        </div>

        <button
          type="button"
          onClick={onGoToBadges}
          className="text-left bg-white rounded-3xl p-4 sm:p-5 border border-slate-100 shadow-card hover:border-violet-200 transition-colors cursor-pointer"
        >
          <div className="w-10 h-10 rounded-2xl bg-violet-100 text-violet-600 flex items-center justify-center mb-3">
            <Trophy className="w-5 h-5" />
          </div>
          <p className="text-xs font-bold text-slate-500">Lencana Hebat</p>
          <p className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
            {unlockedCount}/{badges.length}
          </p>
          <p className="text-[11px] text-violet-600 font-bold mt-0.5">Lihat koleksimu →</p>
        </button>

        <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-100 shadow-card">
          <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-3">
            <HeartHandshake className="w-5 h-5" />
          </div>
          <p className="text-xs font-bold text-slate-500">Dicek Orang Tua</p>
          <p className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
            {journals.filter((j) => j.checked_by_parent).length}x
          </p>
          <p className="text-[11px] text-slate-400 mt-0.5">
            {todayJournal?.checked_by_parent ? 'Hari ini sudah dicek ✓' : 'Hari ini belum dicek'}
          </p>
        </div>
      </div>

      {/* Ringkasan 7 Kebiasaan Hari Ini */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-card">
        <div className="flex items-center justify-between gap-2 mb-4">
          <h2 className="text-lg font-black text-slate-900 font-display">Status 7 Kebiasaan Hari Ini</h2>
          <button
            onClick={() => onGoToJurnal(today)}
            className="text-xs font-extrabold text-sky-600 hover:text-sky-700 cursor-pointer"
          >
            Ubah Jurnal →
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
          {HABITS.map((h) => {
            const done = Boolean(todayJournal?.detail?.[h.key]?.done);
            return (
              <button
                key={h.key}
                type="button"
                onClick={() => onGoToJurnal(today)}
                className={`p-3 rounded-2xl border-2 flex flex-col items-center text-center gap-2 transition-all cursor-pointer ${
                  done
                    ? `${h.bgClass} ${h.activeBorderClass}`
                    : 'bg-slate-50/80 border-slate-200/70 hover:border-slate-300'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    done ? h.iconBg : 'bg-white text-slate-400 border border-slate-200'
                  }`}
                >
                  <HabitIcon name={h.icon} className="w-5 h-5" />
                </div>
                <p className="text-xs font-extrabold text-slate-800 leading-tight">{h.shortLabel}</p>
                {done ? (
                  <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-emerald-700">
                    <CheckCircle2 className="w-3.5 h-3.5" /> +{starsPerHabit} ⭐
                  </span>
                ) : (
                  <span className="text-[10px] font-bold text-slate-400">Belum</span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Pesan Apresiasi Guru Terbaru */}
      {latestNote && (
        <div className="bg-gradient-to-r from-amber-50 via-yellow-50 to-orange-50 border-2 border-amber-200 rounded-3xl p-5 shadow-card flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white border border-amber-200 flex items-center justify-center text-2xl shrink-0 shadow-sm">
            {stickerMeta.emoji}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 text-xs font-extrabold text-amber-800">
                <MessageCircleHeart className="w-4 h-4" /> Apresiasi dari {latestNote.guru_nama || 'Wali Kelas'}
              </span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${stickerMeta.color}`}>
                {stickerMeta.label}
              </span>
              {Number(latestNote.bonus_poin) > 0 && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-400 text-amber-950">
                  +{latestNote.bonus_poin} ⭐ Bonus
                </span>
              )}
            </div>
            <p className="text-sm font-semibold text-slate-800 mt-1.5 leading-relaxed">
              "{latestNote.catatan}"
            </p>
            <p className="text-[11px] text-slate-500 mt-1">{formatTanggalID(latestNote.tanggal)}</p>
          </div>
        </div>
      )}
    </div>
  );
}
