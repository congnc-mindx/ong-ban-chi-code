import React, { useState, useMemo } from 'react';
import {
  Search,
  Star,
  Clock,
  BookOpen,
  ShoppingCart,
  CheckCircle2,
  Play,
  Sparkles,
} from 'lucide-react';
import { getCourses, COURSE_CATEGORIES } from '../data/courses';
import { useI18n } from '../i18n';
import { locCourse, locCategory } from '../i18n/data';

export default function CoursesPage({
  ownedCourseIds,
  cartIds,
  onAddToCart,
  onSelectCourse,
  onStartLanguage,
}) {
  const { t, lang, money } = useI18n();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Tất cả');
  const [priceFilter, setPriceFilter] = useState('all'); // all | free | pro

  const filtered = useMemo(() => {
    return getCourses().filter((raw) => {
      const course = { ...locCourse(raw, lang), category: raw.category };
      const shown = locCourse(raw, lang);
      const matchCat = category === 'Tất cả' || course.category === category;
      const matchPrice =
        priceFilter === 'all' ||
        (priceFilter === 'free' && course.price === 0) ||
        (priceFilter === 'pro' && course.price > 0);
      const q = search.trim().toLowerCase();
      const matchSearch =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.shortDesc.toLowerCase().includes(q) ||
        raw.title.toLowerCase().includes(q) ||
        shown.category.toLowerCase().includes(q);
      return matchCat && matchPrice && matchSearch;
    }).map((c) => locCourse(c, lang));
  }, [search, category, priceFilter, lang, getCourses().length]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header Banner */}
      <div className="rounded-3xl border border-slate-800 bg-gradient-to-br from-[#0F172A] to-slate-900 p-6 sm:p-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/15 px-3 py-1 text-xs font-bold text-sky-300">
              <Sparkles className="h-3.5 w-3.5" />
              {t('courses.badge')}
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {t('courses.title')}
            </h1>
            <p className="mt-2 text-sm text-slate-400 sm:text-base">
              {t('courses.couponPre')} <span className="rounded bg-sky-500/20 px-1.5 py-0.5 font-mono font-bold text-sky-300">CHICODE20</span> {t('courses.couponPost')}
            </p>
          </div>

          {/* Search input */}
          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('courses.search')}
              className="w-full rounded-xl border border-slate-700 bg-[#0B1120] py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-5">
          <div className="flex flex-wrap gap-2">
            {Array.from(new Set([...COURSE_CATEGORIES, ...getCourses().map((c) => c.category)])).map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  category === cat
                    ? 'bg-sky-500 text-slate-950'
                    : 'border border-slate-800 bg-[#0B1120] text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                {locCategory(cat, lang)}
              </button>
            ))}
          </div>

          <div className="flex rounded-xl border border-slate-800 bg-[#0B1120] p-1 text-xs font-semibold">
            {[
              { id: 'all', label: t('courses.all') },
              { id: 'free', label: t('common.free') },
              { id: 'pro', label: t('courses.pro') },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setPriceFilter(tab.id)}
                className={`rounded-lg px-3 py-1.5 transition ${
                  priceFilter === tab.id
                    ? 'bg-slate-800 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Course Grid */}
      {filtered.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-slate-800 bg-[#0F172A] py-16 text-center">
          <p className="text-base font-bold text-white">{t('courses.emptyTitle')}</p>
          <p className="mt-1 text-sm text-slate-400">
            {t('courses.emptySub')}
          </p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((course) => {
            const isOwned = ownedCourseIds.includes(course.id) || course.price === 0;
            const inCart = cartIds.includes(course.id);

            return (
              <div
                key={course.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-[#0F172A] transition duration-200 hover:-translate-y-1 hover:border-sky-500/40"
              >
                {/* Cover */}
                <div
                  onClick={() => onSelectCourse(course)}
                  className={`relative h-36 cursor-pointer bg-gradient-to-br ${course.accent} p-5`}
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-lg bg-slate-950/65 px-2.5 py-1 text-xs font-bold text-white backdrop-blur">
                      {course.tag}
                    </span>
                    <span className="rounded-lg bg-white/20 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
                      {course.level}
                    </span>
                  </div>
                  <p className="mt-6 font-mono text-xs font-bold text-white/95">
                    {course.category}
                  </p>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3
                      onClick={() => onSelectCourse(course)}
                      className="cursor-pointer text-base font-bold leading-snug text-white transition hover:text-sky-300"
                    >
                      {course.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-400">
                      {course.shortDesc}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-400">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-sky-400" />
                        {course.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <BookOpen className="h-3.5 w-3.5 text-sky-400" />
                        {t('common.lessonsShort', { n: course.lessons })}
                      </span>
                      <span className="flex items-center gap-1 font-semibold text-amber-400">
                        <Star className="h-3.5 w-3.5 fill-amber-400" />
                        {course.rating}
                      </span>
                    </div>
                  </div>

                  {/* Price & Actions */}
                  <div className="mt-5 border-t border-slate-800 pt-4">
                    <div className="flex items-baseline justify-between">
                      <div>
                        {course.price === 0 ? (
                          <span className="text-lg font-extrabold text-emerald-400">{t('common.free')}</span>
                        ) : (
                          <div className="flex items-baseline gap-2">
                            <span className="text-lg font-extrabold text-white">
                              {money(course.price)}
                            </span>
                            <span className="text-xs text-slate-500 line-through">
                              {money(course.originalPrice)}
                            </span>
                          </div>
                        )}
                      </div>
                      <button
                        onClick={() => onSelectCourse(course)}
                        className="text-xs font-semibold text-sky-400 hover:text-sky-300"
                      >
                        {t('courses.viewSyllabus')}
                      </button>
                    </div>

                    <div className="mt-3">
                      {isOwned ? (
                        <button
                          onClick={() => onStartLanguage(course.languageId)}
                          className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500/15 py-2.5 text-xs font-bold text-emerald-300 ring-1 ring-emerald-500/30 transition hover:bg-emerald-500/25"
                        >
                          <Play className="h-3.5 w-3.5 fill-current" />
                          {t('courses.startLearning')}
                        </button>
                      ) : inCart ? (
                        <button
                          disabled
                          className="flex w-full items-center justify-center gap-2 rounded-xl border border-sky-500/30 bg-sky-500/10 py-2.5 text-xs font-bold text-sky-300"
                        >
                          <CheckCircle2 className="h-4 w-4" />
                          {t('courses.inCart')}
                        </button>
                      ) : (
                        <button
                          onClick={() => onAddToCart(course)}
                          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 py-2.5 text-xs font-bold text-white transition hover:brightness-110"
                        >
                          <ShoppingCart className="h-3.5 w-3.5" />
                          {t('common.addToCart')}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
