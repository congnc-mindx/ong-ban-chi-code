import React, { useEffect, useMemo, useState } from 'react';
import { Search, RefreshCw, Lock, Unlock, BookOpen, X, Trash2, Flame, Zap, Code2, GraduationCap, ChevronRight } from 'lucide-react';
import { loadMembers, setMemberCourses, setMemberLocked, deleteMemberData, ADMIN_EMAIL } from '../cms/api';
import { getCourses } from '../data/courses';
import { Btn, Card, useSaver, inputCls } from './ui';

// =============================================================
//  QUẢN LÝ THÀNH VIÊN
//  Xem danh sách, tìm kiếm, mở/thu hồi khóa học, khóa/mở tài khoản.
//  (Xóa hẳn tài khoản đăng nhập phải làm trong Firebase Console → Authentication.)
// =============================================================

const SORTS = {
  recent: { label: 'Hoạt động gần đây', fn: (a, b) => (b.lastActive || '').localeCompare(a.lastActive || '') || b.updatedAt - a.updatedAt },
  xp: { label: 'XP cao nhất', fn: (a, b) => b.xp - a.xp },
  name: { label: 'Tên A → Z', fn: (a, b) => (a.username || a.displayName).localeCompare(b.username || b.displayName) },
};

const shownEmail = (e) => (String(e).endsWith('.invalid') ? '' : e);

function Avatar({ m, size = 'h-10 w-10 text-sm' }) {
  const ch = (m.displayName || m.username || '?')[0].toUpperCase();
  return <span className={`flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-indigo-600 font-bold text-white ${size}`}>{ch}</span>;
}

