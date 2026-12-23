import React from 'react';
import { Users, CheckCircle2, HeartHandshake, AlertCircle, Star, ArrowRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { HABITS, formatTanggalID, getAvatarMeta, getLocalTodayISO } from '../../constants/habits';

export default function GuruDashboard({ user, students = [], journals = [], apresiasi = [], onGoPantau }) {
  const today = getLocalTodayISO();
  const todayJournals = journals.filter((j) => j.tanggal === today);
  const filledSet = new Set(todayJournals.filter((j) => Number(j.jml_selesai) > 0).map((j) => j.user_id));
  const fullCount = todayJournals.filter((j) => Number(j.jml_selesai) === 7).length;
  const parentCheckedToday = todayJournals.filter((j) => Boolean(j.checked_by_parent)).length;
  const missingStudents = students.filter((s) => !filledSet.has(s.user_id));

  const habitChartData = HABITS.map((h) => ({
    name: h.shortLabel,
    jumlah: todayJournals.filter((j) => j.detail?.[h.key]?.done).length,
    color: h.chartColor,
  }));

  return (
    <div className="space-y-6 animate-pop-in">
      {/* Header */}
      <div className="rounded-[2rem] bg-gradient-to-br from-amber-500 via-orange-500 to-amber-600 text-white p-6 sm:p-8 shadow-xl">
        <p className="text-amber-100 text-xs sm:text-sm font-bold">{formatTanggalID(today, true)}</p>
        <h1 className="text-2xl sm:text-3xl font-black font-display mt-1">
          Dashboard Wali Kelas {user?.nama_kelas || ''}
        </h1>
        <p className="text-amber-50 text-sm mt-1.5">
          Selamat bertugas, <strong>{user?.nama_lengkap}</strong>! Pantau keterisian jurnal harian dan berikan apresiasi untuk siswa.
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-100 shadow-card">
          <div className="w-10 h-10 rounded-2xl bg-sky-100 text-sky-600 flex items-center justify-center mb-3">
            <Users className="w-5 h-5" />
          </div>
          <p className="text-xs font-bold text-slate-500">Total Siswa</p>
          <p className="text-2xl sm:text-3xl font-black text-slate-900 font-display">{students.length}</p>
        </div>

        <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-100 shadow-card">
          <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-3">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <p className="text-xs font-bold text-slate-500">Mengisi Hari Ini</p>
          <p className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
            {filledSet.size}/{students.length}
          </p>
          <p className="text-[11px] text-emerald-600 font-bold mt-0.5">{fullCount} lengkap 7/7</p>
        </div>

        <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-100 shadow-card">
          <div className="w-10 h-10 rounded-2xl bg-pink-100 text-pink-600 flex items-center justify-center mb-3">
            <HeartHandshake className="w-5 h-5" />
          </div>
          <p className="text-xs font-bold text-slate-500">Dicek Ortu Hari Ini</p>
          <p className="text-2xl sm:text-3xl font-black text-slate-900 font-display">{parentCheckedToday}</p>
        </div>

        <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-100 shadow-card">
          <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mb-3">
            <Star className="w-5 h-5 fill-amber-500" />
          </div>
          <p className="text-xs font-bold text-slate-500">Apresiasi Diberikan</p>
          <p className="text-2xl sm:text-3xl font-black text-slate-900 font-display">{apresiasi.length}</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-5">
        {/* Grafik Keterisian Hari Ini */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-card">
          <h2 className="text-lg font-black text-slate-900 font-display mb-1">
            Capaian 7 Kebiasaan Hari Ini
          </h2>
          <p className="text-xs text-slate-500 mb-4">Jumlah siswa yang sudah menuntaskan tiap kebiasaan hari ini.</p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={habitChartData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" tick={{ fontSize: 11, fontWeight: 700, fill: '#475569' }} />
                <YAxis allowDecimals={false} domain={[0, Math.max(students.length, 4)]} tick={{ fontSize: 11, fill: '#64748b' }} />
                <Tooltip
                  cursor={{ fill: '#f1f5f9' }}
                  contentStyle={{ borderRadius: '14px', border: '1px solid #e2e8f0', fontSize: '12px', fontWeight: 700 }}
                />
                <Bar dataKey="jumlah" radius={[10, 10, 4, 4]}>
                  {habitChartData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Siswa Belum Mengisi Hari Ini */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-card flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h2 className="text-lg font-black text-slate-900 font-display flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-rose-500" /> Belum Mengisi
            </h2>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-rose-100 text-rose-700">
              {missingStudents.length}
            </span>
          </div>

          {missingStudents.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-8 bg-emerald-50/70 rounded-2xl border border-emerald-200">
              <p className="text-3xl mb-2">🎉</p>
              <p className="text-sm font-black text-emerald-800">Semua Siswa Sudah Mengisi!</p>
              <p className="text-xs text-emerald-600 mt-0.5">Keren sekali kelas {user?.nama_kelas}!</p>
            </div>
          ) : (
            <div className="space-y-2.5 flex-1">
              {missingStudents.map((s) => {
                const av = getAvatarMeta(s.avatar);
                return (
                  <div key={s.user_id} className="p-3 rounded-2xl bg-slate-50 border border-slate-200/70 flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0 ${av.bg}`}>
                      {av.emoji}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-extrabold text-slate-800 truncate">{s.nama_lengkap}</p>
                      <p className="text-[11px] text-slate-500">NISN: {s.username}</p>
                    </div>
                    <span className="text-[10px] font-extrabold px-2 py-1 rounded-full bg-rose-100 text-rose-700">
                      Belum
                    </span>
                  </div>
                );
              })}
            </div>
          )}

          <button
            onClick={onGoPantau}
            className="mt-4 w-full py-3 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white text-sm font-extrabold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            Pantau & Beri Apresiasi <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
