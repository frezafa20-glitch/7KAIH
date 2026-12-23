import React, { useEffect, useState } from 'react';
import { CalendarDays, Save, Star, HeartHandshake, Loader2, CheckCircle2 } from 'lucide-react';
import {
  HABITS,
  addDaysISO,
  computeJournalSummary,
  createEmptyDetail,
  formatTanggalID,
  getLocalTodayISO,
} from '../../constants/habits';
import HabitCard from '../../components/HabitCard';

export default function JurnalFormView({
  settings,
  journals = [],
  initialDate,
  onSaveJournal,
  onToast,
}) {
  const today = getLocalTodayISO();
  const maxBackdate = Number(settings?.max_backdate_days ?? 2);
  const starsPerHabit = Number(settings?.stars_per_habit ?? 2);

  // Pilihan tanggal cepat: Hari Ini, Kemarin, 2 Hari Lalu (sesuai max_backdate_days)
  const allowedDates = Array.from({ length: maxBackdate + 1 }, (_, i) => {
    const dateISO = addDaysISO(today, -i);
    const label = i === 0 ? 'Hari Ini' : i === 1 ? 'Kemarin' : `${i} Hari Lalu`;
    return { dateISO, label };
  });

  const validInitial =
    initialDate && allowedDates.some((d) => d.dateISO === initialDate) ? initialDate : today;

  const [selectedDate, setSelectedDate] = useState(validInitial);
  const [detail, setDetail] = useState(createEmptyDetail());
  const [existingPhotoUrl, setExistingPhotoUrl] = useState('');
  const [newPhoto, setNewPhoto] = useState(null);
  const [removePhoto, setRemovePhoto] = useState(false);
  const [checkedByParent, setCheckedByParent] = useState(false);
  const [parentNote, setParentNote] = useState('');
  const [saving, setSaving] = useState(false);

  // Sinkronkan form saat tanggal berubah atau data jurnal diperbarui
  useEffect(() => {
    const found = journals.find((j) => j.tanggal === selectedDate);
    if (found) {
      const merged = createEmptyDetail();
      for (const h of HABITS) {
        merged[h.key] = { ...merged[h.key], ...(found.detail?.[h.key] || {}) };
      }
      setDetail(merged);
      setExistingPhotoUrl(found.foto_belajar_url || '');
      setCheckedByParent(Boolean(found.checked_by_parent));
      setParentNote(found.parent_note || '');
    } else {
      setDetail(createEmptyDetail());
      setExistingPhotoUrl('');
      setCheckedByParent(false);
      setParentNote('');
    }
    setNewPhoto(null);
    setRemovePhoto(false);
  }, [selectedDate, journals]);

  const summary = computeJournalSummary(detail, starsPerHabit);
  const activePhotoPreview = removePhoto
    ? ''
    : newPhoto?.dataUrl || existingPhotoUrl || '';

  const handleToggle = (habit) => {
    setDetail((prev) => {
      const current = prev[habit.key] || {};
      const nextDone = !current.done;
      const next = { ...current, done: nextDone };
      if (nextDone) {
        for (const f of habit.fields) {
          if (f.defaultValue && !next[f.name]) {
            next[f.name] = f.defaultValue;
          }
        }
      }
      return { ...prev, [habit.key]: next };
    });
  };

  const handleFieldChange = (habitKey, fieldName, val) => {
    setDetail((prev) => ({
      ...prev,
      [habitKey]: { ...prev[habitKey], [fieldName]: val },
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSaveJournal({
        tanggal: selectedDate,
        detail,
        fotoBelajar: detail.gemar_belajar?.done && newPhoto ? newPhoto : null,
        removePhoto: removePhoto || !detail.gemar_belajar?.done,
        checked_by_parent: checkedByParent,
        parent_note: parentNote,
      });
      onToast?.(
        `Jurnal ${formatTanggalID(selectedDate)} tersimpan! (+${summary.poin_harian} bintang ⭐)`,
        'success'
      );
    } catch (err) {
      onToast?.(err.message || 'Gagal menyimpan jurnal.', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 animate-pop-in">
      {/* Header & Pilih Tanggal (Maks 2 Hari Lalu) */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-card space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-black text-slate-900 font-display">Isi Jurnal Harian</h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Centang kebiasaan yang sudah dilakukan. Setiap kebiasaan bernilai{' '}
              <strong className="text-amber-600">+{starsPerHabit} bintang</strong>. Foto bukti hanya untuk{' '}
              <strong className="text-sky-600">Gemar Belajar</strong>.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-amber-100 border border-amber-200 text-amber-900">
            <Star className="w-5 h-5 fill-amber-500 text-amber-500" />
            <div>
              <p className="text-[10px] font-bold uppercase leading-none">Skor Tanggal Ini</p>
              <p className="text-lg font-black leading-tight">
                {summary.poin_harian} ⭐ <span className="text-xs font-bold text-amber-700">({summary.jml_selesai}/7)</span>
              </p>
            </div>
          </div>
        </div>

        {/* Tombol Tanggal yang Diizinkan (Hari Ini / Kemarin / 2 Hari Lalu) */}
        <div>
          <p className="text-xs font-extrabold text-slate-600 flex items-center gap-1.5 mb-2">
            <CalendarDays className="w-4 h-4 text-sky-500" />
            Pilih Tanggal (maksimal {maxBackdate} hari yang lalu):
          </p>
          <div className="flex flex-wrap gap-2">
            {allowedDates.map((d) => {
              const active = selectedDate === d.dateISO;
              const saved = journals.find((j) => j.tanggal === d.dateISO);
              return (
                <button
                  key={d.dateISO}
                  type="button"
                  onClick={() => setSelectedDate(d.dateISO)}
                  className={`px-4 py-2.5 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                    active
                      ? 'bg-sky-500 border-sky-500 text-white shadow-md shadow-sky-200'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-sky-300'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-black">{d.label}</span>
                    {saved && (
                      <span
                        className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded-full ${
                          active ? 'bg-white/25 text-white' : 'bg-emerald-100 text-emerald-700'
                        }`}
                      >
                        {saved.jml_selesai}/7
                      </span>
                    )}
                  </div>
                  <p className={`text-[11px] mt-0.5 ${active ? 'text-sky-100' : 'text-slate-500'}`}>
                    {formatTanggalID(d.dateISO)}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Daftar 7 Kartu Kebiasaan */}
      <div className="space-y-3.5">
        {HABITS.map((habit) => (
          <HabitCard
            key={habit.key}
            habit={habit}
            value={detail[habit.key]}
            starsPerHabit={starsPerHabit}
            photoPreviewUrl={habit.allowsPhoto ? activePhotoPreview : ''}
            onToggle={() => handleToggle(habit)}
            onFieldChange={(fieldName, val) => handleFieldChange(habit.key, fieldName, val)}
            onPhotoSelect={(compressed) => {
              setNewPhoto(compressed);
              setRemovePhoto(false);
              onToast?.(`Foto belajar siap disimpan (${compressed.sizeKB} KB).`, 'info');
            }}
            onPhotoRemove={() => {
              setNewPhoto(null);
              setRemovePhoto(true);
            }}
            onError={(msg) => onToast?.(msg, 'error')}
          />
        ))}
      </div>

      {/* Menu Konfirmasi Orang Tua */}
      <div
        className={`rounded-3xl border-2 p-5 transition-all ${
          checkedByParent
            ? 'bg-emerald-50 border-emerald-400 shadow-card-hover'
            : 'bg-white border-dashed border-emerald-300 shadow-card'
        }`}
      >
        <label className="flex items-start gap-3.5 cursor-pointer select-none">
          <div
            className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 transition-colors ${
              checkedByParent ? 'bg-emerald-500 text-white' : 'bg-emerald-100 text-emerald-600'
            }`}
          >
            <HeartHandshake className="w-6 h-6" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-black text-slate-900 font-display">
                Sudah Dicek Orang Tua
              </h3>
              <input
                type="checkbox"
                checked={checkedByParent}
                onChange={(e) => setCheckedByParent(e.target.checked)}
                className="w-6 h-6 accent-emerald-600 rounded-lg cursor-pointer shrink-0"
              />
            </div>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Centang bagian ini sebagai tanda jurnal hari ini sudah diketahui dan didampingi oleh Ayah/Bunda/Wali.
            </p>
          </div>
        </label>

        {checkedByParent && (
          <div className="mt-3.5 pt-3 border-t border-emerald-200 animate-pop-in">
            <label className="block text-xs font-extrabold text-emerald-800 mb-1.5">
              Catatan Singkat Orang Tua (Opsional)
            </label>
            <input
              type="text"
              value={parentNote}
              onChange={(e) => setParentNote(e.target.value)}
              placeholder="Contoh: Alhamdulillah sudah dikerjakan dengan mandiri."
              className="w-full px-3.5 py-2.5 rounded-2xl bg-white border border-emerald-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-400"
            />
            <p className="text-[11px] font-bold text-emerald-700 mt-1.5 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Status paraf Orang Tua akan tampil di dashboard Guru & Rapor PDF.
            </p>
          </div>
        )}
      </div>

      {/* Tombol Simpan Sticky / Bawah */}
      <div className="sticky bottom-20 md:bottom-4 z-20 flex justify-end">
        <button
          type="submit"
          disabled={saving}
          className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-sky-500 to-teal-500 hover:from-sky-600 hover:to-teal-600 text-white font-black text-sm sm:text-base shadow-xl shadow-sky-200 flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-60 cursor-pointer"
        >
          {saving ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" /> Menyimpan Jurnal...
            </>
          ) : (
            <>
              <Save className="w-5 h-5" /> Simpan Jurnal ({summary.poin_harian} ⭐)
            </>
          )}
        </button>
      </div>
    </form>
  );
}
