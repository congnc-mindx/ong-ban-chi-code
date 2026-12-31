import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown, Search, X } from 'lucide-react';
import { useI18n } from '../../i18n';
import { hrefFor } from '../../router';
import { ROADMAPS, getRoadmap, plain, progressOf, statusOf } from '../../content/roadmap';
import { useCoursesVisible } from '../../cms/coursesFlag';
import { useRoadmapProgress } from '../../learn/useRoadmapProgress';
import RoadmapMap from '../roadmap/RoadmapMap';
import TopicDrawer from '../roadmap/TopicDrawer';
import { STATUS, StatusIcon } from '../roadmap/StatusIcon';
import { TXT } from '../roadmap/text';

// =============================================================
//  LỘ TRÌNH HỌC  #/lo-trinh  ·  #/lo-trinh/{id}  ·  #/lo-trinh/{id}/{chủ-đề}
//  Nội dung nằm ở src/content/roadmap/ (cách viết: xem src/content/roadmap.js)
// =============================================================

const GROUPS = ['nguoi-moi', 'nghe', 'ky-nang'];
const topicCount = (r) => r.flat.filter((f) => f.kind !== 'project').length;
const projectCount = (r) => r.stages.filter((s) => s.project).length;

function Bar({ pct }) {
  return (
    <div className="h-1.5 overflow-hidden rounded-full bg-elevated">
      <div className="h-full rounded-full bg-emerald-500 transition-[width]" style={{ width: `${pct}%` }} />
    </div>
  );
}

function Notices({ T, user, failed, anyMark }) {
  const { lang, t } = useI18n();
  const msg = failed ? T('failed') : !user && anyMark ? T('guest') : '';
  return (
    <>
      {lang !== 'vi' && <p className="mt-4 text-xs text-slate-400">{t('content.fallback')}</p>}
      {msg && <p role="status" className={`mt-4 rounded-xl border px-4 py-2.5 text-sm ${failed ? 'border-rose-500/40 text-rose-300' : 'border-slate-800 text-slate-300'}`}>{msg}</p>}
    </>
  );
}

