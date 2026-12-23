import React, { useState } from 'react';
import { Trophy, Lock, CheckCircle2, Camera, HeartHandshake, Star, MessageCircleHeart } from 'lucide-react';
import {
  HABITS,
  STICKERS,
  computeEarnedBadges,
  computeStreak,
  formatBulanID,
  formatTanggalID,
  getCurrentMonthISO,
  getDaysInMonth,
} from '../../constants/habits';
import Modal from '../../components/Modal';

export default function RiwayatBadgeView({ journals = [], apresiasi = [] }) {
  const [monthISO, setMonthISO] = useState(getCurrentMonthISO());
  const [selectedJournal, setSelectedJournal] = useState(null);

  const journalStars = journals.reduce((sum, j) => sum + Number(j.poin_harian || 0), 0);
  const bonusStars = apresiasi.reduce((sum, a) => sum + Number(a.bonus_poin || 0), 0);
  const totalStars = journalStars + bonusStars;
  const streak = computeStreak(journals);
  const badges = computeEarnedBadges({ journals, totalStars, streak });

  const days = getDaysInMonth(monthISO);
  const journalMap = new Map(journals.map((j) => [j.tanggal, j]));
  const monthJournals = journals
    .filter((j) => j.tanggal?.startsWith(monthISO))
    .sort((a, b) => b.tanggal.localeCompare(a.tanggal));

  return (
    <div className="space-y-6 animate-pop-in">
      {/* Koleksi Lencana */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 font-display flex items-center gap-2">
              <Trophy className="w-6 h-6 text-amber-500" /> Koleksi Lencana Hebat
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Terbuka {badges.filter((b) => b.unlocked).length} dari {badges.length} lencana. Ayo kumpulkan semuanya!
            </p>
          </div>
          <span className="px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-black">
            Total {totalStars} ⭐
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {badges.map((b) => (
            <div
              key={b.kode}
              className={`rounded-2xl p-4 border-2 transition-all ${
                b.unlocked
                  ? 'bg-gradient-to-br from-amber-50 to-white border-amber-200 shadow-sm'
                  : 'bg-slate-50 border-slate-200/70 opacity-65'
              }`}
            >
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-2.5 shadow-sm ${
                  b.unlocked ? `bg-gradient-to-br ${b.color} text-white` : 'bg-slate-200 text-slate-400 grayscale'
                }`}
              >
                {b.unlocked ? b.emoji : <Lock className="w-5 h-5" />}
              </div>
              <h3 className="text-sm font-black text-slate-900 font-display leading-tight">{b.nama}</h3>
              <p className="text-[11px] text-slate-500 mt-1 leading-snug">{b.deskripsi}</p>
              {b.unlocked && (
                <span className="inline-flex items-center gap-1 mt-2 text-[10px] font-extrabold text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Diraih!
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Kalender Keterisian Bulanan */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-lg font-black text-slate-900 font-display">
              Kalender Jurnal {formatBulanID(monthISO)}
            </h2>
            <p className="text-xs text-slate-500">Klik tanggal yang berwarna untuk melihat detail jurnalmu.</p>
          </div>
          <input
            type="month"
            value={monthISO}
            onChange={(e) => setMonthISO(e.target.value)}
            className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-400"
          />
        </div>

        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: days }, (_, idx) => {
            const d = idx + 1;
            const dateISO = `${monthISO}-${String(d).padStart(2, '0')}`;
            const j = journalMap.get(dateISO);
            const count = Number(j?.jml_selesai || 0);
            const cls =
              count === 7
                ? 'bg-emerald-500 text-white border-emerald-600'
                : count >= 4
                  ? 'bg-sky-400 text-white border-sky-500'
                  : count >= 1
                    ? 'bg-amber-300 text-amber-950 border-amber-400'
                    : 'bg-slate-50 text-slate-400 border-slate-200';
            return (
              <button
                key={dateISO}
                type="button"
                disabled={!j}
                onClick={() => j && setSelectedJournal(j)}
                className={`aspect-square rounded-2xl border flex flex-col items-center justify-center p-1 transition-all ${cls} ${
                  j ? 'cursor-pointer hover:scale-105 shadow-sm' : 'cursor-default'
                }`}
              >
                <span className="text-xs sm:text-sm font-black leading-none">{d}</span>
                {j && <span className="text-[9px] font-extrabold mt-0.5">{count}/7</span>}
                {j?.checked_by_parent && (
                  <HeartHandshake className="w-3 h-3 mt-0.5 opacity-90 hidden sm:block" />
                )}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-3 mt-4 text-[11px] font-bold text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded bg-emerald-500 inline-block" /> Lengkap (7/7)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded bg-sky-400 inline-block" /> Bagus (4–6/7)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded bg-amber-300 inline-block" /> Mulai (1–3/7)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <HeartHandshake className="w-3.5 h-3.5 text-emerald-600" /> Sudah dicek Orang Tua
          </span>
        </div>
      </div>

      {/* Catatan Guru */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-card">
        <h2 className="text-lg font-black text-slate-900 font-display flex items-center gap-2 mb-3">
          <MessageCircleHeart className="w-5 h-5 text-rose-500" /> Pesan & Apresiasi Guru
        </h2>
        {apresiasi.length === 0 ? (
          <p className="text-sm text-slate-400 py-4 text-center">Belum ada catatan apresiasi dari guru.</p>
        ) : (
          <div className="space-y-3">
            {apresiasi.map((a) => {
              const st = STICKERS.find((s) => s.id === a.stiker) || STICKERS[0];
              return (
                <div key={a.apresiasi_id} className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 flex items-start gap-3">
                  <span className="text-2xl shrink-0">{st.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-extrabold text-slate-800">{a.guru_nama || 'Wali Kelas'}</span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${st.color}`}>{st.label}</span>
                      {Number(a.bonus_poin) > 0 && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-300 text-amber-950">
                          +{a.bonus_poin} ⭐
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-slate-700 mt-1">"{a.catatan}"</p>
                    <p className="text-[11px] text-slate-500 mt-1">{formatTanggalID(a.tanggal)}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Daftar Riwayat Bulan Ini */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-card">
        <h2 className="text-lg font-black text-slate-900 font-display mb-3">
          Riwayat Harian ({monthJournals.length} hari)
        </h2>
        {monthJournals.length === 0 ? (
          <p className="text-sm text-slate-400 text-center py-4">Belum ada jurnal pada bulan ini.</p>
        ) : (
          <div className="space-y-2.5">
            {monthJournals.map((j) => (
              <button
                key={j.jurnal_id}
                type="button"
                onClick={() => setSelectedJournal(j)}
                className="w-full text-left p-3.5 rounded-2xl bg-slate-50 hover:bg-sky-50 border border-slate-200/70 hover:border-sky-200 flex items-center justify-between gap-3 transition-colors cursor-pointer"
              >
                <div className="min-w-0">
                  <p className="text-sm font-extrabold text-slate-800">{formatTanggalID(j.tanggal, true)}</p>
                  <div className="flex flex-wrap items-center gap-2 mt-1">
                    <span className="text-[11px] font-bold text-slate-600">{j.jml_selesai}/7 Kebiasaan</span>
                    {j.foto_belajar_url && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-sky-700 bg-sky-100 px-2 py-0.5 rounded-full">
                        <Camera className="w-3 h-3" /> Foto Belajar
                      </span>
                    )}
                    {j.checked_by_parent ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                        <HeartHandshake className="w-3 h-3" /> Dicek Ortu
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold text-slate-400">Belum dicek Ortu</span>
                    )}
                  </div>
                </div>
                <span className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-100 text-amber-900 text-xs font-black">
                  <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" /> {j.poin_harian}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Modal Detail Jurnal */}
      <Modal
        open={Boolean(selectedJournal)}
        onClose={() => setSelectedJournal(null)}
        title={selectedJournal ? formatTanggalID(selectedJournal.tanggal, true) : ''}
        subtitle={selectedJournal ? `${selectedJournal.jml_selesai}/7 kebiasaan • ${selectedJournal.poin_harian} bintang` : ''}
      >
        {selectedJournal && (
          <div className="space-y-3">
            {HABITS.map((h) => {
              const item = selectedJournal.detail?.[h.key];
              const done = Boolean(item?.done);
              const detailText = [item?.jam, item?.kegiatan, item?.jenis, item?.durasi ? `${item.durasi} mnt` : '', item?.menu, item?.materi]
                .filter(Boolean)
                .join(' • ');
              return (
                <div
                  key={h.key}
                  className={`p-3 rounded-2xl border flex items-start gap-3 ${
                    done ? `${h.bgClass} ${h.borderClass}` : 'bg-slate-50 border-slate-200 opacity-60'
                  }`}
                >
                  <CheckCircle2 className={`w-5 h-5 shrink-0 mt-0.5 ${done ? 'text-emerald-600' : 'text-slate-300'}`} />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-extrabold text-slate-800">{h.label}</p>
                    <p className="text-xs text-slate-600 mt-0.5">{done ? detailText || 'Selesai dilaksanakan' : 'Belum diisi'}</p>
                  </div>
                </div>
              );
            })}

            {selectedJournal.foto_belajar_url && (
              <div className="p-3 rounded-2xl bg-sky-50 border border-sky-200">
                <p className="text-xs font-extrabold text-sky-800 mb-2 flex items-center gap-1.5">
                  <Camera className="w-4 h-4" /> Bukti Foto Gemar Belajar
                </p>
                <img
                  src={selectedJournal.foto_belajar_url}
                  alt="Bukti belajar"
                  className="w-full max-h-72 object-contain rounded-xl bg-white border border-sky-100"
                />
              </div>
            )}

            <div className={`p-3 rounded-2xl border ${selectedJournal.checked_by_parent ? 'bg-emerald-50 border-emerald-200' : 'bg-slate-50 border-slate-200'}`}>
              <p className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
                <HeartHandshake className="w-4 h-4 text-emerald-600" />
                {selectedJournal.checked_by_parent ? 'Sudah Dicek Orang Tua ✓' : 'Belum Dicek Orang Tua'}
              </p>
              {selectedJournal.parent_note && (
                <p className="text-xs text-slate-600 mt-1">"{selectedJournal.parent_note}"</p>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
