import React, { useEffect, useRef, useState } from 'react';
import { Globe, Check, ChevronDown } from 'lucide-react';
import { LOCALES, useI18n } from '../i18n';

// Nút đổi ngôn ngữ giao diện (VI / EN). Mặc định theo ngôn ngữ trình duyệt.
export default function LanguageSwitcher({ compact = false }) {
  const { lang, setLang, t } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const current = LOCALES.find((l) => l.id === lang) || LOCALES[0];

  useEffect(() => {
    if (!open) return;
    const close = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('keydown', esc);
    };
  }, [open]);

  if (compact) {
    return (
      <div className="flex rounded-xl border border-slate-800 bg-[#0B1120] p-1 text-xs font-bold" role="group" aria-label={t('lang.label')}>
        {LOCALES.map((l) => (
          <button
            key={l.id}
            onClick={() => setLang(l.id)}
            aria-pressed={lang === l.id}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 transition ${
              lang === l.id ? 'bg-sky-500 text-slate-950' : 'text-slate-400 hover:text-white'
            }`}
          >
            <span aria-hidden>{l.flag}</span>
            {l.label}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t('lang.label')}
        title={t('lang.label')}
        className="flex h-10 min-w-[2.5rem] items-center justify-center gap-1 rounded-xl border border-slate-800 bg-slate-900/80 px-2 text-xs sm:gap-1.5 sm:px-2.5 font-bold text-slate-300 transition hover:border-sky-500/40 hover:text-white"
      >
        <Globe className="hidden h-4 w-4 sm:block" />
        {current.short}
        <ChevronDown className={`hidden h-3 w-3 transition-transform sm:block ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <ul
          role="listbox"
          className="absolute right-0 top-12 z-50 w-48 max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-slate-800 bg-[#0F172A] p-1.5 shadow-2xl shadow-sky-950/60"
        >
          {LOCALES.map((l) => (
            <li key={l.id}>
              <button
                role="option"
                aria-selected={lang === l.id}
                onClick={() => {
                  setLang(l.id);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs font-semibold transition ${
                  lang === l.id ? 'bg-sky-500/15 text-sky-300' : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2">
                  <span aria-hidden>{l.flag}</span>
                  {l.label}
                </span>
                {lang === l.id && <Check className="h-3.5 w-3.5" />}
              </button>
            </li>
          ))}
          <li className="mt-1 border-t border-slate-800 px-3 pb-1 pt-2 text-[10px] leading-relaxed text-slate-500">
            {t('lang.autoNote')}
          </li>
        </ul>
      )}
    </div>
  );
}
