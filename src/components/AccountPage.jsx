import React, { useState } from 'react';
import ActivityHeatmap from './ActivityHeatmap';
import {
  Flame,
  Trophy,
  BookOpen,
  Code2,
  Award,
  Play,
  ArrowRight,
  Sparkles,
  Mail,
  CalendarDays,
  LayoutGrid,
  BarChart3,
  GraduationCap,
  LogOut,
  Lock,
  Loader2,
  Cloud,
  Pencil,
  Clock,
  CheckCircle2,
  Receipt,
  Trash2,
} from 'lucide-react';
import { INITIAL_BADGES } from '../data/dashboard';
import { dayKey } from '../store/useLearner';
import { getCourses } from '../data/courses';
import { useCoursesVisible } from '../cms/coursesFlag';
import { LANGUAGES } from '../data/languages';
import { useI18n } from '../i18n';
import { locCourse, locBadge, locLanguage } from '../i18n/data';
import { trackName, THEORY_TRACKS, getTrackLessons } from '../content/theory';
import CoursesHidden from './CoursesHidden';
import { hrefFor } from '../router';
import { authErrorKey } from '../firebase';

// =============================================================
//  TRANG TÀI KHOẢN (kiểu hồ sơ GitHub)
//  Cột trái: thông tin người học. Cột phải: các tab
//    #/tai-khoan            Tổng quan
//    #/tai-khoan/tien-do    Tiến độ học tập
//    #/tai-khoan/khoa-hoc   Khóa học của tôi
//    #/tai-khoan/huy-hieu   Huy hiệu
//  Chưa đăng nhập: chỉ hiện thẻ mời đăng nhập, không có chế độ khách.
// =============================================================

const TABS = [
  { id: '', key: 'acc.tabOverview', icon: LayoutGrid },
  { id: 'tien-do', key: 'acc.tabProgress', icon: BarChart3 },
  { id: 'khoa-hoc', key: 'acc.tabCourses', icon: BookOpen },
  { id: 'huy-hieu', key: 'acc.tabBadges', icon: Award },
];


