import React, { useEffect, useRef, useState } from 'react';
import {
  Terminal,
  ShoppingCart,
  Flame,
  Sparkles,
  LogOut,
  Menu,
  X,
  BookOpen,
  Code2,
  GraduationCap,
  ChevronDown,
  UserRound,
  Award,
  BarChart3,
} from 'lucide-react';
import LanguageSwitcher from './LanguageSwitcher';
import { useI18n } from '../i18n';
import { hrefFor } from '../router';

// Menu "Góc học tập": gom 3 trang học vào một dropdown cho thanh điều hướng gọn
const LEARN_ITEMS = [
  { id: 'courses', key: 'nav.courses', descKey: 'nav.coursesDesc', icon: BookOpen, tone: 'bg-sky-500/15 text-sky-400' },
  { id: 'theory', key: 'nav.theory', descKey: 'nav.theoryDesc', icon: GraduationCap, tone: 'bg-violet-500/15 text-violet-300' },
  { id: 'practice', key: 'nav.practice', descKey: 'nav.practiceDesc', icon: Code2, tone: 'bg-emerald-500/15 text-emerald-300' },
];
const LEARN_IDS = LEARN_ITEMS.map((i) => i.id);

// Đóng menu khi bấm ra ngoài hoặc nhấn Esc
function useDismiss(open, setOpen) {
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open, setOpen]);
  return ref;
}

function TopLink({ href, active, children }) {
  return (
    <a
      href={href}
      aria-current={active ? 'page' : undefined}
      className={`whitespace-nowrap rounded-xl px-3.5 py-2 text-sm font-semibold transition-all ${
        active ? 'bg-sky-500/15 text-sky-300 ring-1 ring-sky-500/30' : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
      }`}
    >
      {children}
    </a>
  );
}

