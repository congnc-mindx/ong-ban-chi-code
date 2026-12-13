import React, { useEffect, useMemo, useState } from 'react';
import { Plus, Trash2, EyeOff, RotateCcw, ExternalLink } from 'lucide-react';
import { THEORY_TRACKS, listLessonKeys, getEditableLesson, FILE_LESSONS } from '../content/theory';
import { saveLesson, removeLessonDoc } from '../cms/api';
import { useCms } from '../cms/store';
import { hrefFor } from '../router';
import MarkdownEditor from './MarkdownEditor';
import { Field, Input, NumberInput, LocaleTabs, Btn, SaveBar, useSaver, Card, slugify } from './ui';

const emptyV = () => ({ title: '', summary: '', chapter: '', concept: '', minutes: 5, body: '' });

export default function LessonsAdmin() {
  const cms = useCms();
  const [track, setTrack] = useState(THEORY_TRACKS[0].id);
  const lessons = useMemo(
    () => listLessonKeys().map(getEditableLesson).filter((l) => l && l.track === track).sort((a, b) => a.order - b.order),
    [track, cms.version] // eslint-disable-line react-hooks/exhaustive-deps
  );
  const [sel, setSel] = useState(null);
  const [draft, setDraft] = useState(null);
  const [original, setOriginal] = useState('');
  const [loc, setLoc] = useState('vi');
  const saver = useSaver();

  useEffect(() => {
    setSel(lessons[0]?.key || null);
  }, [track]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const l = sel && getEditableLesson(sel);
    if (l) {
      const d = { ...l, vi: l.vi || emptyV(), en: l.en || emptyV() };
      setDraft(d);
      setOriginal(JSON.stringify(d));
    } else if (!draft?.__new) setDraft(null);
  }, [sel, cms.version]); // eslint-disable-line react-hooks/exhaustive-deps

  const dirty = draft && (draft.__new || JSON.stringify(draft) !== original);
  const set = (patch) => setDraft((d) => ({ ...d, ...patch }));
  const setV = (patch) => setDraft((d) => ({ ...d, [loc]: { ...d[loc], ...patch } }));
  const v = draft?.[loc];
  const fromFile = draft && FILE_LESSONS[`${draft.track}/${draft.slug}`];

  const save = () =>
    saver.run(async () => {
      if (!draft.slug) throw new Error('Thiếu đường dẫn bài');
      const key = `${draft.track}/${draft.slug}`;
      const { source, __new, key: _k, slugTouched, ...data } = draft;
      if (!data.en.title && !data.en.body) delete data.en;
      await saveLesson(key, data);
      await cms.reload();
      setSel(key);
    });

  const addNew = () => {
    setSel(null);
    setDraft({ __new: true, track, slug: '', order: (lessons[lessons.length - 1]?.order || 0) + 1, hidden: false, vi: { ...emptyV(), chapter: lessons[lessons.length - 1]?.vi?.chapter || '' }, en: emptyV() });
    setOriginal('');
    setLoc('vi');
  };

  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-[280px_minmax(0,1fr)]">
      <Card
        title="Bài lý thuyết"
        actions={
          <Btn variant="primary" onClick={addNew}>
            <Plus className="h-3.5 w-3.5" /> Thêm bài
          </Btn>
        }
      >
        <div className="mb-3 flex flex-wrap gap-1.5">
          {THEORY_TRACKS.map((t) => (
            <button key={t.id} onClick={() => setTrack(t.id)} className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] font-bold ${track === t.id ? t.badgeColor : 'border-slate-800 text-slate-400'}`}>
              {t.name}
            </button>
          ))}
        </div>
        <ol className="max-h-[60vh] space-y-1 overflow-y-auto">
          {lessons.map((l) => (
            <li key={l.key}>
              <button
                onClick={() => setSel(l.key)}
                className={`flex w-full items-start gap-2 rounded-xl px-2.5 py-2 text-left transition ${sel === l.key ? 'bg-sky-500/15 ring-1 ring-sky-500/40' : 'hover:bg-slate-800/60'} ${l.hidden ? 'opacity-45' : ''}`}
              >
                <span className="w-5 shrink-0 pt-px text-right font-mono text-[10px] text-slate-500">{l.order}</span>
                <span className="min-w-0">
                  <span className="block truncate text-xs font-bold text-white">{l.vi?.title || l.slug}</span>
                  <span className="block truncate text-[10px] text-slate-500">
                    {l.vi?.chapter || '—'} {l.source === 'cms' ? (FILE_LESSONS[l.key] ? '· đã sửa' : '· mới') : ''}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </Card>

      {draft ? (
        <div className="min-w-0 space-y-5">
          <Card
            title={draft.__new ? 'Bài lý thuyết mới' : 'Cài đặt bài'}
            actions={
              !draft.__new && (
                <div className="flex flex-wrap gap-2">
                  <a href={hrefFor('theory', draft.track, draft.slug)} target="_blank" rel="noreferrer">
                    <Btn><ExternalLink className="h-3.5 w-3.5" /> Xem</Btn>
                  </a>
                  {fromFile && draft.source === 'cms' && (
                    <Btn onClick={() => confirm('Quay về bài gốc?') && saver.run(async () => { await removeLessonDoc(`${draft.track}/${draft.slug}`); await cms.reload(); })}>
                      <RotateCcw className="h-3.5 w-3.5" /> Về bản gốc
                    </Btn>
                  )}
                  {fromFile ? (
                    <Btn variant="danger" onClick={() => saver.run(async () => { const { source, key, ...d } = draft; await saveLesson(`${draft.track}/${draft.slug}`, { ...d, hidden: !draft.hidden }); await cms.reload(); })}>
                      <EyeOff className="h-3.5 w-3.5" /> {draft.hidden ? 'Hiện lại' : 'Ẩn bài'}
                    </Btn>
                  ) : (
                    <Btn variant="danger" onClick={() => confirm('Xóa hẳn bài này?') && saver.run(async () => { await removeLessonDoc(`${draft.track}/${draft.slug}`); await cms.reload(); setSel(null); setDraft(null); })}>
                      <Trash2 className="h-3.5 w-3.5" /> Xóa
                    </Btn>
                  )}
                </div>
              )
            }
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Field label="Đường dẫn bài" hint={`…/#/ly-thuyet/${draft.track}/${draft.slug || '…'}`}>
                <Input value={draft.slug} disabled={!draft.__new} onChange={(x) => set({ slug: slugify(x), slugTouched: true })} />
              </Field>
              <Field label="Thứ tự" hint="Bài sắp theo số này">
                <NumberInput value={draft.order} onChange={(x) => set({ order: x })} />
              </Field>
              <Field label="Số phút đọc">
                <NumberInput value={draft.vi.minutes} min={1} onChange={(x) => setDraft((d) => ({ ...d, vi: { ...d.vi, minutes: x }, en: { ...d.en, minutes: x } }))} />
              </Field>
            </div>
          </Card>
          <Card title="Nội dung" actions={<LocaleTabs value={loc} onChange={setLoc} missing={{ en: !draft.en?.title }} />}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Tiêu đề bài">
                <Input
                  value={v.title}
                  onChange={(x) => {
                    setV({ title: x });
                    if (draft.__new && loc === 'vi' && !draft.slugTouched) set({ slug: slugify(x) });
                  }}
                />
              </Field>
              <Field label="Chương" hint="Bài cùng chương được gom nhóm ở thanh bên">
                <Input value={v.chapter} onChange={(x) => setV({ chapter: x })} placeholder="Chương 1 · Khởi động" />
              </Field>
              <Field label="Tóm tắt 1 câu" className="sm:col-span-2">
                <Input value={v.summary} onChange={(x) => setV({ summary: x })} />
              </Field>
            </div>
            <div className="mt-4">
              <MarkdownEditor value={v.body} onChange={(x) => setV({ body: x })} />
            </div>
          </Card>
          <SaveBar dirty={dirty} saving={saver.saving} saved={saver.saved} error={saver.error} onSave={save} onReset={original ? () => setDraft(JSON.parse(original)) : null} />
        </div>
      ) : (
        <Card><p className="text-sm text-slate-400">Chọn một bài hoặc bấm “Thêm bài”.</p></Card>
      )}
    </div>
  );
}
