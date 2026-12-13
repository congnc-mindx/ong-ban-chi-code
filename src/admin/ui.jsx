import React, { useState } from 'react';
import { Plus, X, ChevronUp, ChevronDown, Loader2, Check, RotateCcw } from 'lucide-react';

// Các ô nhập dùng chung cho trang Quản trị
export const inputCls =
  'w-full rounded-xl border border-slate-700 bg-[#0B1120] px-3 py-2 text-sm text-white placeholder-slate-500 transition focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20';

export function Field({ label, hint, children, className = '' }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-xs font-semibold text-slate-300">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-[11px] text-slate-500">{hint}</span>}
    </label>
  );
}

export function Input({ value, onChange, ...rest }) {
  return <input value={value ?? ''} onChange={(e) => onChange(e.target.value)} className={inputCls} {...rest} />;
}

export function NumberInput({ value, onChange, ...rest }) {
  return <input type="number" value={value ?? 0} onChange={(e) => onChange(Number(e.target.value))} className={inputCls} {...rest} />;
}

export function TextArea({ value, onChange, rows = 3, ...rest }) {
  return <textarea value={value ?? ''} rows={rows} onChange={(e) => onChange(e.target.value)} className={`${inputCls} resize-y`} {...rest} />;
}

export function Select({ value, onChange, options }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)} className={inputCls}>
      {options.map((o) => (
        <option key={o.value ?? o} value={o.value ?? o}>
          {o.label ?? o}
        </option>
      ))}
    </select>
  );
}

export function Toggle({ checked, onChange, label }) {
  return (
    <button type="button" onClick={() => onChange(!checked)} className="flex items-center gap-2.5 text-sm text-slate-300">
      <span className={`relative h-5 w-9 rounded-full transition ${checked ? 'bg-sky-500' : 'bg-slate-700'}`}>
        <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition ${checked ? 'left-[18px]' : 'left-0.5'}`} />
      </span>
      {label}
    </button>
  );
}

export function LocaleTabs({ value, onChange, missing = {} }) {
  return (
    <div className="inline-flex rounded-xl border border-slate-800 bg-[#0B1120] p-1 text-xs font-bold">
      {[
        ['vi', '🇻🇳 Tiếng Việt'],
        ['en', '🇬🇧 English'],
      ].map(([id, label]) => (
        <button
          key={id}
          type="button"
          onClick={() => onChange(id)}
          className={`relative rounded-lg px-3 py-1.5 transition ${value === id ? 'bg-sky-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}
        >
          {label}
          {missing[id] && <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-amber-400" title="Chưa có nội dung" />}
        </button>
      ))}
    </div>
  );
}

// Danh sách chuỗi: thêm / xóa / đổi thứ tự
export function ListEditor({ items = [], onChange, placeholder }) {
  const [draft, setDraft] = useState('');
  const move = (i, d) => {
    const next = [...items];
    [next[i], next[i + d]] = [next[i + d], next[i]];
    onChange(next);
  };
  return (
    <div className="space-y-2">
      {items.map((it, i) => (
        <div key={i} className="flex items-center gap-1.5">
          <input value={it} onChange={(e) => onChange(items.map((x, k) => (k === i ? e.target.value : x)))} className={inputCls} />
          <IconBtn disabled={i === 0} onClick={() => move(i, -1)} label="Lên">
            <ChevronUp className="h-4 w-4" />
          </IconBtn>
          <IconBtn disabled={i === items.length - 1} onClick={() => move(i, 1)} label="Xuống">
            <ChevronDown className="h-4 w-4" />
          </IconBtn>
          <IconBtn onClick={() => onChange(items.filter((_, k) => k !== i))} label="Xóa" danger>
            <X className="h-4 w-4" />
          </IconBtn>
        </div>
      ))}
      <div className="flex gap-1.5">
        <input
          value={draft}
          placeholder={placeholder}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && draft.trim()) {
              e.preventDefault();
              onChange([...items, draft.trim()]);
              setDraft('');
            }
          }}
          className={inputCls}
        />
        <IconBtn
          onClick={() => {
            if (!draft.trim()) return;
            onChange([...items, draft.trim()]);
            setDraft('');
          }}
          label="Thêm"
        >
          <Plus className="h-4 w-4" />
        </IconBtn>
      </div>
    </div>
  );
}

