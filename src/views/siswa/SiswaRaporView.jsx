import React, { useState } from 'react';
import { Printer, FileSpreadsheet } from 'lucide-react';
import RaporPrintView from '../../components/RaporPrintView';
import { getCurrentMonthISO } from '../../constants/habits';
import { exportMonthlyClassReport } from '../../services/exportUtils';

export default function SiswaRaporView({ user, waliKelas, settings, journals = [], apresiasi = [] }) {
  const [monthISO, setMonthISO] = useState(getCurrentMonthISO());

  const handlePrint = () => window.print();
  const handleExportExcel = () => {
    exportMonthlyClassReport({
      kelasName: user?.nama_kelas || 'Siswa',
      monthISO,
      students: [user],
      journals,
      apresiasi,
      format: 'xlsx',
      schoolName: settings?.nama_sekolah,
    });
  };

  return (
    <div className="space-y-5 animate-pop-in">
      <div className="no-print bg-white rounded-3xl p-5 border border-slate-100 shadow-card flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 font-display">
            Rapor & Buku Jurnal Bulanan
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Pilih bulan lalu cetak sebagai PDF (format A4) atau unduh Excel.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="month"
            value={monthISO}
            onChange={(e) => setMonthISO(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700"
          />
          <button
            type="button"
            onClick={handleExportExcel}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4" /> Excel
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-extrabold cursor-pointer"
          >
            <Printer className="w-4 h-4" /> Cetak / PDF
          </button>
        </div>
      </div>

      <RaporPrintView
        student={user}
        kelasName={user?.nama_kelas}
        waliKelasName={waliKelas}
        settings={settings}
        monthISO={monthISO}
        journals={journals}
        apresiasi={apresiasi}
      />
    </div>
  );
}
