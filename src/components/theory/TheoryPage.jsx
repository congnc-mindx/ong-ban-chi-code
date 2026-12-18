import React, { useState } from 'react';
import { GraduationCap, ArrowRight, BookOpen, Clock, CheckCircle2, Shuffle, Lightbulb, Code2, Repeat } from 'lucide-react';
import { trackName, THEORY_GROUPS, tracksOfGroup, getTrackLessons } from '../../content/theory';
import { COMPARE, COMPARE_LANGS } from '../../content/compare';
import { useI18n } from '../../i18n';
import { hrefFor } from '../../router';
import { CodeBlock } from '../content/Markdown';
import TrackHeader from '../TrackHeader';

export default function TheoryPage({ readLessonIds }) {
  const { t, lang, pick } = useI18n();
  const [conceptId, setConceptId] = useState(COMPARE[0].id);
  const concept = COMPARE.find((c) => c.id === conceptId) || COMPARE[0];

  return (
    <div className="relative overflow-hidden">
      {/* HERO */}
      <section className="relative border-b border-slate-800/80 bg-grid-pattern">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-sky-500/15 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_auto] lg:px-8 lg:py-20">
          {/* Ảnh thương hiệu + câu khẩu hiệu */}
          <div className="order-last hidden flex-col items-center lg:flex">
            <div className="relative rounded-2xl border border-slate-700 bg-surface px-4 py-3 text-sm font-semibold text-slate-200 shadow-xl">
              {t('brand.motto')}
              <span className="absolute -bottom-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-b border-r border-slate-700 bg-surface" />
            </div>
            <img src={`${import.meta.env.BASE_URL}avatar.png`} alt="Ông Bạn Chí Code" className="mt-5 h-48 w-48 rounded-[2.5rem] border border-slate-700 shadow-glow" />
          </div>
          <div>
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1.5 text-xs font-semibold text-sky-300">
              <GraduationCap className="h-3.5 w-3.5" />
              {t('theory.badge')}
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-5xl">
              {t('theory.titleLead')}{' '}
              <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
                {t('theory.titleHighlight')}
              </span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">{t('theory.sub')}</p>
          </div>

          <div className="mt-10 grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              { icon: Lightbulb, title: t('theory.how1'), desc: t('theory.how1Desc') },
              { icon: Code2, title: t('theory.how2'), desc: t('theory.how2Desc') },
              { icon: Repeat, title: t('theory.how3'), desc: t('theory.how3Desc') },
            ].map(({ icon: Icon, title, desc }, i) => (
              <div key={title} className="flex gap-3 rounded-2xl border border-slate-800 bg-surface/80 p-4 backdrop-blur">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-bold text-white">
                    <span className="mr-1 font-mono text-sky-400">0{i + 1}</span>
                    {title}
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-400">{desc}</p>
                </div>
              </div>
            ))}
          </div>
          </div>
        </div>
      </section>

      {/* TRACKS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-wider text-sky-400">{t('theory.pickEyebrow')}</p>
        <h2 className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">{t('theory.pickTitle')}</h2>

        {THEORY_GROUPS.map((group) => (
        <div key={group.id} id={`nhom-${group.id}`} className="mt-10 scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-2 border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-lg font-extrabold text-white sm:text-xl">{pick(group.label)}</h3>
              <p className="mt-1 text-sm text-slate-400">{pick(group.desc)}</p>
            </div>
            <span className="text-xs font-bold text-slate-500">{t('theory.topicsCount', { n: tracksOfGroup(group.id).length })}</span>
          </div>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tracksOfGroup(group.id).map((track) => {
            const lessons = getTrackLessons(track.id, lang);
            const done = lessons.filter((l) => readLessonIds.includes(l.id)).length;
            const pct = lessons.length ? Math.round((done / lessons.length) * 100) : 0;
            const minutes = lessons.reduce((s, l) => s + l.minutes, 0);
            const next = lessons.find((l) => !readLessonIds.includes(l.id)) || lessons[0];
            return (
              <div
                key={track.id}
                className={`group flex flex-col justify-between rounded-2xl border border-slate-800 bg-surface p-6 transition duration-200 hover:-translate-y-1 ${track.glowColor}`}
              >
                <div>
                  <TrackHeader
                    id={track.id}
                    shortTag={track.shortTag}
                    name={trackName(track, lang)}
                    badgeColor={track.badgeColor}
                    size="lg"
                    right={done === lessons.length && lessons.length > 0 ? <CheckCircle2 className="h-5 w-5 text-emerald-400" aria-label={t('theory.completed')} /> : null}
                  />

                  <ol className="mt-4 space-y-1.5">
                    {lessons.slice(0, 5).map((l, i) => (
                      <li key={l.id} className="flex items-center gap-2 text-xs text-slate-300">
                        {readLessonIds.includes(l.id) ? (
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                        ) : (
                          <span className="w-3.5 shrink-0 text-center font-mono text-[10px] text-slate-500">{i + 1}</span>
                        )}
                        <span className="truncate">{l.title}</span>
                      </li>
                    ))}
                    {lessons.length > 5 && (
                      <li className="pl-5 text-[11px] font-semibold text-sky-400">{t('theory.moreLessons', { n: lessons.length - 5 })}</li>
                    )}
                  </ol>
                </div>

                <div className="mt-6 border-t border-slate-800 pt-4">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="flex items-center gap-3">
                      <span className="flex items-center gap-1"><BookOpen className="h-3.5 w-3.5 text-sky-400" />{t('common.lessonsCount', { n: lessons.length })}</span>
                      <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5 text-sky-400" />{t('theory.minutes', { n: minutes })}</span>
                    </span>
                    <span className="font-bold text-sky-400">{pct}%</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-800">
                    <div className="h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400 transition-all duration-300" style={{ width: `${pct}%` }} />
                  </div>
                  <a
                    href={next ? hrefFor('theory', track.id, next.slug) : hrefFor('theory', track.id)}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-800 py-2.5 text-xs font-bold text-white transition group-hover:bg-sky-500 group-hover:text-slate-950"
                  >
                    {done > 0 && done < lessons.length ? t('theory.continue') : t('theory.start', { name: trackName(track, lang) })}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
        </div>
        ))}
      </section>

      {/* COMPARE */}
      <section className="border-y border-slate-800/80 bg-surface/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-400">
                <Shuffle className="h-3.5 w-3.5" />
                {t('theory.compareEyebrow')}
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">{t('theory.compareTitle')}</h2>
              <p className="mt-2 text-sm text-slate-400">{t('theory.compareSub')}</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2" role="tablist">
            {COMPARE.map((c) => (
              <button
                key={c.id}
                role="tab"
                aria-selected={c.id === conceptId}
                onClick={() => setConceptId(c.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  c.id === conceptId ? 'bg-sky-500 text-slate-950' : 'border border-slate-800 bg-canvas text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                {pick(c.label)}
              </button>
            ))}
          </div>

          <p className="mt-5 flex items-start gap-2 rounded-xl border border-amber-500/20 bg-amber-500/10 px-4 py-3 text-xs leading-relaxed text-amber-100">
            <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
            {pick(concept.note)}
          </p>

          <div className="mt-2 grid grid-cols-1 gap-x-5 md:grid-cols-2">
            {COMPARE_LANGS.map((l) => (
              <div key={`${concept.id}-${l.id}`} className="[&_figure]:my-4">
                <CodeBlock code={concept.code[l.id]} lang={l.lang} title={l.name} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
