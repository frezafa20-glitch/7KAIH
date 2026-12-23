import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { HABITS, formatBulanID, getCurrentMonthISO, getDaysInMonth } from '../../constants/habits';

export default function GuruRekapView({ user, students = [], journals = [], apresiasi = [] }) {
  const [monthISO, setMonthISO] = useState(getCurrentMonthISO());
  const days = getDaysInMonth(monthISO);
  const monthJournals = journals.filter((j) => j.tanggal?.startsWith(monthISO));

  const habitStats = HABITS.map((h) => {
    const total = monthJournals.filter((j) => j.detail?.[h.key]?.done).length;
    const max = Math.max(1, students.length * days);
    return {
      name: h.shortLabel,
      total,
      persen: Math.round((total / max) * 100),
      color: h.chartColor,
    };
  });

  const journalMap = new Map(monthJournals.map((j) => [`${j.user_id}|${j.tanggal}`, j]));

  return (
    <div className="space-y-6 animate-pop-in">
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-card flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 font-display">
            Rekap Bulanan Kelas {user?.nama_kelas || ''}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Matriks keterisian harian (0–7 kebiasaan) periode {formatBulanID(monthISO)}.
          </p>
        </div>
        <input
          type="month"
          value={monthISO}
          onChange={(e) => setMonthISO(e.target.value)}
          className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700"
        />
      </div>

      {/* Grafik Persentase Kebiasaan */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-card">
        <h2 className="text-base font-black text-slate-900 font-display mb-3">
          Total Pelaksanaan per Kebiasaan ({formatBulanID(monthISO)})
        </h2>
        <div className="h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={habitStats} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <XAxis dataKey="name" tick={{ fontSize: 11, fontWeight: 700, fill: '#475569' }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#64748b' }} />
              <Tooltip
                cursor={{ fill: '#f1f5f9' }}
                contentStyle={{ borderRadius: '14px', border: '1px solid #e2e8f0', fontSize: '12px', fontWeight: 700 }}
              />
              <Bar dataKey="total" name="Jumlah Terlaksana" radius={[10, 10, 4, 4]}>
                {habitStats.map((h) => (
                  <Cell key={h.name} fill={h.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Matriks Harian */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-card">
        <h2 className="text-base font-black text-slate-900 font-display mb-1">
          Matriks Keterisian Tanggal 1–{days}
        </h2>
        <p className="text-[11px] text-slate-500 mb-3">
          Angka = jumlah kebiasaan (0–7). Tanda <strong className="text-emerald-600">✓</strong> = sudah dicek Orang Tua.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-[11px] border-collapse min-w-[760px]">
            <thead>
              <tr className="bg-slate-100 text-slate-700">
                <th className="sticky left-0 z-10 bg-slate-100 border border-slate-200 px-3 py-2 text-left min-w-[160px]">
                  Nama Siswa
                </th>
                {Array.from({ length: days }, (_, i) => (
                  <th key={i + 1} className="border border-slate-200 px-1 py-2 text-center w-8">
                    {i + 1}
                  </th>
                ))}
                <th className="border border-slate-200 px-2 py-2 text-center">⭐</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => {
                const sStars =
                  monthJournals
                    .filter((j) => j.user_id === s.user_id)
                    .reduce((a, b) => a + Number(b.poin_harian || 0), 0) +
                  apresiasi
                    .filter((a) => a.siswa_id === s.user_id && a.tanggal?.startsWith(monthISO))
                    .reduce((a, b) => a + Number(b.bonus_poin || 0), 0);
                return (
                  <tr key={s.user_id} className="hover:bg-slate-50">
                    <td className="sticky left-0 z-10 bg-white border border-slate-200 px-3 py-2 font-bold text-slate-800 whitespace-nowrap">
                      {s.nama_lengkap}
                    </td>
                    {Array.from({ length: days }, (_, i) => {
                      const dateISO = `${monthISO}-${String(i + 1).padStart(2, '0')}`;
                      const j = journalMap.get(`${s.user_id}|${dateISO}`);
                      const val = j ? j.jml_selesai : 0;
                      const cls =
                        val === 7
                          ? 'bg-emerald-100 text-emerald-800 font-black'
                          : val >= 4
                            ? 'bg-sky-100 text-sky-800 font-bold'
                            : val >= 1
                              ? 'bg-amber-100 text-amber-800 font-bold'
                              : 'text-slate-300';
                      return (
                        <td key={dateISO} className={`border border-slate-200 px-0.5 py-1.5 text-center ${cls}`}>
                          {j ? `${val}${j.checked_by_parent ? '✓' : ''}` : '-'}
                        </td>
                      );
                    })}
                    <td className="border border-slate-200 px-2 py-1.5 text-center font-black text-amber-700 bg-amber-50/50">
                      {sStars}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
