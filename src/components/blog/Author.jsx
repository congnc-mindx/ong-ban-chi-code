import React from 'react';
import { useI18n } from '../../i18n';

const base = import.meta.env.BASE_URL;

// Tác giả mặc định của blog: Ông Bạn Chí Code (ảnh đại diện = favicon)
export function AuthorChip({ meta, size = 'md' }) {
  const { t } = useI18n();
  const img = size === 'lg' ? 'h-12 w-12' : 'h-10 w-10';
  return (
    <div className="flex items-center gap-3">
      <img src={`${base}avatar.png`} alt="Ông Bạn Chí Code" className={`${img} rounded-xl border border-slate-700`} />
      <div className="leading-tight">
        <p className="text-sm font-bold text-white">Ông Bạn Chí Code</p>
        <p className="mt-0.5 text-xs text-slate-500">{meta || t('blog.authorRole')}</p>
      </div>
    </div>
  );
}
