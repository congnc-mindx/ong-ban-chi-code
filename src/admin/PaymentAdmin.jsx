import React, { useEffect, useMemo, useState } from 'react';
import { saveSite } from '../cms/api';
import { useCms } from '../cms/store';
import { PAYMENT } from '../data/payment';
import { Field, Input, TextArea, SaveBar, useSaver, Card } from './ui';

const base = import.meta.env.BASE_URL;

export default function PaymentAdmin() {
  const cms = useCms();
  const initial = useMemo(() => ({ ...PAYMENT, ...Object.fromEntries(Object.entries(cms.site?.payment || {}).filter(([, v]) => v)) }), [cms.version]); // eslint-disable-line react-hooks/exhaustive-deps
  const [p, setP] = useState(initial);
  const [imgOk, setImgOk] = useState(true);
  const saver = useSaver();
  useEffect(() => setP(initial), [initial]);
  const dirty = JSON.stringify(p) !== JSON.stringify(initial);
  const set = (patch) => setP((x) => ({ ...x, ...patch }));
  const src = /^https?:/.test(p.qrImage) ? p.qrImage : base + p.qrImage;

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_300px]">
      <Card title="Thông tin chuyển khoản">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Ảnh mã QR" hint="Link ảnh (https://…) hoặc đường dẫn trong thư mục public, vd payment/qr.png" className="sm:col-span-2">
            <Input value={p.qrImage} onChange={(v) => { setImgOk(true); set({ qrImage: v }); }} />
          </Field>
          <Field label="Ngân hàng / Ví"><Input value={p.bankName} onChange={(v) => set({ bankName: v })} placeholder="MB Bank" /></Field>
          <Field label="Số tài khoản"><Input value={p.accountNumber} onChange={(v) => set({ accountNumber: v })} /></Field>
          <Field label="Chủ tài khoản" className="sm:col-span-2"><Input value={p.accountName} onChange={(v) => set({ accountName: v.toUpperCase() })} placeholder="NGUYEN CHI CONG" /></Field>
          <Field label="Ghi chú thêm cho người mua (tùy chọn)" className="sm:col-span-2"><TextArea value={p.note} onChange={(v) => set({ note: v })} /></Field>
        </div>
      </Card>
      <Card title="Xem trước mã QR">
        {imgOk ? (
          <img src={src} alt="QR" onError={() => setImgOk(false)} className="aspect-square w-full rounded-2xl bg-white object-contain p-3" />
        ) : (
          <p className="rounded-xl border border-dashed border-slate-600 p-6 text-center text-xs text-slate-400">Chưa tải được ảnh — kiểm tra lại đường dẫn.</p>
        )}
      </Card>
      <div className="lg:col-span-2">
        <SaveBar
          dirty={dirty}
          saving={saver.saving}
          saved={saver.saved}
          error={saver.error}
          onReset={() => setP(initial)}
          onSave={() =>
            saver.run(async () => {
              await saveSite({ ...(cms.site || {}), payment: p });
              await cms.reload();
            })
          }
        />
      </div>
    </div>
  );
}
