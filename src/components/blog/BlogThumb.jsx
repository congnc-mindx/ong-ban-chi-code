import React from 'react';
import { Code2, Terminal, Braces, Cpu, Rocket, Lightbulb, Bug, Globe } from 'lucide-react';
import { coverClass } from './covers';

// =============================================================
//  THUMBNAIL BÀI BLOG
//  - Có link ảnh (post.image): hiện ảnh.
//  - Không có: tự vẽ thumbnail kiểu YouTube — nền màu, lưới, biểu tượng
//    lớn, tiêu đề bài và logo kênh. Không cần thiết kế ảnh riêng.
// =============================================================

const GLYPHS = [Code2, Terminal, Braces, Cpu, Rocket, Lightbulb, Bug, Globe];
const hash = (s) => [...String(s)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

export default function BlogThumb({ post, size = 'md', className = '', children }) {
  const base = import.meta.env.BASE_URL;
  if (post.image) {
    const src = /^https?:/.test(post.image) ? post.image : base + post.image.replace(/^\//, '');
    return (
      <div className={`relative overflow-hidden bg-slate-900 ${className}`}>
        <img src={src} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/30" />
        <div className="relative h-full">{children}</div>
      </div>
    );
  }

  const Glyph = GLYPHS[hash(post.slug || post.title) % GLYPHS.length];
  const big = size === 'lg';
  return (
    <div className={`relative overflow-hidden ${coverClass(post.cover)} ${className}`}>
      {/* lưới mờ */}
      <div
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage: 'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
          backgroundSize: big ? '32px 32px' : '22px 22px',
        }}
      />
      {/* vầng sáng */}
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/25 blur-3xl" />
      {/* biểu tượng lớn */}
      <Glyph
        strokeWidth={1.4}
        className={`absolute text-white/25 transition duration-500 group-hover:rotate-6 group-hover:scale-110 ${big ? '-bottom-6 -right-4 h-48 w-48' : '-bottom-4 -right-3 h-28 w-28'}`}
      />
      <div className="relative flex h-full flex-col justify-between">
        <div>{children}</div>
        <div className={`flex items-end gap-3 ${big ? 'p-6' : 'p-4'}`}>
          <p
            className={`line-clamp-3 flex-1 font-extrabold leading-tight text-white [text-shadow:0_2px_12px_rgba(0,0,0,.25)] ${big ? 'text-2xl sm:text-3xl' : 'text-base'}`}
          >
            {post.title}
          </p>
          <img src={`${base}avatar.png`} alt="" className={`shrink-0 rounded-full ring-2 ring-white/70 ${big ? 'h-12 w-12' : 'h-8 w-8'}`} />
        </div>
      </div>
    </div>
  );
}
