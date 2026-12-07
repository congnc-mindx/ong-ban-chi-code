import React, { useState } from 'react';
import {
  Terminal,
  ShoppingCart,
  Flame,
  Sparkles,
  LogOut,
  Menu,
  X,
  Home,
  BookOpen,
  Code2,
  LayoutDashboard,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Trang chủ', icon: Home },
  { id: 'courses', label: 'Khóa học', icon: BookOpen },
  { id: 'practice', label: 'Luyện code', icon: Code2 },
  { id: 'dashboard', label: 'Góc học tập', icon: LayoutDashboard },
];

export default function Navbar({
  activePage,
  onNavigate,
  user,
  onOpenAuth,
  onLogout,
  cartCount,
  onOpenCart,
  xp,
  streak,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#0B1120]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <button
          onClick={() => handleNav('home')}
          className="group flex items-center gap-3 text-left focus:outline-none"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 shadow-glow transition-transform duration-200 group-hover:scale-105">
            <Terminal className="h-5 w-5 text-white" />
          </div>
          <div className="leading-tight">
            <span className="block text-base font-extrabold tracking-tight text-white">
              Ông Bạn <span className="text-sky-400">Chí Code</span>
            </span>
            <span className="block text-[11px] font-medium text-slate-400">
              Học thực chiến • Code là hiểu
            </span>
          </div>
        </button>

        {/* Desktop Nav: 4 trang chính */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Điều hướng chính">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const active = activePage === id;
            return (
              <button
                key={id}
                onClick={() => handleNav(id)}
                className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all ${
                  active
                    ? 'bg-sky-500/15 text-sky-300 ring-1 ring-sky-500/30'
                    : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            );
          })}
        </nav>

        {/* Right Actions — ĐÃ BỎ nút Đăng nhập riêng, dùng Bắt đầu miễn phí */}
        <div className="flex items-center gap-2.5">
          {/* Cart Button */}
          <button
            onClick={onOpenCart}
            className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-300 transition hover:border-sky-500/40 hover:text-white"
            aria-label="Mở giỏ hàng"
          >
            <ShoppingCart className="h-4 w-4" />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-sky-500 px-1 text-[11px] font-bold text-slate-950">
                {cartCount}
              </span>
            )}
          </button>

          {user ? (
            <div className="hidden items-center gap-2 sm:flex">
              <button
                onClick={() => handleNav('dashboard')}
                className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/90 px-3 py-1.5 transition hover:border-sky-500/40"
              >
                <span className="flex items-center gap-1 text-xs font-bold text-amber-400">
                  <Flame className="h-3.5 w-3.5 fill-amber-400" />
                  {streak}
                </span>
                <span className="h-3.5 w-px bg-slate-700" />
                <span className="text-xs font-bold text-sky-400">{xp} XP</span>
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-sky-400 to-blue-600 text-xs font-extrabold text-white">
                  {user.name.charAt(0).toUpperCase()}
                </div>
              </button>
              <button
                onClick={onLogout}
                title="Đăng xuất"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-400 transition hover:border-rose-500/40 hover:text-rose-400"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="hidden items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-4 py-2.5 text-sm font-bold text-white shadow-glow transition hover:brightness-110 active:scale-[0.98] sm:inline-flex"
            >
              <Sparkles className="h-4 w-4" />
              Bắt đầu miễn phí
            </button>
          )}

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-300 md:hidden"
            aria-label="Mở menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-800 bg-[#0F172A] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
              const active = activePage === id;
              return (
                <button
                  key={id}
                  onClick={() => handleNav(id)}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold ${
                    active
                      ? 'bg-sky-500/15 text-sky-300 ring-1 ring-sky-500/30'
                      : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </button>
              );
            })}
            <div className="mt-3 border-t border-slate-800 pt-3">
              {user ? (
                <div className="flex items-center justify-between">
                  <div className="text-sm">
                    <p className="font-bold text-white">{user.name}</p>
                    <p className="text-xs text-sky-400">
                      {xp} XP • Streak {streak} ngày
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      onLogout();
                      setMobileOpen(false);
                    }}
                    className="rounded-lg border border-rose-500/30 px-3 py-1.5 text-xs font-semibold text-rose-400"
                  >
                    Đăng xuất
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    onOpenAuth();
                    setMobileOpen(false);
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-4 py-3 text-sm font-bold text-white"
                >
                  <Sparkles className="h-4 w-4" />
                  Bắt đầu miễn phí
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
