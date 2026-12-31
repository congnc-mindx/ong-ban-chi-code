import React, { useEffect, useRef, useState } from 'react';
import {
  Terminal,
  ShoppingCart,
  Flame,
  Sparkles,
  LogOut,
  Cloud,
  CloudOff,
  BookOpen,
  Code2,
  GraduationCap,
  ChevronDown,
  UserRound,
  Award,
  BarChart3,
  Settings2,
  ExternalLink,
  Eye,
} from 'lucide-react';
import { VIEW_ROLES, setViewAs } from '../admin/viewAs';
import { NAV_ICONS, NAV_TONES, navItemHref, isNavActive } from '../data/nav';
import { useNav } from './useNav';
import LanguageSwitcher from './LanguageSwitcher';
import ThemeToggle from './ThemeToggle';
import { MailHeartIcon } from './FeedbackModal';
import { useI18n } from '../i18n';
import { hrefFor } from '../router';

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

// Nhóm menu thả xuống (Góc học tập, Cộng đồng…) — dữ liệu từ src/data/nav.js hoặc #/admin → Menu
function NavGroup({ item, activePage }) {
  const { pick } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useDismiss(open, setOpen);
  const active = isNavActive(item, activePage);
  const children = (item.children || []).filter((c) => !c.hidden);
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
        {pick(item.label)}
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        // pt-2 làm "cầu nối" để rê chuột từ nút xuống menu không bị đóng
        <div className="absolute left-1/2 top-full z-50 w-[23rem] -translate-x-1/2 pt-2">
          <div className="animate-[pop_.15s_ease-out] overflow-hidden rounded-2xl border border-slate-800 bg-surface p-2 shadow-2xl shadow-sky-950/60">
            {children.map((c) => {
              const Icon = NAV_ICONS[c.icon] || NAV_ICONS.link;
              const here = c.page && c.page === activePage;
              const external = !!c.href && /^https?:/.test(c.href);
              return (
                <a
                  key={c.id}
                  href={navItemHref(c, hrefFor)}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noreferrer' : undefined}
                  onClick={() => setOpen(false)}
                  className={`flex items-start gap-3 rounded-xl p-3 transition ${here ? 'bg-sky-500/10' : 'hover:bg-slate-800/60'}`}
                >
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${NAV_TONES[c.tone] || NAV_TONES.sky}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className={`flex items-center gap-1.5 text-sm font-bold ${here ? 'text-sky-300' : 'text-white'}`}>
                      {pick(c.label)}
                      {external && <ExternalLink className="h-3 w-3 text-slate-500" />}
                    </span>
                    {c.desc && <span className="mt-0.5 block text-xs leading-relaxed text-slate-400">{pick(c.desc)}</span>}
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function Avatar({ user, size = 'h-8 w-8 text-xs' }) {
  if (user.photoURL)
    return <img src={user.photoURL} alt="" referrerPolicy="no-referrer" className={`shrink-0 rounded-full object-cover ${size}`} />;
  return (
    <span className={`flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-blue-600 font-extrabold text-white ${size}`}>
      {user.name.charAt(0).toUpperCase()}
    </span>
  );
}

// Menu tài khoản kiểu GitHub: avatar → hồ sơ, tiến độ, khóa học, huy hiệu, đăng xuất
function AccountMenu({ user, xp, streak, syncState, onLogout, isAdmin, canPreview, viewAs, showMyCourses = true }) {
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
        <ChevronDown className="mr-1 hidden h-3 w-3 text-slate-400 sm:block" />
      </button>

      {open && (
        <div className="absolute right-0 top-12 z-50 w-[min(16rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-slate-800 bg-surface shadow-2xl shadow-sky-950/60">
          <div className="flex items-center gap-3 border-b border-slate-800 p-4">
            <Avatar user={user} size="h-10 w-10 text-sm" />
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-white">{user.name}</p>
              <p className="truncate text-xs text-slate-500">{user.email}</p>
            </div>
          </div>
          {isAdmin ? (
            <nav className="p-2" onClick={() => setOpen(false)}>
              <a href={hrefFor('admin')} className={`${item} text-sky-300`}>
                <Settings2 className="h-4 w-4" /> {t('nav.admin')}
              </a>
            </nav>
          ) : (
            <>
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
          {syncState && syncState !== 'idle' && user.uid !== 'local' && (
            <p className={`flex items-center gap-1.5 border-b border-slate-800 px-4 py-2 text-[11px] ${syncState === 'error' ? 'text-amber-300' : 'text-slate-500'}`}>
              {syncState === 'error' ? <CloudOff className="h-3.5 w-3.5" /> : <Cloud className="h-3.5 w-3.5" />}
              {t(`sync.${syncState}`)}
            </p>
          )}
          <nav className="p-2" onClick={() => setOpen(false)}>
            <a href={hrefFor('account')} className={item}>
              <UserRound className="h-4 w-4" /> {t('nav.profile')}
            </a>
            {showMyCourses && <a href={hrefFor('account', 'khoa-hoc')} className={item}>
              <BookOpen className="h-4 w-4" /> {t('nav.myCourses')}
            </a>}
            <a href={hrefFor('account', 'tien-do')} className={item}>
              <BarChart3 className="h-4 w-4" /> {t('nav.myProgress')}
            </a>
            <a href={hrefFor('account', 'huy-hieu')} className={item}>
              <Award className="h-4 w-4" /> {t('nav.myBadges')}
            </a>
          </nav>
            </>
          )}
          {canPreview && (
            <div className="border-t border-slate-800 p-2">
              <p className="flex items-center gap-1.5 px-3 pb-1 pt-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-400">
                <Eye className="h-3.5 w-3.5" /> Xem web như
              </p>
              {[['', 'Quản trị (bình thường)'], ...Object.entries(VIEW_ROLES).map(([id, r]) => [id, r.vi])].map(([id, label]) => (
                <button
                  key={id || 'admin'}
                  onClick={() => {
                    setOpen(false);
                    setViewAs(id || null);
                  }}
                  className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-1.5 text-left text-sm transition hover:bg-slate-800/70 ${
                    (viewAs || '') === id ? 'font-bold text-amber-300' : 'text-slate-300'
                  }`}
                >
                  <span className={`h-2 w-2 shrink-0 rounded-full ${(viewAs || '') === id ? 'bg-amber-400' : 'bg-slate-700'}`} />
                  {label}
                </button>
              ))}
            </div>
          )}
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

export default function Navbar({ activePage, user, authReady = true, syncState, onOpenAuth, onLogout, cartCount, onOpenCart, xp, streak, isAdmin = false, canPreview = false, viewAs = null, onOpenFeedback, showCart = true, showMyCourses = true }) {
  const { t, pick } = useI18n();
  const nav = useNav();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-canvas/85 pt-[env(safe-area-inset-top)] backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a href={hrefFor('home')} className="group flex min-w-0 items-center gap-2 text-left focus:outline-none sm:gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 shadow-glow transition-transform duration-200 group-hover:scale-105 sm:h-10 sm:w-10">
            <Terminal className="h-5 w-5 text-white" />
          </div>
          <div className="min-w-0 leading-tight">
            <span className="block whitespace-nowrap text-sm font-extrabold leading-tight tracking-tight text-white max-[440px]:leading-[1.05] sm:text-base">
              Ông Bạn <span className="text-sky-400 max-[440px]:block">Chí Code</span>
            </span>
            <span className="hidden text-[11px] font-medium text-slate-400 min-[441px]:block">{t('brand.motto')}</span>
          </div>
        </a>

        {/* Desktop Nav (sửa trong #/admin → Menu) */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label={t('nav.aria')}>
          {nav.map((item) =>
            item.children ? (
              <NavGroup key={item.id} item={item} activePage={activePage} />
            ) : (
              <TopLink key={item.id} href={navItemHref(item, hrefFor)} active={isNavActive(item, activePage)}>
                {pick(item.label)}
              </TopLink>
            )
          )}
        </nav>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <button
            onClick={onOpenFeedback}
            aria-label={t('nav.feedback')}
            title={t('nav.feedback')}
            className={`h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-800 bg-slate-900/80 text-slate-300 transition hover:border-pink-400/50 hover:text-pink-400 sm:flex sm:h-9 sm:w-9 ${cartCount > 0 ? 'hidden' : 'flex'}`}
          >
            <MailHeartIcon />
          </button>
          <ThemeToggle />
          <LanguageSwitcher />

          {!isAdmin && showCart && <button
            onClick={onOpenCart}
            className={`relative h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 sm:flex sm:h-10 sm:w-10 ${cartCount > 0 ? 'flex' : 'hidden'} text-slate-300 transition hover:border-sky-500/40 hover:text-white`}
            aria-label={t('nav.openCart')}
          >
            <ShoppingCart className="h-4 w-4" />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-sky-500 px-1 text-[11px] font-bold text-slate-950">
                {cartCount}
              </span>
            )}
          </button>}

          {!authReady ? (
            <span className="h-9 w-9 animate-pulse rounded-full bg-slate-800 md:w-40 md:rounded-xl" aria-hidden />
          ) : user ? (
            <AccountMenu user={user} xp={xp} streak={streak} syncState={syncState} onLogout={onLogout} isAdmin={isAdmin} canPreview={canPreview} viewAs={viewAs} showMyCourses={showMyCourses} />
          ) : (
            <button
              onClick={onOpenAuth}
              className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-2.5 text-[13px] sm:px-3 sm:text-sm font-bold text-white shadow-glow transition hover:brightness-110 active:scale-[0.98] sm:px-4"
            >
              <Sparkles className="h-4 w-4" />
              <span className="hidden sm:inline">{t('cta.startFree')}</span>
              <span className="sm:hidden">{t('cta.startShort')}</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