function MemberDrawer({ m, onClose, onChanged, onRemoved }) {
  const courses = getCourses();
  const [owned, setOwned] = useState(m.ownedCourseIds);
  const [reason, setReason] = useState(m.lockReason);
  const saver = useSaver();
  const dirty = JSON.stringify([...owned].sort()) !== JSON.stringify([...m.ownedCourseIds].sort());
  const toggle = (id) => setOwned((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]));

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <aside className="flex h-full w-full max-w-md flex-col overflow-y-auto border-l border-slate-800 bg-surface p-5 animate-[pop_.15s_ease-out]">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <Avatar m={m} size="h-12 w-12 text-base" />
            <div className="min-w-0">
              <p className="truncate text-base font-extrabold text-white">{m.displayName || m.username || 'Chưa đặt tên'}</p>
              <p className="truncate text-xs text-slate-400">@{m.username || '—'} {shownEmail(m.email) && `· ${shownEmail(m.email)}`}</p>
            </div>
          </div>
          <button onClick={onClose} aria-label="Đóng" className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-4 gap-2 text-center">
          {[
            [Zap, 'XP', m.xp, 'text-sky-400'],
            [Flame, 'Chuỗi', m.streak, 'text-amber-400'],
            [Code2, 'Bài code', m.solved, 'text-emerald-400'],
            [GraduationCap, 'Lý thuyết', m.read, 'text-violet-400'],
          ].map(([Icon, label, v, c]) => (
            <div key={label} className="rounded-xl border border-slate-800 bg-canvas p-2.5">
              <Icon className={`mx-auto h-4 w-4 ${c}`} />
              <p className="mt-1 text-sm font-extrabold text-white">{v}</p>
              <p className="text-[10px] text-slate-500">{label}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[11px] text-slate-500">
          Hoạt động gần nhất: {m.lastActive || 'chưa có'} · UID: <span className="font-mono">{m.uid}</span>
        </p>
        {m.bio && <p className="mt-3 rounded-xl bg-canvas p-3 text-xs italic text-slate-300">“{m.bio}”</p>}

        <h3 className="mt-6 flex items-center gap-2 text-sm font-bold text-white">
          <BookOpen className="h-4 w-4 text-sky-400" /> Khóa học đã mở
        </h3>
        <p className="mt-1 text-[11px] text-slate-500">Tích để mở khóa thủ công (tặng khóa, học viên trả tiền mặt...), bỏ tích để thu hồi.</p>
        <div className="mt-3 space-y-1.5">
          {courses.map((c) => (
            <label key={c.id} className={`flex cursor-pointer items-center gap-3 rounded-xl border px-3 py-2.5 text-sm transition ${owned.includes(c.id) ? 'border-sky-500/50 bg-sky-500/10 text-white' : 'border-slate-800 text-slate-300 hover:border-slate-700'}`}>
              <input type="checkbox" checked={owned.includes(c.id)} onChange={() => toggle(c.id)} className="accent-sky-500" />
              <span className="min-w-0 flex-1 truncate">{c.title}</span>
              <span className="shrink-0 text-[11px] text-slate-500">{c.price ? `${c.price.toLocaleString('vi-VN')}đ` : 'Miễn phí'}</span>
            </label>
          ))}
        </div>
        {dirty && (
          <Btn
            variant="primary"
            busy={saver.saving}
            className="mt-3"
            onClick={() => saver.run(async () => {
              await setMemberCourses(m.uid, owned);
              onChanged({ ...m, ownedCourseIds: owned });
            })}
          >
            Lưu khóa học
          </Btn>
        )}

        <div className={`mt-8 rounded-2xl border p-4 ${m.locked ? 'border-emerald-500/30 bg-emerald-500/5' : 'border-rose-500/30 bg-rose-500/5'}`}>
          <h3 className="flex items-center gap-2 text-sm font-bold text-white">
            {m.locked ? <Unlock className="h-4 w-4 text-emerald-400" /> : <Lock className="h-4 w-4 text-rose-400" />}
            {m.locked ? 'Tài khoản đang bị khóa' : 'Khóa tài khoản'}
          </h3>
          <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
            {m.locked
              ? `Lý do: ${m.lockReason || '(không ghi)'}. Mở khóa để thành viên đăng nhập và học tiếp.`
              : 'Thành viên bị khóa sẽ tự đăng xuất, không lưu được tiến độ, không đặt mua được khóa học.'}
          </p>
          {!m.locked && (
            <input value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Lý do (VD: spam bình luận)" className={`${inputCls} mt-3`} />
          )}
          <Btn
            variant={m.locked ? 'success' : 'danger'}
            busy={saver.saving}
            className="mt-3"
            onClick={() => {
              if (!m.locked && !window.confirm(`Khóa tài khoản @${m.username || m.uid}?`)) return;
              saver.run(async () => {
                await setMemberLocked(m.uid, !m.locked, reason);
                onChanged({ ...m, locked: !m.locked, lockReason: m.locked ? '' : reason });
              });
            }}
          >
            {m.locked ? <Unlock className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
            {m.locked ? 'Mở khóa' : 'Khóa tài khoản'}
          </Btn>
        </div>
        <div className="mt-4 rounded-2xl border border-rose-500/30 bg-rose-500/5 p-4">
          <h3 className="flex items-center gap-2 text-sm font-bold text-white">
            <Trash2 className="h-4 w-4 text-rose-400" /> Xóa hồ sơ thành viên
          </h3>
          <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
            Xóa hồ sơ, XP, tiến độ, khóa học đã mở, bình luận và tên trên bảng xếp hạng. Tài khoản đăng nhập vẫn còn — muốn chặn hẳn thì xóa thêm trong Firebase Console → Authentication, hoặc dùng “Khóa tài khoản” ở trên.
          </p>
          <Btn
            variant="danger"
            busy={saver.saving}
            className="mt-3"
            onClick={() => {
              if (window.prompt(`Gõ ${m.username || 'XOA'} để xác nhận xóa`) !== (m.username || 'XOA')) return;
              saver.run(async () => {
                await deleteMemberData(m);
                onRemoved(m.uid);
              });
            }}
          >
            <Trash2 className="h-3.5 w-3.5" /> Xóa hồ sơ
          </Btn>
        </div>
        {saver.error && <p className="mt-3 text-xs text-rose-400">{saver.error}</p>}
        {saver.saved && <p className="mt-3 text-xs text-emerald-400">Đã lưu.</p>}
      </aside>
    </div>
  );
}

export default function MembersAdmin() {
  const [members, setMembers] = useState(null);
  const [error, setError] = useState('');
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('recent');
  const [openUid, setOpenUid] = useState(null);

  const load = async () => {
    setMembers(null);
    setError('');
    try {
      setMembers(await loadMembers());
    } catch (e) {
      setError(e?.code === 'permission-denied' ? 'Không có quyền đọc thành viên — kiểm tra Rules trong Firebase Console.' : String(e?.message || e));
      setMembers([]);
    }
  };
  useEffect(() => {
    load();
  }, []);

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return (members || [])
      .filter((m) => m.email !== ADMIN_EMAIL)
      .filter((m) => filter === 'all' || (filter === 'locked' ? m.locked : filter === 'buyers' ? m.ownedCourseIds.length > 0 : !m.locked))
      .filter((m) => !s || [m.username, m.displayName, m.email, m.uid].some((v) => String(v).toLowerCase().includes(s)))
      .sort(SORTS[sort].fn);
  }, [members, q, filter, sort]);

  const all = (members || []).filter((m) => m.email !== ADMIN_EMAIL);
  const today = new Date().toISOString().slice(0, 10);
  const opened = all.find((m) => m.uid === openUid);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          ['Thành viên', all.length, 'text-white'],
          ['Học hôm nay', all.filter((m) => m.lastActive === today).length, 'text-emerald-300'],
          ['Đã mua khóa', all.filter((m) => m.ownedCourseIds.length).length, 'text-sky-300'],
          ['Đang bị khóa', all.filter((m) => m.locked).length, 'text-rose-300'],
        ].map(([label, v, c]) => (
          <div key={label} className="rounded-2xl border border-slate-800 bg-surface p-4">
            <p className="text-[11px] text-slate-500">{label}</p>
            <p className={`mt-1 text-xl font-extrabold ${c}`}>{members ? v : '…'}</p>
          </div>
        ))}
      </div>

      <Card>
        <div className="flex flex-wrap gap-2">
          <div className="relative min-w-[200px] flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tìm username, tên, email, UID…" className={`${inputCls} pl-8`} />
          </div>
          <div className="flex rounded-xl border border-slate-800 bg-canvas p-1 text-xs font-bold">
            {[['all', 'Tất cả'], ['active', 'Hoạt động'], ['buyers', 'Đã mua'], ['locked', 'Bị khóa']].map(([id, label]) => (
              <button key={id} onClick={() => setFilter(id)} className={`rounded-lg px-3 py-1.5 ${filter === id ? 'bg-slate-700 text-white' : 'text-slate-400'}`}>
                {label}
              </button>
            ))}
          </div>
          <div className="w-full sm:w-48">
            <select value={sort} onChange={(e) => setSort(e.target.value)} className={inputCls}>
              {Object.entries(SORTS).map(([id, s]) => (
                <option key={id} value={id}>{s.label}</option>
              ))}
            </select>
          </div>
          <Btn onClick={load}>
            <RefreshCw className="h-3.5 w-3.5" /> Tải lại
          </Btn>
        </div>
      </Card>

      {error && <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-200">{error}</p>}

      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-surface">
        <div className="hidden grid-cols-[minmax(0,2.2fr)_repeat(4,minmax(0,0.7fr))_minmax(0,1fr)_24px] gap-3 border-b border-slate-800 px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 lg:grid">
          <span>Thành viên</span><span>XP</span><span>Chuỗi</span><span>Bài code</span><span>Khóa học</span><span>Hoạt động</span><span />
        </div>
        {members === null ? (
          <p className="py-10 text-center text-sm text-slate-500">Đang tải…</p>
        ) : list.length === 0 ? (
          <p className="py-10 text-center text-sm text-slate-500">Không có thành viên nào.</p>
        ) : (
          list.map((m) => (
            <button
              key={m.uid}
              onClick={() => setOpenUid(m.uid)}
              className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-slate-800/70 px-4 py-3 text-left transition last:border-0 hover:bg-slate-800/40 lg:grid-cols-[minmax(0,2.2fr)_repeat(4,minmax(0,0.7fr))_minmax(0,1fr)_24px]"
            >
              <span className="flex min-w-0 items-center gap-3">
                <Avatar m={m} />
                <span className="min-w-0">
                  <span className="flex items-center gap-2">
                    <span className="truncate text-sm font-bold text-white">{m.displayName || m.username || 'Chưa đặt tên'}</span>
                    {m.locked && <span className="rounded-full bg-rose-500/15 px-2 py-0.5 text-[10px] font-bold text-rose-300">Bị khóa</span>}
                  </span>
                  <span className="block truncate text-xs text-slate-500">@{m.username || '—'} {shownEmail(m.email) && `· ${shownEmail(m.email)}`}</span>
                </span>
              </span>
              <span className="hidden text-sm font-bold text-sky-300 lg:block">{m.xp}</span>
              <span className="hidden text-sm text-slate-300 lg:block">🔥 {m.streak}</span>
              <span className="hidden text-sm text-slate-300 lg:block">{m.solved}</span>
              <span className="hidden text-sm text-slate-300 lg:block">{m.ownedCourseIds.length}</span>
              <span className="hidden text-xs text-slate-400 lg:block">{m.lastActive || '—'}</span>
              <ChevronRight className="h-4 w-4 text-slate-500" />
            </button>
          ))
        )}
      </div>

      {opened && (
        <MemberDrawer
          key={opened.uid}
          m={opened}
          onClose={() => setOpenUid(null)}
          onChanged={(nm) => setMembers((ms) => ms.map((x) => (x.uid === nm.uid ? nm : x)))}
          onRemoved={(uid) => {
            setOpenUid(null);
            setMembers((ms) => ms.filter((x) => x.uid !== uid));
          }}
        />
      )}
    </div>
  );
}
