import React, { useState } from 'react';
import {
  Camera,
  HeartHandshake,
  CheckCircle2,
  MessageCircleHeart,
  Star,
  Send,
  Loader2,
  Search,
} from 'lucide-react';
import {
  HABITS,
  STICKERS,
  formatTanggalID,
  getAvatarMeta,
  getLocalTodayISO,
} from '../../constants/habits';
import Modal from '../../components/Modal';

export default function GuruPantauView({
  students = [],
  journals = [],
  apresiasi = [],
  onSaveApresiasi,
  onToast,
}) {
  const [selectedDate, setSelectedDate] = useState(getLocalTodayISO());
  const [filterStatus, setFilterStatus] = useState('all'); // all | filled | missing | parent_checked
  const [search, setSearch] = useState('');

  const [detailTarget, setDetailTarget] = useState(null); // { student, journal }
  const [apreTarget, setApreTarget] = useState(null); // student
  const [stiker, setStiker] = useState('hebat');
  const [catatan, setCatatan] = useState('');
  const [bonusPoin, setBonusPoin] = useState(2);
  const [savingApre, setSavingApre] = useState(false);

  const journalMap = new Map(
    journals.filter((j) => j.tanggal === selectedDate).map((j) => [j.user_id, j])
  );

  const rows = students
    .map((student) => ({
      student,
      journal: journalMap.get(student.user_id) || null,
      totalStars:
        journals
          .filter((j) => j.user_id === student.user_id)
          .reduce((sum, j) => sum + Number(j.poin_harian || 0), 0) +
        apresiasi
          .filter((a) => a.siswa_id === student.user_id)
          .reduce((sum, a) => sum + Number(a.bonus_poin || 0), 0),
    }))
    .filter((r) => {
      const q = search.toLowerCase();
      const matchName =
        !q ||
        r.student.nama_lengkap.toLowerCase().includes(q) ||
        r.student.username.toLowerCase().includes(q);
      if (!matchName) return false;
      if (filterStatus === 'filled') return Boolean(r.journal);
      if (filterStatus === 'missing') return !r.journal;
      if (filterStatus === 'parent_checked') return Boolean(r.journal?.checked_by_parent);
      return true;
    });

  const openApresiasi = (student) => {
    setApreTarget(student);
    setStiker('hebat');
    setCatatan('');
    setBonusPoin(2);
  };

  const handleSubmitApresiasi = async (e) => {
    e.preventDefault();
    if (!catatan.trim()) {
      onToast?.('Tulis catatan apresiasi untuk siswa.', 'error');
      return;
    }
    setSavingApre(true);
    try {
      await onSaveApresiasi({
        tanggal: selectedDate,
        siswa_id: apreTarget.user_id,
        stiker,
        catatan: catatan.trim(),
        bonus_poin: Number(bonusPoin || 0),
      });
      onToast?.(`Apresiasi terkirim untuk ${apreTarget.nama_lengkap}!`, 'success');
      setApreTarget(null);
    } catch (err) {
      onToast?.(err.message || 'Gagal mengirim apresiasi.', 'error');
    } finally {
      setSavingApre(false);
    }
  };

  return (
    <div className="space-y-5 animate-pop-in">
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-card space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 font-display">
              Pantau Harian & Apresiasi Siswa
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Cek keterisian jurnal, foto Gemar Belajar, status cek Orang Tua, lalu kirim stiker/catatan.
            </p>
          </div>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700"
          />
        </div>

        <div className="flex flex-wrap gap-2.5 items-center justify-between">
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama atau NISN siswa..."
              className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: 'Semua' },
              { id: 'filled', label: 'Sudah Isi' },
              { id: 'missing', label: 'Belum Isi' },
              { id: 'parent_checked', label: 'Dicek Ortu' },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setFilterStatus(f.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
                  filterStatus === f.id
                    ? 'bg-sky-500 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Daftar Siswa */}
      <div className="grid md:grid-cols-2 gap-4">
        {rows.map(({ student, journal, totalStars }) => {
          const av = getAvatarMeta(student.avatar);
          return (
            <div
              key={student.user_id}
              className="bg-white rounded-3xl p-5 border border-slate-100 shadow-card flex flex-col gap-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0 ${av.bg}`}>
                    {av.emoji}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-black text-slate-900 font-display truncate">
                      {student.nama_lengkap}
                    </h3>
                    <p className="text-[11px] font-bold text-slate-500">
                      NISN: {student.username} • Total {totalStars} ⭐
                    </p>
                  </div>
                </div>
                {journal ? (
                  <span
                    className={`shrink-0 px-2.5 py-1 rounded-full text-xs font-black ${
                      journal.jml_selesai === 7
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-sky-100 text-sky-800'
                    }`}
                  >
                    {journal.jml_selesai}/7
                  </span>
                ) : (
                  <span className="shrink-0 px-2.5 py-1 rounded-full text-xs font-black bg-rose-100 text-rose-700">
                    Belum Isi
                  </span>
                )}
              </div>

              {/* Indikator ringkas 7 kebiasaan */}
              <div className="grid grid-cols-7 gap-1">
                {HABITS.map((h) => {
                  const done = Boolean(journal?.detail?.[h.key]?.done);
                  return (
                    <div
                      key={h.key}
                      title={`${h.label}: ${done ? 'Selesai' : 'Belum'}`}
                      className={`py-1.5 rounded-lg text-center text-[9px] font-extrabold ${
                        done ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-400'
                      }`}
                    >
                      {h.number}
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                {journal?.checked_by_parent ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <HeartHandshake className="w-3.5 h-3.5" /> Sudah Dicek Orang Tua
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 text-slate-500">
                    Belum Dicek Orang Tua
                  </span>
                )}
                {journal?.foto_belajar_url && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-sky-50 text-sky-700 border border-sky-200">
                    <Camera className="w-3.5 h-3.5" /> Ada Foto Belajar
                  </span>
                )}
              </div>

              <div className="flex gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  disabled={!journal}
                  onClick={() => journal && setDetailTarget({ student, journal })}
                  className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-extrabold disabled:opacity-45 cursor-pointer"
                >
                  Lihat Detail & Foto
                </button>
                <button
                  type="button"
                  onClick={() => openApresiasi(student)}
                  className="flex-1 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-amber-950 text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <MessageCircleHeart className="w-3.5 h-3.5" /> Beri Apresiasi
                </button>
              </div>
            </div>
          );
        })}
        {rows.length === 0 && (
          <div className="md:col-span-2 bg-white rounded-3xl p-8 text-center text-sm text-slate-400 border border-slate-100">
            Tidak ada siswa yang sesuai dengan filter.
          </div>
        )}
      </div>

      {/* Modal Detail Jurnal Siswa */}
      <Modal
        open={Boolean(detailTarget)}
        onClose={() => setDetailTarget(null)}
        title={detailTarget?.student?.nama_lengkap || ''}
        subtitle={detailTarget ? `${formatTanggalID(detailTarget.journal.tanggal, true)} • ${detailTarget.journal.poin_harian} ⭐` : ''}
      >
        {detailTarget && (
          <div className="space-y-3">
            {HABITS.map((h) => {
              const item = detailTarget.journal.detail?.[h.key];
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
                  <div>
                    <p className="text-sm font-extrabold text-slate-800">{h.label}</p>
                    <p className="text-xs text-slate-600">{done ? detailText || 'Selesai' : 'Belum dilakukan'}</p>
                  </div>
                </div>
              );
            })}

            {detailTarget.journal.foto_belajar_url && (
              <div className="p-3 rounded-2xl bg-sky-50 border border-sky-200">
                <p className="text-xs font-extrabold text-sky-800 mb-2 flex items-center gap-1.5">
                  <Camera className="w-4 h-4" /> Bukti Foto Gemar Belajar
                </p>
                <img
                  src={detailTarget.journal.foto_belajar_url}
                  alt="Bukti belajar siswa"
                  className="w-full max-h-72 object-contain rounded-xl bg-white"
                />
              </div>
            )}

            <div className={`p-3 rounded-2xl border ${detailTarget.journal.checked_by_parent ? 'bg-emerald-50 border-emerald-200' : 'bg-slate-50 border-slate-200'}`}>
              <p className="text-xs font-extrabold text-slate-800">
                Status Orang Tua: {detailTarget.journal.checked_by_parent ? 'Sudah Dicek ✓' : 'Belum Dicek'}
              </p>
              {detailTarget.journal.parent_note && (
                <p className="text-xs text-slate-600 mt-1">Catatan: "{detailTarget.journal.parent_note}"</p>
              )}
            </div>
          </div>
        )}
      </Modal>

      {/* Modal Beri Apresiasi */}
      <Modal
        open={Boolean(apreTarget)}
        onClose={() => setApreTarget(null)}
        title={`Beri Apresiasi untuk ${apreTarget?.nama_lengkap || ''}`}
        subtitle={`Tanggal ${formatTanggalID(selectedDate)}`}
      >
        <form onSubmit={handleSubmitApresiasi} className="space-y-4">
          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-2">Pilih Stiker</label>
            <div className="flex flex-wrap gap-2">
              {STICKERS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStiker(s.id)}
                  className={`px-3 py-2 rounded-xl border-2 text-xs font-extrabold flex items-center gap-1.5 cursor-pointer transition-all ${
                    stiker === s.id ? `${s.color} scale-105 shadow-sm` : 'bg-white border-slate-200 text-slate-600'
                  }`}
                >
                  <span>{s.emoji}</span> {s.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1.5">Bonus Bintang</label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min={0}
                max={20}
                value={bonusPoin}
                onChange={(e) => setBonusPoin(e.target.value)}
                className="w-24 px-3 py-2 rounded-xl border border-slate-200 text-sm font-bold"
              />
              <span className="text-xs font-bold text-amber-600 flex items-center gap-1">
                <Star className="w-4 h-4 fill-amber-500" /> Bintang tambahan (0–20)
              </span>
            </div>
          </div>

          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1.5">Catatan Apresiasi</label>
            <textarea
              rows={3}
              required
              value={catatan}
              onChange={(e) => setCatatan(e.target.value)}
              placeholder="Contoh: Hebat! Tetap semangat bangun pagi dan rajin belajar ya."
              className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setApreTarget(null)}
              className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-600 text-xs font-extrabold cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={savingApre}
              className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
            >
              {savingApre ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              Kirim Apresiasi
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
