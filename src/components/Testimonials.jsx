import React from 'react';
import { Quote, Star } from 'lucide-react';
import { TESTIMONIALS, SAMPLE_TESTIMONIALS } from '../data/testimonials';
import { useI18n } from '../i18n';
import { useCms } from '../cms/store';

const base = import.meta.env.BASE_URL;

export default function Testimonials() {
  const { t, pick } = useI18n();
  const cms = useCms();
  // Ưu tiên cảm nhận nhập trong trang Quản trị, sau đó tới file src/data/testimonials.js
  const real = (cms.site?.testimonials?.length ? cms.site.testimonials : TESTIMONIALS).filter((x) => !x.hidden);
  const isSample = real.length === 0;
  const items = isSample ? (import.meta.env.DEV ? SAMPLE_TESTIMONIALS : []) : real;
  if (!items.length) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-sky-400">{t('home.testiEyebrow')}</p>
          <h2 className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">{t('home.testiTitle')}</h2>
        </div>
        {isSample && (
          <span className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-2.5 py-1 text-[11px] font-bold text-amber-300">
            {t('home.testiSample')}
          </span>
        )}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {items.map((it, i) => (
          <figure key={i} className="relative flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0F172A] p-6">
            <Quote className="absolute right-5 top-5 h-8 w-8 text-sky-500/15" />
            <div>
              {it.rating > 0 && (
                <div className="mb-3 flex gap-0.5" aria-label={`${it.rating}/5`}>
                  {Array.from({ length: 5 }, (_, k) => (
                    <Star key={k} className={`h-4 w-4 ${k < it.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-700'}`} />
                  ))}
                </div>
              )}
              <blockquote className="text-sm leading-relaxed text-slate-200">“{pick(it.quote)}”</blockquote>
            </div>
            <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-800 pt-4">
              {it.avatar ? (
                <img src={/^https?:/.test(it.avatar) ? it.avatar : base + it.avatar} alt="" className="h-10 w-10 rounded-full object-cover" />
              ) : (
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-blue-600 text-sm font-extrabold text-white">
                  {it.name.charAt(0).toUpperCase()}
                </span>
              )}
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-white">{it.name}</p>
                <p className="truncate text-xs text-slate-500">
                  {pick(it.role)}
                  {it.source ? ` · ${it.source}` : ''}
                </p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
