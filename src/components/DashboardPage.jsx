import React from 'react';
import {
  Flame,
  Trophy,
  BookOpen,
  Code2,
  Award,
  Play,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { WEEKLY_ACTIVITY, HEATMAP_DATA, INITIAL_BADGES } from '../data/dashboard';
import { COURSES } from '../data/courses';
import { LANGUAGES } from '../data/languages';
import { useI18n } from '../i18n';
import { locCourse, locBadge, locDay } from '../i18n/data';
import { THEORY_TRACKS, getTrackLessons } from '../content/theory';
import { hrefFor } from '../router';

export default function DashboardPage({
  user,
  xp,
  streak,
  solvedIds,
  ownedCourseIds,
  readLessonIds = [],
  onOpenAuth,
  onStartLanguage,
  onNavigate,
}) {
  const { t, lang } = useI18n();
  const level = Math.floor(xp / 250) + 1;
  const xpIntoLevel = xp % 250;
  const levelProgress = Math.round((xpIntoLevel / 250) * 100);

  const ownedCourses = COURSES.filter(
    (c) => c.price === 0 || ownedCourseIds.includes(c.id)
  ).map((c) => locCourse(c, lang));
  const ownedProCount = COURSES.filter(
    (c) => c.price > 0 && ownedCourseIds.includes(c.id)
  ).length;

  const maxMinutes = Math.max(...WEEKLY_ACTIVITY.map((d) => d.minutes));

  const heatColor = (val) => {
    if (val === 0) return 'bg-slate-800/80';
    if (val === 1) return 'bg-sky-900/90';
    if (val === 2) return 'bg-sky-700';
    if (val === 3) return 'bg-sky-500';
    return 'bg-emerald-400';
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Profile Banner */}
      <div className="flex flex-col justify-between gap-6 rounded-3xl border border-slate-800 bg-gradient-to-br from-[#0F172A] to-sky-950/30 p-6 sm:flex-row sm:items-center sm:p-8">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-blue-600 text-2xl font-extrabold text-white shadow-glow">
            {user ? user.name.charAt(0).toUpperCase() : 'B'}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-extrabold text-white">
                {user ? t('dash.hello', { name: user.name }) : t('dash.guestTitle')}
              </h1>
              <span className="rounded-lg bg-sky-500/20 px-2.5 py-0.5 text-xs font-bold text-sky-300">
                Level {level}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-400 sm:text-sm">
              {user
                ? t('dash.userSub')
                : t('dash.guestSub')}
            </p>
            <div className="mt-3 flex items-center gap-3">
              <div className="h-2 w-48 overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400"
                  style={{ width: `${levelProgress}%` }}
                />
              </div>
              <span className="text-xs font-semibold text-slate-400">
                {t('dash.toNextLevel', { cur: xpIntoLevel, next: level + 1 })}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {!user && (
            <button
              onClick={onOpenAuth}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-2.5 text-xs font-bold text-white shadow-glow"
            >
              <Sparkles className="h-4 w-4" />
              {t('cta.startFree')}
            </button>
          )}
          <button
            onClick={() => onNavigate('practice')}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-2.5 text-xs font-bold text-white hover:border-sky-500/50"
          >
            <Code2 className="h-4 w-4 text-sky-400" />
            {t('dash.keepPracticing')}
          </button>
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          {
            label: t('dash.kpiStreak'),
            value: t('dash.days', { n: streak }),
            sub: t('dash.kpiStreakSub'),
            icon: Flame,
            color: 'text-amber-400 bg-amber-400/15',
          },
          {
            label: t('dash.kpiXp'),
            value: `${xp} XP`,
            sub: t('dash.kpiXpSub', { level }),
            icon: Trophy,
            color: 'text-sky-400 bg-sky-400/15',
          },
          {
            label: t('dash.kpiSolved'),
            value: t('dash.exercises', { n: solvedIds.length }),
            sub: t('dash.kpiSolvedSub', { n: readLessonIds.length }),
            icon: Code2,
            color: 'text-emerald-400 bg-emerald-400/15',
          },
          {
            label: t('dash.kpiCourses'),
            value: t('dash.courses', { n: ownedCourses.length }),
            sub: t('dash.kpiCoursesSub', { n: ownedProCount }),
            icon: BookOpen,
            color: 'text-violet-400 bg-violet-400/15',
          },
        ].map(({ label, value, sub, icon: Icon, color }) => (
          <div
            key={label}
            className="rounded-2xl border border-slate-800 bg-[#0F172A] p-5"
          >
            <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${color}`}>
              <Icon className="h-5 w-5" />
            </div>
            <p className="mt-3 text-xs font-medium text-slate-400">{label}</p>
            <p className="mt-1 text-2xl font-extrabold text-white">{value}</p>
            <p className="mt-1 text-[11px] text-slate-500">{sub}</p>
          </div>
        ))}
      </div>

      {/* Charts Row: 7-Day Activity + 12-Week Heatmap */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* 7-day bar chart */}
        <div className="rounded-2xl border border-slate-800 bg-[#0F172A] p-6 lg:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white">{t('dash.weekTitle')}</h2>
            <span className="text-xs font-semibold text-sky-400">{t('dash.weekTotal')}</span>
          </div>
          <div className="mt-6 flex h-44 items-end justify-between gap-3">
            {WEEKLY_ACTIVITY.map((item) => {
              const heightPct = Math.round((item.minutes / maxMinutes) * 100);
              return (
                <div key={item.day} className="flex flex-1 flex-col items-center gap-2">
                  <span className="text-[11px] font-semibold text-slate-400">
                    {item.minutes}{t('dash.minShort')}
                  </span>
                  <div className="flex h-32 w-full items-end rounded-lg bg-slate-900 p-1">
                    <div
                      className="w-full rounded-md bg-gradient-to-t from-sky-600 to-cyan-400 transition-all"
                      style={{ height: `${heightPct}%` }}
                    />
                  </div>
                  <span className="text-xs font-bold text-slate-300">{locDay(item.day, lang)}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* 12-week heatmap */}
        <div className="rounded-2xl border border-slate-800 bg-[#0F172A] p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-white">{t('dash.heatTitle')}</h2>
              <p className="text-xs text-slate-400">
                {t('dash.heatSub')}
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
              <span>{t('dash.less')}</span>
              {[0, 1, 2, 3, 4].map((lvl) => (
                <span key={lvl} className={`h-3 w-3 rounded-[3px] ${heatColor(lvl)}`} />
              ))}
              <span>{t('dash.more')}</span>
            </div>
          </div>

          <div className="mt-6 grid grid-flow-col grid-rows-7 gap-1.5 overflow-x-auto pb-2">
            {HEATMAP_DATA.map((val, idx) => (
              <div
                key={idx}
                title={t('dash.heatCell', { day: idx + 1, val })}
                className={`h-4 w-4 rounded-[4px] transition hover:ring-2 hover:ring-sky-300 ${heatColor(
                  val
                )}`}
              />
            ))}
          </div>

          {/* Language mini progress */}
          <div className="mt-6 border-t border-slate-800 pt-4">
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
              {t('dash.langProgress')}
            </p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
              {LANGUAGES.map((lang) => {
                const done = lang.exercises.filter((e) => solvedIds.includes(e.id)).length;
                return (
                  <button
                    key={lang.id}
                    onClick={() => onStartLanguage(lang.id)}
                    className="rounded-xl border border-slate-800 bg-[#0B1120] p-2.5 text-left transition hover:border-sky-500/40"
                  >
                    <p className="text-xs font-bold text-white">{lang.name}</p>
                    <p className="mt-1 font-mono text-[11px] text-sky-400">
                      {done}/{lang.exercises.length}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Theory reading progress */}
      <div className="mt-6 rounded-2xl border border-slate-800 bg-[#0F172A] p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-white">{t('dash.theoryTitle')}</h2>
          <a href={hrefFor('theory')} className="inline-flex items-center gap-1 text-xs font-bold text-sky-400 hover:text-sky-300">
            {t('dash.theoryOpen')} <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {THEORY_TRACKS.map((track) => {
            const lessons = getTrackLessons(track.id, lang);
            const done = lessons.filter((l) => readLessonIds.includes(l.id)).length;
            const pct = lessons.length ? Math.round((done / lessons.length) * 100) : 0;
            return (
              <a key={track.id} href={hrefFor('theory', track.id)} className="rounded-xl border border-slate-800 bg-[#0B1120] p-3 transition hover:border-sky-500/40">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold text-white">{track.name}</p>
                  <span className="font-mono text-[11px] text-sky-400">{done}/{lessons.length}</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-800">
                  <div className="h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400" style={{ width: `${pct}%` }} />
                </div>
              </a>
            );
          })}
        </div>
      </div>

      {/* Owned Courses + Badges */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Owned Courses */}
        <div className="rounded-2xl border border-slate-800 bg-[#0F172A] p-6 lg:col-span-8">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white">{t('dash.yourCourses')}</h2>
            <button
              onClick={() => onNavigate('courses')}
              className="inline-flex items-center gap-1 text-xs font-bold text-sky-400 hover:text-sky-300"
            >
              {t('dash.exploreMore')} <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-4 space-y-3">
            {ownedCourses.map((course) => (
              <div
                key={course.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-slate-800 bg-[#0B1120] p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <span className="text-[11px] font-bold text-sky-400">{course.category}</span>
                  <h3 className="mt-0.5 text-sm font-bold text-white">{course.title}</h3>
                  <p className="mt-1 text-xs text-slate-400">
                    {t('common.lessonsCount', { n: course.lessons })} • {course.duration}
                  </p>
                </div>
                <button
                  onClick={() => onStartLanguage(course.languageId)}
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-sky-500/15 px-4 py-2 text-xs font-bold text-sky-300 ring-1 ring-sky-500/30 hover:bg-sky-500/25"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  {t('dash.continue')}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Badges */}
        <div className="rounded-2xl border border-slate-800 bg-[#0F172A] p-6 lg:col-span-4">
          <h2 className="text-base font-bold text-white">{t('dash.badges')}</h2>
          <div className="mt-4 space-y-3">
            {INITIAL_BADGES.map((b) => locBadge(b, lang)).map((badge) => {
              const unlocked = badge.unlockedBy(solvedIds.length, ownedProCount);
              return (
                <div
                  key={badge.id}
                  className={`flex items-center gap-3 rounded-xl border p-3 ${
                    unlocked
                      ? 'border-emerald-500/30 bg-emerald-500/10'
                      : 'border-slate-800 bg-[#0B1120] opacity-55'
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      unlocked
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-slate-800 text-slate-500'
                    }`}
                  >
                    <Award className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">{badge.name}</p>
                    <p className="text-[11px] text-slate-400">{badge.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
