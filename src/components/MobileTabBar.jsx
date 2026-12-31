import React, { useEffect, useState } from 'react';
import { Home, BookOpen, GraduationCap, Code2, LayoutGrid, Route, X, ExternalLink } from 'lucide-react';
import { useI18n } from '../i18n';
import { hrefFor } from '../router';
import { NAV_ICONS, NAV_TONES, navItemHref } from '../data/nav';
import { useNav } from './useNav';
import { useCoursesVisible } from '../cms/coursesFlag';

// Thanh điều hướng dưới đáy cho điện thoại / máy tính bảng (ẩn từ lg trở lên).
// 4 tab cố định + "Thêm" mở bảng chứa mọi mục còn lại của menu.
const ALL_TABS = [
  { id: 'home', key: 'nav.home', icon: Home },
  { id: 'courses', key: 'nav.courses', icon: BookOpen },
  { id: 'theory', key: 'nav.theory', icon: GraduationCap },
  { id: 'practice', key: 'nav.practiceShort', icon: Code2 },
];
// Khi phần Khóa học đang ẩn, chỗ đó dành cho Lộ trình học
const ROADMAP_TAB = { id: 'roadmap', key: 'nav.roadmap', icon: Route };

export default function MobileTabBar({ activePage }) {
  const { t, pick } = useI18n();
  const nav = useNav();
  const showCourses = useCoursesVisible();
  const TABS = showCourses ? ALL_TABS : ALL_TABS.map((x) => (x.id === 'courses' ? ROADMAP_TAB : x));
  const FIXED = TABS.map((x) => x.id);
  const [more, setMore] = useState(false);
  useEffect(() => setMore(false), [activePage]);

  // Gom các mục menu không nằm trong 4 tab cố định, giữ theo nhóm
  const groups = nav
    .map((item) => ({
      title: item.children ? pick(item.label) : null,
      items: (item.children || [item]).filter((c) => !c.hidden && !FIXED.includes(c.page)),
    }))
    .filter((g) => g.items.length);
  const moreActive = !FIXED.includes(activePage) && groups.some((g) => g.items.some((c) => c.page === activePage));

  const tab = (active) =>
    `relative flex h-full w-full flex-col items-center justify-center gap-1 text-[10.5px] font-semibold transition active:scale-95 ${active ? 'text-sky-300' : 'text-slate-400'}`;

  return (
    <>
      {more && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setMore(false)}>
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-sheet-up absolute inset-x-0 bottom-0 max-h-[80dvh] overflow-y-auto rounded-t-3xl border-t border-slate-800 bg-surface px-4 pb-[calc(5rem+env(safe-area-inset-bottom))] pt-3"
          >
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-slate-700" />
            <div className="mb-2 flex items-center justify-between">
              <p className="text-sm font-extrabold text-white">{t('nav.more')}</p>
              <button onClick={() => setMore(false)} aria-label={t('common.close')} className="rounded-lg p-1.5 text-slate-400">
                <X className="h-5 w-5" />
              </button>
            </div>
            {groups.map((g, gi) => (
              <div key={gi} className="mt-3">
                {g.title && <p className="mb-1.5 px-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">{g.title}</p>}
                <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                  {g.items.map((c) => {
                    const Icon = NAV_ICONS[c.icon] || (c.page === 'home' ? NAV_ICONS.home : NAV_ICONS.info);
                    const external = !!c.href && /^https?:/.test(c.href);
                    return (
                      <a
                        key={c.id}
                        href={navItemHref(c, hrefFor)}
                        target={external ? '_blank' : undefined}
                        rel={external ? 'noreferrer' : undefined}
                        className={`flex items-center gap-3 rounded-2xl p-3 transition ${c.page === activePage ? 'bg-sky-500/10' : 'bg-canvas active:bg-slate-800'}`}
                      >
                        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${NAV_TONES[c.tone] || NAV_TONES.sky}`}>
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center gap-1.5 text-sm font-bold text-white">
                            {pick(c.label)} {external && <ExternalLink className="h-3 w-3 text-slate-500" />}
                          </span>
                          {c.desc && <span className="block truncate text-xs text-slate-400">{pick(c.desc)}</span>}
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      <nav
        aria-label={t('nav.aria')}
        className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-800/90 bg-canvas/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden"
      >
        <ul className="grid h-16 grid-cols-5">
          {TABS.map(({ id, key, icon: Icon }) => {
            const active = activePage === id && !more;
            return (
              <li key={id}>
                <a href={hrefFor(id)} aria-current={active ? 'page' : undefined} className={tab(active)}>
                  {active && <span className="absolute top-0 h-0.5 w-8 rounded-full bg-sky-400" />}
                  <span className={`flex h-7 w-12 items-center justify-center rounded-full transition ${active ? 'bg-sky-500/15' : ''}`}>
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  {t(key)}
                </a>
              </li>
            );
          })}
          <li>
            <button onClick={() => setMore((m) => !m)} aria-expanded={more} className={tab(more || moreActive)}>
              {(more || moreActive) && <span className="absolute top-0 h-0.5 w-8 rounded-full bg-sky-400" />}
              <span className={`flex h-7 w-12 items-center justify-center rounded-full transition ${more || moreActive ? 'bg-sky-500/15' : ''}`}>
                <LayoutGrid className="h-[18px] w-[18px]" />
              </span>
              {t('nav.more')}
            </button>
          </li>
        </ul>
      </nav>
    </>
  );
}
