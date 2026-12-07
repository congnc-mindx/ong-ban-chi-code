import React, { useState } from 'react';
import { X, Copy, Check } from 'lucide-react';

const COLOR_TOKENS = [
  { name: 'Canvas Dark', hex: '#0B1120', usage: 'Nền chính toàn trang' },
  { name: 'Surface Slate', hex: '#0F172A', usage: 'Card, Panel IDE, Modal' },
  { name: 'Ocean Brand 500', hex: '#0EA5E9', usage: 'CTA chính, Active state' },
  { name: 'Ocean Brand 400', hex: '#38BDF8', usage: 'Link, Icon nhấn mạnh' },
  { name: 'Emerald Success', hex: '#10B981', usage: 'Passed Test, Miễn phí' },
  { name: 'Amber Gamify', hex: '#F59E0B', usage: 'Streak, XP, Đánh giá sao' },
];

export default function DesignSystemModal({ isOpen, onClose }) {
  const [copiedHex, setCopiedHex] = useState('');

  if (!isOpen) return null;

  const copyHex = (hex) => {
    navigator.clipboard?.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(''), 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm">
      <div className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-800 bg-[#0F172A] p-6 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl bg-slate-800 text-slate-400 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
          Tài liệu nội bộ UI Kit
        </span>
        <h2 className="mt-1 text-xl font-extrabold text-white">
          Design System — Ông Bạn Chí Code
        </h2>
        <p className="mt-1 text-xs text-slate-400">
          Quy chuẩn màu sắc & typography dùng chung cho toàn bộ dự án React + Tailwind. Nhấn vào ô màu để sao chép mã HEX.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {COLOR_TOKENS.map((c) => (
            <button
              key={c.hex}
              onClick={() => copyHex(c.hex)}
              className="rounded-2xl border border-slate-800 bg-[#0B1120] p-3 text-left transition hover:border-sky-500/40"
            >
              <div
                className="h-12 w-full rounded-xl border border-white/10"
                style={{ backgroundColor: c.hex }}
              />
              <div className="mt-2.5 flex items-center justify-between">
                <span className="text-xs font-bold text-white">{c.name}</span>
                {copiedHex === c.hex ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-slate-500" />
                )}
              </div>
              <p className="font-mono text-[11px] text-sky-400">{c.hex}</p>
              <p className="mt-0.5 text-[10px] text-slate-500">{c.usage}</p>
            </button>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-slate-800 bg-[#0B1120] p-4">
          <p className="text-xs font-bold text-slate-300">Typography chuẩn</p>
          <p className="mt-2 text-lg font-extrabold text-white">
            Be Vietnam Pro — Tiêu đề & Văn bản tiếng Việt rõ dấu
          </p>
          <p className="mt-1 font-mono text-xs text-sky-300">
            JetBrains Mono — Trình soạn thảo IDE & Output Console
          </p>
        </div>
      </div>
    </div>
  );
}
