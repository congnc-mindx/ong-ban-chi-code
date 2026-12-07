import React from 'react';
import { Terminal, Palette } from 'lucide-react';

export default function Footer({ onNavigate, onOpenDesignSystem }) {
  return (
    <footer className="border-t border-slate-800/80 bg-[#0B1120]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-sky-400">
            <Terminal className="h-4 w-4" />
          </div>
          <span className="font-bold text-slate-200">Ông Bạn Chí Code</span>
          <span className="text-slate-600">•</span>
          <span>React + Tailwind + Vite</span>
        </div>

        <div className="flex flex-wrap items-center gap-5 font-medium">
          <button onClick={() => onNavigate('home')} className="hover:text-white">
            Trang chủ
          </button>
          <button onClick={() => onNavigate('courses')} className="hover:text-white">
            Khóa học
          </button>
          <button onClick={() => onNavigate('practice')} className="hover:text-white">
            Luyện code
          </button>
          <button onClick={() => onNavigate('dashboard')} className="hover:text-white">
            Góc học tập
          </button>
          <button
            onClick={onOpenDesignSystem}
            className="inline-flex items-center gap-1 text-slate-500 hover:text-sky-400"
          >
            <Palette className="h-3.5 w-3.5" />
            Design System (Nội bộ)
          </button>
        </div>
      </div>
    </footer>
  );
}
