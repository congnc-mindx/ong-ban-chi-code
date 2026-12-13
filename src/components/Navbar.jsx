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
  GraduationCap,
  Newspaper,
} from 'lucide-react';
import LanguageSwitcher from './LanguageSwitcher';
import { useI18n } from '../i18n';
import { hrefFor } from '../router';

const NAV_ITEMS = [
  { id: 'home', key: 'nav.home', icon: Home },
  { id: 'courses', key: 'nav.courses', icon: BookOpen },
  { id: 'theory', key: 'nav.theory', icon: GraduationCap },
  { id: 'practice', key: 'nav.practice', icon: Code2 },
  { id: 'blog', key: 'nav.blog', icon: Newspaper },
  { id: 'dashboard', key: 'nav.dashboard', icon: LayoutDashboard },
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
  const { t } = useI18n();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#0B1120]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href={hrefFor('home')}
          onClick={() => setMobileOpen(false)}
          className="group flex shrink-0 items-center gap-3 text-left focus:outline-none"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 shadow-glow transition-transform duration-200 group-hover:scale-105">
            <Terminal className="h-5 w-5 text-white" />
          </div>
          <div className="leading-tight">
            <span className="block text-base font-extrabold tracking-tight text-white">
              Ông Bạn <span className="text-sky-400">Chí Code</span>
            </span>
            <span className="block text-[11px] font-medium text-slate-400">
              {t('brand.tagline')}
            </span>
          </div>
        </a>

        {/* Desktop Nav: 6 trang chính */}
        <nav className="hidden items-center gap-0.5 lg:flex" aria-label={t('nav.aria')}>
          {NAV_ITEMS.map(({ id, key, icon: Icon }) => {
            const active = activePage === id;
            return (
              <a
                key={id}
                href={hrefFor(id)}
                aria-current={active ? 'page' : undefined}
                className={`flex items-center gap-2 whitespace-nowrap rounded-xl px-3 py-2 text-sm font-semibold transition-all ${
                  active
                    ? 'bg-sky-500/15 text-sky-300 ring-1 ring-sky-500/30'
                    : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                }`}
              >
                <Icon className="hidden h-4 w-4 xl:block" />
                {t(key)}
              </a>
            );
          })}
        </nav>

        {/* Right Actions — ĐÃ BỎ nút Đăng nhập riêng, dùng Bắt đầu miễn phí */}
        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>

          {/* Cart Button */}
          <button
            onClick={onOpenCart}
            className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-300 transition hover:border-sky-500/40 hover:text-white"
            aria-label={t('nav.openCart')}
          >
            <ShoppingCart className="h-4 w-4" />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-sky-500 px-1 text-[11px] font-bold text-slate-950">
                {cartCount}
              </span>
            )}
          </button>

          {user ? (
            <div className="hidden items-center gap-2 xl:flex">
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
                title={t('nav.logout')}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-400 transition hover:border-rose-500/40 hover:text-rose-400"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="hidden items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-4 py-2.5 text-sm font-bold text-white shadow-glow transition hover:brightness-110 active:scale-[0.98] xl:inline-flex"
            >
              <Sparkles className="h-4 w-4" />
              {t('cta.startFree')}
            </button>
          )}

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-300 xl:hidden"
            aria-label={t('nav.openMenu')}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-800 bg-[#0F172A] px-4 py-4 xl:hidden">
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.map(({ id, key, icon: Icon }) => {
              const active = activePage === id;
              return (
                <a
                  key={id}
                  href={hrefFor(id)}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold lg:hidden ${
                    active
                      ? 'bg-sky-500/15 text-sky-300 ring-1 ring-sky-500/30'
                      : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {t(key)}
                </a>
              );
            })}
            <div className="mt-2 sm:hidden">
              <LanguageSwitcher compact />
            </div>
            <div className="mt-3 border-t border-slate-800 pt-3 xl:hidden">
              {user ? (
                <div className="flex items-center justify-between">
                  <div className="text-sm">
                    <p className="font-bold text-white">{user.name}</p>
                    <p className="text-xs text-sky-400">
                      {t('nav.xpStreak', { xp, streak })}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      onLogout();
                      setMobileOpen(false);
                    }}
                    className="rounded-lg border border-rose-500/30 px-3 py-1.5 text-xs font-semibold text-rose-400"
                  >
                    {t('nav.logout')}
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
                  {t('cta.startFree')}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
