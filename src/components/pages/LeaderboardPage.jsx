import React, { useEffect, useMemo, useState } from 'react';
import { Trophy, Flame, Zap, Crown, Medal, EyeOff, Eye, Loader2, Info } from 'lucide-react';
import { useI18n } from '../../i18n';
import { hrefFor } from '../../router';
import { isFirebaseConfigured, loadLeaderboard } from '../../firebase';
import { weekStart, weekStats } from '../../store/useLearner';

// =============================================================
//  BẢNG XẾP HẠNG  #/bang-xep-hang
//  Dữ liệu: leaderboard/{uid} — mỗi học viên tự cập nhật khi học (XP tổng,
//  XP tuần này, streak). Ai không muốn hiện có thể tự ẩn mình.
// =============================================================

const TXT = {
  vi: {
    title: 'Bảng xếp hạng',
    sub: 'Học lý thuyết, giải bài luyện code để nhận XP. Bảng tuần làm mới vào thứ Hai hằng tuần.',
    week: 'Tuần này',
    all: 'Mọi thời gian',
    you: 'Bạn',
    xpWeek: 'XP tuần',
    xpAll: 'Tổng XP',
    streak: 'ngày liên tiếp',
    empty: 'Chưa có ai trên bảng — học một bài để ghi tên đầu tiên!',
    joinTitle: 'Muốn có tên trên bảng?',
    joinSub: 'Đăng nhập rồi học lý thuyết hoặc giải bài tập để nhận XP.',
    join: 'Đăng nhập & bắt đầu',
    learn: 'Đi luyện code',
    hide: 'Ẩn tôi khỏi bảng xếp hạng',
    show: 'Hiện tôi trên bảng xếp hạng',
    hidden: 'Bạn đang ẩn khỏi bảng xếp hạng.',
    yourRank: 'Hạng của bạn',
    outside: 'ngoài top',
    offline: 'Bảng xếp hạng hoạt động khi website kết nối Firebase. Hiện chỉ thấy điểm của bạn trên máy này.',
    howTitle: 'Cách nhận XP',
    how: ['Đọc xong một bài lý thuyết: +10 XP', 'Giải đúng bài luyện code: +50 đến +130 XP tùy độ khó', 'Học mỗi ngày để giữ chuỗi 🔥'],
    loading: 'Đang tải…',
  },
  en: {
    title: 'Leaderboard',
    sub: 'Earn XP by reading lessons and solving exercises. The weekly board resets every Monday.',
    week: 'This week',
    all: 'All time',
    you: 'You',
    xpWeek: 'Week XP',
    xpAll: 'Total XP',
    streak: 'day streak',
    empty: 'Nobody here yet — finish a lesson to be first!',
    joinTitle: 'Want your name on the board?',
    joinSub: 'Log in, then read lessons or solve exercises to earn XP.',
    join: 'Log in & start',
    learn: 'Go practice',
    hide: 'Hide me from the leaderboard',
    show: 'Show me on the leaderboard',
    hidden: 'You are hidden from the leaderboard.',
    yourRank: 'Your rank',
    outside: 'outside the top',
    offline: 'The leaderboard works once the site is connected to Firebase. For now you only see your own score on this device.',
    howTitle: 'How to earn XP',
    how: ['Finish a theory lesson: +10 XP', 'Solve a practice exercise: +50 to +130 XP by difficulty', 'Learn daily to keep your 🔥 streak'],
    loading: 'Loading…',
  },
};

const MEDAL = ['text-amber-400', 'text-slate-300', 'text-orange-400'];

function Avatar({ name, size = 'h-10 w-10 text-sm', ring = '' }) {
  return (
    <span className={`flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-violet-600 font-extrabold text-white ${size} ${ring}`}>
      {(name || '?')[0].toUpperCase()}
    </span>
  );
}

