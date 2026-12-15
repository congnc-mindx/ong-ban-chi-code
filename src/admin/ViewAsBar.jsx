import React from 'react';
import { Eye, X, Settings2 } from 'lucide-react';
import { VIEW_ROLES, setViewAs } from './viewAs';
import { hrefFor } from '../router';

// Thanh nổi nhắc quản trị đang xem web với vai trò khác
export default function ViewAsBar({ role }) {
  if (!role) return null;
  return (
    <div className="fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] left-1/2 z-[65] flex max-w-[calc(100vw-1.5rem)] -translate-x-1/2 items-center gap-2 rounded-full border border-amber-400/50 bg-amber-500 py-1.5 pl-4 pr-1.5 text-xs font-bold text-slate-950 shadow-2xl lg:bottom-5">
      <Eye className="h-4 w-4 shrink-0" />
      <span className="truncate">Đang xem như: {VIEW_ROLES[role].vi}</span>
      <select
        value={role}
        onChange={(e) => setViewAs(e.target.value)}
        aria-label="Đổi vai trò"
        className="rounded-full border-0 bg-slate-950/15 px-2 py-1 text-xs font-bold text-slate-950 focus:outline-none"
      >
        {Object.entries(VIEW_ROLES).map(([id, r]) => (
          <option key={id} value={id}>{r.short}</option>
        ))}
      </select>
      <a href={hrefFor('admin')} title="Về trang quản trị" className="rounded-full p-1.5 hover:bg-slate-950/15">
        <Settings2 className="h-4 w-4" />
      </a>
      <button onClick={() => setViewAs(null)} title="Thoát chế độ xem" aria-label="Thoát chế độ xem" className="rounded-full p-1.5 hover:bg-slate-950/15">
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