function Index({ T, status, last, missing, notices }) {
  const { pick } = useI18n();
  const [group, setGroup] = useState('all');
  const [q, setQ] = useState('');
  const key = plain(q.trim());

  const roads = ROADMAPS.filter((r) => (group === 'all' || r.group === group) && (!key || plain(`${r.title.vi} ${r.title.en}`).includes(key)));
  const hits = useMemo(() => {
    if (key.length < 2) return [];
    const seen = new Set();
    const out = [];
    for (const r of ROADMAPS)
      for (const f of r.flat) {
        if (seen.has(f.topic.id) || !plain(f.topic.title).includes(key)) continue;
        seen.add(f.topic.id);
        out.push({ road: r, topic: f.topic });
      }
    return out.slice(0, 12);
  }, [key]);

  const [lastRoad, lastTopic] = (last || '').split('/');
  const cr = getRoadmap(lastRoad);
  const cp = cr && progressOf(cr, status);
  const lastEntry = cr?.flat.find((f) => f.topic.id === lastTopic)?.topic;
  const resume = cp && (lastEntry && !['done', 'skip'].includes(status(lastEntry)) ? lastEntry : cp.next);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold text-white sm:text-4xl">{T('title')}</h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-slate-300">{T('sub')}</p>
      {missing && <p role="status" className="mt-4 text-sm font-semibold text-amber-400">{T('notFound')}</p>}
      {notices}

      {resume && (
        <a href={hrefFor('roadmap', cr.id, resume.id)} className="group mt-6 flex items-center gap-3 rounded-2xl border border-sky-500/40 bg-surface p-4 transition hover:border-sky-500 sm:max-w-2xl">
          <span className="text-2xl" aria-hidden="true">{cr.icon}</span>
          <span className="min-w-0 flex-1">
            <span className="block text-xs font-bold text-sky-400">{T('cont')}</span>
            <span className="block font-bold leading-snug text-white">{resume.title}</span>
            <span className="block text-xs text-slate-400">{T('contIn', { r: pick(cr.title) })}</span>
          </span>
          <ArrowRight className="h-5 w-5 shrink-0 text-sky-400 transition group-hover:translate-x-1" />
        </a>
      )}

      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative lg:w-[26rem]">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label={T('search')}
            placeholder={T('search')}
            className="h-11 w-full rounded-xl border border-slate-700 bg-surface pl-10 pr-10 text-base text-white placeholder:text-slate-500 focus:border-sky-500 focus:outline-none sm:text-sm"
          />
          {q && (
            <button type="button" onClick={() => setQ('')} aria-label={T('clear')} className="absolute right-1 top-1 flex h-9 w-9 items-center justify-center text-slate-400 hover:text-white">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {['all', ...GROUPS].map((g) => (
            <button
              key={g}
              type="button"
              aria-pressed={group === g}
              onClick={() => setGroup(g)}
              className={`min-h-[2.5rem] rounded-xl border px-3.5 text-sm font-semibold transition ${group === g ? 'border-sky-500 bg-sky-500/15 text-sky-300' : 'border-slate-800 text-slate-300 hover:border-slate-600'}`}
            >
              {T(g)}
            </button>
          ))}
        </div>
      </div>

      {hits.length > 0 && (
        <section className="mt-8">
          <h2 className="text-sm font-bold text-white">{T('topicsFound', { q: q.trim() })}</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {hits.map((h) => (
              <li key={h.topic.id}>
                <a href={hrefFor('roadmap', h.road.id, h.topic.id)} className="flex h-full items-center gap-3 rounded-xl border border-slate-800 bg-surface px-3.5 py-3 transition hover:border-sky-500">
                  <StatusIcon status={status(h.topic)} />
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold leading-snug text-white">{h.topic.title}</span>
                    <span className="block text-xs text-slate-400">{pick(h.road.title)}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {!roads.length && !hits.length && <p className="mt-10 text-sm text-slate-300">{T('none', { q: q.trim() })}</p>}
      {roads.length > 0 && (
        <>
          {hits.length > 0 && <h2 className="mt-8 text-sm font-bold text-white">{T('pathsFound')}</h2>}
          <ul className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {roads.map((r) => {
              const pr = progressOf(r, status);
              return (
                <li key={r.id}>
                  <a href={hrefFor('roadmap', r.id)} className="group flex h-full flex-col rounded-2xl border border-slate-800 bg-surface p-5 transition hover:border-sky-500">
                    <div className="flex items-center gap-3">
                      <span aria-hidden="true" className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-2xl ${r.accent}`}>{r.icon}</span>
                      <div className="min-w-0">
                        <h2 className="text-lg font-extrabold leading-snug text-white group-hover:text-sky-300">{pick(r.title)}</h2>
                        <p className="text-xs text-slate-400">{pick(r.age)}</p>
                      </div>
                    </div>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">{pick(r.goal)}</p>
                    <p className="mt-4 text-xs text-slate-400">
                      {T('stages', { n: r.stages.length })} · {T('topics', { n: topicCount(r) })} · {T('projects', { n: projectCount(r) })} · {T('hours', { n: r.hours })}
                    </p>
                    <div className="mt-3"><Bar pct={pr.pct} /></div>
                    <p className="mt-2 flex items-center justify-between text-xs font-semibold text-slate-400">
                      {T('progress', { d: pr.done, n: pr.total })}
                      <span className="inline-flex items-center gap-1 text-sky-400">{pr.started ? T('cont') : T('start')} <ArrowRight className="h-3.5 w-3.5" /></span>
                    </p>
                  </a>
                </li>
              );
            })}
          </ul>
        </>
      )}

      <p className="mt-10 text-xs text-slate-400">
        {T('credit')}{' '}
        <a href="https://roadmap.sh" target="_blank" rel="noopener noreferrer" className="font-semibold text-sky-400 hover:underline">roadmap.sh</a>. {T('creditTail')}
      </p>
    </div>
  );
}

function RoadLinks({ label, ids }) {
  const { pick } = useI18n();
  const roads = ids.map(getRoadmap).filter(Boolean);
  if (!roads.length) return null;
  return (
    <p className="text-sm text-slate-400">
      {label}:{' '}
      {roads.map((r, i) => (
        <React.Fragment key={r.id}>
          {i > 0 && ', '}
          <a href={hrefFor('roadmap', r.id)} className="font-semibold text-sky-400 hover:underline">{pick(r.title)}</a>
        </React.Fragment>
      ))}
    </p>
  );
}

function Detail({ road, topicId, T, status, store, progress, notices }) {
  const { pick } = useI18n();
  const showCourses = useCoursesVisible();
  const [openId, setOpenId] = useState(() => (road.flat.some((f) => f.topic.id === topicId) ? topicId : null));
  const entry = road.flat.find((f) => f.topic.id === openId);
  const pr = progressOf(road, status);
  const { p, ready, setStatus, setLast } = store;

  useEffect(() => {
    document.title = `${pick(road.title)} · Ông Bạn Chí Code`;
  }, [road, pick]);

  // Đường dẫn đi theo chủ đề đang mở để chép gửi bạn bè được (không tạo thêm bước Back)
  const open = (id) => {
    setOpenId(id);
    window.history.replaceState(null, '', hrefFor('roadmap', road.id, id));
  };
  useEffect(() => {
    if (openId && ready) setLast(`${road.id}/${openId}`);
  }, [openId, ready, road.id, setLast]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <a href={hrefFor('roadmap')} className="inline-flex min-h-[2.5rem] items-center gap-1.5 text-sm font-semibold text-slate-400 hover:text-white">
        <ArrowLeft className="h-4 w-4" /> {T('back')}
      </a>
      <div className="mt-2 flex items-start gap-4">
        <span aria-hidden="true" className={`hidden h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-3xl sm:flex ${road.accent}`}>{road.icon}</span>
        <div className="min-w-0">
          <h1 className="text-2xl font-extrabold leading-tight text-white sm:text-3xl">{pick(road.title)}</h1>
          <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-slate-300">{pick(road.goal)}</p>
          <p className="mt-2 text-sm text-slate-400">
            {pick(road.age)} · {T('topics', { n: topicCount(road) })} · {T('projects', { n: projectCount(road) })} · {T('hours', { n: road.hours })}
          </p>
          <div className="mt-2"><RoadLinks label={T('before')} ids={road.before} /></div>
        </div>
      </div>
      {notices}

      <div className="mt-6 grid gap-4 rounded-2xl border border-slate-800 bg-surface p-4 sm:p-5 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <p className="mb-2 flex justify-between text-sm font-semibold text-white">
            {T('progress', { d: pr.done, n: pr.total })} <span className="text-slate-400">{pr.pct}%</span>
          </p>
          <Bar pct={pr.pct} />
        </div>
        {pr.next ? (
          <button type="button" onClick={() => open(pr.next.id)} className="flex min-h-[3rem] items-center gap-3 rounded-xl bg-sky-600 px-4 py-2 text-left text-white transition hover:bg-sky-500 md:max-w-xs">
            <span className="min-w-0 flex-1">
              <span className="block text-xs">{T('nextStep')}</span>
              <span className="block text-sm font-bold leading-snug">{pr.next.title}</span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>
        ) : (
          <p className="text-sm font-bold text-emerald-400">{T('finished')}</p>
        )}
      </div>

      <div aria-label={T('legend')} role="group" className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-300">
        <span className="flex items-center gap-2"><span className="h-4 w-6 rounded border border-slate-600 bg-surface" />{T('core')}</span>
        <span className="flex items-center gap-2"><span className="h-4 w-6 rounded border border-violet-500/60 bg-violet-500/10" />{T('alt')}</span>
        <span className="flex items-center gap-2"><span className="h-4 w-6 rounded border border-dashed border-slate-500" />{T('opt')}</span>
        <span className="flex items-center gap-2"><span className="h-4 w-6 rounded border border-amber-500/60 bg-amber-500/10" />{T('project')}</span>
        {STATUS.slice(1).map((s) => (
          <span key={s} className="flex items-center gap-1.5"><StatusIcon status={s} />{T(s)}</span>
        ))}
      </div>

      <RoadmapMap road={road} statusOf={status} T={T} openId={openId} onOpen={open} />

      <div className="mt-6 lg:text-center"><RoadLinks label={T('after')} ids={road.next} /></div>

      {road.faq.length > 0 && (
        <section className="mx-auto mt-12 max-w-3xl">
          <h2 className="text-xl font-extrabold text-white">{T('faq')}</h2>
          <div className="mt-3 divide-y divide-slate-800 border-y border-slate-800">
            {road.faq.map((f) => (
              <details key={f.q} className="group">
                <summary className="flex min-h-[3.25rem] cursor-pointer list-none items-center justify-between gap-4 py-3 text-[15px] font-semibold text-white [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <ChevronDown className="h-4 w-4 shrink-0 text-slate-400 transition group-open:rotate-180" />
                </summary>
                <p className="pb-4 text-[15px] leading-relaxed text-slate-300">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {entry && (
        <TopicDrawer
          entry={entry}
          road={road}
          status={status(entry.topic)}
          manual={p.done.includes(openId) || p.saved.includes(openId) || !!p.pos[openId]}
          T={T}
          readIds={progress?.readLessonIds || []}
          solvedIds={progress?.solvedIds || []}
          showCourses={showCourses}
          disabled={!ready}
          onStatus={setStatus}
          onOpen={open}
          onClose={() => {
            setOpenId(null);
            window.history.replaceState(null, '', hrefFor('roadmap', road.id));
          }}
        />
      )}
    </div>
  );
}

export default function RoadmapPage({ params = [], user, progress }) {
  const { lang } = useI18n();
  const dict = TXT[lang] || TXT.vi;
  const T = (k, v) => (dict[k] ?? k).replace(/\{(\w+)\}/g, (_, x) => v?.[x] ?? '');
  const store = useRoadmapProgress(user?.uid);
  const { p, failed } = store;
  const read = progress?.readLessonIds || [];
  const status = (topic) => statusOf(topic, p, read);
  const notices = <Notices T={T} user={user} failed={failed} anyMark={p.done.length + p.saved.length > 0} />;
  const road = getRoadmap(params[0]);

  if (!road) return <Index T={T} status={status} last={p.last} missing={!!params[0]} notices={notices} />;
  return <Detail key={params.join('/')} road={road} topicId={params[1]} T={T} status={status} store={store} progress={progress} notices={notices} />;
}