function Card({ title, action, children, className = '' }) {
  return (
    <section className={`rounded-2xl border border-slate-800 bg-surface p-5 sm:p-6 ${className}`}>
      {(title || action) && (
        <div className="mb-4 flex items-center justify-between gap-3">
          {title && <h2 className="text-base font-bold text-white">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

function SignInPrompt({ onOpenAuth }) {
  const { t } = useI18n();
  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <div className="relative mx-auto w-fit">
        <img src={`${import.meta.env.BASE_URL}avatar.png`} alt="Ông Bạn Chí Code" className="h-24 w-24 rounded-3xl border border-slate-700 shadow-glow" />
        <span className="absolute -bottom-2 -right-2 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700 bg-surface text-sky-400">
          <Lock className="h-4 w-4" />
        </span>
      </div>
      <h1 className="mt-5 text-2xl font-extrabold text-white">{t('acc.signInTitle')}</h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-400">{t('acc.signInSub')}</p>
      <button
        onClick={onOpenAuth}
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3 text-sm font-bold text-white shadow-glow transition hover:brightness-110"
      >
        <Sparkles className="h-4 w-4" />
        {t('cta.startFree')}
      </button>
    </div>
  );
}

// Vùng nguy hiểm: xóa vĩnh viễn tài khoản. Phải gõ đúng username (hoặc XOA) để xác nhận.
function DeleteAccount({ user, onDelete }) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [confirmText, setConfirmText] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const word = user.username || 'XOA';
  if (!onDelete) return null;
  const run = async () => {
    setBusy(true);
    setErr('');
    try {
      await onDelete();
    } catch (e) {
      setErr(e?.code === 'auth/requires-recent-login' ? t('acc.deleteRelogin') : t('acc.deleteError'));
      setBusy(false);
    }
  };
  return (
    <div className="mt-4 rounded-xl border border-rose-500/30 bg-rose-500/5 p-3">
      {!open ? (
        <button type="button" onClick={() => setOpen(true)} className="flex items-center gap-1.5 text-xs font-bold text-rose-400 hover:text-rose-300">
          <Trash2 className="h-3.5 w-3.5" /> {t('acc.deleteTitle')}
        </button>
      ) : (
        <div className="space-y-2.5">
          <p className="text-xs font-bold text-rose-300">{t('acc.deleteTitle')}</p>
          <p className="text-[11px] leading-relaxed text-slate-400">{t('acc.deleteWarn')}</p>
          <label className="block text-[11px] text-slate-400">
            {t('acc.deleteType', { word })}
            <input
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value)}
              autoComplete="off"
              className="mt-1 w-full rounded-lg border border-slate-700 bg-canvas px-3 py-1.5 font-mono text-sm text-white focus:border-rose-500 focus:outline-none"
            />
          </label>
          {err && <p role="alert" className="text-[11px] text-rose-300">{err}</p>}
          <div className="flex gap-2">
            <button
              type="button"
              disabled={busy || confirmText.trim() !== word}
              onClick={run}
              className="inline-flex items-center gap-1.5 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-700 disabled:opacity-40"
            >
              {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Trash2 className="h-3.5 w-3.5" />}
              {t('acc.deleteConfirm')}
            </button>
            <button type="button" onClick={() => { setOpen(false); setConfirmText(''); setErr(''); }} className="rounded-lg px-3 py-1.5 text-xs font-bold text-slate-400 hover:text-white">
              {t('acc.cancel')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AccountPage({
  tab = '',
  user,
  authReady = true,
  progress = {},
  syncState,
  orders = [],
  onSaveProfile,
  onDeleteAccount,
  xp,
  streak,
  solvedIds,
  ownedCourseIds,
  readLessonIds = [],
  onOpenAuth,
  onStartLanguage,
  onLogout,
}) {
  const { t, lang, date, money } = useI18n();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ displayName: '', bio: '', username: '', email: '' });
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');
  const [notice, setNotice] = useState('');
  if (!authReady)
    return (
      <div className="flex items-center justify-center gap-2 py-32 text-sm text-slate-400">
        <Loader2 className="h-4 w-4 animate-spin" /> {t('acc.loading')}
      </div>
    );
  if (!user) return <SignInPrompt onOpenAuth={onOpenAuth} />;
  const activity = progress.activity || {};
  const last7 = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - 6 + i);
    return { key: dayKey(d), date: d, count: activity[dayKey(d)] || 0 };
  });
  const weekTotal = last7.reduce((s, d) => s + d.count, 0);

  const activeTab = TABS.some((x) => x.id === tab) ? tab : '';
  const level = Math.floor(xp / 250) + 1;
  const xpIntoLevel = xp % 250;
  const levelProgress = Math.round((xpIntoLevel / 250) * 100);
  const handle = user.username || (user.email || '').split('@')[0] || user.name;

  // Phần Khóa học đang ẩn: chỉ người đã mua / đã đặt đơn còn thấy khóa của mình
  const showCourses = useCoursesVisible();
  const ownedCourses = getCourses().filter((c) => (showCourses && c.price === 0) || ownedCourseIds.includes(c.id)).map((c) => locCourse(c, lang));
  const ownedProCount = getCourses().filter((c) => c.price > 0 && ownedCourseIds.includes(c.id)).length;
  const hasCourseArea = showCourses || ownedCourses.length > 0 || orders.length > 0;
  const badges = INITIAL_BADGES.filter((b) => hasCourseArea || b.id !== 'pro-learner').map((b) => ({
    ...locBadge(b, lang),
    unlocked: b.unlockedBy({ solved: solvedIds.length, pro: ownedProCount, streak, read: readLessonIds.length }),
  }));
  const unlockedCount = badges.filter((b) => b.unlocked).length;
  const maxCount = Math.max(1, ...last7.map((d) => d.count));

  const counts = { '': null, 'tien-do': null, 'khoa-hoc': ownedCourses.length, 'huy-hieu': unlockedCount };

  // ---------- Khối dùng lại ----------
  const kpis = (
    <div className={`grid gap-3 sm:gap-4 ${hasCourseArea ? 'grid-cols-2 lg:grid-cols-4' : 'grid-cols-1 sm:grid-cols-3'}`}>
      {[
        { label: t('dash.kpiStreak'), value: t('dash.days', { n: streak }), sub: t('dash.kpiStreakSub'), icon: Flame, color: 'text-amber-400 bg-amber-400/15' },
        { label: t('dash.kpiXp'), value: `${xp} XP`, sub: t('dash.kpiXpSub', { level }), icon: Trophy, color: 'text-sky-400 bg-sky-400/15' },
        { label: t('dash.kpiSolved'), value: t('dash.exercises', { n: solvedIds.length }), sub: t('dash.kpiSolvedSub', { n: readLessonIds.length }), icon: Code2, color: 'text-emerald-400 bg-emerald-400/15' },
        { label: t('dash.kpiCourses'), value: t('dash.courses', { n: ownedCourses.length }), sub: t('dash.kpiCoursesSub', { n: ownedProCount }), icon: BookOpen, color: 'text-violet-400 bg-violet-400/15', course: true },
      ].filter((k) => hasCourseArea || !k.course).map(({ label, value, sub, icon: Icon, color }) => (
        <div key={label} className="rounded-2xl border border-slate-800 bg-surface p-4 sm:p-5">
          <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${color}`}>
            <Icon className="h-5 w-5" />
          </div>
          <p className="mt-3 text-xs font-medium text-slate-400">{label}</p>
          <p className="mt-1 text-xl font-extrabold text-white sm:text-2xl">{value}</p>
          <p className="mt-1 text-[11px] text-slate-500">{sub}</p>
        </div>
      ))}
    </div>
  );

  const heatmap = <ActivityHeatmap activity={activity} streak={streak} />;

  const weekly = (
    <Card title={t('acc.weekTitle')} action={<span className="text-xs font-semibold text-sky-400">{t('acc.weekTotal', { n: weekTotal })}</span>}>
      <div className="flex h-44 items-end justify-between gap-2 sm:gap-3">
        {last7.map((item) => (
          <div key={item.key} className="flex flex-1 flex-col items-center gap-2">
            <span className="text-[11px] font-semibold text-slate-400">{item.count}</span>
            <div className="flex h-32 w-full items-end rounded-lg bg-slate-900 p-1">
              <div
                className="w-full rounded-md bg-gradient-to-t from-sky-600 to-cyan-400 transition-all"
                style={{ height: `${Math.round((item.count / maxCount) * 100)}%`, minHeight: item.count ? 6 : 0 }}
              />
            </div>
            <span className="text-[11px] font-bold text-slate-300 sm:text-xs">
              {item.date.toLocaleDateString(lang === 'vi' ? 'vi-VN' : 'en-US', { weekday: 'short' })}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );

  const practiceProgress = (
    <Card title={t('dash.langProgress')} action={<a href={hrefFor('practice')} className="inline-flex items-center gap-1 text-xs font-bold text-sky-400 hover:text-sky-300">{t('nav.practice')} <ArrowRight className="h-3.5 w-3.5" /></a>}>
      <div className="space-y-3">
        {LANGUAGES.map((l) => locLanguage(l, lang)).map((l) => {
          const done = l.exercises.filter((e) => solvedIds.includes(e.id)).length;
          const pct = Math.round((done / l.exercises.length) * 100);
          return (
            <button key={l.id} onClick={() => onStartLanguage(l.id)} className="flex w-full items-center gap-3 text-left">
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border font-mono text-[11px] font-extrabold ${l.badgeColor}`}>{l.shortTag}</span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between text-xs">
                  <span className="font-bold text-white">{l.name}</span>
                  <span className="font-mono text-slate-400">{done}/{l.exercises.length}</span>
                </span>
                <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-slate-800">
                  <span className="block h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400" style={{ width: `${pct}%` }} />
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </Card>
  );

  const theoryProgress = (
    <Card title={t('dash.theoryTitle')} action={<a href={hrefFor('theory')} className="inline-flex items-center gap-1 text-xs font-bold text-sky-400 hover:text-sky-300">{t('dash.theoryOpen')} <ArrowRight className="h-3.5 w-3.5" /></a>}>
      <div className="space-y-3">
        {THEORY_TRACKS.map((track) => {
          const lessons = getTrackLessons(track.id, lang);
          const done = lessons.filter((l) => readLessonIds.includes(l.id)).length;
          const pct = lessons.length ? Math.round((done / lessons.length) * 100) : 0;
          const next = lessons.find((l) => !readLessonIds.includes(l.id));
          return (
            <a key={track.id} href={hrefFor('theory', track.id, next?.slug)} className="flex items-center gap-3">
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border font-mono text-[11px] font-extrabold ${track.badgeColor}`}>{track.shortTag}</span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between text-xs">
                  <span className="font-bold text-white">{trackName(track, lang)}</span>
                  <span className="font-mono text-slate-400">{done}/{lessons.length}</span>
                </span>
                <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-slate-800">
                  <span className="block h-full rounded-full bg-gradient-to-r from-violet-400 to-sky-400" style={{ width: `${pct}%` }} />
                </span>
              </span>
            </a>
          );
        })}
      </div>
    </Card>
  );

  const coursesList = (limit) => (
    <div className="space-y-3">
      {ownedCourses.slice(0, limit).map((course) => (
        <div key={course.id} className="flex flex-col justify-between gap-4 rounded-xl border border-slate-800 bg-canvas p-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <span className={`hidden h-12 w-12 shrink-0 rounded-xl bg-gradient-to-br sm:block ${course.accent}`} />
            <div>
              <span className="text-[11px] font-bold text-sky-400">{course.category}</span>
              <h3 className="mt-0.5 text-sm font-bold text-white">{course.title}</h3>
              <p className="mt-1 text-xs text-slate-400">
                {t('common.lessonsCount', { n: course.lessons })} • {course.duration}
              </p>
            </div>
          </div>
          <a
            href={hrefFor('learn', course.id)}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-sky-500/15 px-4 py-2 text-xs font-bold text-sky-300 ring-1 ring-sky-500/30 hover:bg-sky-500/25"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            {t('dash.continue')}
          </a>
        </div>
      ))}
    </div>
  );

  const badgeGrid = (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {badges.map((badge) => (
        <div
          key={badge.id}
          className={`flex items-center gap-3 rounded-xl border p-4 ${
            badge.unlocked ? 'border-emerald-500/30 bg-emerald-500/10' : 'border-slate-800 bg-canvas opacity-55'
          }`}
        >
          <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${badge.unlocked ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-slate-500'}`}>
            <Award className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-bold text-white">{badge.name}</p>
            <p className="text-xs text-slate-400">{badge.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
        {/* ===== Cột trái: hồ sơ ===== */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="flex items-center gap-4 lg:block">
            {user.photoURL ? (
              <img src={user.photoURL} alt="" referrerPolicy="no-referrer" className="h-20 w-20 shrink-0 rounded-full object-cover ring-4 ring-slate-800 lg:h-56 lg:w-56" />
            ) : (
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-blue-600 text-3xl font-extrabold text-white shadow-glow ring-4 ring-slate-800 lg:h-56 lg:w-56 lg:text-7xl">
                {user.name.charAt(0).toUpperCase()}
              </div>
            )}
            {!editing && (
              <div className="min-w-0 lg:mt-5">
                <h1 className="break-words text-2xl font-extrabold leading-tight text-white">{user.name}</h1>
                <p className="truncate text-base text-slate-400">@{handle}</p>
              </div>
            )}
          </div>

          {editing ? (
            <form
              className="mt-5 space-y-3"
              onSubmit={async (e) => {
                e.preventDefault();
                setSaving(true);
                setFormError('');
                try {
                  const res = await onSaveProfile(form);
                  setNotice(res?.emailSent ? t('acc.emailSent', { email: res.emailSent }) : '');
                  setEditing(false);
                } catch (err) {
                  setFormError(t(authErrorKey(err)));
                } finally {
                  setSaving(false);
                }
              }}
            >
              <label className="block text-xs font-semibold text-slate-300">
                {t('acc.displayName')}
                <input
                  value={form.displayName}
                  maxLength={40}
                  onChange={(e) => setForm((f) => ({ ...f, displayName: e.target.value }))}
                  className="mt-1.5 w-full rounded-xl border border-slate-700 bg-canvas px-3 py-2 text-sm text-white focus:border-sky-500 focus:outline-none"
                />
              </label>
              <label className="block text-xs font-semibold text-slate-300">
                {t('acc.bio')}
                <textarea
                  value={form.bio}
                  maxLength={160}
                  rows={3}
                  placeholder={t('acc.bioPh')}
                  onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))}
                  className="mt-1.5 w-full resize-none rounded-xl border border-slate-700 bg-canvas px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"
                />
              </label>
              <label className="block text-xs font-semibold text-slate-300">
                {t('acc.username')}
                <div className="relative mt-1.5">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-500">@</span>
                  <input
                    value={form.username}
                    maxLength={20}
                    autoCapitalize="none"
                    spellCheck={false}
                    onChange={(e) => setForm((f) => ({ ...f, username: e.target.value.toLowerCase().replace(/\s/g, '') }))}
                    className="w-full rounded-xl border border-slate-700 bg-canvas py-2 pl-7 pr-3 text-sm text-white focus:border-sky-500 focus:outline-none"
                  />
                </div>
                <span className="mt-1 block text-[10px] font-normal text-slate-500">{t('auth.usernameRule')}</span>
              </label>
              <label className="block text-xs font-semibold text-slate-300">
                {t('acc.email')}
                <input
                  type="email"
                  value={form.email}
                  placeholder={t('acc.emailPh')}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value.trim() }))}
                  className="mt-1.5 w-full rounded-xl border border-slate-700 bg-canvas px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"
                />
              </label>
              {formError && <p role="alert" className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">{formError}</p>}
              <div className="flex gap-2">
                <button type="submit" disabled={saving} className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400 disabled:opacity-60">
                  {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  {t('acc.save')}
                </button>
                <button type="button" onClick={() => setEditing(false)} className="rounded-xl border border-slate-700 px-4 py-2 text-xs font-bold text-slate-300 hover:text-white">
                  {t('acc.cancel')}
                </button>
              </div>
              <DeleteAccount user={user} onDelete={onDeleteAccount} />
            </form>
          ) : (
            <>
              {user.bio && <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-slate-300">{user.bio}</p>}
              {notice && <p className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-200">{notice}</p>}
              {!user.email && user.uid !== 'local' && (
                <p className="mt-4 rounded-xl border border-amber-500/25 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">{t('acc.noEmailWarn')}</p>
              )}
              <button
                onClick={() => {
                  setForm({ displayName: user.name || '', bio: user.bio || '', username: user.username || '', email: user.email || '' });
                  setFormError('');
                  setEditing(true);
                }}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 py-2 text-sm font-bold text-white transition hover:border-sky-500/50"
              >
                <Pencil className="h-3.5 w-3.5 text-slate-400" />
                {t('acc.editProfile')}
              </button>
            </>
          )}

          <div className="mt-5">
            <div className="flex items-center justify-between text-xs">
              <span className="rounded-lg bg-sky-500/20 px-2.5 py-0.5 font-bold text-sky-300">Level {level}</span>
              <span className="font-semibold text-slate-400">{t('dash.toNextLevel', { cur: xpIntoLevel, next: level + 1 })}</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-800">
              <div className="h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400" style={{ width: `${levelProgress}%` }} />
            </div>
          </div>

          <a
            href={hrefFor('practice')}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 py-2 text-sm font-bold text-white shadow-glow transition hover:brightness-110"
          >
            <Code2 className="h-4 w-4" />
            {t('dash.keepPracticing')}
          </a>

          <ul className="mt-5 space-y-2 text-sm text-slate-400">
            <li className="flex items-center gap-2">
              <Flame className="h-4 w-4 text-amber-400" />
              <span>
                <strong className="text-white">{streak}</strong> {t('acc.streakLabel')}
              </span>
            </li>
            <li className="flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-violet-300" />
              <span>
                <strong className="text-white">{readLessonIds.length}</strong> {t('acc.lessonsLabel')}
              </span>
            </li>
            {user.email && (
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span className="truncate">{user.email}</span>
              </li>
            )}
            <li className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4" />
              {user.createdAt ? t('acc.joined', { date: date(user.createdAt) }) : t('acc.memberSince')}
            </li>
            {syncState === 'saved' && user.uid !== 'local' && (
              <li className="flex items-center gap-2 text-emerald-400/80">
                <Cloud className="h-4 w-4" />
                {t('sync.saved')}
              </li>
            )}
          </ul>

          <div className="mt-5 border-t border-slate-800 pt-5">
            <p className="mb-3 text-xs font-bold text-white">{t('dash.badges')}</p>
            <div className="flex flex-wrap gap-2">
              {badges.map((b) => (
                <span
                  key={b.id}
                  title={`${b.name} — ${b.desc}`}
                  className={`flex h-10 w-10 items-center justify-center rounded-full ${b.unlocked ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/40' : 'bg-slate-800 text-slate-600'}`}
                >
                  <Award className="h-5 w-5" />
                </span>
              ))}
            </div>
          </div>

          <button
            onClick={onLogout}
            className="mt-6 flex items-center gap-2 text-xs font-semibold text-slate-500 transition hover:text-rose-400"
          >
            <LogOut className="h-3.5 w-3.5" /> {t('nav.logout')}
          </button>
        </aside>

        {/* ===== Cột phải: tab ===== */}
        <div className="min-w-0">
          <nav className="-mx-4 mb-6 flex gap-1 overflow-x-auto border-b border-slate-800 px-4 [scrollbar-width:none] sm:mx-0 sm:px-0" aria-label={t('nav.account')}>
            {TABS.filter((x) => hasCourseArea || x.id !== 'khoa-hoc').map(({ id, key, icon: Icon }) => {
              const active = activeTab === id;
              return (
                <a
                  key={id || 'overview'}
                  href={hrefFor('account', id)}
                  aria-current={active ? 'page' : undefined}
                  className={`-mb-px flex shrink-0 items-center gap-2 border-b-2 px-3 py-3 text-sm font-semibold transition ${
                    active ? 'border-sky-400 text-white' : 'border-transparent text-slate-400 hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {t(key)}
                  {counts[id] != null && <span className="rounded-full bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300">{counts[id]}</span>}
                </a>
              );
            })}
          </nav>

          {activeTab === '' && (
            <div className="space-y-6">
              {kpis}
              {heatmap}
              <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
                {theoryProgress}
                {practiceProgress}
              </div>
              {hasCourseArea && <Card
                title={t('dash.yourCourses')}
                action={
                  <a href={hrefFor('account', 'khoa-hoc')} className="inline-flex items-center gap-1 text-xs font-bold text-sky-400 hover:text-sky-300">
                    {t('acc.seeAll')} <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                }
              >
                {coursesList(2)}
              </Card>}
            </div>
          )}

          {activeTab === 'tien-do' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
                {theoryProgress}
                {practiceProgress}
              </div>
              {weekly}
              {heatmap}
            </div>
          )}

          {activeTab === 'khoa-hoc' && orders.length > 0 && (
            <Card title={t('acc.ordersTitle')} className="mb-6">
              <div className="space-y-3">
                {orders.map((o) => (
                  <div key={o.code} className="flex flex-col gap-3 rounded-xl border border-slate-800 bg-canvas p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex min-w-0 items-start gap-3">
                      <Receipt className="mt-0.5 h-5 w-5 shrink-0 text-slate-500" />
                      <div className="min-w-0">
                        <p className="font-mono text-sm font-bold text-white">{o.code}</p>
                        <p className="mt-0.5 truncate text-xs text-slate-400">{(o.items || []).map((i) => i.title).join(', ')}</p>
                        {o.createdAt && <p className="mt-0.5 text-[11px] text-slate-500">{date(o.createdAt)}</p>}
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-3 sm:flex-col sm:items-end sm:gap-1">
                      <span className="text-sm font-extrabold text-sky-400">{money(o.amount || 0)}</span>
                      {o.status === 'paid' ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                          <CheckCircle2 className="h-3 w-3" /> {t('acc.orderPaid')}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-bold text-amber-300">
                          <Clock className="h-3 w-3" /> {t('acc.orderPending')}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {activeTab === 'khoa-hoc' && !hasCourseArea && <CoursesHidden />}
          {activeTab === 'khoa-hoc' && hasCourseArea && (
            <Card
              title={t('dash.yourCourses')}
              action={
                showCourses && <a href={hrefFor('courses')} className="inline-flex items-center gap-1 text-xs font-bold text-sky-400 hover:text-sky-300">
                  {t('dash.exploreMore')} <ArrowRight className="h-3.5 w-3.5" />
                </a>
              }
            >
              {coursesList()}
            </Card>
          )}

          {activeTab === 'huy-hieu' && (
            <Card title={t('acc.badgesTitle', { n: unlockedCount, total: badges.length })}>{badgeGrid}</Card>
          )}
        </div>
      </div>
    </div>
  );
}
