import React, { useState } from 'react';
import {
  X,
  CheckCircle2,
  ChevronDown,
  ShoppingCart,
  Play,
  Clock,
  BookOpen,
  Star,
} from 'lucide-react';
import { useI18n } from '../i18n';
import { locCourse } from '../i18n/data';
import { getCourses } from '../data/courses';

export default function CourseDetailModal({
  course: courseProp,
  isOwned,
  inCart,
  onClose,
  onAddToCart,
  onLearn,
}) {
  const { t, lang, money, num } = useI18n();
  const [openModuleIdx, setOpenModuleIdx] = useState(0);

  if (!courseProp) return null;
  const rawCourse = getCourses().find((c) => c.id === courseProp.id) || courseProp;
  const course = locCourse(rawCourse, lang);
  const hasPreview = (rawCourse.syllabus || []).some((m) => (m.items || []).some((it) => it && typeof it === 'object' && it.preview));

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-slate-950/80 backdrop-blur-sm sm:items-center sm:p-4" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="animate-sheet-up relative flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl border border-slate-800 bg-surface shadow-2xl sm:max-h-[90vh] sm:rounded-3xl">
        {/* Header gradient */}
        <div className={`relative bg-gradient-to-br ${course.accent} p-6`}>
          <button
            onClick={onClose}
            aria-label={t('common.close')}
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl bg-slate-950/50 text-white hover:bg-slate-950/80"
          >
            <X className="h-4 w-4" />
          </button>
          <span className="rounded-lg bg-slate-950/60 px-2.5 py-1 text-xs font-bold text-white">
            {course.category} • {course.level}
          </span>
          <h2 className="mt-3 pr-10 text-xl font-extrabold text-white sm:text-2xl">
            {course.title}
          </h2>
          <div className="mt-3 flex flex-wrap gap-4 text-xs font-semibold text-white/90">
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" /> {course.duration}
            </span>
            <span className="flex items-center gap-1">
              <BookOpen className="h-3.5 w-3.5" /> {t('common.lessonsCount', { n: course.lessons })}
            </span>
            <span className="flex items-center gap-1">
              <Star className="h-3.5 w-3.5 fill-amber-300 text-amber-300" /> {course.rating} (
              {t('detail.students', { n: num(course.students) })})
            </span>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 space-y-6 overflow-y-auto overscroll-contain p-5 sm:p-6">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-sky-400">
              {t('detail.outcomes')}
            </h3>
            <ul className="mt-3 space-y-2">
              {course.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  {h}
                </li>
              ))}
            </ul>
          </div>

          {/* Syllabus Accordion */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-sky-400">
              {t('detail.syllabus')}
            </h3>
            <div className="mt-3 space-y-2.5">
              {course.syllabus.map((mod, idx) => {
                const open = openModuleIdx === idx;
                return (
                  <div
                    key={mod.module}
                    className="overflow-hidden rounded-xl border border-slate-800 bg-canvas"
                  >
                    <button
                      onClick={() => setOpenModuleIdx(open ? -1 : idx)}
                      className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-bold text-white"
                    >
                      <span>{mod.module}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-slate-400 transition-transform ${
                          open ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {open && (
                      <ul className="space-y-2 border-t border-slate-800/80 px-4 py-3 text-xs text-slate-300">
                        {mod.items.map((lesson, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <span className="font-mono text-sky-400">{String(i + 1).padStart(2, '0')}.</span>
                            <span className="flex-1">{typeof lesson === 'string' ? lesson : lesson.title}</span>
                            {typeof lesson === 'object' && lesson.duration && <span className="text-slate-500">{lesson.duration}</span>}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="flex items-center justify-between gap-3 border-t border-slate-800 bg-canvas px-5 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-4 sm:px-6 sm:pb-4">
          <div>
            {course.price === 0 ? (
              <span className="text-xl font-extrabold text-emerald-400">{t('common.free')}</span>
            ) : (
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-extrabold text-white">
                  {money(course.price)}
                </span>
                <span className="text-xs text-slate-500 line-through">
                  {money(course.originalPrice)}
                </span>
              </div>
            )}
          </div>

          {isOwned || course.price === 0 ? (
            <button
              onClick={() => onLearn(course.id)}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-emerald-400"
            >
              <Play className="h-4 w-4 fill-current" />
              {t('detail.start')}
            </button>
          ) : (
            <div className="flex flex-wrap items-center justify-end gap-2">
              {hasPreview && (
                <button
                  onClick={() => onLearn(course.id)}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-4 py-2.5 text-sm font-bold text-slate-200 hover:border-sky-500/50 hover:text-white"
                >
                  <Play className="h-4 w-4" />
                  {t('detail.preview')}
                </button>
              )}
          {inCart ? (
            <span className="inline-flex items-center gap-2 rounded-xl border border-sky-500/30 bg-sky-500/10 px-5 py-2.5 text-sm font-bold text-sky-300">
              <CheckCircle2 className="h-4 w-4" />
              {t('detail.inCart')}
            </span>
          ) : (
            <button
              onClick={() => {
                onAddToCart(course);
                onClose();
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-glow"
            >
              <ShoppingCart className="h-4 w-4" />
              {t('common.addToCart')}
            </button>
          )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
