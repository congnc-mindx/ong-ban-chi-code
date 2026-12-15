import BlogThumb from '../components/blog/BlogThumb';
import React, { useEffect, useMemo, useState } from 'react';
import { Plus, Search, Trash2, EyeOff, RotateCcw, ExternalLink } from 'lucide-react';
import { listPostSlugs, getEditablePost, FILE_POSTS } from '../content/blog';
import { savePost, removePostDoc } from '../cms/api';
import { useCms } from '../cms/store';
import { hrefFor } from '../router';
import MarkdownEditor from './MarkdownEditor';
import { Field, Input, LocaleTabs, Btn, SaveBar, useSaver, Card, GradientPicker, Toggle, slugify, inputCls } from './ui';

const today = () => new Date().toISOString().slice(0, 10);
const emptyVersion = () => ({ title: '', description: '', date: today(), tags: [], body: '' });

export default function PostsAdmin() {
  const cms = useCms();
  const slugs = useMemo(() => listPostSlugs(), [cms.version]); // eslint-disable-line react-hooks/exhaustive-deps
  const posts = useMemo(
    () => slugs.map((s) => getEditablePost(s)).filter(Boolean).sort((a, b) => String(b.vi?.date || '').localeCompare(String(a.vi?.date || ''))),
    [slugs] // eslint-disable-line react-hooks/exhaustive-deps
  );
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(posts[0]?.slug || null);
  const [draft, setDraft] = useState(null);
  const [original, setOriginal] = useState('');
  const [loc, setLoc] = useState('vi');
  const saver = useSaver();

  useEffect(() => {
    const p = sel && getEditablePost(sel);
    if (p) {
      const d = { ...p, vi: p.vi || emptyVersion(), en: p.en || emptyVersion() };
      setDraft(d);
      setOriginal(JSON.stringify(d));
    }
  }, [sel, cms.version]);

  const dirty = draft && (draft.__new || JSON.stringify(draft) !== original);
  const set = (patch) => setDraft((d) => ({ ...d, ...patch }));
  const setV = (patch) => setDraft((d) => ({ ...d, [loc]: { ...d[loc], ...patch } }));
  const fromFile = draft && FILE_POSTS[draft.slug];

  const save = () =>
    saver.run(async () => {
      if (!draft.slug) throw new Error('Thiếu đường dẫn bài');
      if (!draft.vi.title) throw new Error('Thiếu tiêu đề tiếng Việt');
      const { source, __new, slug, slugTouched, ...data } = draft;
      if (!data.en.title && !data.en.body) delete data.en;
      await savePost(slug, data);
      await cms.reload();
      setSel(slug);
    });

  const addNew = () => {
    setSel(null);
    setDraft({ slug: '', __new: true, hidden: false, draft: false, featured: false, cover: 'sky', vi: emptyVersion(), en: emptyVersion() });
    setOriginal('');
    setLoc('vi');
  };

  const v = draft?.[loc];
  const status = (p) => (p.hidden ? 'đã ẩn' : p.draft ? 'nháp' : p.source === 'cms' ? (FILE_POSTS[p.slug] ? 'đã sửa' : 'mới') : 'gốc');

  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-[280px_minmax(0,1fr)]">
      <Card
        title={`Bài viết (${posts.length})`}
        actions={
          <Btn variant="primary" onClick={addNew}>
            <Plus className="h-3.5 w-3.5" /> Viết bài
          </Btn>
        }
      >
        <div className="relative mb-3">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tìm bài…" className={`${inputCls} pl-8`} />
        </div>
        <ul className="max-h-[65vh] space-y-1 overflow-y-auto">
          {posts
            .filter((p) => !q || `${p.vi?.title} ${p.slug}`.toLowerCase().includes(q.toLowerCase()))
            .map((p) => (
              <li key={p.slug}>
                <button
                  onClick={() => setSel(p.slug)}
                  className={`w-full rounded-xl px-3 py-2 text-left transition ${sel === p.slug ? 'bg-sky-500/15 ring-1 ring-sky-500/40' : 'hover:bg-slate-800/60'} ${p.hidden ? 'opacity-45' : ''}`}
                >
                  <span className="line-clamp-2 text-xs font-bold text-white">{p.vi?.title || p.en?.title || p.slug}</span>
                  <span className="mt-0.5 block text-[10px] text-slate-500">
                    {p.vi?.date} · {status(p)}
                  </span>
                </button>
              </li>
            ))}
        </ul>
      </Card>

      {draft ? (
        <div className="min-w-0 space-y-5">
          <Card
            title={draft.__new ? 'Bài viết mới' : 'Cài đặt bài viết'}
            actions={
              !draft.__new && (
                <div className="flex flex-wrap gap-2">
                  {!draft.hidden && !draft.draft && (
                    <a href={hrefFor('blog', draft.slug)} target="_blank" rel="noreferrer">
                      <Btn>
                        <ExternalLink className="h-3.5 w-3.5" /> Xem trên web
                      </Btn>
                    </a>
                  )}
                  {fromFile && draft.source === 'cms' && (
                    <Btn onClick={() => confirm('Bỏ mọi chỉnh sửa, quay về bài gốc?') && saver.run(async () => { await removePostDoc(draft.slug); await cms.reload(); })}>
                      <RotateCcw className="h-3.5 w-3.5" /> Về bản gốc
                    </Btn>
                  )}
                  {fromFile ? (
                    <Btn variant="danger" onClick={() => saver.run(async () => { const { source, slug, ...d } = draft; await savePost(slug, { ...d, hidden: !draft.hidden }); await cms.reload(); })}>
                      <EyeOff className="h-3.5 w-3.5" /> {draft.hidden ? 'Hiện lại' : 'Ẩn bài'}
                    </Btn>
                  ) : (
                    <Btn variant="danger" onClick={() => confirm('Xóa hẳn bài viết này?') && saver.run(async () => { await removePostDoc(draft.slug); await cms.reload(); setSel(null); setDraft(null); })}>
                      <Trash2 className="h-3.5 w-3.5" /> Xóa
                    </Btn>
                  )}
                </div>
              )
            }
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Đường dẫn bài" hint={draft.__new ? 'Tự tạo từ tiêu đề, có thể sửa' : `…/#/blog/${draft.slug}`}>
                <Input value={draft.slug} disabled={!draft.__new} onChange={(x) => set({ slug: slugify(x), slugTouched: true })} placeholder="ten-bai-viet" />
              </Field>
              <Field label="Màu thumbnail mặc định">
                <GradientPicker value={draft.cover} onChange={(x) => set({ cover: x })} mode="name" />
              </Field>
              <Field label="Ảnh thumbnail (tùy chọn)" hint="Dán link ảnh 16:9. Bỏ trống = web tự vẽ thumbnail như bên cạnh" className="sm:col-span-2">
                <Input value={draft.image || ''} onChange={(x) => set({ image: x.trim() })} placeholder="https://…" />
              </Field>
              <div className="sm:col-span-2">
                <BlogThumb post={{ slug: draft.slug, title: draft.vi?.title || 'Tiêu đề bài viết', cover: draft.cover, image: draft.image }} className="aspect-video max-w-sm rounded-xl" />
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-5">
              <Toggle checked={!!draft.featured} onChange={(x) => set({ featured: x })} label="Ghim bài nổi bật" />
              <Toggle checked={!!draft.draft} onChange={(x) => set({ draft: x })} label="Bản nháp (chưa đăng)" />
            </div>
          </Card>

          <Card title="Nội dung" actions={<LocaleTabs value={loc} onChange={setLoc} missing={{ en: !draft.en?.title }} />}>
            {loc === 'en' && <p className="mb-3 text-[11px] text-slate-500">Bỏ trống bản tiếng Anh thì người xem tiếng Anh đọc bản tiếng Việt (kèm thông báo).</p>}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_160px]">
              <Field label="Tiêu đề">
                <Input
                  value={v.title}
                  onChange={(x) => {
                    setV({ title: x });
                    if (draft.__new && loc === 'vi' && !draft.slugTouched) set({ slug: slugify(x) });
                  }}
                />
              </Field>
              <Field label="Ngày đăng">
                <input type="date" value={v.date || ''} onChange={(e) => setV({ date: e.target.value })} className={inputCls} />
              </Field>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Mô tả ngắn (hiện ở thẻ bài & khi chia sẻ)">
                <Input value={v.description} onChange={(x) => setV({ description: x })} />
              </Field>
              <Field label="Thẻ (ngăn cách bằng dấu phẩy)">
                <Input value={(v.tags || []).join(', ')} onChange={(x) => setV({ tags: x.split(',').map((t) => t.trim()).filter(Boolean) })} placeholder="Python, Mẹo học" />
              </Field>
            </div>
            <div className="mt-4">
              <MarkdownEditor value={v.body} onChange={(x) => setV({ body: x })} />
            </div>
          </Card>
          <SaveBar dirty={dirty} saving={saver.saving} saved={saver.saved} error={saver.error} onSave={save} onReset={original ? () => setDraft(JSON.parse(original)) : null} />
        </div>
      ) : (
        <Card>
          <p className="text-sm text-slate-400">Chọn bài viết bên trái hoặc bấm “Viết bài”.</p>
        </Card>
      )}
    </div>
  );
}
