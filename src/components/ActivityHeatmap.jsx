import React, { useEffect, useMemo, useRef } from 'react';
import { Flame, Trophy, CalendarCheck, Zap } from 'lucide-react';
import { useI18n } from '../i18n';
import { dayKey } from '../store/useLearner';

// Bản đồ hoạt động 12 tháng (53 tuần × 7 ngày), tuần bắt đầu Thứ Hai.
const LEVELS = ['bg-slate-800/70', 'bg-sky-900', 'bg-sky-700', 'bg-sky-500', 'bg-emerald-400'];
const level = (n) => (n <= 0 ? 0 : n === 1 ? 1 : n <= 3 ? 2 : n <= 5 ? 3 : 4);

function longestStreak(activity) {
  const days = Object.keys(activity).filter((k) => activity[k] > 0).sort();
  let best = 0;
  let run = 0;
  let prev = null;
  for (const k of days) {
    const d = new Date(`${k}T00:00:00`);
    run = prev && (d - prev) / 86400000 === 1 ? run + 1 : 1;
    best = Math.max(best, run);
    prev = d;
  }
  return best;
}

export default function ActivityHeatmap({ activity = {}, streak = 0 }) {
  const { t, lang, date } = useI18n();
  const scroller = useRef(null);
  const locale = lang === 'vi' ? 'vi-VN' : 'en-US';

  const { weeks, months, total, activeDays, best } = useMemo(() => {
    const today = new Date();
    const dow = (today.getDay() + 6) % 7; // 0 = Thứ Hai
    const start = new Date(today.getFullYear(), today.getMonth(), today.getDate() - dow - 7 * 52);
    const weeks = [];
    const months = [];
    let total = 0;
    let activeDays = 0;
    let best = null;
    for (let w = 0; w < 53; w++) {
      const col = [];
      for (let d = 0; d < 7; d++) {
        const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + w * 7 + d);
        const key = dayKey(date);
        const count = activity[key] || 0;
        const future = date > today;
        if (!future) {
          total += count;
          if (count > 0) activeDays++;
          if (count > 0 && (!best || count > best.count)) best = { key, count };
        }
        col.push({ key, date, count, future });
      }
      // Nhãn tháng ở tuần chứa ngày 1 (bỏ nhãn nếu quá sát nhãn trước)
      const first = col.find((c) => c.date.getDate() === 1);
      if (first && (!months.length || w - months[months.length - 1].w >= 3)) months.push({ w, date: first.date });
      weeks.push(col);
    }
    return { weeks, months, total, activeDays, best };
  }, [activity]);

  // Điện thoại: cuộn sẵn về tuần gần nhất
  useEffect(() => {
    if (scroller.current) scroller.current.scrollLeft = scroller.current.scrollWidth;
  }, [weeks]);

  const todayKey = dayKey();
  const monthLabel = (d) => (lang === 'vi' ? `Th${d.getMonth() + 1}` : d.toLocaleDateString(locale, { month: 'short' }));
  const dayLabels = lang === 'vi' ? ['T2', 'T4', 'T6'] : ['Mon', 'Wed', 'Fri'];
  const stats = [
    { icon: Flame, color: 'text-amber-400', label: t('acc.currentStreak'), value: t('dash.days', { n: streak }) },
    { icon: Trophy, color: 'text-sky-400', label: t('acc.longestStreak'), value: t('dash.days', { n: longestStreak(activity) }) },
    { icon: CalendarCheck, color: 'text-emerald-400', label: t('acc.activeDays'), value: activeDays },
    { icon: Zap, color: 'text-violet-300', label: t('acc.bestDay'), value: best ? `${best.count} · ${date(best.key)}` : '—' },
  ];

  return (
    <section className="rounded-2xl border border-slate-800 bg-[#0F172A] p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-base font-bold text-white">{t('acc.yearTotal', { n: total })}</h2>
        <p className="text-xs text-slate-500">{t('dash.heatSub')}</p>
      </div>

      <div ref={scroller} className="overflow-x-auto pb-2 [scrollbar-width:thin]">
        <div className="flex w-max gap-2">
          {/* nhãn thứ */}
          <div className="sticky left-0 z-10 bg-[#0F172A] pr-1.5 pt-5 text-[10px] text-slate-500" style={{ display: 'grid', gridTemplateRows: 'repeat(7, var(--cell))', rowGap: 'var(--gap)' }}>
            {[dayLabels[0], null, dayLabels[1], null, dayLabels[2], null, null].map((l, i) => (
              <span key={i} className="flex items-center whitespace-nowrap leading-none">
                {l}
              </span>
            ))}
          </div>
          <div>
            {/* nhãn tháng */}
            <div className="relative h-5 text-[10px] text-slate-500">
              {months.map((m) => (
                <span key={m.w} className="absolute top-0 whitespace-nowrap" style={{ left: `calc(${m.w} * (var(--cell) + var(--gap)))` }}>
                  {monthLabel(m.date)}
                </span>
              ))}
            </div>
            {/* ô ngày: 7 hàng cố định, cột tự chảy theo tuần */}
            <div
              style={{
                display: 'grid',
                gridTemplateRows: 'repeat(7, var(--cell))',
                gridAutoFlow: 'column',
                gridAutoColumns: 'var(--cell)',
                gap: 'var(--gap)',
              }}
            >
              {weeks.flat().map((c) => (
                <span
                  key={c.key}
                  title={c.future ? undefined : t('dash.heatCell', { day: date(c.key), val: c.count })}
                  className={`rounded-[3px] transition ${c.future ? 'opacity-0' : `${LEVELS[level(c.count)]} hover:ring-2 hover:ring-sky-300/70`} ${
                    c.key === todayKey ? 'ring-1 ring-sky-300' : ''
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        {total === 0 ? <p className="text-xs text-slate-500">{t('acc.heatEmpty')}</p> : <span />}
        <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
          <span>{t('dash.less')}</span>
          {LEVELS.map((c) => (
            <span key={c} className={`h-[11px] w-[11px] rounded-[3px] ${c}`} />
          ))}
          <span>{t('dash.more')}</span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-800 pt-4 lg:grid-cols-4">
        {stats.map(({ icon: Icon, color, label, value }) => (
          <div key={label} className="flex items-center gap-2.5 rounded-xl bg-[#0B1120] px-3 py-2.5">
            <Icon className={`h-4 w-4 shrink-0 ${color}`} />
            <div className="min-w-0">
              <p className="truncate text-[11px] text-slate-500">{label}</p>
              <p className="truncate text-sm font-bold text-white">{value}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
