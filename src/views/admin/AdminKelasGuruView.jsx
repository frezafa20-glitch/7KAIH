import React, { useState } from 'react';
import { Plus, Pencil, Trash2, School, GraduationCap } from 'lucide-react';
import Modal from '../../components/Modal';
import ConfirmDialog from '../../components/ConfirmDialog';

export default function AdminKelasGuruView({
  kelas = [],
  users = [],
  onSaveKelas,
  onDeleteKelas,
  onSaveUser,
  onDeleteUser,
  onToast,
}) {
  const teachers = users.filter((u) => u.role === 'guru');

  // Kelas modal state
  const [kelasModal, setKelasModal] = useState(false);
  const [kelasForm, setKelasForm] = useState({ kelas_id: '', nama_kelas: '', tingkat: 1, wali_kelas_id: '' });

  // Guru modal state
  const [guruModal, setGuruModal] = useState(false);
  const [guruForm, setGuruForm] = useState({ user_id: '', username: '', nama_lengkap: '', nip: '', kelas_id: '', pin: 'guru123' });

  const [confirmState, setConfirmState] = useState(null);

  const openAddKelas = () => {
    setKelasForm({ kelas_id: '', nama_kelas: '', tingkat: 1, wali_kelas_id: '' });
    setKelasModal(true);
  };
  const openEditKelas = (k) => {
    setKelasForm({
      kelas_id: k.kelas_id,
      nama_kelas: k.nama_kelas,
      tingkat: k.tingkat,
      wali_kelas_id: k.wali_kelas_id || '',
    });
    setKelasModal(true);
  };

  const handleSubmitKelas = async (e) => {
    e.preventDefault();
    try {
      await onSaveKelas(kelasForm);
      onToast?.('Data kelas berhasil disimpan.', 'success');
      setKelasModal(false);
    } catch (err) {
      onToast?.(err.message || 'Gagal menyimpan kelas.', 'error');
    }
  };

  const openAddGuru = () => {
    setGuruForm({ user_id: '', username: '', nama_lengkap: '', nip: '', kelas_id: kelas[0]?.kelas_id || '', pin: 'guru123' });
    setGuruModal(true);
  };
  const openEditGuru = (g) => {
    setGuruForm({
      user_id: g.user_id,
      username: g.username,
      nama_lengkap: g.nama_lengkap,
      nip: g.nip || '',
      kelas_id: g.kelas_id || '',
      pin: '',
    });
    setGuruModal(true);
  };

  const handleSubmitGuru = async (e) => {
    e.preventDefault();
    try {
      await onSaveUser({ ...guruForm, role: 'guru' });
      onToast?.('Data guru berhasil disimpan.', 'success');
      setGuruModal(false);
    } catch (err) {
      onToast?.(err.message || 'Gagal menyimpan guru.', 'error');
    }
  };

  return (
    <div className="space-y-6 animate-pop-in">
      {/* Kelola Kelas */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <School className="w-6 h-6 text-violet-600" />
            <h1 className="text-xl font-black text-slate-900 font-display">Data Kelas ({kelas.length})</h1>
          </div>
          <button
            onClick={openAddKelas}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-extrabold cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Tambah Kelas
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {kelas.map((k) => (
            <div key={k.kelas_id} className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 flex flex-col gap-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-extrabold uppercase text-violet-600">Tingkat {k.tingkat}</span>
                  <h3 className="text-lg font-black text-slate-900 font-display">Kelas {k.nama_kelas}</h3>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-xs font-extrabold text-slate-700">
                  {k.jumlah_siswa || 0} siswa
                </span>
              </div>
              <p className="text-xs text-slate-600">
                Wali Kelas: <strong>{k.wali_nama || '-'}</strong>
              </p>
              <div className="flex gap-2 pt-2 mt-auto">
                <button
                  onClick={() => openEditKelas(k)}
                  className="flex-1 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-bold inline-flex items-center justify-center gap-1 hover:bg-slate-100 cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" /> Edit
                </button>
                <button
                  onClick={() =>
                    setConfirmState({
                      title: `Hapus Kelas ${k.nama_kelas}?`,
                      message: 'Pastikan kelas sudah tidak memiliki siswa aktif sebelum dihapus.',
                      onConfirm: async () => {
                        try {
                          await onDeleteKelas(k.kelas_id);
                          onToast?.(`Kelas ${k.nama_kelas} dihapus.`, 'success');
                        } catch (err) {
                          onToast?.(err.message, 'error');
                        }
                      },
                    })
                  }
                  className="p-2 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-100 cursor-pointer"
                  title="Hapus kelas"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Kelola Guru */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <GraduationCap className="w-6 h-6 text-amber-500" />
            <h2 className="text-xl font-black text-slate-900 font-display">Data Guru / Wali Kelas ({teachers.length})</h2>
          </div>
          <button
            onClick={openAddGuru}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-extrabold cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Tambah Guru
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="bg-slate-100 text-slate-600">
                <th className="px-3.5 py-2.5 rounded-l-xl font-extrabold">Nama Guru</th>
                <th className="px-3.5 py-2.5 font-extrabold">Username</th>
                <th className="px-3.5 py-2.5 font-extrabold">NIP</th>
                <th className="px-3.5 py-2.5 font-extrabold">Kelas</th>
                <th className="px-3.5 py-2.5 rounded-r-xl font-extrabold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {teachers.map((g) => (
                <tr key={g.user_id} className="hover:bg-slate-50">
                  <td className="px-3.5 py-3 font-extrabold text-slate-800">{g.nama_lengkap}</td>
                  <td className="px-3.5 py-3 font-mono text-slate-600">{g.username}</td>
                  <td className="px-3.5 py-3 text-slate-600">{g.nip || '-'}</td>
                  <td className="px-3.5 py-3">
                    <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold">
                      {g.nama_kelas ? `Kelas ${g.nama_kelas}` : '-'}
                    </span>
                  </td>
                  <td className="px-3.5 py-3 text-right space-x-1.5">
                    <button
                      onClick={() => openEditGuru(g)}
                      className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
                      title="Edit"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() =>
                        setConfirmState({
                          title: 'Hapus Akun Guru?',
                          message: `Hapus akun ${g.nama_lengkap}?`,
                          onConfirm: async () => {
                            try {
                              await onDeleteUser(g.user_id);
                              onToast?.('Akun guru dihapus.', 'success');
                            } catch (err) {
                              onToast?.(err.message, 'error');
                            }
                          },
                        })
                      }
                      className="p-2 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 cursor-pointer"
                      title="Hapus"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Kelas */}
      <Modal open={kelasModal} onClose={() => setKelasModal(false)} title={kelasForm.kelas_id ? 'Edit Kelas' : 'Tambah Kelas'} size="sm">
        <form onSubmit={handleSubmitKelas} className="space-y-3.5">
          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1">Nama Kelas</label>
            <input
              type="text"
              required
              placeholder="Contoh: 2B"
              value={kelasForm.nama_kelas}
              onChange={(e) => setKelasForm({ ...kelasForm, nama_kelas: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1">Tingkat (1–6)</label>
            <select
              value={kelasForm.tingkat}
              onChange={(e) => setKelasForm({ ...kelasForm, tingkat: Number(e.target.value) })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
            >
              {[1, 2, 3, 4, 5, 6].map((t) => (
                <option key={t} value={t}>Kelas {t}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1">Wali Kelas</label>
            <select
              value={kelasForm.wali_kelas_id}
              onChange={(e) => setKelasForm({ ...kelasForm, wali_kelas_id: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
            >
              <option value="">-- Pilih Wali Kelas --</option>
              {teachers.map((t) => (
                <option key={t.user_id} value={t.user_id}>{t.nama_lengkap}</option>
              ))}
            </select>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setKelasModal(false)} className="px-4 py-2 rounded-xl bg-slate-100 text-xs font-bold cursor-pointer">Batal</button>
            <button type="submit" className="px-5 py-2 rounded-xl bg-violet-600 text-white text-xs font-extrabold cursor-pointer">Simpan</button>
          </div>
        </form>
      </Modal>

      {/* Modal Guru */}
      <Modal open={guruModal} onClose={() => setGuruModal(false)} title={guruForm.user_id ? 'Edit Guru' : 'Tambah Guru'} size="sm">
        <form onSubmit={handleSubmitGuru} className="space-y-3.5">
          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1">Nama Lengkap</label>
            <input
              type="text"
              required
              value={guruForm.nama_lengkap}
              onChange={(e) => setGuruForm({ ...guruForm, nama_lengkap: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1">Username Login</label>
            <input
              type="text"
              required
              value={guruForm.username}
              onChange={(e) => setGuruForm({ ...guruForm, username: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1">NIP (Opsional)</label>
            <input
              type="text"
              value={guruForm.nip}
              onChange={(e) => setGuruForm({ ...guruForm, nip: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1">Kelas Binaan</label>
            <select
              value={guruForm.kelas_id}
              onChange={(e) => setGuruForm({ ...guruForm, kelas_id: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
            >
              <option value="">-- Belum Ditentukan --</option>
              {kelas.map((k) => (
                <option key={k.kelas_id} value={k.kelas_id}>Kelas {k.nama_kelas}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1">
              {guruForm.user_id ? 'Reset Password (kosongkan jika tetap)' : 'Password Login'}
            </label>
            <input
              type="text"
              required={!guruForm.user_id}
              value={guruForm.pin}
              onChange={(e) => setGuruForm({ ...guruForm, pin: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setGuruModal(false)} className="px-4 py-2 rounded-xl bg-slate-100 text-xs font-bold cursor-pointer">Batal</button>
            <button type="submit" className="px-5 py-2 rounded-xl bg-amber-500 text-white text-xs font-extrabold cursor-pointer">Simpan</button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(confirmState)}
        title={confirmState?.title}
        message={confirmState?.message}
        onConfirm={confirmState?.onConfirm}
        onClose={() => setConfirmState(null)}
      />
    </div>
  );
}
