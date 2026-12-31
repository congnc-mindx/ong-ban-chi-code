import React from 'react';
import { Hammer } from 'lucide-react';
import { stageDone } from '../../content/roadmap';
import { StatusIcon } from './StatusIcon';
import { Text } from './TopicDrawer';

// =============================================================
//  SƠ ĐỒ LỘ TRÌNH
//  Máy tính: trục giữa là các chặng, chủ đề rẽ sang hai bên.
//  Điện thoại: một cột, chủ đề treo dưới từng chặng.
// =============================================================

function Topic({ topic, kind, status, T, active, onOpen }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(topic.id)}
      className={`flex w-full items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left text-sm font-semibold leading-snug transition hover:border-sky-500 hover:text-sky-300 ${
        kind === 'opt' ? 'border-dashed border-slate-600 bg-canvas' : 'border-slate-700 bg-surface'
      } ${status === 'done' ? '!border-emerald-500/50' : status === 'learning' ? '!border-sky-500/70' : ''} ${status === 'skip' ? 'text-slate-500 line-through' : 'text-white'} ${active ? 'ring-2 ring-sky-500' : ''}`}
    >
      <StatusIcon status={status} />
      <span className="min-w-0 flex-1">{topic.title}</span>
      <span className="sr-only">{`${T(kind)}, ${T(status)}`}</span>
    </button>
  );
}

function Item({ item, ...rest }) {
  if (item.kind !== 'alt') return <Topic topic={item.topics[0]} kind={item.kind} {...rest} status={rest.statusOf(item.topics[0])} active={rest.openId === item.topics[0].id} />;
  return (
    <div className="rounded-2xl border border-violet-500/40 bg-violet-500/5 p-2">
      <p className="px-1 pb-1.5 text-xs font-bold text-violet-300">{rest.T('altHint', { n: item.topics.length })}</p>
      <div className="space-y-1.5">
        {item.topics.map((t) => (
          <Topic key={t.id} topic={t} kind="alt" {...rest} status={rest.statusOf(t)} active={rest.openId === t.id} />
        ))}
      </div>
    </div>
  );
}

// Các nhánh rẽ ra từ trục. side: 'l' | 'r'
function Branch({ items, side, ...rest }) {
  if (!items.length) return <span />;
  const line = 'pointer-events-none absolute bg-slate-700';
  return (
    <ul className={`relative flex flex-col justify-center ${side === 'l' ? 'pr-7' : 'pl-7'}`}>
      {items.map((it, i) => (
        <li key={i} className="relative py-1.5">
          <span aria-hidden="true" className={`${line} top-1/2 h-px w-7 ${side === 'l' ? '-right-7' : '-left-7'}`} />
          {i > 0 && <span aria-hidden="true" className={`${line} bottom-1/2 top-0 w-px ${side === 'l' ? '-right-7' : '-left-7'}`} />}
          {i < items.length - 1 && <span aria-hidden="true" className={`${line} bottom-0 top-1/2 w-px ${side === 'l' ? '-right-7' : '-left-7'}`} />}
          <Item item={it} {...rest} />
        </li>
      ))}
    </ul>
  );
}

// Chia chủ đề thành hai bên cân nhau mà vẫn giữ thứ tự học: hết bên trái rồi tới bên phải
function split(items) {
  const w = items.map((it) => (it.kind === 'alt' ? it.topics.length + 0.8 : 1));
  const total = w.reduce((a, b) => a + b, 0);
  let best = 1;
  let gap = Infinity;
  let sum = 0;
  for (let i = 0; i < items.length; i++) {
    sum += w[i];
    const g = Math.abs(total - 2 * sum);
    if (g < gap) {
      gap = g;
      best = i + 1;
    }
  }
  return [items.slice(0, best), items.slice(best)];
}

function StageNode({ stage, n, done, T }) {
  return (
    <div className={`relative rounded-2xl border-2 bg-surface px-4 py-3.5 lg:text-center ${done ? 'border-emerald-500' : 'border-sky-500'}`}>
      <p className={`text-xs font-bold ${done ? 'text-emerald-400' : 'text-sky-400'}`}>{T('stage', { n })}</p>
      <h2 className="text-base font-extrabold leading-snug text-white">{stage.title}</h2>
      <p className="mt-1 text-[13px] leading-relaxed text-slate-400">{stage.goal}</p>
    </div>
  );
}

