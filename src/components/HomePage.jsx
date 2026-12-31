import React from 'react';
import {
  ArrowRight,
  Code2,
  CheckCircle2,
  Sparkles,
  Play,
  ShieldCheck,
  Users,
  Trophy,
  BookOpen,
  Star,
  Zap,
  GraduationCap,
  Newspaper,
  Clock,
} from 'lucide-react';
import { getCourses } from '../data/courses';
import { LANGUAGES } from '../data/languages';
import { useI18n } from '../i18n';
import { locCourse, locLanguage } from '../i18n/data';
import { hrefFor } from '../router';
import { trackName, THEORY_TRACKS, THEORY_GROUPS, tracksOfGroup, getTrackLessons } from '../content/theory';
import { getAllPosts } from '../content/blog';
import { coverClass } from './blog/covers';
import Testimonials from './Testimonials';
import TrackHeader from './TrackHeader';
import { useCoursesVisible } from '../cms/coursesFlag';

export default function HomePage({
  layout,
  highlight,
  onSelectSection,
  user,
  onOpenAuth,
  onNavigate,
  onStartLanguage,
  onSelectCourse,
}) {
  const { t, lang, money, num, date, pick } = useI18n();
  const featuredCourses = getCourses().filter((c) => !c.hidden).slice(0, 3).map((c) => locCourse(c, lang));
  const showCourses = useCoursesVisible();
  const lessonTotal = THEORY_TRACKS.reduce((s, tr) => s + getTrackLessons(tr.id, lang).length, 0);
  const latestPosts = getAllPosts(lang).slice(0, 3);

  const handlePrimaryCTA = () => {
    if (user) {
      onNavigate('practice');
    } else {
      onOpenAuth();
    }
  };

  // Các khối của trang chủ — thứ tự và ẩn/hiện chỉnh trong Quản trị → Trang chủ
  const sections = {
    hero: (
      <>
      {/* HERO SECTION */}
      <section className="relative border-b border-slate-800/80 bg-grid-pattern">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-sky-500/15 blur-3xl" />
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          {/* Left copy */}
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1.5 text-xs font-semibold text-sky-300">
              <Sparkles className="h-3.5 w-3.5" />
              {t('home.badge')}
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {t('home.titleLead')}
              {/* Tên thương hiệu luôn nằm trọn ở dòng thứ hai */}
              <span className="block whitespace-nowrap bg-gradient-to-r pb-1 pt-[0.12em] from-sky-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
                Ông Bạn Chí Code
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {t('home.subtitle')}
            </p>

            {/* Dual CTA */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={handlePrimaryCTA}
                className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-glow transition hover:brightness-110 active:scale-[0.98]"
              >
                <Zap className="h-4 w-4" />
                {user ? t('home.ctaPractice') : t('cta.startFree')}
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href={hrefFor('theory')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-6 py-3.5 text-sm font-bold text-slate-200 transition hover:border-sky-500/50 hover:bg-slate-800 hover:text-white"
              >
                <GraduationCap className="h-4 w-4 text-sky-400" />
                {t('home.ctaTheory', { n: THEORY_TRACKS.length })}
              </a>
            </div>

            {/* Trust Stats */}
            <div className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-slate-800/90 pt-7">
              <div>
                <p className="text-2xl font-extrabold text-white">{t('home.statLearnersValue')}</p>
                <p className="text-xs font-medium text-slate-400">{t('home.statLearners')}</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-sky-400">{t('home.statExercisesValue')}</p>
                <p className="text-xs font-medium text-slate-400">{t('home.statExercises')}</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-emerald-400">{showCourses ? t('home.statRatingValue') : num(lessonTotal)}</p>
                <p className="text-xs font-medium text-slate-400">{showCourses ? t('home.statRating') : pick({ vi: 'Bài lý thuyết', en: 'Theory lessons' })}</p>
              </div>
            </div>
          </div>

          {/* Right: Interactive-look Code Terminal Card */}
          <div className="lg:col-span-5">
            <div className="keep-dark rounded-2xl border border-slate-800 bg-surface/95 p-1 shadow-2xl shadow-sky-950/50">
              <div className="flex items-center justify-between rounded-t-xl border-b border-slate-800 bg-slate-900/90 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 font-mono text-xs text-slate-400">
                    ong-ban-chi-code.js
                  </span>
                </div>
                <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-300">
                  3/3 Passed • 2ms
                </span>
              </div>

              <div className="p-5 font-mono text-xs leading-6 sm:text-[13px]">
                <pre className="overflow-x-auto text-slate-200">
                  <code>
                    <span className="text-sky-400">const</span> <span className="text-amber-300">ongBan</span> = {'{\n'}
                    {'  '}ten: <span className="text-emerald-300">"Ông Bạn Chí Code"</span>,{'\n'}
                    {'  '}day: [<span className="text-emerald-300">"Python"</span>, <span className="text-emerald-300">"JS"</span>, <span className="text-emerald-300">"Scratch"</span>, <span className="text-emerald-300">"AI"</span>],{'\n'}
                    {'  '}slogan: <span className="text-emerald-300">"{t('brand.tagline')}"</span>,{'\n'}
                    {'};\n\n'}
                    <span className="text-sky-400">function</span> <span className="text-amber-300">hocCung</span>(ban) {'{\n'}
                    {'  '}<span className="text-slate-500">{t('home.codeComment')}</span>
                    {'\n'}
                    {'  '}<span className="text-sky-400">return</span> <span className="text-emerald-300">{'`${ban} + ${ongBan.ten} = 🚀`'}</span>;
                    {'\n}\n\n'}
                    <span className="text-slate-500">{t('home.codeResult')}</span>
                    {'\n'}
                    <span className="text-emerald-400">✔</span> hocCung(<span className="text-emerald-300">"Bạn"</span>){' '}
                    <span className="text-slate-500">→</span> <span className="text-sky-300">"Bạn + Ông Bạn Chí Code = 🚀"</span>
                  </code>
                </pre>

                <div className="mt-5 flex items-center justify-between rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                    <div>
                      <p className="font-sans text-xs font-bold text-emerald-300">
                        {t('home.passedAll')}
                      </p>
                      <p className="font-sans text-[11px] text-emerald-200/70">
                        {t('home.passedSub')}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => onStartLanguage('javascript')}
                    className="inline-flex items-center gap-1 rounded-lg bg-emerald-500 px-3 py-1.5 font-sans text-xs font-bold text-slate-950 transition hover:bg-emerald-400"
                  >
                    <Play className="h-3 w-3 fill-current" />
                    {t('home.tryNow')}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      </>
    ),
    languages: (
      <>
      {/* CHỌN NGÔN NGỮ: gộp Lý thuyết + Luyện code vào một thẻ */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-sky-400">{t('home.langEyebrow')}</p>
          <h2 className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">{t('home.langTitle')}</h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">{t('home.theorySub')}</p>
        </div>

        {THEORY_GROUPS.map((group) => (
        <div key={group.id} className="mt-8">
          <h3 className="mb-3 flex items-center gap-3 text-sm font-extrabold uppercase tracking-wider text-slate-400">
            {pick(group.label)}
            <span className="h-px flex-1 bg-slate-800" />
          </h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {tracksOfGroup(group.id).map((track) => {
            const lessons = getTrackLessons(track.id, lang);
            const practice = LANGUAGES.find((l) => l.id === track.practiceId);
            return (
              <div key={track.id} className={`group rounded-2xl border border-slate-800 bg-surface p-5 transition duration-200 hover:-translate-y-1 ${track.glowColor}`}>
                <TrackHeader id={track.id} shortTag={track.shortTag} name={trackName(track, lang)} badgeColor={track.badgeColor} />
                <div className="mt-5 grid grid-cols-2 gap-2">
                  <a
                    href={hrefFor('theory', track.id)}
                    className={`${practice ? '' : 'col-span-2 '}flex items-center justify-center gap-1.5 rounded-xl border border-slate-800 bg-canvas px-3 py-2.5 text-xs font-bold text-slate-200 transition hover:border-violet-400/50 hover:text-white`}
                  >
                    <GraduationCap className="h-4 w-4 text-violet-300" />
                    {t('nav.theory')}
                    <span className="font-mono text-[10px] text-slate-500">{lessons.length}</span>
                  </a>
                  {practice && (
                    <button
                      onClick={() => onStartLanguage(practice.id)}
                      className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-800 bg-canvas px-3 py-2.5 text-xs font-bold text-slate-200 transition hover:border-emerald-400/50 hover:text-white"
                    >
                      <Code2 className="h-4 w-4 text-emerald-300" />
                      {t('nav.practiceShort')}
                      <span className="font-mono text-[10px] text-slate-500">{practice.exercises.length}</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        </div>
        ))}
      </section>

      </>
    ),
    why: (
      <>
      {/* VALUE PROPOSITION PILLARS */}
      <section className="border-y border-slate-800/80 bg-surface/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
              {t('home.whyTitle')}
            </h2>
            <p className="mt-3 text-sm text-slate-400 sm:text-base">
              {t('home.whySub')}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              { icon: Code2, title: t('home.why1Title'), desc: t('home.why1Desc') },
              { icon: Trophy, title: t('home.why2Title'), desc: t('home.why2Desc') },
              { icon: ShieldCheck, title: t('home.why3Title'), desc: t('home.why3Desc') },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-800 bg-canvas p-6 transition hover:border-sky-500/30"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      </>
    ),
    featured: !showCourses ? null : (
      <>
      {/* FEATURED COURSES PREVIEW */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-sky-400">
              {t('home.featuredEyebrow')}
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">
              {t('home.featuredTitle')}
            </h2>
          </div>
          <button
            onClick={() => onNavigate('courses')}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-400 hover:text-sky-300"
          >
            {t('home.featuredAll')}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {featuredCourses.map((course) => (
            <div
              key={course.id}
              onClick={() => onSelectCourse(course)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-800 bg-surface transition duration-200 hover:-translate-y-1 hover:border-sky-500/40"
            >
              <div className={`relative h-32 bg-gradient-to-br ${course.accent} p-5`}>
                <span className="inline-block rounded-lg bg-slate-950/60 px-2.5 py-1 text-xs font-bold text-white backdrop-blur">
                  {course.tag}
                </span>
                <p className="mt-4 font-mono text-xs font-semibold text-white/90">
                  {course.category} • {t('common.lessonsCount', { n: course.lessons })}
                </p>
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="text-base font-bold text-white group-hover:text-sky-300">
                    {course.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-400">
                    {course.shortDesc}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-slate-800 pt-4">
                  <div className="flex items-center gap-1 text-xs font-semibold text-amber-400">
                    <Star className="h-3.5 w-3.5 fill-amber-400" />
                    {course.rating}
                    <span className="ml-1 text-slate-500">({num(course.students)})</span>
                  </div>
                  <span className="text-sm font-extrabold text-sky-400">
                    {course.price === 0 ? t('common.free') : money(course.price)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      </>
    ),
    blog: (
      <>
      {/* LATEST BLOG POSTS */}
      {latestPosts.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-sky-400">{t('home.blogEyebrow')}</p>
              <h2 className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">{t('home.blogTitle')}</h2>
            </div>
            <a href={hrefFor('blog')} className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-400 hover:text-sky-300">
              {t('home.blogAll')}
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {latestPosts.map((post) => (
              <a
                key={post.slug}
                href={hrefFor('blog', post.slug)}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-surface transition duration-200 hover:-translate-y-1 hover:border-sky-500/40"
              >
                <div className={`relative h-28 p-5 ${coverClass(post.cover)}`}>
                  <Newspaper className="h-5 w-5 text-white/80" />
                  {post.tags[0] && (
                    <span className="absolute bottom-4 left-5 rounded-lg bg-slate-950/60 px-2.5 py-1 text-xs font-bold text-white backdrop-blur">
                      {post.tags[0]}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <h3 className="text-base font-bold leading-snug text-white group-hover:text-sky-300">{post.title}</h3>
                  <p className="mt-4 flex items-center gap-3 text-xs text-slate-500">
                    <span>{date(post.date)}</span>
                    <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{t('blog.readMinutes', { n: post.readMinutes })}</span>
                  </p>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      </>
    ),
    testimonials: <Testimonials />,
    cta: (
      <>
      {/* BOTTOM CTA BANNER */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-sky-500/30 bg-gradient-to-r from-slate-900 via-surface to-sky-950/70 p-8 sm:p-12">
          <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-sky-400">
                <Users className="h-4 w-4" />
                {t('home.bannerCoupon')}
              </div>
              <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
                {t('home.bannerTitle')}
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                {t('home.bannerSub')}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={handlePrimaryCTA}
                className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-6 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-sky-400"
              >
                {user ? t('home.openDashboard') : t('home.startFreeNow')}
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => onNavigate(showCourses ? 'courses' : 'roadmap')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-5 py-3.5 text-sm font-bold text-white hover:border-sky-500/40"
              >
                <BookOpen className="h-4 w-4 text-sky-400" />
                {showCourses ? t('home.viewCourses') : t('nav.roadmap')}
              </button>
            </div>
          </div>
        </div>
      </section>
      </>
    ),
  };

  return (
    <div className="relative overflow-hidden">
      {resolveHomeSections(layout).map((sec) => {
        if (!sec.visible) return null;
        if (!onSelectSection) return <React.Fragment key={sec.id}>{sections[sec.id]}</React.Fragment>;
        // Chế độ xem trước trong trình dựng trang: bấm vào khối để chọn, chặn chuyển trang
        return (
          <div
            key={sec.id}
            onClickCapture={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onSelectSection(sec.id);
            }}
            className={`relative cursor-pointer outline-offset-[-3px] transition ${highlight === sec.id ? 'outline outline-[3px] outline-sky-400' : 'hover:outline hover:outline-2 hover:outline-sky-400/40'}`}
          >
            {sections[sec.id] || (
              <div className="mx-auto max-w-7xl px-8 py-10 text-center text-sm text-slate-500">{sec.id === 'featured' ? 'Khóa học nổi bật: đang ẩn cùng phần Khóa học' : `(${sec.id})`}</div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export const HOME_SECTION_IDS = ['hero', 'languages', 'why', 'featured', 'blog', 'testimonials', 'cta'];

// Ghép cấu hình đã lưu với danh sách khối (khối mới thêm sau vẫn hiện)
export function resolveHomeSections(layout) {
  const saved = Array.isArray(layout) ? layout.filter((s) => HOME_SECTION_IDS.includes(s.id)) : [];
  const missing = HOME_SECTION_IDS.filter((id) => !saved.some((s) => s.id === id)).map((id) => ({ id, visible: true }));
  return [...saved, ...missing];
}