function LearnMenu({ activePage }) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useDismiss(open, setOpen);
  const active = LEARN_IDS.includes(activePage);

  useEffect(() => setOpen(false), [activePage]);

  return (
    <div ref={ref} className="relative" onMouseLeave={() => setOpen(false)}>
      <button
        onClick={() => setOpen((o) => !o)}
        onMouseEnter={() => setOpen(true)}
        aria-haspopup="true"
        aria-expanded={open}
        className={`flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-2 text-sm font-semibold transition-all ${
          active ? 'bg-sky-500/15 text-sky-300 ring-1 ring-sky-500/30' : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
        }`}
      >
        {t('nav.learn')}
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        // pt-2 làm "cầu nối" để rê chuột từ nút xuống menu không bị đóng
        <div className="absolute left-1/2 top-full z-50 w-[22rem] -translate-x-1/2 pt-2">
          <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0F172A] p-2 shadow-2xl shadow-sky-950/60">
            {LEARN_ITEMS.map(({ id, key, descKey, icon: Icon, tone }) => (
              <a
                key={id}
                href={hrefFor(id)}
                onClick={() => setOpen(false)}
                className={`flex items-start gap-3 rounded-xl p-3 transition ${
                  activePage === id ? 'bg-sky-500/10' : 'hover:bg-slate-800/60'
                }`}
              >
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${tone}`}>
                  <Icon className="h-5 w-5" />
                </span>
                <span>
                  <span className={`block text-sm font-bold ${activePage === id ? 'text-sky-300' : 'text-white'}`}>{t(key)}</span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-slate-400">{t(descKey)}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function Avatar({ user, size = 'h-8 w-8 text-xs' }) {
  return (
    <span className={`flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-blue-600 font-extrabold text-white ${size}`}>
      {user.name.charAt(0).toUpperCase()}
    </span>
  );
}

// Menu tài khoản kiểu GitHub: avatar → hồ sơ, tiến độ, khóa học, huy hiệu, đăng xuất
function AccountMenu({ user, xp, streak, onLogout }) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useDismiss(open, setOpen);
  const level = Math.floor(xp / 250) + 1;
  const item = 'flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-slate-300 transition hover:bg-slate-800/70 hover:text-white';

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={t('nav.account')}
        className="flex items-center gap-1 rounded-full p-0.5 ring-1 ring-slate-700 transition hover:ring-sky-500/60"
      >
        <Avatar user={user} />
        <ChevronDown className="mr-1 h-3 w-3 text-slate-400" />
      </button>

      {open && (
        <div className="absolute right-0 top-12 z-50 w-64 overflow-hidden rounded-2xl border border-slate-800 bg-[#0F172A] shadow-2xl shadow-sky-950/60">
          <div className="flex items-center gap-3 border-b border-slate-800 p-4">
            <Avatar user={user} size="h-10 w-10 text-sm" />
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-white">{user.name}</p>
              <p className="truncate text-xs text-slate-500">{user.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-2.5 text-xs font-bold">
            <span className="flex items-center gap-1 text-amber-400">
              <Flame className="h-3.5 w-3.5 fill-amber-400" />
              {t('nav.streakDays', { n: streak })}
            </span>
            <span className="h-3 w-px bg-slate-700" />
            <span className="text-sky-400">{xp} XP</span>
            <span className="h-3 w-px bg-slate-700" />
            <span className="text-slate-300">Lv.{level}</span>
          </div>
          <nav className="p-2" onClick={() => setOpen(false)}>
            <a href={hrefFor('account')} className={item}>
              <UserRound className="h-4 w-4" /> {t('nav.profile')}
            </a>
            <a href={hrefFor('account', 'khoa-hoc')} className={item}>
              <BookOpen className="h-4 w-4" /> {t('nav.myCourses')}
            </a>
            <a href={hrefFor('account', 'tien-do')} className={item}>
              <BarChart3 className="h-4 w-4" /> {t('nav.myProgress')}
            </a>
            <a href={hrefFor('account', 'huy-hieu')} className={item}>
              <Award className="h-4 w-4" /> {t('nav.myBadges')}
            </a>
          </nav>
          <div className="border-t border-slate-800 p-2">
            <button
              onClick={() => {
                setOpen(false);
                onLogout();
              }}
              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-slate-300 transition hover:bg-rose-500/10 hover:text-rose-300"
            >
              <LogOut className="h-4 w-4" /> {t('nav.logout')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Navbar({ activePage, user, onOpenAuth, onLogout, cartCount, onOpenCart, xp, streak }) {
  const { t } = useI18n();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => setMobileOpen(false), [activePage]);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#0B1120]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a href={hrefFor('home')} className="group flex shrink-0 items-center gap-3 text-left focus:outline-none">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 shadow-glow transition-transform duration-200 group-hover:scale-105">
            <Terminal className="h-5 w-5 text-white" />
          </div>
          <div className="leading-tight">
            <span className="block text-base font-extrabold tracking-tight text-white">
              Ông Bạn <span className="text-sky-400">Chí Code</span>
            </span>
            <span className="block text-[11px] font-medium text-slate-400">{t('brand.tagline')}</span>
          </div>
        </a>

        {/* Desktop Nav: Trang chủ · Góc học tập ▾ · Blog */}
        <nav className="hidden items-center gap-1 md:flex" aria-label={t('nav.aria')}>
          <TopLink href={hrefFor('home')} active={activePage === 'home'}>
            {t('nav.home')}
          </TopLink>
          <LearnMenu activePage={activePage} />
          <TopLink href={hrefFor('blog')} active={activePage === 'blog'}>
            {t('nav.blog')}
          </TopLink>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>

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
            <div className="hidden md:block">
              <AccountMenu user={user} xp={xp} streak={streak} onLogout={onLogout} />
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="hidden items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-4 py-2.5 text-sm font-bold text-white shadow-glow transition hover:brightness-110 active:scale-[0.98] md:inline-flex"
            >
              <Sparkles className="h-4 w-4" />
              {t('cta.startFree')}
            </button>
          )}

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-300 md:hidden"
            aria-label={t('nav.openMenu')}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-slate-800 bg-[#0F172A] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            <a href={hrefFor('home')} className={`rounded-xl px-4 py-3 text-sm font-semibold ${activePage === 'home' ? 'bg-sky-500/15 text-sky-300' : 'text-slate-300'}`}>
              {t('nav.home')}
            </a>
            <p className="px-4 pb-1 pt-3 text-[11px] font-bold uppercase tracking-wider text-slate-500">{t('nav.learn')}</p>
            {LEARN_ITEMS.map(({ id, key, icon: Icon, tone }) => (
              <a
                key={id}
                href={hrefFor(id)}
                className={`flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold ${activePage === id ? 'bg-sky-500/15 text-sky-300' : 'text-slate-300'}`}
              >
                <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${tone}`}>
                  <Icon className="h-4 w-4" />
                </span>
                {t(key)}
              </a>
            ))}
            <a href={hrefFor('blog')} className={`mt-2 rounded-xl px-4 py-3 text-sm font-semibold ${activePage === 'blog' ? 'bg-sky-500/15 text-sky-300' : 'text-slate-300'}`}>
              {t('nav.blog')}
            </a>

            <div className="mt-2 sm:hidden">
              <LanguageSwitcher compact />
            </div>

            <div className="mt-3 border-t border-slate-800 pt-3">
              {user ? (
                <div className="flex items-center justify-between gap-3">
                  <a href={hrefFor('account')} className="flex min-w-0 items-center gap-3">
                    <Avatar user={user} size="h-10 w-10 text-sm" />
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-bold text-white">{user.name}</span>
                      <span className="block text-xs text-sky-400">{t('nav.xpStreak', { xp, streak })}</span>
                    </span>
                  </a>
                  <button
                    onClick={onLogout}
                    className="shrink-0 rounded-lg border border-rose-500/30 px-3 py-1.5 text-xs font-semibold text-rose-400"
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