export default function LeaderboardPage({ user, progress, streak, onOpenAuth, onSetHideRank }) {
  const { lang, num } = useI18n();
  const T = (k) => (TXT[lang] || TXT.vi)[k];
  const [mode, setMode] = useState('week');
  const [rows, setRows] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!isFirebaseConfigured) {
      setRows([]);
      return undefined;
    }
    let alive = true;
    setRows(null);
    setError(false);
    loadLeaderboard(mode === 'week' ? 'weekXp' : 'xp', 100)
      .then((r) => alive && setRows(r))
      .catch(() => alive && (setError(true), setRows([])));
    return () => {
      alive = false;
    };
  }, [mode, progress?.xp]);

  const thisWeek = weekStart();
  const me = user && progress && !progress.hideRank
    ? { uid: user.uid, name: user.name || user.username, username: user.username, xp: progress.xp, streak, ...weekStats(progress) }
    : null;

  const list = useMemo(() => {
    let r = (rows || []).filter((x) => (mode === 'week' ? x.weekStart === thisWeek && x.weekXp > 0 : x.xp > 0));
    // điểm của mình luôn mới nhất (kể cả khi chưa đồng bộ xong)
    if (me) {
      r = r.filter((x) => x.uid !== me.uid);
      if ((mode === 'week' ? me.weekXp : me.xp) > 0) r.push(me);
    }
    const key = mode === 'week' ? 'weekXp' : 'xp';
    return r.sort((a, b) => b[key] - a[key]).slice(0, 100);
  }, [rows, mode, me?.xp, me?.weekXp]); // eslint-disable-line react-hooks/exhaustive-deps

  const key = mode === 'week' ? 'weekXp' : 'xp';
  const myIndex = me ? list.findIndex((x) => x.uid === me.uid) : -1;
  const podium = list.slice(0, 3);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-400">
          <Trophy className="h-7 w-7" />
        </span>
        <h1 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">{T('title')}</h1>
        <p className="mx-auto mt-2 max-w-xl text-sm text-slate-400">{T('sub')}</p>
        <div className="mx-auto mt-6 inline-flex rounded-2xl border border-slate-800 bg-surface p-1">
          {[['week', T('week')], ['all', T('all')]].map(([id, label]) => (
            <button key={id} onClick={() => setMode(id)} className={`rounded-xl px-5 py-2 text-sm font-bold transition ${mode === id ? 'bg-sky-500 text-white' : 'text-slate-400 hover:text-white'}`}>
              {label}
            </button>
          ))}
        </div>
      </div>

      {!isFirebaseConfigured && (
        <p className="mt-6 flex items-start gap-2 rounded-2xl border border-slate-800 bg-surface p-4 text-xs text-slate-400">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" /> {T('offline')}
        </p>
      )}

      {rows === null ? (
        <p className="flex items-center justify-center gap-2 py-16 text-sm text-slate-500">
          <Loader2 className="h-4 w-4 animate-spin" /> {T('loading')}
        </p>
      ) : list.length === 0 ? (
        <p className="mt-10 rounded-2xl border border-dashed border-slate-800 p-10 text-center text-sm text-slate-500">{T('empty')}</p>
      ) : (
        <>
          {/* Bục vinh danh */}
          <div className="mt-10 grid grid-cols-3 items-end gap-2 sm:gap-4">
            {[1, 0, 2].map((pos) => {
              const r = podium[pos];
              if (!r) return <div key={pos} />;
              const h = ['h-36 sm:h-44', 'h-28 sm:h-36', 'h-24 sm:h-28'][pos];
              return (
                <div key={r.uid} className="flex flex-col items-center text-center">
                  {pos === 0 && <Crown className="mb-1 h-6 w-6 text-amber-400" />}
                  <Avatar name={r.name} size={pos === 0 ? 'h-16 w-16 text-xl' : 'h-12 w-12 text-base'} ring={`ring-4 ${pos === 0 ? 'ring-amber-400/60' : pos === 1 ? 'ring-slate-400/50' : 'ring-orange-400/50'}`} />
                  <p className="mt-2 w-full truncate text-sm font-bold text-white">{r.name}</p>
                  <p className="text-xs font-bold text-sky-300">{num(r[key])} XP</p>
                  <div className={`mt-2 flex w-full items-start justify-center rounded-t-2xl border border-b-0 border-slate-800 bg-gradient-to-b from-sky-500/15 to-transparent pt-3 ${h}`}>
                    <span className={`text-3xl font-black ${MEDAL[pos]}`}>{pos + 1}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Danh sách */}
          <ol className="overflow-hidden rounded-2xl border border-slate-800 bg-surface">
            {list.map((r, i) => {
              const mine = me && r.uid === me.uid;
              return (
                <li key={r.uid} className={`flex items-center gap-3 border-b border-slate-800/70 px-4 py-3 last:border-0 ${mine ? 'bg-sky-500/10' : ''}`}>
                  <span className={`w-8 text-center text-sm font-black ${i < 3 ? MEDAL[i] : 'text-slate-500'}`}>{i < 3 ? <Medal className="mx-auto h-5 w-5" /> : i + 1}</span>
                  <Avatar name={r.name} size="h-9 w-9 text-sm" />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2">
                      <span className="truncate text-sm font-bold text-white">{r.name}</span>
                      {mine && <span className="rounded bg-sky-500/20 px-1.5 py-0.5 text-[10px] font-bold text-sky-300">{T('you')}</span>}
                    </span>
                    {r.username && <span className="block truncate text-xs text-slate-500">@{r.username}</span>}
                  </span>
                  {r.streak > 0 && (
                    <span className="hidden items-center gap-1 text-xs font-semibold text-orange-400 sm:flex" title={`${r.streak} ${T('streak')}`}>
                      <Flame className="h-3.5 w-3.5" /> {r.streak}
                    </span>
                  )}
                  <span className="flex w-24 items-center justify-end gap-1 text-sm font-extrabold text-sky-300">
                    <Zap className="h-3.5 w-3.5" /> {num(r[key])}
                  </span>
                </li>
              );
            })}
          </ol>
        </>
      )}

      {/* Của tôi */}
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
        {user ? (
          <div className="rounded-2xl border border-slate-800 bg-surface p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{T('yourRank')}</p>
            {progress?.hideRank ? (
              <p className="mt-2 text-sm text-slate-400">{T('hidden')}</p>
            ) : (
              <p className="mt-2 text-3xl font-black text-white">
                {myIndex >= 0 ? `#${myIndex + 1}` : '—'}
                <span className="ml-2 text-sm font-bold text-sky-300">
                  {num(mode === 'week' ? weekStats(progress).weekXp : progress.xp)} XP
                </span>
              </p>
            )}
            <button onClick={() => onSetHideRank(!progress?.hideRank)} className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-white">
              {progress?.hideRank ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
              {progress?.hideRank ? T('show') : T('hide')}
            </button>
          </div>
        ) : (
          <div className="rounded-2xl border border-sky-500/30 bg-sky-500/10 p-5">
            <p className="text-base font-extrabold text-white">{T('joinTitle')}</p>
            <p className="mt-1 text-sm text-slate-300">{T('joinSub')}</p>
            <button onClick={onOpenAuth} className="mt-4 rounded-xl bg-sky-500 px-4 py-2 text-sm font-bold text-white hover:bg-sky-600">
              {T('join')}
            </button>
          </div>
        )}
        <div className="rounded-2xl border border-slate-800 bg-surface p-5">
          <p className="text-base font-extrabold text-white">{T('howTitle')}</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            {T('how').map((h) => (
              <li key={h} className="flex gap-2">
                <Zap className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" /> {h}
              </li>
            ))}
          </ul>
          <a href={hrefFor('practice')} className="mt-4 inline-block text-sm font-bold text-sky-400 hover:underline">
            {T('learn')} →
          </a>
        </div>
      </div>
      {error && <p className="mt-4 text-center text-xs text-rose-400">⚠️ Firestore</p>}
    </div>
  );
}
