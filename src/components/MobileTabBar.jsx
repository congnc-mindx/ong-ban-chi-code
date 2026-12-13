import React from 'react';
import { Home, BookOpen, GraduationCap, Code2, Newspaper } from 'lucide-react';
import { useI18n } from '../i18n';
import { hrefFor } from '../router';

// Thanh điều hướng dưới đáy màn hình cho điện thoại (ẩn từ màn hình md trở lên)
const TABS = [
  { id: 'home', key: 'nav.home', icon: Home },
  { id: 'courses', key: 'nav.courses', icon: BookOpen },
  { id: 'theory', key: 'nav.theory', icon: GraduationCap },
  { id: 'practice', key: 'nav.practiceShort', icon: Code2 },
  { id: 'blog', key: 'nav.blog', icon: Newspaper },
];

export default function MobileTabBar({ activePage }) {
  const { t } = useI18n();
  return (
    <nav
      aria-label={t('nav.aria')}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-800/90 bg-[#0B1120]/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden"
    >
      <ul className="grid h-16 grid-cols-5">
        {TABS.map(({ id, key, icon: Icon }) => {
          const active = activePage === id;
          return (
            <li key={id}>
              <a
                href={hrefFor(id)}
                aria-current={active ? 'page' : undefined}
                className={`relative flex h-full flex-col items-center justify-center gap-1 text-[10.5px] font-semibold transition active:scale-95 ${
                  active ? 'text-sky-300' : 'text-slate-400'
                }`}
              >
                {active && <span className="absolute top-0 h-0.5 w-8 rounded-full bg-sky-400" />}
                <span className={`flex h-7 w-12 items-center justify-center rounded-full transition ${active ? 'bg-sky-500/15' : ''}`}>
                  <Icon className="h-[18px] w-[18px]" />
                </span>
                {t(key)}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
