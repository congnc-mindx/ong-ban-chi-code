import React, { useEffect, useRef } from 'react';
import { X, GraduationCap, Code2, SquareTerminal, Newspaper, BookOpen, ExternalLink, ChevronLeft, ChevronRight, CheckCircle2, HelpCircle, Clock } from 'lucide-react';
import { useI18n } from '../../i18n';
import { hrefFor } from '../../router';
import { findLesson, lessonsOf } from '../../content/roadmap';
import { getTrack, trackName } from '../../content/theory';
import { getPost } from '../../content/blog';
import { LANGUAGES } from '../../data/languages';
import { getCourses } from '../../data/courses';
import { locCourse } from '../../i18n/data';
import { STATUS, StatusIcon } from './StatusIcon';

const ICON = { theory: GraduationCap, practice: Code2, playground: SquareTerminal, blog: Newspaper, course: BookOpen };
const VI_HOSTS = ['wiki.vnoi.info', 'oj.vnoi.info', 'www.tainangviet.vn'];

// `lệnh` trong nội dung → kiểu chữ code
export function Text({ children }) {
  return String(children)
    .split('`')
    .map((s, i) =>
      i % 2 ? (
        <code key={i} className="break-words rounded border border-slate-700/80 bg-canvas px-1 py-px font-mono text-[0.88em] text-sky-300">
          {s}
        </code>
      ) : (
        <React.Fragment key={i}>{s}</React.Fragment>
      )
    );
}

function siteLink(l, { lang, T, readIds, solvedIds, showCourses }) {
  if (l.type === 'theory') {
    const lesson = findLesson(l, lang);
    if (!lesson) return null;
    return { href: hrefFor('theory', l.a, l.b), title: lesson.title, sub: `${T('theory')} · ${trackName(getTrack(l.a), lang)}`, ok: readIds.includes(lesson.id) };
  }
  if (l.type === 'practice') {
    const g = LANGUAGES.find((x) => x.id === l.a);
    if (!g) return null;
    const ex = g.exercises.filter((e) => !l.b || e.level === l.b);
    const d = ex.filter((e) => solvedIds.includes(e.id)).length;
    return { href: hrefFor('practice', l.a), title: `${T('practice')} ${g.name}${l.b ? ` (${T(l.b)})` : ''}`, sub: T('solved', { d, n: ex.length }), ok: ex.length > 0 && d === ex.length };
  }
  if (l.type === 'playground') return { href: hrefFor('playground', l.a), title: l.label, sub: T('playground') };
  if (l.type === 'blog') {
    const post = getPost(l.a, lang);
    return post ? { href: hrefFor('blog', l.a), title: post.title, sub: T('blog') } : null;
  }
  if (l.type === 'course' && showCourses) {
    const c = getCourses().find((x) => x.id === l.a);
    return c ? { href: hrefFor('learn', c.id), title: locCourse(c, lang).title, sub: T('course') } : null;
  }
  return null;
}

