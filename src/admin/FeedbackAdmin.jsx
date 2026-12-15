import React, { useEffect, useState } from 'react';
import { RefreshCw, Lightbulb, Bug, Heart, Check, Trash2, Mail, RotateCcw, Send } from 'lucide-react';
import { loadFeedback, setFeedbackStatus, deleteFeedback } from '../cms/api';
import { Btn, Card, IconBtn } from './ui';

const KIND = {
  idea: { label: 'Ý tưởng', icon: Lightbulb, cls: 'text-amber-400 bg-amber-500/15' },
  bug: { label: 'Báo lỗi', icon: Bug, cls: 'text-rose-400 bg-rose-500/15' },
  love: { label: 'Lời khen', icon: Heart, cls: 'text-pink-400 bg-pink-500/15' },
  contact: { label: 'Liên hệ', icon: Send, cls: 'text-sky-300 bg-sky-500/15' },
};

export default function FeedbackAdmin({ onCount }) {
  const [items, setItems] = useState(null);
  const [filter, setFilter] = useState('new');
  const [error, setError] = useState('');

  const load = async () => {
    setItems(null);
    setError('');
    try {
      const list = await loadFeedback();
      setItems(list);
      onCount?.(list.filter((f) => f.status === 'new').length);
    } catch (e) {
      setError(e?.code === 'permission-denied' ? 'Không có quyền đọc góp ý — kiểm tra Rules trong Firebase Console.' : String(e?.message || e));
      setItems([]);
    }
  };
  useEffect(() => {
    load();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const update = async (f, status) => {
    await setFeedbackStatus(f.id, status);
    setItems((xs) => xs.map((x) => (x.id === f.id ? { ...x, status } : x)));
  };
  const remove = async (f) => {
    if (!window.confirm('Xóa hẳn góp ý này?')) return;
    await deleteFeedback(f.id);
    setItems((xs) => xs.filter((x) => x.id !== f.id));
  };

  const shown = (items || []).filter((f) => filter === 'all' || (filter === 'new' ? f.status === 'new' : filter === f.kind));

  return (
    <div className="space-y-5">
      <Card
        title={`Góp ý từ người dùng · ${(items || []).filter((f) => f.status === 'new').length} chưa đọc`}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex rounded-xl border border-slate-800 bg-canvas p-1 text-xs font-bold">
              {[['new', 'Chưa đọc'], ['contact', 'Liên hệ'], ['idea', 'Ý tưởng'], ['bug', 'Báo lỗi'], ['love', 'Lời khen'], ['all', 'Tất cả']].map(([id, label]) => (
                <button key={id} onClick={() => setFilter(id)} className={`rounded-lg px-3 py-1.5 ${filter === id ? 'bg-slate-700 text-white' : 'text-slate-400'}`}>
                  {label}
                </button>
              ))}
            </div>
            <Btn onClick={load}>
              <RefreshCw className="h-3.5 w-3.5" /> Tải lại
            </Btn>
          </div>
        }
      >
        {error && <p className="mb-3 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">{error}</p>}
        {items === null ? (
          <p className="py-8 text-center text-sm text-slate-500">Đang tải…</p>
        ) : shown.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-500">Không có góp ý nào.</p>
        ) : (
          <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
            {shown.map((f) => {
              const k = KIND[f.kind] || KIND.idea;
              return (
                <article key={f.id} className={`rounded-xl border bg-canvas p-4 ${f.status === 'new' ? 'border-sky-500/40' : 'border-slate-800 opacity-75'}`}>
                  <header className="flex items-center justify-between gap-2">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold ${k.cls}`}>
                      <k.icon className="h-3.5 w-3.5" /> {k.label}
                    </span>
                    <span className="text-[11px] text-slate-500">{f.createdAt ? new Date(f.createdAt).toLocaleString('vi-VN') : ''}</span>
                  </header>
                  <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-200">{f.message}</p>
                  <footer className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 pt-3">
                    <span className="min-w-0 truncate text-[11px] text-slate-500">
                      {f.name ? `${f.name} · ` : ''}{f.username ? `@${f.username}` : 'Khách'}{f.email ? ` · ${f.email}` : ''} {f.page && `· trang ${f.page}`}
                    </span>
                    <span className="flex items-center gap-1">
                      {f.email && (
                        <a href={`mailto:${f.email}?subject=${encodeURIComponent('Trả lời góp ý — Ông Bạn Chí Code')}`} title={`Trả lời ${f.email}`} className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-sky-300">
                          <Mail className="h-4 w-4" />
                        </a>
                      )}
                      {f.status === 'new' ? (
                        <IconBtn label="Đánh dấu đã đọc" onClick={() => update(f, 'done')}><Check className="h-4 w-4" /></IconBtn>
                      ) : (
                        <IconBtn label="Đánh dấu chưa đọc" onClick={() => update(f, 'new')}><RotateCcw className="h-4 w-4" /></IconBtn>
                      )}
                      <IconBtn label="Xóa" danger onClick={() => remove(f)}><Trash2 className="h-4 w-4" /></IconBtn>
                    </span>
                  </footer>
                </article>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
}
