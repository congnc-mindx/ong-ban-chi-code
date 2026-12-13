import React, { useEffect, useMemo, useState } from 'react';
import { Plus, Trash2, ChevronUp, ChevronDown, Star, AlertTriangle } from 'lucide-react';
import { saveSite } from '../cms/api';
import { useCms } from '../cms/store';
import { TESTIMONIALS } from '../data/testimonials';
import { Field, Input, TextArea, Toggle, Btn, SaveBar, useSaver, Card, IconBtn } from './ui';

const blank = () => ({ name: '', role: { vi: '', en: '' }, quote: { vi: '', en: '' }, avatar: '', rating: 5, source: '', hidden: false });

export default function TestimonialsAdmin() {
  const cms = useCms();
  const initial = useMemo(() => (cms.site?.testimonials?.length ? cms.site.testimonials : TESTIMONIALS).map((x) => ({ ...blank(), ...x })), [cms.version]); // eslint-disable-line react-hooks/exhaustive-deps
  const [items, setItems] = useState(initial);
  const saver = useSaver();
  useEffect(() => setItems(initial), [initial]);
  const dirty = JSON.stringify(items) !== JSON.stringify(initial);
  const set = (i, patch) => setItems((xs) => xs.map((x, k) => (k === i ? { ...x, ...patch } : x)));
  const move = (i, d) =>
    setItems((xs) => {
      const n = [...xs];
      [n[i], n[i + d]] = [n[i + d], n[i]];
      return n;
    });

  return (
    <div className="space-y-5">
      <Card>
        <p className="flex items-start gap-2 text-xs leading-relaxed text-amber-200">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
          Chỉ đăng cảm nhận thật, đã được học viên/phụ huynh đồng ý cho đăng. Cảm nhận tự viết rồi đăng như thật là quảng cáo gian dối.
        </p>
      </Card>
      {items.map((it, i) => (
        <Card
          key={i}
          title={it.name || `Cảm nhận #${i + 1}`}
          actions={
            <div className="flex items-center gap-1.5">
              <Toggle checked={!it.hidden} onChange={(v) => set(i, { hidden: !v })} label="Hiện" />
              <IconBtn label="Lên" disabled={i === 0} onClick={() => move(i, -1)}><ChevronUp className="h-4 w-4" /></IconBtn>
              <IconBtn label="Xuống" disabled={i === items.length - 1} onClick={() => move(i, 1)}><ChevronDown className="h-4 w-4" /></IconBtn>
              <IconBtn label="Xóa" danger onClick={() => setItems((xs) => xs.filter((_, k) => k !== i))}><Trash2 className="h-4 w-4" /></IconBtn>
            </div>
          }
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Field label="Tên"><Input value={it.name} onChange={(v) => set(i, { name: v })} /></Field>
            <Field label="Vai trò (VI)"><Input value={it.role.vi} onChange={(v) => set(i, { role: { ...it.role, vi: v } })} placeholder="Học sinh lớp 8" /></Field>
            <Field label="Vai trò (EN)"><Input value={it.role.en} onChange={(v) => set(i, { role: { ...it.role, en: v } })} placeholder="Grade 8 student" /></Field>
            <Field label="Nguồn (tùy chọn)"><Input value={it.source} onChange={(v) => set(i, { source: v })} placeholder="Bình luận YouTube" /></Field>
            <Field label="Cảm nhận (VI)" className="sm:col-span-2"><TextArea value={it.quote.vi} onChange={(v) => set(i, { quote: { ...it.quote, vi: v } })} /></Field>
            <Field label="Cảm nhận (EN, tùy chọn)" className="sm:col-span-2"><TextArea value={it.quote.en} onChange={(v) => set(i, { quote: { ...it.quote, en: v } })} /></Field>
            <Field label="Link ảnh đại diện (tùy chọn)" className="sm:col-span-2"><Input value={it.avatar} onChange={(v) => set(i, { avatar: v })} placeholder="https://…" /></Field>
            <Field label="Số sao">
              <div className="flex gap-1 pt-1.5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} type="button" onClick={() => set(i, { rating: it.rating === n ? 0 : n })} aria-label={`${n} sao`}>
                    <Star className={`h-5 w-5 ${n <= it.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-600'}`} />
                  </button>
                ))}
              </div>
            </Field>
          </div>
        </Card>
      ))}
      <Btn variant="primary" onClick={() => setItems((xs) => [...xs, blank()])}>
        <Plus className="h-3.5 w-3.5" /> Thêm cảm nhận
      </Btn>
      <SaveBar
        dirty={dirty}
        saving={saver.saving}
        saved={saver.saved}
        error={saver.error}
        onReset={() => setItems(initial)}
        onSave={() =>
          saver.run(async () => {
            await saveSite({ ...(cms.site || {}), testimonials: items.filter((x) => x.name && (x.quote.vi || x.quote.en)) });
            await cms.reload();
          })
        }
      />
    </div>
  );
}
