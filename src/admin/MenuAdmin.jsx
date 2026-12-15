import React, { useEffect, useMemo, useState } from 'react';
import { Plus, ChevronUp, ChevronDown, Trash2, RotateCcw, Eye, EyeOff, FolderPlus, Link2 } from 'lucide-react';
import { saveSite } from '../cms/api';
import { useCms } from '../cms/store';
import { DEFAULT_NAV, NAV_ICONS, NAV_TONES, NAV_PAGES } from '../data/nav';
import { Field, Input, Select, SaveBar, useSaver, Card, IconBtn, Btn, inputCls } from './ui';

// =============================================================
//  SỬA THANH MENU
//  Kéo lên/xuống, đổi tên VI/EN, mô tả, biểu tượng, màu, ẩn/hiện,
//  thêm mục mới trỏ tới trang trong web hoặc link ngoài.
// =============================================================

const uid = () => `m${Date.now().toString(36)}${Math.random().toString(36).slice(2, 4)}`;
const clone = (x) => JSON.parse(JSON.stringify(x));

function move(list, i, d) {
  const n = [...list];
  [n[i], n[i + d]] = [n[i + d], n[i]];
  return n;
}

function Target({ item, onChange }) {
  const kind = item.href ? 'url' : 'page';
  return (
    <div className="flex gap-1.5">
      <select
        value={kind === 'url' ? '__url' : item.page || 'home'}
        onChange={(e) => (e.target.value === '__url' ? onChange({ page: undefined, params: undefined, href: 'https://' }) : onChange({ page: e.target.value, params: undefined, href: undefined }))}
        className={`${inputCls} w-44 shrink-0`}
      >
        {Object.entries(NAV_PAGES).map(([id, name]) => (
          <option key={id} value={id}>{name}</option>
        ))}
        <option value="__url">🔗 Link ngoài…</option>
      </select>
      {kind === 'url' && <input value={item.href} onChange={(e) => onChange({ href: e.target.value.trim() })} placeholder="https://…" className={inputCls} />}
    </div>
  );
}

