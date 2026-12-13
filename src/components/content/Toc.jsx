import React, { useEffect, useState } from 'react';
import { ListTree } from 'lucide-react';
import { useI18n } from '../../i18n';

// Mục lục "Trên trang này" + tô sáng mục đang đọc
export function Toc({ headings }) {
  const { t } = useI18n();
  const [active, setActive] = useState(headings[0]?.id);

  useEffect(() => {
    if (!headings.length) return undefined;
    const els = headings.map((h) => document.getElementById(h.id)).filter(Boolean);
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-80px 0px -65% 0px' }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [headings]);

  if (!headings.length) return null;
  return (
    <nav aria-label={t('md.toc')} className="rounded-2xl border border-slate-800 bg-[#0F172A] p-4">
      <p className="mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
        <ListTree className="h-3.5 w-3.5 text-sky-400" />
        {t('md.toc')}
      </p>
      <ul className="space-y-1 border-l border-slate-800">
        {headings.map((h) => (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(h.id)?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`-ml-px block border-l py-1 text-xs leading-snug transition ${h.level === 3 ? 'pl-6' : 'pl-3'} ${
                active === h.id ? 'border-sky-400 font-semibold text-sky-300' : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              {h.text.replace(/[`*]/g, '')}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

// Thanh tiến độ đọc mảnh ở mép trên (ngay dưới thanh điều hướng)
export function ReadingProgress() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setPct(max > 0 ? Math.min(100, (h.scrollTop / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div className="fixed left-0 right-0 top-16 z-30 h-0.5 bg-transparent">
      <div className="h-full bg-gradient-to-r from-sky-400 to-emerald-400 transition-[width] duration-150" style={{ width: `${pct}%` }} />
    </div>
  );
}
