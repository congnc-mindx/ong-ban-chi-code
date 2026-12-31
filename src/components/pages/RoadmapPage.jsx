import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, GraduationCap, Code2, BookOpen, SquareTerminal, Clock, Route } from 'lucide-react';
import { useI18n } from '../../i18n';
import { hrefFor } from '../../router';
import { ROADMAPS as ALL_ROADMAPS } from '../../data/roadmaps';
import { useCoursesVisible } from '../../cms/coursesFlag';
import { getTrackLessons, getTrack, trackName } from '../../content/theory';
import { LANGUAGES } from '../../data/languages';
import { getCourses } from '../../data/courses';
import { locCourse } from '../../i18n/data';

// =============================================================
//  LỘ TRÌNH HỌC  #/lo-trinh  ·  #/lo-trinh/{id}
//  Ghép lý thuyết + luyện code + khóa học thành từng con đường theo mục tiêu,
//  tự đánh dấu bước đã xong từ tiến độ của người học.
// =============================================================

const TXT = {
  vi: {
    title: 'Lộ trình học',
    sub: 'Không biết bắt đầu từ đâu? Chọn mục tiêu — Ông Bạn xếp sẵn thứ tự học từng bước, bước nào xong sẽ tự tích xanh.',
    weeks: '~{n} tuần',
    steps: '{n} bước',
    open: 'Xem lộ trình',
    back: 'Tất cả lộ trình',
    progress: 'Đã xong {d}/{n} bước',
    theory: 'Lý thuyết',
    practice: 'Luyện code',
    course: 'Khóa học',
    playground: 'Thực hành tự do',
    lessons: '{d}/{n} bài',
    exercises: '{d}/{n} bài tập',
    go: 'Học ngay',
    owned: 'Đã có',
    free: 'Miễn phí',
    tip: 'Mẹo: mỗi ngày học 20–30 phút đều đặn tốt hơn học dồn 3 tiếng một lần. Giữ chuỗi 🔥 trên bảng xếp hạng nhé!',
  },
  en: {
    title: 'Learning paths',
    sub: "Not sure where to start? Pick a goal — the steps are laid out in order and tick themselves off as you finish.",
    weeks: '~{n} weeks',
    steps: '{n} steps',
    open: 'View path',
    back: 'All paths',
    progress: '{d}/{n} steps done',
    theory: 'Theory',
    practice: 'Practice',
    course: 'Course',
    playground: 'Free practice',
    lessons: '{d}/{n} lessons',
    exercises: '{d}/{n} exercises',
    go: 'Start',
    owned: 'Owned',
    free: 'Free',
    tip: 'Tip: 20–30 minutes every day beats a 3-hour cram. Keep your 🔥 streak on the leaderboard!',
  },
};

const ICON = { theory: GraduationCap, practice: Code2, course: BookOpen, playground: SquareTerminal };
const TONE = {
  theory: 'bg-violet-500/15 text-violet-300',
  practice: 'bg-emerald-500/15 text-emerald-300',
  course: 'bg-sky-500/15 text-sky-300',
  playground: 'bg-cyan-500/15 text-cyan-300',
};

function stepInfo(step, { lang, progress, ownedCourseIds }) {
  const read = progress?.readLessonIds || [];
  const solved = progress?.solvedIds || [];
  if (step.type === 'theory') {
    const lessons = getTrackLessons(step.track, lang);
    const d = lessons.filter((l) => read.includes(l.id)).length;
    return { href: hrefFor('theory', step.track), d, n: lessons.length, done: lessons.length > 0 && d === lessons.length, sub: getTrack(step.track) ? trackName(getTrack(step.track), lang) : '' };
  }
  if (step.type === 'practice') {
    const ex = (LANGUAGES.find((l) => l.id === step.language)?.exercises || []).filter((e) => !step.level || e.level === step.level);
    const d = ex.filter((e) => solved.includes(e.id)).length;
    return { href: hrefFor('practice', step.language), d, n: ex.length, done: ex.length > 0 && d === ex.length };
  }
  if (step.type === 'course') {
    const c = getCourses().find((x) => x.id === step.courseId);
    const has = !!c && (c.price === 0 || ownedCourseIds.includes(c.id));
    return { href: hrefFor('learn', step.courseId), course: c ? locCourse(c, lang) : null, has, done: false };
  }
  return { href: hrefFor('playground', step.lang), done: false };
}