export default function TopicDrawer({ entry, road, status, manual, T, readIds, solvedIds, showCourses, disabled, onStatus, onOpen, onClose }) {
  const { lang } = useI18n();
  const box = useRef(null);
  const body = useRef(null);
  const { topic, kind, stage } = entry;
  const i = road.flat.findIndex((f) => f.topic.id === topic.id);
  const prev = road.flat[i - 1];
  const next = road.flat[i + 1];

  useEffect(() => {
    const before = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    box.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      before?.focus?.({ preventScroll: true });
    };
  }, []);
  useEffect(() => {
    if (body.current) body.current.scrollTop = 0;
  }, [topic.id]);

  const onKey = (e) => {
    if (e.key === 'Escape') return onClose();
    if (e.key !== 'Tab') return undefined;
    const f = [...box.current.querySelectorAll('a[href],button:not([disabled])')];
    if (!f.length) return undefined;
    const first = f[0];
    const last = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === box.current)) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
    return undefined;
  };

  const site = topic.links.map((l) => siteLink(l, { lang, T, readIds, solvedIds, showCourses })).filter(Boolean);
  const web = topic.links.filter((l) => l.type === 'web');

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-end bg-slate-950/70 backdrop-blur-sm sm:items-stretch" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        ref={box}
        role="dialog"
        aria-modal="true"
        aria-labelledby="topic-title"
        tabIndex={-1}
        onKeyDown={onKey}
        className="flex max-h-[88dvh] w-full flex-col rounded-t-3xl border border-slate-800 bg-surface shadow-2xl outline-none sm:max-h-none sm:w-[30rem] sm:rounded-none sm:border-y-0 sm:border-r-0"
      >
        <div className="flex items-start gap-3 border-b border-slate-800 p-5">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-slate-400">
              {T('stage', { n: stage + 1 })} · {T(kind)} <span className="whitespace-nowrap">· <Clock className="inline h-3 w-3 -translate-y-px" /> {T('hours', { n: topic.hours })}</span>
            </p>
            <h2 id="topic-title" className="mt-1 text-xl font-extrabold leading-snug text-white">{topic.title}</h2>
          </div>
          <button type="button" onClick={onClose} aria-label={T('close')} className="-mr-1 -mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-slate-400 hover:bg-elevated hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div ref={body} className="flex-1 space-y-6 overflow-y-auto overscroll-contain p-5">
          <div>
            <div role="group" aria-label={T('status')} className="grid grid-cols-4 gap-1 rounded-2xl border border-slate-800 bg-canvas p-1">
              {STATUS.map((s) => (
                <button
                  key={s}
                  type="button"
                  disabled={disabled}
                  aria-pressed={status === s}
                  onClick={() => onStatus(topic.id, s)}
                  className={`flex min-h-[3.25rem] flex-col items-center justify-center gap-1 rounded-xl px-1 py-1.5 text-[11px] font-bold leading-tight transition disabled:opacity-50 ${
                    status === s ? 'bg-elevated text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <StatusIcon status={s} />
                  {T(s)}
                </button>
              ))}
            </div>
            {!manual && lessonsOf(topic).length > 0 && <p className="mt-2 text-xs text-slate-400">{T('auto')}</p>}
          </div>

          <p className="text-[15px] leading-relaxed text-slate-300"><Text>{topic.desc}</Text></p>

          {topic.points.length > 0 && (
            <section>
              <h3 className="text-sm font-bold text-white">{T(topic.project ? 'reqs' : 'points')}</h3>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-300 marker:text-slate-500">
                {topic.points.map((x) => (
                  <li key={x}><Text>{x}</Text></li>
                ))}
              </ul>
            </section>
          )}

          {topic.checks.length > 0 && (
            <section className="rounded-2xl border border-slate-800 bg-panel p-4">
              <h3 className="flex items-center gap-2 text-sm font-bold text-white">
                <HelpCircle className="h-4 w-4 text-amber-400" /> {T('check')}
              </h3>
              {topic.checks.map((x) => (
                <p key={x} className="mt-1.5 text-sm leading-relaxed text-slate-300"><Text>{x}</Text></p>
              ))}
            </section>
          )}

          {site.length > 0 && (
            <section>
              <h3 className="text-sm font-bold text-white">{T('onSite')}</h3>
              <ul className="mt-2 divide-y divide-slate-800 overflow-hidden rounded-2xl border border-slate-800">
                {topic.links.map((l, k) => {
                  const s = siteLink(l, { lang, T, readIds, solvedIds, showCourses });
                  if (!s) return null;
                  const Icon = ICON[l.type];
                  return (
                    <li key={k}>
                      <a href={s.href} className="flex items-center gap-3 px-3.5 py-3 transition hover:bg-elevated">
                        <Icon className="h-4 w-4 shrink-0 text-sky-400" />
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-semibold leading-snug text-white">{s.title}</span>
                          <span className="block text-xs text-slate-400">{s.sub}</span>
                        </span>
                        {s.ok ? <CheckCircle2 aria-label={T('read')} className="h-4 w-4 shrink-0 text-emerald-400" /> : <ChevronRight className="h-4 w-4 shrink-0 text-slate-500" />}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          {web.length > 0 && (
            <section>
              <h3 className="text-sm font-bold text-white">{T('outside')}</h3>
              <ul className="mt-2 space-y-2">
                {web.map((l) => {
                  const host = new URL(l.href).hostname;
                  return (
                    <li key={l.href}>
                      <a href={l.href} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-2 text-sm">
                        <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                        <span>
                          <span className="font-semibold text-sky-400 group-hover:text-sky-300 group-hover:underline">{l.label}</span>
                          <span className="block text-xs text-slate-400">{host.replace('www.', '')} · {T(VI_HOSTS.includes(host) ? 'langVi' : 'langEn')}</span>
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2 border-t border-slate-800 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
          {prev ? (
            <button type="button" onClick={() => onOpen(prev.topic.id)} className="flex min-w-0 items-center gap-2 rounded-xl px-2 py-2 text-left hover:bg-elevated">
              <ChevronLeft className="h-4 w-4 shrink-0 text-slate-400" />
              <span className="min-w-0"><span className="block text-[11px] text-slate-400">{T('prev')}</span><span className="block truncate text-sm font-semibold text-white">{prev.topic.title}</span></span>
            </button>
          ) : <span />}
          {next ? (
            <button type="button" onClick={() => onOpen(next.topic.id)} className="flex min-w-0 items-center justify-end gap-2 rounded-xl px-2 py-2 text-right hover:bg-elevated">
              <span className="min-w-0"><span className="block text-[11px] text-slate-400">{T('next')}</span><span className="block truncate text-sm font-semibold text-white">{next.topic.title}</span></span>
              <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
            </button>
          ) : <span />}
        </div>
      </div>
    </div>
  );
}
