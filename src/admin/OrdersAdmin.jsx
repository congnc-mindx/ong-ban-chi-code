import React, { useEffect, useState } from 'react';
import { RefreshCw, CheckCircle2, Clock, XCircle, Copy } from 'lucide-react';
import { loadAllOrders, confirmOrder, cancelOrder } from '../cms/api';
import { Btn, Card, useSaver } from './ui';

const money = (n) => `${Number(n || 0).toLocaleString('vi-VN')}đ`;
const STATUS = {
  pending: { label: 'Chờ xác nhận', cls: 'bg-amber-500/15 text-amber-300', Icon: Clock },
  paid: { label: 'Đã thanh toán', cls: 'bg-emerald-500/15 text-emerald-300', Icon: CheckCircle2 },
  cancelled: { label: 'Đã hủy', cls: 'bg-slate-700/60 text-slate-400', Icon: XCircle },
};

export default function OrdersAdmin({ onCount }) {
  const [orders, setOrders] = useState(null);
  const [filter, setFilter] = useState('pending');
  const [busy, setBusy] = useState('');
  const saver = useSaver();

  const load = async () => {
    setOrders(null);
    try {
      const list = await loadAllOrders();
      setOrders(list);
      onCount?.(list.filter((o) => o.status === 'pending').length);
    } catch (e) {
      saver.setError(e?.code === 'permission-denied' ? 'Không có quyền đọc đơn — kiểm tra Firestore Rules' : String(e?.message || e));
      setOrders([]);
    }
  };
  useEffect(() => {
    load();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const act = async (o, fn) => {
    setBusy(o.code);
    const ok = await saver.run(() => fn(o));
    setBusy('');
    if (ok) load();
  };

  const shown = (orders || []).filter((o) => filter === 'all' || o.status === filter);
  const revenue = (orders || []).filter((o) => o.status === 'paid').reduce((s, o) => s + (o.amount || 0), 0);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          ['Chờ xác nhận', (orders || []).filter((o) => o.status === 'pending').length, 'text-amber-300'],
          ['Đã thanh toán', (orders || []).filter((o) => o.status === 'paid').length, 'text-emerald-300'],
          ['Tổng đơn', (orders || []).length, 'text-white'],
          ['Doanh thu đã nhận', money(revenue), 'text-sky-300'],
        ].map(([label, v, cls]) => (
          <div key={label} className="rounded-2xl border border-slate-800 bg-[#0F172A] p-4">
            <p className="text-[11px] text-slate-500">{label}</p>
            <p className={`mt-1 text-xl font-extrabold ${cls}`}>{v}</p>
          </div>
        ))}
      </div>

      <Card
        title="Đơn hàng"
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex rounded-xl border border-slate-800 bg-[#0B1120] p-1 text-xs font-bold">
              {[
                ['pending', 'Chờ xác nhận'],
                ['paid', 'Đã thanh toán'],
                ['all', 'Tất cả'],
              ].map(([id, label]) => (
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
        {saver.error && <p className="mb-3 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">{saver.error}</p>}
        <p className="-mt-1 mb-4 text-[11px] text-slate-500">
          Mở app ngân hàng, đối chiếu <b>nội dung chuyển khoản = mã đơn</b> và số tiền, rồi bấm “Xác nhận đã nhận tiền” — khóa học tự mở trong tài khoản người mua.
        </p>
        {orders === null ? (
          <p className="py-8 text-center text-sm text-slate-500">Đang tải…</p>
        ) : shown.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-500">Không có đơn nào.</p>
        ) : (
          <div className="space-y-3">
            {shown.map((o) => {
              const st = STATUS[o.status] || STATUS.pending;
              return (
                <div key={o.code} className="flex flex-col gap-3 rounded-xl border border-slate-800 bg-[#0B1120] p-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <button onClick={() => navigator.clipboard?.writeText(o.code)} className="inline-flex items-center gap-1 font-mono text-sm font-bold text-white hover:text-sky-300" title="Sao chép mã">
                        {o.code} <Copy className="h-3 w-3 text-slate-500" />
                      </button>
                      <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${st.cls}`}>
                        <st.Icon className="h-3 w-3" /> {st.label}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-400">
                      {o.username ? `@${o.username}` : ''} {o.email ? `· ${o.email}` : ''} {o.createdAt ? `· ${new Date(o.createdAt).toLocaleString('vi-VN')}` : ''}
                    </p>
                    <p className="mt-1 truncate text-xs text-slate-300">{(o.items || []).map((i) => i.title).join(', ')}</p>
                  </div>
                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    <span className="mr-2 text-base font-extrabold text-sky-300">{money(o.amount)}</span>
                    {o.status === 'pending' && (
                      <>
                        <Btn variant="danger" busy={busy === o.code} onClick={() => confirm(`Hủy đơn ${o.code}?`) && act(o, cancelOrder)}>
                          Hủy
                        </Btn>
                        <Btn variant="success" busy={busy === o.code} onClick={() => confirm(`Đã nhận ${money(o.amount)} với nội dung ${o.code}?`) && act(o, confirmOrder)}>
                          <CheckCircle2 className="h-3.5 w-3.5" /> Xác nhận đã nhận tiền
                        </Btn>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
}
