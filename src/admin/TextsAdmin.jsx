import React, { useMemo, useState, useEffect } from 'react';
import { Search, RotateCcw } from 'lucide-react';
import { MESSAGES } from '../i18n/messages';
import { saveSite } from '../cms/api';
import { useCms } from '../cms/store';
import { SaveBar, useSaver, Card, IconBtn, inputCls } from './ui';

// Sửa mọi chữ trên giao diện (menu, nút, tiêu đề…) theo từng khóa
const GROUPS = {
  nav: 'Thanh menu',
  home: 'Trang chủ',
  courses: 'Khóa học',
  detail: 'Chi tiết khóa học',
  theory: 'Lý thuyết',
  practice: 'Luyện code',
  blog: 'Blog',
  footer: 'Chân trang',
  auth: 'Đăng nhập / Đăng ký',
  cart: 'Giỏ hàng',
  pay: 'Thanh toán',
  acc: 'Tài khoản',
  dash: 'Tiến độ',
  toast: 'Thông báo nhỏ',
  cta: 'Nút kêu gọi',
  brand: 'Thương hiệu',
};

export default function TextsAdmin() {
  const cms = useCms();
  const initial = useMemo(() => ({ vi: { ...(cms.site?.texts?.vi || {}) }, en: { ...(cms.site?.texts?.en || {}) } }), [cms.version]); // eslint-disable-line react-hooks/exhaustive-deps
  const [texts, setTexts] = useState(initial);
  const [q, setQ] = useState('');
  const [group, setGroup] = useState('all');
  const [onlyChanged, setOnlyChanged] = useState(false);
  const saver = useSaver();
  useEffect(() => setTexts(initial), [initial]);
  const dirty = JSON.stringify(texts) !== JSON.stringify(initial);

  const keys = Object.keys(MESSAGES.vi).filter((k) => {
    if (group !== 'all' && !k.startsWith(`${group}.`)) return false;
    if (onlyChanged && texts.vi[k] === undefined && texts.en[k] === undefined) return false;
    if (!q) return true;
    const s = q.toLowerCase();
    return k.toLowerCase().includes(s) || String(MESSAGES.vi[k]).toLowerCase().includes(s) || String(MESSAGES.en[k] || '').toLowerCase().includes(s) || String(texts.vi[k] || '').toLowerCase().includes(s);
  });

  const set = (loc, key, value) =>
    setTexts((t) => {
      const next = { ...t, [loc]: { ...t[loc] } };
      if (value === '' || value === MESSAGES[loc][key]) delete next[loc][key];
      else next[loc][key] = value;
      return next;
    });

  const changedCount = new Set([...Object.keys(texts.vi), ...Object.keys(texts.en)]).size;

  return (
    <div className="space-y-5">
      <Card title={`Chữ trên giao diện · đã sửa ${changedCount} mục`}>
        <p className="-mt-2 mb-4 text-xs text-slate-400">
          Tìm theo chữ đang hiện trên web. Xóa trắng ô để quay về chữ mặc định. <code className="text-sky-300">{'{name}'}</code> là chỗ web tự điền, hãy giữ nguyên.
        </p>
        <div className="flex flex-wrap gap-2">
          <div className="relative min-w-[220px] flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tìm chữ, ví dụ: Bắt đầu miễn phí" className={`${inputCls} pl-8`} />
          </div>
          <div className="w-full sm:w-56"><select value={group} onChange={(e) => setGroup(e.target.value)} className={inputCls}>
            <option value="all">Tất cả nhóm</option>
            {Object.entries(GROUPS).map(([id, name]) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select></div>
          <label className="flex items-center gap-2 text-xs text-slate-300">
            <input type="checkbox" checked={onlyChanged} onChange={(e) => setOnlyChanged(e.target.checked)} className="accent-sky-500" /> Chỉ mục đã sửa
          </label>
        </div>
      </Card>

      <div className="space-y-2">
        {keys.slice(0, 150).map((k) => (
          <div key={k} className="grid grid-cols-1 gap-2 rounded-2xl border border-slate-800 bg-[#0F172A] p-3 lg:grid-cols-[180px_1fr_1fr]">
            <div className="min-w-0">
              <p className="truncate font-mono text-[11px] text-slate-500" title={k}>
                {k}
              </p>
              <p className="text-[10px] text-slate-600">{GROUPS[k.split('.')[0]] || ''}</p>
            </div>
            {['vi', 'en'].map((loc) => (
              <div key={loc} className="flex gap-1.5">
                <span className="mt-2 w-6 shrink-0 text-[10px] font-bold uppercase text-slate-500">{loc}</span>
                <textarea
                  rows={String(MESSAGES[loc][k] || '').length > 70 ? 2 : 1}
                  value={texts[loc][k] ?? MESSAGES[loc][k] ?? ''}
                  onChange={(e) => set(loc, k, e.target.value)}
                  className={`${inputCls} resize-y ${texts[loc][k] !== undefined ? 'border-sky-500/60' : ''}`}
                />
                {texts[loc][k] !== undefined && (
                  <IconBtn label="Về mặc định" onClick={() => set(loc, k, '')}>
                    <RotateCcw className="h-3.5 w-3.5" />
                  </IconBtn>
                )}
              </div>
            ))}
          </div>
        ))}
        {keys.length > 150 && <p className="text-center text-xs text-slate-500">Hiện 150/{keys.length} mục — gõ từ khóa để lọc thêm.</p>}
      </div>

      <SaveBar
        dirty={dirty}
        saving={saver.saving}
        saved={saver.saved}
        error={saver.error}
        onReset={() => setTexts(initial)}
        onSave={() =>
          saver.run(async () => {
            await saveSite({ ...(cms.site || {}), texts });
            await cms.reload();
          })
        }
      />
    </div>
  );
}
