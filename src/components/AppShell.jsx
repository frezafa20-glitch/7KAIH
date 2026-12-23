import React from 'react';
import { LogOut, Star, RefreshCw } from 'lucide-react';
import { getAvatarMeta } from '../constants/habits';
import { getAppConfig } from '../services/config';

export default function AppShell({
  user,
  schoolName,
  navItems = [],
  activeTab,
  onSelectTab,
  onLogout,
  onRefresh,
  refreshing = false,
  children,
}) {
  const avatar = getAvatarMeta(user?.avatar);
  const cfg = getAppConfig();
  const roleBadge = {
    siswa: { label: `Siswa • Kelas ${user?.nama_kelas || '-'}`, cls: 'bg-sky-100 text-sky-700' },
    guru: { label: `Wali Kelas ${user?.nama_kelas || '-'}`, cls: 'bg-amber-100 text-amber-800' },
    admin: { label: 'Admin / Kepala Sekolah', cls: 'bg-violet-100 text-violet-800' },
  }[user?.role] || { label: user?.role, cls: 'bg-slate-100 text-slate-700' };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#F4F8FB]">
      {/* Desktop Sidebar */}
      <aside className="no-print hidden md:flex md:flex-col md:w-64 lg:w-72 bg-white border-r border-slate-200/80 shrink-0 sticky top-0 h-screen">
        <div className="p-5 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-sky-500 to-teal-500 text-white flex items-center justify-center shadow-md shrink-0">
              <Star className="w-6 h-6 fill-amber-300 text-amber-300" />
            </div>
            <div className="min-w-0">
              <h1 className="text-base font-black text-slate-900 font-display leading-tight truncate">
                Jurnal 7 Kebiasaan
              </h1>
              <p className="text-[11px] font-bold text-sky-600 truncate">
                {schoolName || cfg.DEFAULT_SCHOOL_NAME}
              </p>
            </div>
          </div>
          {!cfg.IS_CONNECTED && (
            <div className="mt-3 px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-[10px] font-extrabold text-amber-800 text-center">
              MODE PREVIEW • DATA CONTOH
            </div>
          )}
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-2xl text-sm font-bold transition-all cursor-pointer ${
                  active
                    ? 'bg-sky-500 text-white shadow-md shadow-sky-200'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-100 space-y-3">
          <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-slate-50">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0 ${avatar.bg}`}>
              {avatar.emoji}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-extrabold text-slate-800 truncate">{user?.nama_lengkap}</p>
              <span className={`inline-block mt-0.5 px-2 py-0.5 rounded-full text-[10px] font-extrabold ${roleBadge.cls}`}>
                {roleBadge.label}
              </span>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={onRefresh}
              disabled={refreshing}
              className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer disabled:opacity-60"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
              Segarkan
            </button>
            <button
              onClick={onLogout}
              className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-rose-600 bg-rose-50 hover:bg-rose-100 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Keluar
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Top Bar */}
        <header className="no-print md:hidden sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-lg shrink-0 ${avatar.bg}`}>
              {avatar.emoji}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-black text-slate-900 font-display truncate leading-tight">
                {user?.nama_lengkap}
              </p>
              <p className="text-[10px] font-bold text-sky-600 truncate">
                {roleBadge.label} {!cfg.IS_CONNECTED && '• Preview'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={onRefresh}
              disabled={refreshing}
              className="p-2 rounded-xl bg-slate-100 text-slate-600 active:scale-95 cursor-pointer"
              aria-label="Segarkan data"
            >
              <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
            </button>
            <button
              onClick={onLogout}
              className="p-2 rounded-xl bg-rose-50 text-rose-600 active:scale-95 cursor-pointer"
              aria-label="Keluar"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 pb-24 md:pb-8 max-w-6xl w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="no-print md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200/80 px-2 py-1.5 flex items-center justify-around shadow-[0_-4px_20px_rgba(15,23,42,0.06)]">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`flex flex-col items-center justify-center gap-0.5 px-2 py-1.5 rounded-2xl min-w-[56px] transition-all cursor-pointer ${
                active ? 'text-sky-600 bg-sky-50' : 'text-slate-400'
              }`}
            >
              <Icon className={`w-5 h-5 ${active ? 'stroke-[2.5]' : ''}`} />
              <span className="text-[10px] font-extrabold leading-tight truncate max-w-[66px]">
                {item.shortLabel || item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
