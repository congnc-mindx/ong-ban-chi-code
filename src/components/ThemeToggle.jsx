import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../theme/useTheme';
import { useI18n } from '../i18n';

// Nút đổi sáng/tối: mặt trời và mặt trăng xoay, thu phóng đổi chỗ cho nhau
export default function ThemeToggle({ className = '' }) {
  const { theme, toggle } = useTheme();
  const { t } = useI18n();
  const light = theme === 'light';
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={light ? t('nav.themeDark') : t('nav.themeLight')}
      title={light ? t('nav.themeDark') : t('nav.themeLight')}
      className={`relative flex h-8 w-8 shrink-0 sm:h-9 sm:w-9 items-center justify-center overflow-hidden rounded-full border border-slate-800 bg-slate-900/80 text-slate-300 transition hover:border-sky-500/40 hover:text-white ${className}`}
    >
      <Sun
        className={`absolute h-[18px] w-[18px] text-amber-500 transition-all duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] ${light ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'}`}
      />
      <Moon
        className={`absolute h-[18px] w-[18px] text-sky-300 transition-all duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] ${light ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'}`}
      />
    </button>
  );
}
