import React, { useState } from 'react';
import { Star, ShieldCheck, BookOpen, Heart, LogIn, Eye, EyeOff, Loader2, Sparkles } from 'lucide-react';
import { getAppConfig } from '../services/config';

const DEMO_ACCOUNTS = [
  { role: 'Siswa (4A)', username: '1001', pin: '1234', color: 'bg-sky-50 border-sky-200 text-sky-800 hover:bg-sky-100' },
  { role: 'Siswa (1A)', username: '2001', pin: '1234', color: 'bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100' },
  { role: 'Guru (4A)', username: 'guru4a', pin: 'guru123', color: 'bg-amber-50 border-amber-200 text-amber-800 hover:bg-amber-100' },
  { role: 'Admin / Kepsek', username: 'admin', pin: 'admin2026', color: 'bg-violet-50 border-violet-200 text-violet-800 hover:bg-violet-100' },
];

export default function LoginView({ schoolName, onLogin }) {
  const cfg = getAppConfig();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!username.trim() || !password.trim()) {
      setError('Silakan masukkan Username/NISN dan PIN/Password.');
      return;
    }
    setLoading(true);
    try {
      await onLogin(username.trim(), password.trim());
    } catch (err) {
      setError(err.message || 'Gagal masuk. Periksa kembali akun Anda.');
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (acc) => {
    setUsername(acc.username);
    setPassword(acc.pin);
    setError('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 via-[#F8FAFC] to-amber-50 flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-5xl grid lg:grid-cols-12 rounded-[2rem] overflow-hidden shadow-2xl bg-white border border-white/80">
        {/* Left Hero Panel */}
        <div className="lg:col-span-6 bg-gradient-to-br from-sky-500 via-sky-600 to-teal-500 text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-20 -left-16 w-64 h-64 rounded-full bg-amber-300/20 blur-2xl" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-sm text-xs font-bold mb-6">
              <Sparkles className="w-3.5 h-3.5 text-amber-200" />
              Gerakan Karakter SD • {schoolName || cfg.DEFAULT_SCHOOL_NAME}
            </div>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-300 text-sky-900 flex items-center justify-center shadow-lg animate-float-slow">
                <Star className="w-8 h-8 fill-sky-900" />
              </div>
              <div>
                <h1 className="text-3xl sm:text-4xl font-black font-display leading-tight tracking-tight">
                  Jurnal 7 Kebiasaan
                </h1>
                <p className="text-amber-200 font-extrabold font-display text-lg">
                  Anak Indonesia Hebat
                </p>
              </div>
            </div>

            <p className="text-sky-50 text-sm sm:text-base leading-relaxed mt-3 max-w-md">
              Catat kebiasaan baikmu setiap hari bersama Ayah, Bunda, dan Bapak/Ibu Guru. Kumpulkan bintang, raih lencana hebat, dan cetak rapor bulananmu!
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-3 gap-3 mt-8">
            <div className="rounded-2xl bg-white/15 backdrop-blur-sm p-3.5">
              <BookOpen className="w-5 h-5 text-amber-200 mb-1.5" />
              <p className="text-xs font-extrabold">7 Kebiasaan</p>
              <p className="text-[11px] text-sky-100">Harian & Foto Belajar</p>
            </div>
            <div className="rounded-2xl bg-white/15 backdrop-blur-sm p-3.5">
              <Star className="w-5 h-5 text-amber-200 mb-1.5" />
              <p className="text-xs font-extrabold">+2 Bintang</p>
              <p className="text-[11px] text-sky-100">Setiap Kebiasaan</p>
            </div>
            <div className="rounded-2xl bg-white/15 backdrop-blur-sm p-3.5">
              <Heart className="w-5 h-5 text-amber-200 mb-1.5" />
              <p className="text-xs font-extrabold">Cek Orang Tua</p>
              <p className="text-[11px] text-sky-100">Kolaborasi Sekolah</p>
            </div>
          </div>

          <div className="relative z-10 mt-6 flex items-center gap-2 text-xs text-sky-100/90">
            <ShieldCheck className="w-4 h-4 text-emerald-200" />
            <span>
              Status Koneksi:{' '}
              <strong className="text-white">
                {cfg.IS_CONNECTED ? 'Terhubung ke Google Sheets' : 'Mode Preview (Data Contoh)'}
              </strong>
            </span>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-center">
          <div className="max-w-sm w-full mx-auto">
            <h2 className="text-2xl font-black text-slate-900 font-display">Selamat Datang! 👋</h2>
            <p className="text-sm text-slate-500 mt-1 mb-6">
              Masuk menggunakan NISN / Username dan PIN / Password Anda.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                  NISN / Username
                </label>
                <input
                  type="text"
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Contoh: 1001, guru4a, atau admin"
                  className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 text-sm font-semibold text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-sky-500 focus:ring-4 focus:ring-sky-100 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                  PIN / Password
                </label>
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Masukkan PIN atau Password"
                    className="w-full pl-4 pr-11 py-3 rounded-2xl border-2 border-slate-200 text-sm font-semibold text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-sky-500 focus:ring-4 focus:ring-sky-100 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-400 hover:text-slate-600 cursor-pointer"
                    aria-label="Lihat password"
                  >
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-600 hover:to-sky-700 text-white font-extrabold text-sm shadow-lg shadow-sky-200 flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-60 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Memeriksa Akun...
                  </>
                ) : (
                  <>
                    <LogIn className="w-4 h-4" /> Masuk ke Jurnal
                  </>
                )}
              </button>
            </form>

            {!cfg.IS_CONNECTED && (
              <div className="mt-6 pt-5 border-t border-slate-100">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 mb-2.5">
                  Akun Uji Coba Cepat (Mode Preview)
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {DEMO_ACCOUNTS.map((acc) => (
                    <button
                      key={acc.username}
                      type="button"
                      onClick={() => fillDemo(acc)}
                      className={`px-3 py-2 rounded-xl border text-left transition-colors cursor-pointer ${acc.color}`}
                    >
                      <p className="text-[11px] font-extrabold leading-tight">{acc.role}</p>
                      <p className="text-[10px] opacity-80 font-mono mt-0.5">
                        {acc.username} / {acc.pin}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