export default function RoadmapPage({ params = [], progress, ownedCourseIds = [] }) {
  const { lang, pick, money } = useI18n();
  const dict = TXT[lang] || TXT.vi;
  const T = (k, v) => dict[k].replace(/\{(\w+)\}/g, (_, x) => v?.[x] ?? '');
  const ctx = { lang, progress, ownedCourseIds };
  const showCourses = useCoursesVisible();
  const ROADMAPS = showCourses ? ALL_ROADMAPS : ALL_ROADMAPS.map((r) => ({ ...r, steps: r.steps.filter((s) => s.type !== 'course') }));
  const road = ROADMAPS.find((r) => r.id === params[0]);

  const doneOf = (r) => r.steps.filter((s) => stepInfo(s, ctx).done).length;
  const countable = (r) => r.steps.filter((s) => s.type === 'theory' || s.type === 'practice').length;

  if (!road)
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-400">
            <Route className="h-6 w-6" />
          </span>
          <h1 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">{T('title')}</h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-400 sm:text-base">{T('sub')}</p>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {ROADMAPS.map((r) => {
            const d = doneOf(r);
            const n = countable(r);
            return (
              <a key={r.id} href={hrefFor('roadmap', r.id)} className="group flex flex-col overflow-hidden rounded-3xl border border-slate-800 bg-surface transition hover:-translate-y-1 hover:border-sky-500/40">
                <div className={`flex items-center gap-4 bg-gradient-to-br p-6 ${r.accent}`}>
                  <span className="text-4xl">{r.icon}</span>
                  <div>
                    <h2 className="text-xl font-extrabold text-white">{pick(r.title)}</h2>
                    <p className="text-xs font-semibold text-white/85">
                      {pick(r.age)} · {T('weeks', { n: r.weeks })} · {T('steps', { n: r.steps.length })}
                    </p>
                  </div>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <p className="text-sm leading-relaxed text-slate-300">{pick(r.goal)}</p>
                  <div className="mt-5">
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
                      <span>{T('progress', { d, n })}</span>
                      <span className="inline-flex items-center gap-1 font-bold text-sky-400">
                        {T('open')} <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-800">
                      <div className="h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400" style={{ width: `${n ? (d / n) * 100 : 0}%` }} />
                    </div>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    );

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <a href={hrefFor('roadmap')} className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-400 hover:text-white">
        <ArrowLeft className="h-4 w-4" /> {T('back')}
      </a>
      <div className={`mt-4 flex flex-wrap items-center gap-5 rounded-3xl bg-gradient-to-br p-6 sm:p-8 ${road.accent}`}>
        <span className="text-5xl">{road.icon}</span>
        <div className="min-w-0 flex-1">
          <h1 className="text-2xl font-extrabold text-white sm:text-3xl">{pick(road.title)}</h1>
          <p className="mt-1 max-w-2xl text-sm text-white/90">{pick(road.goal)}</p>
          <p className="mt-3 flex flex-wrap gap-3 text-xs font-bold text-white/85">
            <span>{pick(road.age)}</span>
            <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {T('weeks', { n: road.weeks })}</span>
            <span>{T('progress', { d: doneOf(road), n: countable(road) })}</span>
          </p>
        </div>
      </div>

      <ol className="relative mt-10 space-y-5 border-l-2 border-slate-800 pl-8 sm:pl-10">
        {road.steps.map((s, i) => {
          const info = stepInfo(s, ctx);
          const Icon = ICON[s.type];
          return (
            <li key={i} className="relative">
              <span
                className={`absolute -left-[45px] top-5 flex h-8 w-8 items-center justify-center rounded-full border-4 border-canvas text-xs font-black sm:-left-[53px] ${
                  info.done ? 'bg-emerald-500 text-white' : 'bg-elevated text-slate-300'
                }`}
              >
                {info.done ? <CheckCircle2 className="h-4 w-4" /> : i + 1}
              </span>
              <a href={info.href} className={`group flex flex-wrap items-center gap-4 rounded-2xl border bg-surface p-4 transition hover:border-sky-500/40 sm:p-5 ${info.done ? 'border-emerald-500/30' : 'border-slate-800'}`}>
                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${TONE[s.type]}`}>
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">{T(s.type)}</span>
                  <span className="block text-base font-bold text-white group-hover:text-sky-300">{pick(s.title)}</span>
                  {s.note && <span className="mt-0.5 block text-xs text-slate-400">{pick(s.note)}</span>}
                  {s.type === 'course' && info.course && <span className="mt-0.5 block truncate text-xs text-slate-400">{info.course.title}</span>}
                </span>
                <span className="shrink-0 text-right text-xs font-bold">
                  {s.type === 'theory' && <span className={info.done ? 'text-emerald-400' : 'text-slate-400'}>{T('lessons', { d: info.d, n: info.n })}</span>}
                  {s.type === 'practice' && <span className={info.done ? 'text-emerald-400' : 'text-slate-400'}>{T('exercises', { d: info.d, n: info.n })}</span>}
                  {s.type === 'course' && info.course && (
                    <span className={info.has ? 'text-emerald-400' : 'text-sky-300'}>{info.course.price === 0 ? T('free') : info.has ? T('owned') : money(info.course.price)}</span>
                  )}
                  <span className="mt-1 flex items-center justify-end gap-1 text-sky-400">
                    {T('go')} <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                  </span>
                </span>
              </a>
            </li>
          );
        })}
      </ol>
      <p className="mt-10 rounded-2xl border border-slate-800 bg-surface p-4 text-sm text-slate-400">💡 {T('tip')}</p>
    </div>
  );
}