function Project({ topic, status, T, onOpen, active }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(topic.id)}
      className={`relative flex w-full items-start gap-3 rounded-2xl border bg-surface p-4 text-left transition hover:border-amber-400 ${status === 'done' ? 'border-emerald-500/60' : 'border-amber-500/50'} ${active ? 'ring-2 ring-sky-500' : ''}`}
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400"><Hammer className="h-4 w-4" /></span>
      <span className="min-w-0 flex-1">
        <span className="block text-xs font-bold text-amber-400">{T('project')} · {T('hours', { n: topic.hours })}</span>
        <span className="block text-[15px] font-bold leading-snug text-white">{topic.title}</span>
        <span className="mt-0.5 block text-[13px] leading-relaxed text-slate-400"><Text>{topic.desc}</Text></span>
      </span>
      <StatusIcon status={status} />
      <span className="sr-only">{T(status)}</span>
    </button>
  );
}

export default function RoadmapMap({ road, statusOf, T, openId, onOpen }) {
  const rest = { statusOf, T, openId, onOpen };
  return (
    <ol className="mt-10">
      {road.stages.map((s, i) => {
        const [left, right] = split(s.items);
        const done = (() => {
          const r = stageDone(s, statusOf);
          return r.total > 0 && r.done === r.total;
        })();
        const node = <StageNode stage={s} n={i + 1} done={done} T={T} />;
        const project = s.project && <Project topic={s.project} status={statusOf(s.project)} T={T} onOpen={onOpen} active={openId === s.project.id} />;
        const last = i === road.stages.length - 1;
        return (
          <li key={i}>
            <div className="hidden lg:block">
              <div className="relative">
                {/* trục giữa */}
                {i > 0 && <span aria-hidden="true" className="absolute left-1/2 top-0 h-1/2 w-0.5 -translate-x-1/2 bg-sky-500/50" />}
                {(!last || s.project) && <span aria-hidden="true" className="absolute bottom-0 left-1/2 h-1/2 w-0.5 -translate-x-1/2 bg-sky-500/50" />}
                <div className="relative grid grid-cols-[1fr_1.75rem_17rem_1.75rem_1fr] items-center py-4">
                  <Branch items={left} side="l" {...rest} />
                  <span aria-hidden="true" className="h-px bg-slate-700" />
                  {node}
                  <span aria-hidden="true" className={right.length ? 'h-px bg-slate-700' : ''} />
                  <Branch items={right} side="r" {...rest} />
                </div>
              </div>
              {project && (
                <div className="relative py-4">
                  <span aria-hidden="true" className={`absolute left-1/2 top-0 w-0.5 -translate-x-1/2 bg-sky-500/50 ${last ? 'h-1/2' : 'h-full'}`} />
                  <div className="relative mx-auto max-w-xl">{project}</div>
                </div>
              )}
            </div>

            <div className="pb-9 lg:hidden">
              {node}
              <ul className="relative ml-4">
                {s.items.map((it, k) => (
                  <li key={k} className="relative pl-5 pt-2.5">
                    <span aria-hidden="true" className={`absolute left-0 top-0 w-px bg-slate-700 ${k === s.items.length - 1 && !project ? 'h-[2.05rem]' : 'h-full'}`} />
                    <span aria-hidden="true" className="absolute left-0 top-[2.05rem] h-px w-5 bg-slate-700" />
                    <Item item={it} {...rest} />
                  </li>
                ))}
                {project && (
                  <li className="relative pl-5 pt-2.5">
                    <span aria-hidden="true" className="absolute left-0 top-0 h-[2.05rem] w-px bg-slate-700" />
                    <span aria-hidden="true" className="absolute left-0 top-[2.05rem] h-px w-5 bg-slate-700" />
                    {project}
                  </li>
                )}
              </ul>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
