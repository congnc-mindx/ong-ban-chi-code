import React from 'react';
import { THEORY_TRACKS } from '../content/theory';
import { useI18n } from '../i18n';

// Phần đầu thẻ ngôn ngữ dùng chung (Luyện code, Lý thuyết, Trang chủ):
// [biểu tượng] Tên · mô tả ngắn 1 dòng ............ [phần phụ bên phải]
// Mô tả lấy từ THEORY_TRACKS (src/content/theory.js) để mọi nơi giống nhau.
export function trackDesc(id, pick) {
  const track = THEORY_TRACKS.find((t) => t.id === id);
  return track ? pick(track.desc) : '';
}

export default function TrackHeader({ id, shortTag, name, badgeColor, desc, right, size = 'md', as: Title = 'h3' }) {
  const { pick } = useI18n();
  const text = desc ?? trackDesc(id, pick);
  const badge = size === 'lg' ? 'h-12 w-12 text-base' : 'h-11 w-11 text-sm';
  return (
    <div className="flex items-center gap-3.5">
      <span className={`flex shrink-0 items-center justify-center rounded-2xl border font-mono font-extrabold ${badge} ${badgeColor}`}>{shortTag}</span>
      <div className="min-w-0 flex-1">
        <Title className="truncate text-lg font-extrabold text-white transition group-hover:text-sky-300 sm:text-xl">{name}</Title>
        {text && (
          <p className="truncate text-xs text-slate-400" title={text}>
            {text}
          </p>
        )}
      </div>
      {right && <div className="shrink-0">{right}</div>}
    </div>
  );
}
