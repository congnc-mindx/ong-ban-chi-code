import React from 'react';
import { Check, Minus } from 'lucide-react';

export const STATUS = ['todo', 'learning', 'done', 'skip'];

export function StatusIcon({ status }) {
  const base = 'flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full';
  if (status === 'done')
    return <span className={`${base} bg-emerald-500 text-white`}><Check className="h-3 w-3" strokeWidth={3.5} /></span>;
  if (status === 'learning')
    return <span className={`${base} border-2 border-sky-500`}><span className="h-2 w-2 rounded-full bg-sky-500" /></span>;
  if (status === 'skip')
    return <span className={`${base} border-2 border-slate-600 text-slate-400`}><Minus className="h-3 w-3" strokeWidth={3} /></span>;
  return <span className={`${base} border-2 border-slate-600`} />;
}
