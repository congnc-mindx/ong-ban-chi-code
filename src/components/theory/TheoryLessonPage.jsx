import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Circle, Clock, Info, Menu, X, Play, GraduationCap } from 'lucide-react';
import { trackName, THEORY_TRACKS, THEORY_GROUPS, tracksOfGroup, getTrack, getLesson, findSameConcept } from '../../content/theory';
import { useI18n } from '../../i18n';
import { hrefFor, navigate } from '../../router';
import Markdown from '../content/Markdown';
import { Toc, ReadingProgress } from '../content/Toc';

export default function TheoryLessonPage({ trackId, lessonSlug, readLessonIds, onToggleRead, onStartLanguage }) {
  const { t, lang, pick } = useI18n();
  const track = getTrack(trackId);
  const { lesson, lessons } = track ? getLesson(trackId, lessonSlug, lang) : { lesson: null, lessons: [] };
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (lesson && track) document.title = `${lesson.title} · ${trackName(track, lang)} · Ông Bạn Chí Code`;
    setMenuOpen(false);
    // Trên điện thoại: cuộn chip ngôn ngữ đang chọn vào giữa thanh
    document.querySelector('[data-track-active="true"]')?.scrollIntoView({ inline: 'center', block: 'nearest' });
  }, [lesson, track]);

  if (!track || !lesson) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <p className="text-xl font-extrabold text-white">{t('theory.notFound')}</p>
        <a href={hrefFor('theory')} className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-sky-400 hover:text-sky-300">
          <ArrowLeft className="h-4 w-4" /> {t('theory.backAll')}
        </a>
      </div>
    );
  }

  const idx = lessons.findIndex((l) => l.slug === lesson.slug);
  const prev = lessons[idx - 1];
  const next = lessons[idx + 1];
  const isRead = readLessonIds.includes(lesson.id);
  const doneCount = lessons.filter((l) => readLessonIds.includes(l.id)).length;

  const switchTrack = (id) => {
    const target = findSameConcept(id, lesson.concept, lesson.order, lang);
    navigate('theory', id, target?.slug);
  };

  const LessonList = (
    <div>
      <div className="mb-4 rounded-2xl border border-slate-800 bg-surface p-4">
        <div className="flex items-center gap-3">
          <span className={`flex h-10 w-10 items-center justify-center rounded-xl border font-mono text-sm font-extrabold ${track.badgeColor}`}>
            {track.shortTag}
          </span>
          <div>
            <p className="text-sm font-extrabold text-white">{trackName(track, lang)}</p>
            <p className="text-[11px] text-slate-400">{t('theory.progressOf', { done: doneCount, total: lessons.length })}</p>
          </div>
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400 transition-all"
            style={{ width: `${lessons.length ? (doneCount / lessons.length) * 100 : 0}%` }}
          />
        </div>
      </div>
      <ol className="space-y-1">
        {lessons.map((l, i) => {
          const active = l.slug === lesson.slug;
          const read = readLessonIds.includes(l.id);
          const newChapter = l.chapter && l.chapter !== lessons[i - 1]?.chapter;
          return (
            <li key={l.id}>
              {newChapter && (
                <p className={`px-3 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500 ${i > 0 ? 'mt-4' : ''}`}>{l.chapter}</p>
              )}
              <a
                href={hrefFor('theory', track.id, l.slug)}
                aria-current={active ? 'page' : undefined}
                className={`flex items-start gap-2.5 rounded-xl px-3 py-2.5 text-xs font-semibold transition ${
                  active ? 'bg-sky-500/15 text-sky-300 ring-1 ring-sky-500/40' : 'text-slate-400 hover:bg-slate-800/60 hover:text-white'
                }`}
              >
                {read ? (
                  <CheckCircle2 className="mt-px h-4 w-4 shrink-0 text-emerald-400" />
                ) : (
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-slate-600 font-mono text-[9px]">{i + 1}</span>
                )}
                <span className="leading-snug">{l.title}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </div>
  );

  return (
    <div>
      <ReadingProgress />

      {/* Thanh chọn ngôn ngữ lập trình */}
      <div className="border-b border-slate-800/80 bg-surface/60">
        <div className="mx-auto flex max-w-7xl items-center gap-3 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8">
          <a href={hrefFor('theory')} className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-700 bg-canvas px-3 py-1.5 text-xs font-bold text-slate-300 transition hover:border-sky-500/50 hover:text-white">
            <GraduationCap className="h-3.5 w-3.5" />
            {t('nav.theory')}
          </a>
          <span className="h-5 w-px shrink-0 bg-slate-800" />
          <span className="shrink-0 text-[11px] font-semibold text-slate-500">
            {track.group === 'languages' ? t('theory.switchLang') : `${pick(THEORY_GROUPS.find((g) => g.id === track.group)?.label || '')}:`}
          </span>
          {tracksOfGroup(track.group).map((tr) => (
            <button
              key={tr.id}
              onClick={() => tr.id !== track.id && switchTrack(tr.id)}
              aria-pressed={tr.id === track.id}
              data-track-active={tr.id === track.id}
              className={`shrink-0 rounded-lg border px-2.5 py-1 font-mono text-xs font-bold transition ${
                tr.id === track.id ? tr.badgeColor : 'border-slate-800 text-slate-400 hover:border-slate-600 hover:text-white'
              }`}
            >
              {trackName(tr, lang)}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Nút mở danh sách bài trên điện thoại */}
        <button
          onClick={() => setMenuOpen((o) => !o)}
          className="mb-6 flex w-full items-center justify-between rounded-2xl border border-slate-800 bg-surface px-4 py-3 text-sm font-bold text-white lg:hidden"
        >
          <span className="flex items-center gap-2">
            <Menu className="h-4 w-4 text-sky-400" />
            {t('theory.lessonN', { n: idx + 1, total: lessons.length })}
          </span>
          {menuOpen ? <X className="h-4 w-4" /> : <span className="text-xs font-semibold text-sky-400">{t('theory.allLessons')}</span>}
        </button>
        {menuOpen && <div className="mb-6 lg:hidden">{LessonList}</div>}

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[250px_minmax(0,1fr)] xl:grid-cols-[250px_minmax(0,1fr)_220px]">
          <aside className="hidden lg:block">
            <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pb-4">{LessonList}</div>
          </aside>

          <article className="min-w-0 max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className={`rounded-lg border px-2.5 py-1 font-mono font-bold ${track.badgeColor}`}>
                {t('theory.lessonN', { n: idx + 1, total: lessons.length })}
              </span>
              <span className="flex items-center gap-1 text-slate-400">
                <Clock className="h-3.5 w-3.5 text-sky-400" />
                {t('theory.minutes', { n: lesson.minutes })}
              </span>
              {isRead && (
                <span className="flex items-center gap-1 font-semibold text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" /> {t('theory.understood')}
                </span>
              )}
            </div>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">{lesson.title}</h1>
            {lesson.summary && <p className="mt-3 text-base leading-relaxed text-slate-400 sm:text-lg">{lesson.summary}</p>}

            {lesson.fallback && (
              <p className="mt-6 flex items-start gap-2 rounded-xl border border-sky-500/30 bg-sky-500/10 px-4 py-3 text-xs leading-relaxed text-sky-200">
                <Info className="mt-0.5 h-4 w-4 shrink-0" />
                {t('content.fallback')}
              </p>
            )}

            <div className="mt-6 border-t border-slate-800 pt-2" lang={lesson.locale}>
              <Markdown blocks={lesson.blocks} />
            </div>

            {/* Đánh dấu đã hiểu + luyện tập */}
            <div className="mt-12 flex flex-col gap-4 rounded-2xl border border-slate-800 bg-gradient-to-r from-slate-900 via-surface to-sky-950/60 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-base font-extrabold text-white">{isRead ? t('theory.doneTitle') : t('theory.checkTitle')}</p>
                <p className="mt-1 text-xs text-slate-400">{t('theory.checkSub')}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => onToggleRead(lesson.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                    isRead
                      ? 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/30 hover:bg-emerald-500/25'
                      : 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-glow hover:brightness-110'
                  }`}
                >
                  {isRead ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
                  {isRead ? t('theory.understood') : t('theory.markRead')}
                </button>
                {track.practiceId && (
                  <button
                    onClick={() => onStartLanguage(track.practiceId)}
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-emerald-400"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    {t('theory.practice', { name: trackName(THEORY_TRACKS.find((x) => x.id === track.practiceId) || track, lang) })}
                  </button>
                )}
              </div>
            </div>

            {/* Bài trước / sau */}
            <nav className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2" aria-label={t('theory.lessonNav')}>
              {prev ? (
                <a href={hrefFor('theory', track.id, prev.slug)} className="group rounded-2xl border border-slate-800 bg-surface p-4 transition hover:border-sky-500/40">
                  <span className="flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                    <ArrowLeft className="h-3.5 w-3.5" /> {t('theory.prev')}
                  </span>
                  <span className="mt-1 block text-sm font-bold text-white group-hover:text-sky-300">{prev.title}</span>
                </a>
              ) : (
                <span />
              )}
              {next ? (
                <a href={hrefFor('theory', track.id, next.slug)} className="group rounded-2xl border border-slate-800 bg-surface p-4 text-right transition hover:border-sky-500/40">
                  <span className="flex items-center justify-end gap-1 text-[11px] font-semibold text-slate-500">
                    {t('theory.next')} <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                  <span className="mt-1 block text-sm font-bold text-white group-hover:text-sky-300">{next.title}</span>
                </a>
              ) : (
                <a href={hrefFor('theory')} className="group rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-right transition hover:border-emerald-400/60">
                  <span className="flex items-center justify-end gap-1 text-[11px] font-semibold text-emerald-300">
                    {t('theory.trackDone')} <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                  <span className="mt-1 block text-sm font-bold text-white">{t('theory.pickAnother')}</span>
                </a>
              )}
            </nav>
          </article>

          <aside className="hidden xl:block">
            <div className="sticky top-24">
              <Toc headings={lesson.headings} />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