export function IconBtn({ children, onClick, label, disabled, danger }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={label}
      aria-label={label}
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-400 transition disabled:opacity-30 ${
        danger ? 'hover:border-rose-500/50 hover:text-rose-400' : 'hover:border-sky-500/50 hover:text-white'
      }`}
    >
      {children}
    </button>
  );
}

export function Btn({ children, onClick, variant = 'ghost', disabled, busy, type = 'button', className = '' }) {
  const styles = {
    primary: 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-glow hover:brightness-110',
    success: 'bg-emerald-500 text-slate-950 hover:bg-emerald-400',
    danger: 'border border-rose-500/40 bg-rose-500/10 text-rose-300 hover:bg-rose-500/20',
    ghost: 'border border-slate-700 bg-slate-900 text-slate-200 hover:border-sky-500/50 hover:text-white',
  };
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || busy}
      className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition disabled:opacity-50 ${styles[variant]} ${className}`}
    >
      {busy && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
      {children}
    </button>
  );
}

// Thanh lưu dính dưới đáy khi có thay đổi chưa lưu
export function SaveBar({ dirty, saving, saved, error, onSave, onReset }) {
  if (!dirty && !saved && !error) return null;
  return (
    <div className="sticky bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-20 mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-700 bg-[#0F172A]/95 px-4 py-3 shadow-2xl backdrop-blur md:bottom-4">
      <span className={`text-xs font-semibold ${error ? 'text-rose-300' : dirty ? 'text-amber-300' : 'text-emerald-400'}`}>
        {error || (dirty ? 'Có thay đổi chưa lưu' : (
          <span className="inline-flex items-center gap-1">
            <Check className="h-3.5 w-3.5" /> Đã lưu — web đã cập nhật
          </span>
        ))}
      </span>
      {dirty && (
        <div className="flex gap-2">
          {onReset && (
            <Btn onClick={onReset}>
              <RotateCcw className="h-3.5 w-3.5" /> Hoàn tác
            </Btn>
          )}
          <Btn variant="primary" onClick={onSave} busy={saving}>
            Lưu & đăng
          </Btn>
        </div>
      )}
    </div>
  );
}

// Hook lưu: theo dõi đang lưu / đã lưu / lỗi
export function useSaver() {
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');
  const run = async (fn) => {
    setSaving(true);
    setError('');
    try {
      await fn();
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
      return true;
    } catch (e) {
      setError(e?.code === 'permission-denied' ? 'Không có quyền ghi — kiểm tra Firestore Rules và email đã xác minh' : `Lỗi: ${e?.message || e}`);
      return false;
    } finally {
      setSaving(false);
    }
  };
  return { saving, saved, error, run, setError };
}

export function Card({ title, actions, children, className = '' }) {
  return (
    <section className={`rounded-2xl border border-slate-800 bg-[#0F172A] p-4 sm:p-5 ${className}`}>
      {(title || actions) && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          {title && <h3 className="text-sm font-bold text-white">{title}</h3>}
          {actions}
        </div>
      )}
      {children}
    </section>
  );
}

export const COVER_PRESETS = {
  sky: 'from-sky-500 to-cyan-400',
  amber: 'from-amber-400 to-orange-500',
  emerald: 'from-emerald-400 to-teal-500',
  violet: 'from-violet-500 to-fuchsia-500',
  rose: 'from-rose-500 to-orange-500',
  indigo: 'from-sky-500 to-indigo-500',
};

export function GradientPicker({ value, onChange, mode = 'class' }) {
  return (
    <div className="flex flex-wrap gap-2">
      {Object.entries(COVER_PRESETS).map(([name, cls]) => {
        const v = mode === 'class' ? cls : name;
        return (
          <button
            key={name}
            type="button"
            onClick={() => onChange(v)}
            title={name}
            className={`h-9 w-14 rounded-lg bg-gradient-to-br ${cls} ring-offset-2 ring-offset-[#0F172A] transition ${value === v ? 'ring-2 ring-white' : 'opacity-70 hover:opacity-100'}`}
          />
        );
      })}
    </div>
  );
}

export const slugify = (s) =>
  String(s || '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
