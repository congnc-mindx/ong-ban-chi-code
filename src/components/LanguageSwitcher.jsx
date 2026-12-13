import React, { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import Flag from './Flag';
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
      <div className="flex rounded-xl border border-slate-800 bg-canvas p-1 text-xs font-bold" role="group" aria-label={t('lang.label')}>
        {LOCALES.map((l) => (
          <button
            key={l.id}
            onClick={() => setLang(l.id)}
            aria-pressed={lang === l.id}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 transition ${
              lang === l.id ? 'bg-sky-500 text-slate-950' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Flag code={l.id} className="h-4 w-4" />
            {l.label}
          </button>
        ))}
      </div>
    );
  }

  // Gọn nhẹ: chỉ một lá cờ tròn, bấm mở danh sách ngôn ngữ
  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t('lang.label')}
        title={`${t('lang.label')}: ${current.label}`}
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ring-2 sm:h-9 sm:w-9 transition hover:scale-105 ${open ? 'ring-sky-500/60' : 'ring-transparent hover:ring-slate-700'}`}
      >
        <Flag code={current.id} className="h-7 w-7 sm:h-8 sm:w-8" />
      </button>
      {open && (
        <ul
          role="listbox"
          className="absolute right-0 top-12 z-50 w-48 max-w-[calc(100vw-2rem)] origin-top-right animate-[pop_.15s_ease-out] overflow-hidden rounded-2xl border border-slate-800 bg-surface p-1.5 shadow-2xl shadow-sky-950/40"
        >
          {[...LOCALES].sort((a, b) => a.label.localeCompare(b.label)).map((l) => (
            <li key={l.id}>
              <button
                role="option"
                aria-selected={lang === l.id}
                onClick={() => {
                  setLang(l.id);
                  setOpen(false);
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition ${
                  lang === l.id ? 'bg-sky-500/10 text-white' : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                }`}
              >
                <Flag code={l.id} className="h-7 w-7" />
                <span className="flex-1">{l.label}</span>
                {lang === l.id && <Check className="h-4 w-4 text-sky-400" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
