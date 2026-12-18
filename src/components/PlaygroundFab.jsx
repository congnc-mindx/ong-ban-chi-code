import React, { Suspense, lazy, useEffect, useState } from 'react';
import { SquareTerminal, X, Maximize2, Loader2 } from 'lucide-react';
import { useI18n } from '../i18n';
import { hrefFor } from '../router';

const PlaygroundPage = lazy(() => import('./pages/PlaygroundPage'));

// =============================================================
//  NÚT SÂN CHƠI CODE NỔI (góc dưới bên phải)
//  Mở sân chơi thu gọn ngay trên trang đang đọc — vừa đọc bài vừa thử code.
//  Ẩn ở những trang đã có trình soạn code (Sân chơi, Luyện code).
// =============================================================

export default function PlaygroundFab({ activePage }) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    if (open) setMounted(true);
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [open]);
  useEffect(() => setOpen(false), [activePage]);

  if (activePage === 'playground' || activePage === 'practice') return null;

  return (
    <>
      {/* Bảng sân chơi: giữ trong bộ nhớ sau lần mở đầu để không mất code khi đóng */}
      {mounted && (
        <div
          role="dialog"
          aria-label={t('nav.playground')}
          className={`fixed z-[55] flex flex-col overflow-hidden border border-slate-800 bg-surface shadow-2xl shadow-black/50 transition-all duration-300 ${
            open ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
          } inset-x-0 bottom-0 top-[12dvh] rounded-t-3xl lg:inset-auto lg:bottom-24 lg:right-6 lg:top-auto lg:h-[min(640px,calc(100dvh-8rem))] lg:w-[min(560px,calc(100vw-3rem))] lg:rounded-3xl`}
        >
          <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2.5">
            <span className="flex items-center gap-2 text-sm font-extrabold text-white">
              <SquareTerminal className="h-4 w-4 text-cyan-400" /> {t('nav.playground')}
            </span>
            <div className="flex items-center gap-1">
              <a href={hrefFor('playground')} title={t('fab.full')} aria-label={t('fab.full')} className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white">
                <Maximize2 className="h-4 w-4" />
              </a>
              <button onClick={() => setOpen(false)} aria-label={t('common.close')} className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white">
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
          <div className="min-h-0 flex-1 pb-[env(safe-area-inset-bottom)]">
            <Suspense
              fallback={
                <div className="flex h-full items-center justify-center text-slate-500">
                  <Loader2 className="h-5 w-5 animate-spin" />
                </div>
              }
            >
              <PlaygroundPage embedded />
            </Suspense>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={t('nav.playground')}
        title={t('nav.playground')}
        className={`group fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] right-4 z-[56] flex h-12 items-center gap-2 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 px-3.5 text-white shadow-lg shadow-cyan-500/30 ring-1 ring-white/10 transition hover:scale-105 lg:bottom-6 lg:right-6 lg:h-14 lg:px-4 ${
          open ? 'opacity-0 max-lg:pointer-events-none lg:opacity-100' : ''
        }`}
      >
        {open ? <X className="h-5 w-5" /> : <SquareTerminal className="h-5 w-5 lg:h-6 lg:w-6" />}
        <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-bold transition-all duration-300 group-hover:max-w-[10rem] lg:inline">
          {t('fab.label')}
        </span>
      </button>
    </>
  );
}