function ChildRow({ c, i, count, onChange, onMove, onRemove }) {
  const Icon = NAV_ICONS[c.icon] || NAV_ICONS.link;
  const [open, setOpen] = useState(false);
  return (
    <div className={`rounded-xl border border-slate-800 bg-surface ${c.hidden ? 'opacity-60' : ''}`}>
      <div className="flex items-center gap-2 p-2">
        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${NAV_TONES[c.tone] || NAV_TONES.sky}`}>
          <Icon className="h-4 w-4" />
        </span>
        <button onClick={() => setOpen((o) => !o)} className="min-w-0 flex-1 text-left">
          <span className="block truncate text-sm font-bold text-white">{c.label?.vi || '(chưa đặt tên)'}</span>
          <span className="block truncate text-[11px] text-slate-500">{c.href || NAV_PAGES[c.page] || ''}</span>
        </button>
        <IconBtn label={c.hidden ? 'Hiện' : 'Ẩn'} onClick={() => onChange({ hidden: !c.hidden })}>
          {c.hidden ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </IconBtn>
        <IconBtn label="Lên" disabled={i === 0} onClick={() => onMove(-1)}><ChevronUp className="h-4 w-4" /></IconBtn>
        <IconBtn label="Xuống" disabled={i === count - 1} onClick={() => onMove(1)}><ChevronDown className="h-4 w-4" /></IconBtn>
        <IconBtn label="Xóa" danger onClick={onRemove}><Trash2 className="h-4 w-4" /></IconBtn>
      </div>
      {open && (
        <div className="grid grid-cols-1 gap-3 border-t border-slate-800 p-3 md:grid-cols-2">
          <Field label="Tên (VI)"><Input value={c.label?.vi} onChange={(v) => onChange({ label: { ...c.label, vi: v } })} /></Field>
          <Field label="Tên (EN)"><Input value={c.label?.en} onChange={(v) => onChange({ label: { ...c.label, en: v } })} /></Field>
          <Field label="Mô tả ngắn (VI)"><Input value={c.desc?.vi} onChange={(v) => onChange({ desc: { ...c.desc, vi: v } })} /></Field>
          <Field label="Mô tả ngắn (EN)"><Input value={c.desc?.en} onChange={(v) => onChange({ desc: { ...c.desc, en: v } })} /></Field>
          <Field label="Mở trang" className="md:col-span-2"><Target item={c} onChange={onChange} /></Field>
          <Field label="Biểu tượng" className="md:col-span-2">
            <div className="flex flex-wrap gap-1.5">
              {Object.entries(NAV_ICONS).map(([k, Ic]) => (
                <button key={k} type="button" onClick={() => onChange({ icon: k })} className={`rounded-lg p-2 ${c.icon === k ? 'bg-sky-500/20 text-sky-300 ring-1 ring-sky-500/50' : 'text-slate-400 hover:bg-slate-800'}`}>
                  <Ic className="h-4 w-4" />
                </button>
              ))}
            </div>
          </Field>
          <Field label="Màu" className="md:col-span-2">
            <div className="flex flex-wrap gap-1.5">
              {Object.entries(NAV_TONES).map(([k, cls]) => (
                <button key={k} type="button" onClick={() => onChange({ tone: k })} className={`h-8 w-8 rounded-lg ${cls} ${c.tone === k ? 'ring-2 ring-white/70' : ''}`} aria-label={k} />
              ))}
            </div>
          </Field>
        </div>
      )}
    </div>
  );
}

export default function MenuAdmin() {
  const cms = useCms();
  const initial = useMemo(() => clone(Array.isArray(cms.site?.nav) && cms.site.nav.length ? cms.site.nav : DEFAULT_NAV), [cms.version]); // eslint-disable-line react-hooks/exhaustive-deps
  const [nav, setNav] = useState(initial);
  const saver = useSaver();
  useEffect(() => setNav(initial), [initial]);
  const dirty = JSON.stringify(nav) !== JSON.stringify(initial);

  const setTop = (i, patch) => setNav((n) => n.map((x, k) => (k === i ? { ...x, ...patch } : x)));
  const setChild = (i, j, patch) => setTop(i, { children: nav[i].children.map((c, k) => (k === j ? { ...c, ...patch } : c)) });

  return (
    <div className="space-y-5">
      <Card title="Thanh menu trên cùng">
        <p className="-mt-2 mb-4 text-xs text-slate-400">
          Xóa hay ẩn ở đây chỉ bỏ mục khỏi thanh menu — trang và code vẫn còn nguyên, bấm “Về mặc định” là có lại. Mục đơn là một liên kết; nhóm sẽ mở menu thả xuống. Trên điện thoại, 4 tab Trang chủ · Khóa học · Lý thuyết · Luyện code cố định, các mục còn lại nằm trong nút “Thêm”.
        </p>
        <div className="space-y-4">
          {nav.map((item, i) => (
            <div key={item.id} className={`rounded-2xl border border-slate-800 bg-canvas p-3 ${item.hidden ? 'opacity-60' : ''}`}>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-slate-800 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-400">{item.children ? 'Nhóm' : 'Mục'}</span>
                <input value={item.label?.vi || ''} onChange={(e) => setTop(i, { label: { ...item.label, vi: e.target.value } })} placeholder="Tên (VI)" className={`${inputCls} w-40 flex-1 font-semibold`} />
                <input value={item.label?.en || ''} onChange={(e) => setTop(i, { label: { ...item.label, en: e.target.value } })} placeholder="Name (EN)" className={`${inputCls} w-36 flex-1`} />
                <IconBtn label={item.hidden ? 'Hiện' : 'Ẩn'} onClick={() => setTop(i, { hidden: !item.hidden })}>
                  {item.hidden ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </IconBtn>
                <IconBtn label="Sang trái" disabled={i === 0} onClick={() => setNav((n) => move(n, i, -1))}><ChevronUp className="h-4 w-4" /></IconBtn>
                <IconBtn label="Sang phải" disabled={i === nav.length - 1} onClick={() => setNav((n) => move(n, i, 1))}><ChevronDown className="h-4 w-4" /></IconBtn>
                <IconBtn label="Xóa" danger onClick={() => window.confirm('Xóa mục này khỏi menu?') && setNav((n) => n.filter((_, k) => k !== i))}><Trash2 className="h-4 w-4" /></IconBtn>
              </div>
              {!item.children ? (
                <div className="mt-3"><Target item={item} onChange={(patch) => setTop(i, patch)} /></div>
              ) : (
                <div className="mt-3 space-y-1.5 border-l-2 border-slate-800 pl-3">
                  {item.children.map((c, j) => (
                    <ChildRow
                      key={c.id}
                      c={c}
                      i={j}
                      count={item.children.length}
                      onChange={(patch) => setChild(i, j, patch)}
                      onMove={(d) => setTop(i, { children: move(item.children, j, d) })}
                      onRemove={() => setTop(i, { children: item.children.filter((_, k) => k !== j) })}
                    />
                  ))}
                  <Btn onClick={() => setTop(i, { children: [...item.children, { id: uid(), page: 'home', icon: 'link', tone: 'sky', label: { vi: 'Mục mới', en: 'New item' }, desc: { vi: '', en: '' } }] })}>
                    <Plus className="h-3.5 w-3.5" /> Thêm mục con
                  </Btn>
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Btn onClick={() => setNav((n) => [...n, { id: uid(), page: 'home', label: { vi: 'Mục mới', en: 'New item' } }])}>
            <Link2 className="h-3.5 w-3.5" /> Thêm mục đơn
          </Btn>
          <Btn onClick={() => setNav((n) => [...n, { id: uid(), label: { vi: 'Nhóm mới', en: 'New group' }, children: [] }])}>
            <FolderPlus className="h-3.5 w-3.5" /> Thêm nhóm
          </Btn>
          <Btn variant="ghost" onClick={() => window.confirm('Đưa menu về mặc định?') && setNav(clone(DEFAULT_NAV))}>
            <RotateCcw className="h-3.5 w-3.5" /> Về mặc định
          </Btn>
        </div>
      </Card>

      <SaveBar
        dirty={dirty}
        saving={saver.saving}
        saved={saver.saved}
        error={saver.error}
        onReset={() => setNav(initial)}
        onSave={() =>
          saver.run(async () => {
            await saveSite({ ...(cms.site || {}), nav });
            await cms.reload();
          })
        }
      />
    </div>
  );
}
