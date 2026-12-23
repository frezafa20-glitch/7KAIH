import React, { useRef, useState } from 'react';
import {
  Sun,
  Sparkles,
  Activity,
  Apple,
  BookOpen,
  Users,
  Moon,
  Check,
  Star,
  Camera,
  Trash2,
  Loader2,
} from 'lucide-react';
import { compressImageToBase64 } from '../services/imageUtils';

const ICON_MAP = { Sun, Sparkles, Activity, Apple, BookOpen, Users, Moon };

export function HabitIcon({ name, className = 'w-5 h-5' }) {
  const Icon = ICON_MAP[name] || Sparkles;
  return <Icon className={className} />;
}

export default function HabitCard({
  habit,
  value,
  starsPerHabit = 2,
  photoPreviewUrl,
  onToggle,
  onFieldChange,
  onPhotoSelect,
  onPhotoRemove,
  onError,
}) {
  const fileRef = useRef(null);
  const [compressing, setCompressing] = useState(false);
  const isDone = Boolean(value?.done);

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCompressing(true);
    try {
      const compressed = await compressImageToBase64(file, {
        maxWidth: 800,
        maxHeight: 800,
        quality: 0.72,
      });
      onPhotoSelect?.(compressed);
    } catch (err) {
      onError?.(err.message || 'Gagal memproses foto.');
    } finally {
      setCompressing(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  return (
    <div
      className={`rounded-3xl border-2 transition-all duration-200 overflow-hidden ${
        isDone
          ? `${habit.bgClass} ${habit.activeBorderClass} shadow-card-hover`
          : 'bg-white border-slate-200/80 shadow-card hover:border-slate-300'
      }`}
    >
      {/* Header / Toggle area */}
      <button
        type="button"
        onClick={onToggle}
        className="w-full p-4 sm:p-5 flex items-start sm:items-center gap-3.5 text-left cursor-pointer"
      >
        <div
          className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-transform ${
            isDone ? `${habit.iconBg} scale-105 shadow-md` : 'bg-slate-100 text-slate-500'
          }`}
        >
          <HabitIcon name={habit.icon} className="w-6 h-6" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
              Kebiasaan {habit.number}
            </span>
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-extrabold ${
                isDone ? 'bg-amber-400/90 text-amber-950' : 'bg-slate-100 text-slate-500'
              }`}
            >
              <Star className={`w-3 h-3 ${isDone ? 'fill-amber-950' : ''}`} />
              +{starsPerHabit} Bintang
            </span>
            {habit.allowsPhoto && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-sky-100 text-sky-700">
                <Camera className="w-3 h-3" /> Boleh Foto
              </span>
            )}
          </div>
          <h3 className={`text-base sm:text-lg font-extrabold font-display mt-0.5 ${isDone ? 'text-slate-900' : 'text-slate-800'}`}>
            {habit.label}
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5 leading-snug">{habit.description}</p>
        </div>

        <div
          className={`w-9 h-9 rounded-2xl border-2 flex items-center justify-center shrink-0 transition-all ${
            isDone ? `${habit.checkBg} text-white scale-105` : 'bg-white border-slate-300 text-transparent'
          }`}
        >
          <Check className="w-5 h-5 stroke-[3]" />
        </div>
      </button>

      {/* Form detail singkat saat dicentang */}
      {isDone && (
        <div className="px-4 sm:px-5 pb-5 pt-1 border-t border-black/5 space-y-3.5 animate-pop-in">
          <div className={`grid gap-3 ${habit.fields.length > 1 ? 'sm:grid-cols-3' : 'grid-cols-1'}`}>
            {habit.fields.map((field) => (
              <div
                key={field.name}
                className={habit.fields.length > 1 && field.name === 'jenis' ? 'sm:col-span-2' : ''}
              >
                <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                  {field.label}
                </label>
                {field.type === 'textarea' ? (
                  <textarea
                    rows={2}
                    value={value?.[field.name] || ''}
                    onChange={(e) => onFieldChange(field.name, e.target.value)}
                    placeholder={field.placeholder}
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-white border border-slate-200 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400 resize-none"
                  />
                ) : (
                  <input
                    type={field.type}
                    value={value?.[field.name] || ''}
                    onChange={(e) => onFieldChange(field.name, e.target.value)}
                    placeholder={field.placeholder}
                    min={field.type === 'number' ? 1 : undefined}
                    max={field.type === 'number' ? 300 : undefined}
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-white border border-slate-200 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400"
                  />
                )}
              </div>
            ))}
          </div>

          {/* Bukti foto — HANYA untuk Gemar Belajar */}
          {habit.allowsPhoto && (
            <div className="bg-white/90 border border-sky-200 rounded-2xl p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div>
                  <p className="text-xs font-extrabold text-sky-800 flex items-center gap-1.5">
                    <Camera className="w-4 h-4" /> Bukti Foto Gemar Belajar (Opsional)
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Otomatis dikompres agar hemat kuota & penyimpanan sekolah.
                  </p>
                </div>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFile}
                  className="hidden"
                />
                <button
                  type="button"
                  disabled={compressing}
                  onClick={() => fileRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold transition-colors cursor-pointer disabled:opacity-60"
                >
                  {compressing ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" /> Memproses...
                    </>
                  ) : (
                    <>
                      <Camera className="w-3.5 h-3.5" /> {photoPreviewUrl ? 'Ganti Foto' : 'Upload Foto'}
                    </>
                  )}
                </button>
              </div>

              {photoPreviewUrl && (
                <div className="relative mt-2.5 inline-block group">
                  <img
                    src={photoPreviewUrl}
                    alt="Bukti foto belajar"
                    className="max-h-52 rounded-xl border border-sky-200 object-cover shadow-sm"
                  />
                  <button
                    type="button"
                    onClick={onPhotoRemove}
                    className="absolute top-2 right-2 p-2 rounded-xl bg-rose-600/90 hover:bg-rose-700 text-white shadow-md transition-colors cursor-pointer"
                    title="Hapus foto"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
