import React, { useEffect, useState } from 'react';
import { Save, Settings, Loader2, RotateCcw } from 'lucide-react';
import { getAppConfig } from '../../services/config';

export default function AdminPengaturanView({ settings, onSaveSettings, onResetDemo, onToast }) {
  const cfg = getAppConfig();
  const [form, setForm] = useState({
    nama_sekolah: '',
    npsn: '',
    alamat_sekolah: '',
    nama_kepsek: '',
    nip_kepsek: '',
    tahun_ajaran: '2026/2027',
    semester: 'Ganjil',
    max_backdate_days: 2,
    stars_per_habit: 2,
    logo_url: '',
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (settings) setForm((prev) => ({ ...prev, ...settings }));
  }, [settings]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSaveSettings(form);
      onToast?.('Pengaturan sekolah & tahun ajaran berhasil disimpan!', 'success');
    } catch (err) {
      onToast?.(err.message || 'Gagal menyimpan pengaturan.', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 animate-pop-in max-w-3xl">
      <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-card space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-violet-100 text-violet-600 flex items-center justify-center">
            <Settings className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-black text-slate-900 font-display">
              Pengaturan Sekolah & Tahun Ajaran
            </h1>
            <p className="text-xs text-slate-500">Data ini otomatis tampil di kop Rapor PDF & aturan jurnal harian.</p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-extrabold text-slate-700 mb-1">Nama Sekolah</label>
            <input
              type="text"
              required
              value={form.nama_sekolah}
              onChange={(e) => setForm({ ...form, nama_sekolah: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1">NPSN</label>
            <input
              type="text"
              value={form.npsn}
              onChange={(e) => setForm({ ...form, npsn: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1">URL Logo Sekolah (Opsional)</label>
            <input
              type="url"
              placeholder="https://..."
              value={form.logo_url}
              onChange={(e) => setForm({ ...form, logo_url: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-extrabold text-slate-700 mb-1">Alamat Sekolah</label>
            <input
              type="text"
              value={form.alamat_sekolah}
              onChange={(e) => setForm({ ...form, alamat_sekolah: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1">Nama Kepala Sekolah</label>
            <input
              type="text"
              value={form.nama_kepsek}
              onChange={(e) => setForm({ ...form, nama_kepsek: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1">NIP Kepala Sekolah</label>
            <input
              type="text"
              value={form.nip_kepsek}
              onChange={(e) => setForm({ ...form, nip_kepsek: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1">Tahun Ajaran</label>
            <input
              type="text"
              value={form.tahun_ajaran}
              onChange={(e) => setForm({ ...form, tahun_ajaran: e.target.value })}
              placeholder="2026/2027"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1">Semester</label>
            <select
              value={form.semester}
              onChange={(e) => setForm({ ...form, semester: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
            >
              <option value="Ganjil">Ganjil</option>
              <option value="Genap">Genap</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1">Batas Tanggal Mundur</label>
            <input
              type="number"
              min={0}
              max={14}
              value={form.max_backdate_days}
              onChange={(e) => setForm({ ...form, max_backdate_days: Number(e.target.value) })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
            <p className="text-[10px] text-slate-400 mt-0.5">Default: 2 hari lalu</p>
          </div>
          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1">Bintang per Kebiasaan</label>
            <input
              type="number"
              min={1}
              max={10}
              value={form.stars_per_habit}
              onChange={(e) => setForm({ ...form, stars_per_habit: Number(e.target.value) })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
            <p className="text-[10px] text-slate-400 mt-0.5">Default: 2 bintang</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-3">
          {!cfg.IS_CONNECTED && (
            <button
              type="button"
              onClick={onResetDemo}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-extrabold cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" /> Reset Data Preview
            </button>
          )}
          <button
            type="submit"
            disabled={saving}
            className="ml-auto inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-extrabold cursor-pointer disabled:opacity-60"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Simpan Pengaturan
          </button>
        </div>
      </div>
    </form>
  );
}
