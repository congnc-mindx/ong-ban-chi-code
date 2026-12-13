import React, { useMemo, useRef, useState } from 'react';
import { Heading2, Bold, Code2, Lightbulb, Link2, Image, List, Eye, Columns2, Pencil, Table, Play } from 'lucide-react';
import { parseBlocks } from '../content/markdown';
import Markdown from '../components/content/Markdown';
import { inputCls } from './ui';

// Trình soạn Markdown: thanh công cụ chèn nhanh + xem trước trực tiếp
const SNIPPETS = [
  { icon: Heading2, label: 'Tiêu đề mục', wrap: ['\n## ', ''], placeholder: 'Tiêu đề mục' },
  { icon: Bold, label: 'In đậm', wrap: ['**', '**'], placeholder: 'chữ đậm' },
  { icon: List, label: 'Danh sách', wrap: ['\n- ', ''], placeholder: 'mục danh sách' },
  { icon: Link2, label: 'Liên kết', wrap: ['[', '](https://)'], placeholder: 'chữ hiển thị' },
  { icon: Image, label: 'Ảnh (dán đường link ảnh)', wrap: ['\n![', '](https://link-anh.png)\n'], placeholder: 'mô tả ảnh' },
  { icon: Code2, label: 'Khối code', wrap: ['\n```python\n', '\n```\n'], placeholder: 'print("Xin chào")' },
  { icon: Play, label: 'Code chạy thử được', wrap: ['\n```python run\n', '\n```\n'], placeholder: 'print("Bấm Chạy thử")' },
  { icon: Lightbulb, label: 'Hộp mẹo', wrap: ['\n> [!TIP]\n> ', '\n'], placeholder: 'Mẹo nhỏ…' },
  { icon: Table, label: 'Bảng', wrap: ['\n| Cột 1 | Cột 2 |\n| --- | --- |\n| ', ' | |\n'], placeholder: 'ô' },
];

export default function MarkdownEditor({ value, onChange, minHeight = 420 }) {
  const ref = useRef(null);
  const [mode, setMode] = useState('split'); // edit | split | preview
  const blocks = useMemo(() => parseBlocks(value || ''), [value]);

  const insert = ({ wrap, placeholder }) => {
    const el = ref.current;
    const v = value || '';
    const start = el ? el.selectionStart : v.length;
    const end = el ? el.selectionEnd : v.length;
    const selected = v.slice(start, end) || placeholder;
    const next = v.slice(0, start) + wrap[0] + selected + wrap[1] + v.slice(end);
    onChange(next);
    requestAnimationFrame(() => {
      if (!el) return;
      el.focus();
      const pos = start + wrap[0].length;
      el.setSelectionRange(pos, pos + selected.length);
    });
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-700 bg-[#0B1120]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-2 py-1.5">
        <div className="flex flex-wrap gap-0.5">
          {SNIPPETS.map((s) => (
            <button key={s.label} type="button" onClick={() => insert(s)} title={s.label} aria-label={s.label} className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white">
              <s.icon className="h-4 w-4" />
            </button>
          ))}
        </div>
        <div className="flex rounded-lg bg-[#0B1120] p-0.5 text-[11px] font-bold">
          {[
            ['edit', Pencil, 'Soạn'],
            ['split', Columns2, 'Song song'],
            ['preview', Eye, 'Xem trước'],
          ].map(([id, Icon, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setMode(id)}
              className={`flex items-center gap-1 rounded-md px-2 py-1 ${mode === id ? 'bg-slate-700 text-white' : 'text-slate-400'} ${id === 'split' ? 'hidden lg:flex' : ''}`}
            >
              <Icon className="h-3.5 w-3.5" /> {label}
            </button>
          ))}
        </div>
      </div>
      <div className={`grid ${mode === 'split' ? 'lg:grid-cols-2' : ''}`}>
        {mode !== 'preview' && (
          <textarea
            ref={ref}
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            spellCheck={false}
            style={{ minHeight }}
            className={`${inputCls} code-editor resize-y rounded-none border-0 font-mono text-[13px] leading-6 focus:ring-0 ${mode === 'split' ? 'lg:border-r lg:border-slate-800' : ''}`}
            placeholder="Viết nội dung bằng Markdown… Dùng thanh công cụ phía trên để chèn nhanh."
          />
        )}
        {mode !== 'edit' && (
          <div className={`overflow-y-auto bg-[#0B1120] px-5 py-2 ${mode === 'split' ? 'hidden lg:block' : ''}`} style={{ maxHeight: Math.max(minHeight, 560) }}>
            <Markdown blocks={blocks} />
          </div>
        )}
      </div>
    </div>
  );
}
