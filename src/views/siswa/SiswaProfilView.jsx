import React, { useState } from 'react';
import { Save, KeyRound, Loader2 } from 'lucide-react';
import { AVATAR_OPTIONS, getAvatarMeta } from '../../constants/habits';

export default function SiswaProfilView({ user, onUpdateProfile, onToast }) {
  const [avatar, setAvatar] = useState(user?.avatar || 'star');
  const [savingAvatar, setSavingAvatar] = useState(false);

  const [oldPin, setOldPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [savingPin, setSavingPin] = useState(false);

  const currentAvatar = getAvatarMeta(avatar);

  const handleSaveAvatar = async () => {
    setSavingAvatar(true);
    try {
      await onUpdateProfile({ avatar });
      onToast?.('Avatar berhasil diperbarui!', 'success');
    } catch (err) {
      onToast?.(err.message || 'Gagal memperbarui avatar.', 'error');
    } finally {
      setSavingAvatar(false);
    }
  };

  const handleSavePin = async (e) => {
    e.preventDefault();
    if (newPin.length < 4) {
      onToast?.('PIN baru minimal 4 karakter.', 'error');
      return;
    }
    setSavingPin(true);
    try {
      await onUpdateProfile({ oldPin, newPin });
      setOldPin('');
      setNewPin('');
      onToast?.('PIN berhasil diganti!', 'success');
    } catch (err) {
      onToast?.(err.message || 'Gagal mengganti PIN.', 'error');
    } finally {
      setSavingPin(false);
    }
  };

  return (
    <div className="space-y-6 animate-pop-in max-w-2xl">
      <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-card">
        <div className="flex items-center gap-4 mb-5">
          <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-4xl ${currentAvatar.bg}`}>
            {currentAvatar.emoji}
          </div>
          <div>
            <h1 className="text-xl font-black text-slate-900 font-display">{user?.nama_lengkap}</h1>
            <p className="text-xs font-bold text-slate-500 mt-0.5">
              NISN: {user?.username} • Kelas {user?.nama_kelas || '-'}
            </p>
          </div>
        </div>

        <h2 className="text-sm font-extrabold text-slate-800 mb-3">Pilih Avatar Favoritmu</h2>
        <div className="grid grid-cols-4 gap-2.5 mb-4">
          {AVATAR_OPTIONS.map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={() => setAvatar(a.id)}
              className={`p-3 rounded-2xl border-2 flex flex-col items-center gap-1 transition-all cursor-pointer ${
                avatar === a.id
                  ? 'border-sky-500 bg-sky-50 scale-[1.03]'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <span className="text-2xl">{a.emoji}</span>
              <span className="text-[11px] font-bold text-slate-700">{a.label}</span>
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={handleSaveAvatar}
          disabled={savingAvatar}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-sm font-extrabold cursor-pointer disabled:opacity-60"
        >
          {savingAvatar ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          Simpan Avatar
        </button>
      </div>

      <form onSubmit={handleSavePin} className="bg-white rounded-3xl p-6 border border-slate-100 shadow-card space-y-4">
        <h2 className="text-base font-black text-slate-900 font-display flex items-center gap-2">
          <KeyRound className="w-5 h-5 text-amber-500" /> Ganti PIN Masuk
        </h2>
        <div className="grid sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">PIN Lama</label>
            <input
              type="password"
              value={oldPin}
              onChange={(e) => setOldPin(e.target.value)}
              placeholder="PIN saat ini"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">PIN Baru</label>
            <input
              type="password"
              value={newPin}
              onChange={(e) => setNewPin(e.target.value)}
              placeholder="Min. 4 karakter"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>
        </div>
        <button
          type="submit"
          disabled={savingPin}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-extrabold cursor-pointer disabled:opacity-60"
        >
          {savingPin ? <Loader2 className="w-4 h-4 animate-spin" /> : <KeyRound className="w-4 h-4" />}
          Perbarui PIN
        </button>
      </form>
    </div>
  );
}
