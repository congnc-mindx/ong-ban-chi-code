import React, { useEffect, useMemo, useState } from 'react';
import { Plus, Search, Star, Clock, BookOpen, Trash2, EyeOff, RotateCcw, ChevronUp, ChevronDown, X, Video } from 'lucide-react';
import { getCourses, COURSE_DEFAULTS, COURSES, COURSE_CATEGORIES } from '../data/courses';
import { LANGUAGES } from '../data/languages';
import { locCourse } from '../i18n/data';
import { saveCourse, removeCourseDoc, saveSiteFlag } from '../cms/api';
import { useCms } from '../cms/store';
import { coursesVisible } from '../cms/coursesFlag';
import { slugify as lectureSlug } from '../learn/syllabus';
import { youtubeId } from '../components/learn/VideoPlayer';
import { Field, Input, NumberInput, TextArea, Select, Toggle, LocaleTabs, ListEditor, Btn, SaveBar, useSaver, Card, GradientPicker, IconBtn, slugify, inputCls } from './ui';

const LEVELS = ['Cơ bản', 'Cơ bản - Trung cấp', 'Trung cấp', 'Trung cấp - Nâng cao', 'Nâng cao'];
const TAGS = ['Miễn phí', 'Pro', 'Bán chạy', 'Mới nhất'];
const money = (n) => `${Number(n || 0).toLocaleString('vi-VN')}đ`;

// Bản để sửa: tiếng Việt ở trường gốc, tiếng Anh trong `en`
function toDraft(course) {
  const en = locCourse({ ...course, en: course.en }, 'en');
  return {
    ...COURSE_DEFAULTS,
    ...course,
    en: {
      title: course.en?.title ?? (en.title !== course.title ? en.title : ''),
      shortDesc: course.en?.shortDesc ?? (en.shortDesc !== course.shortDesc ? en.shortDesc : ''),
      highlights: course.en?.highlights ?? (en.highlights !== course.highlights ? en.highlights : []),
      syllabus: course.en?.syllabus ?? (en.syllabus !== course.syllabus ? en.syllabus : []),
    },
  };
}

function CoursePreview({ c }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-800 bg-surface">
      <div className={`h-28 bg-gradient-to-br p-4 ${c.accent}`}>
        <div className="flex items-center justify-between">
          <span className="rounded-lg bg-slate-950/65 px-2.5 py-1 text-xs font-bold text-white">{c.tag}</span>
          <span className="rounded-lg bg-white/20 px-2.5 py-1 text-xs font-semibold text-white">{c.level}</span>
        </div>
        <p className="mt-5 font-mono text-xs font-bold text-white/95">{c.category}</p>
      </div>
      <div className="p-4">
        <h4 className="text-sm font-bold leading-snug text-white">{c.title || 'Tên khóa học'}</h4>
        <p className="mt-1.5 line-clamp-2 text-xs text-slate-400">{c.shortDesc || 'Mô tả ngắn'}</p>
        <div className="mt-3 flex gap-3 text-[11px] text-slate-400">
          <span className="flex items-center gap-1"><Clock className="h-3 w-3 text-sky-400" />{c.duration}</span>
          <span className="flex items-center gap-1"><BookOpen className="h-3 w-3 text-sky-400" />{c.lessons} bài</span>
          <span className="flex items-center gap-1 text-amber-400"><Star className="h-3 w-3 fill-amber-400" />{c.rating}</span>
        </div>
        <div className="mt-3 border-t border-slate-800 pt-3">
          {Number(c.price) === 0 ? (
            <span className="text-base font-extrabold text-emerald-400">Miễn phí</span>
          ) : (
            <span className="text-base font-extrabold text-white">
              {money(c.price)} <span className="text-xs font-normal text-slate-500 line-through">{money(c.originalPrice)}</span>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

// ---------- Bài giảng trong một chương (tên, thời lượng, video, tóm tắt, học thử) ----------
const newId = () => `l${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
const asLecture = (it) => (it && typeof it === 'object' ? it : { id: lectureSlug(it), title: String(it || '') });

function LectureList({ items = [], onChange }) {
  const [open, setOpen] = useState(null);
  const list = items.map(asLecture);
  const set = (i, patch) => onChange(list.map((l, k) => (k === i ? { ...l, ...patch } : l)));
  const move = (i, d) => {
    const n = [...list];
    [n[i], n[i + d]] = [n[i + d], n[i]];
    onChange(n);
  };
  return (
    <div className="space-y-1.5">
      {list.map((l, i) => (
        <div key={l.id || i} className="rounded-lg border border-slate-800 bg-surface">
          <div className="flex flex-wrap items-center gap-1.5 p-1.5">
            <span className="w-6 text-center font-mono text-[11px] text-slate-500">{i + 1}</span>
            <input value={l.title} onChange={(e) => set(i, { title: e.target.value })} placeholder="Tên bài giảng" className={`${inputCls} min-w-[160px] flex-1`} />
            <input value={l.duration || ''} onChange={(e) => set(i, { duration: e.target.value })} placeholder="08:30" title="Thời lượng (phút:giây)" className={`${inputCls} w-20 text-center font-mono`} />
            <button
              type="button"
              onClick={() => set(i, { preview: !l.preview })}
              title="Cho xem miễn phí dù chưa mua"
              className={`rounded-lg px-2 py-1.5 text-[11px] font-bold ${l.preview ? 'bg-emerald-500/15 text-emerald-300' : 'text-slate-500 hover:text-white'}`}
            >
              Học thử
            </button>
            <button
              type="button"
              onClick={() => setOpen(open === i ? null : i)}
              className={`inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-bold ${l.video ? 'text-sky-300' : 'text-slate-400'} hover:bg-slate-800`}
            >
              <Video className="h-3.5 w-3.5" /> {l.video ? 'Có video' : 'Video & tóm tắt'}
            </button>
            <IconBtn disabled={i === 0} onClick={() => move(i, -1)} label="Lên"><ChevronUp className="h-4 w-4" /></IconBtn>
            <IconBtn disabled={i === list.length - 1} onClick={() => move(i, 1)} label="Xuống"><ChevronDown className="h-4 w-4" /></IconBtn>
            <IconBtn danger onClick={() => onChange(list.filter((_, k) => k !== i))} label="Xóa bài"><X className="h-4 w-4" /></IconBtn>
          </div>
          {open === i && (
            <div className="space-y-3 border-t border-slate-800 p-3">
              <Field label="Link video" hint="YouTube (có thể để chế độ “Không công khai”) hoặc link file .mp4">
                <Input value={l.video || ''} onChange={(v) => set(i, { video: v.trim() })} placeholder="https://youtu.be/…" />
              </Field>
              {youtubeId(l.video) && (
                <img src={`https://i.ytimg.com/vi/${youtubeId(l.video)}/mqdefault.jpg`} alt="" className="w-48 rounded-lg" />
              )}
              <Field label="Tóm tắt bài học" hint="Hiện ở tab Tổng quan dưới video. Viết được Markdown: ## tiêu đề, **đậm**, - gạch đầu dòng, ```python run">
                <TextArea rows={6} value={l.summary || ''} onChange={(v) => set(i, { summary: v })} />
              </Field>
            </div>
          )}
        </div>
      ))}
      <Btn onClick={() => onChange([...list, { id: newId(), title: '' }])}>
        <Plus className="h-3.5 w-3.5" /> Thêm bài giảng
      </Btn>
    </div>
  );
}

function SyllabusEditor({ value = [], onChange, simple = false }) {
  const set = (i, patch) => onChange(value.map((m, k) => (k === i ? { ...m, ...patch } : m)));
  const move = (i, d) => {
    const n = [...value];
    [n[i], n[i + d]] = [n[i + d], n[i]];
    onChange(n);
  };
  return (
    <div className="space-y-3">
      {value.map((m, i) => (
        <div key={i} className="rounded-xl border border-slate-800 bg-canvas p-3">
          <div className="mb-2 flex gap-1.5">
            <input value={m.module} onChange={(e) => set(i, { module: e.target.value })} placeholder={`Chương ${i + 1}: …`} className={`${inputCls} font-semibold`} />
            <IconBtn disabled={i === 0} onClick={() => move(i, -1)} label="Lên"><ChevronUp className="h-4 w-4" /></IconBtn>
            <IconBtn disabled={i === value.length - 1} onClick={() => move(i, 1)} label="Xuống"><ChevronDown className="h-4 w-4" /></IconBtn>
            <IconBtn danger onClick={() => onChange(value.filter((_, k) => k !== i))} label="Xóa chương"><X className="h-4 w-4" /></IconBtn>
          </div>
          {simple ? (
            <ListEditor items={(m.items || []).map((it) => (typeof it === 'string' ? it : it.title))} onChange={(items) => set(i, { items })} placeholder="Add lecture title (Enter)" />
          ) : (
            <LectureList items={m.items} onChange={(items) => set(i, { items })} />
          )}
        </div>
      ))}
      <Btn onClick={() => onChange([...value, { module: `Chương ${value.length + 1}: `, items: [] }])}>
        <Plus className="h-3.5 w-3.5" /> Thêm chương
      </Btn>
    </div>
  );
}

// Công tắc ẩn/hiện cả phần Khóa học trên website
function VisibilityCard() {
  const cms = useCms();
  const saver = useSaver();
  const on = coursesVisible(cms.site);
  const [busy, setBusy] = useState(false);
  const toggle = async (v) => {
    if (busy) return;
    setBusy(true);
    await saver.run(async () => {
      await saveSiteFlag('showCourses', v);
      await cms.reload();
    });
    setBusy(false);
  };
  return (
    <div className={`mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 ${on ? 'border-emerald-500/30 bg-emerald-500/10' : 'border-amber-500/30 bg-amber-500/10'}`}>
      <div className="min-w-0">
        <p className="text-sm font-bold text-white">{on ? 'Phần Khóa học đang hiện trên website' : 'Phần Khóa học đang ẩn trên website'}</p>
        <p className="mt-0.5 text-xs text-slate-400">Áp dụng cho menu, trang chủ, lộ trình, giỏ hàng, chân trang. Người đã mua vẫn vào học được khi ẩn.</p>
        {saver.error && <p className="mt-1 text-xs font-bold text-rose-300">{saver.error}</p>}
      </div>
      <Toggle checked={on} onChange={toggle} label={busy ? 'Đang lưu…' : on ? 'Đang hiện' : 'Đang ẩn'} />
    </div>
  );
}

export default function CoursesAdmin() {
  const cms = useCms();
  const all = useMemo(() => getCourses({ includeDeleted: true }), [cms.version]); // eslint-disable-line react-hooks/exhaustive-deps
  const [q, setQ] = useState('');
  const [selectedId, setSelectedId] = useState(all[0]?.id || null);
  const [draft, setDraft] = useState(null);
  const [original, setOriginal] = useState(null);
  const [loc, setLoc] = useState('vi');
  const saver = useSaver();
  const isNew = draft && !all.some((c) => c.id === draft.id && !draft.__new);

  useEffect(() => {
    const c = all.find((x) => x.id === selectedId);
    if (c) {
      const d = toDraft(c);
      setDraft(d);
      setOriginal(JSON.stringify(d));
    }
  }, [selectedId, cms.version]); // eslint-disable-line react-hooks/exhaustive-deps

  const dirty = draft && JSON.stringify(draft) !== original;
  const set = (patch) => setDraft((d) => ({ ...d, ...patch }));
  const setEn = (patch) => setDraft((d) => ({ ...d, en: { ...d.en, ...patch } }));
  const builtin = draft && COURSES.some((c) => c.id === draft.id);
  const edited = draft && cms.courses?.[draft.id];

  const save = () =>
    saver.run(async () => {
      const { builtin: _b, __new, idTouched, ...data } = draft;
      if (!data.id) throw new Error('Thiếu mã khóa học');
      await saveCourse(data.id, data);
      await cms.reload();
      setSelectedId(data.id);
    });

  const addNew = () => {
    const d = toDraft({ ...COURSE_DEFAULTS, id: '', title: '', __new: true, order: all.length });
    setSelectedId(null);
    setDraft(d);
    setOriginal('');
  };

  const list = all.filter((c) => !q || `${c.title} ${c.id} ${c.category}`.toLowerCase().includes(q.toLowerCase()));

  return (
    <>
    <VisibilityCard />
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-[280px_minmax(0,1fr)_300px]">
      {/* Danh sách */}
      <Card
        title={`Khóa học (${all.filter((c) => !c.deleted).length})`}
        actions={
          <Btn variant="primary" onClick={addNew}>
            <Plus className="h-3.5 w-3.5" /> Thêm
          </Btn>
        }
      >
        <div className="relative mb-3">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tìm khóa học…" className={`${inputCls} pl-8`} />
        </div>
        <ul className="max-h-[60vh] space-y-1 overflow-y-auto">
          {list.map((c) => (
            <li key={c.id}>
              <button
                onClick={() => setSelectedId(c.id)}
                className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left transition ${selectedId === c.id ? 'bg-sky-500/15 ring-1 ring-sky-500/40' : 'hover:bg-slate-800/60'} ${c.deleted ? 'opacity-45' : ''}`}
              >
                <span className={`h-8 w-8 shrink-0 rounded-lg bg-gradient-to-br ${c.accent}`} />
                <span className="min-w-0">
                  <span className="block truncate text-xs font-bold text-white">{c.title}</span>
                  <span className="block text-[10px] text-slate-500">
                    {c.price ? money(c.price) : 'Miễn phí'} {c.deleted ? '· đã ẩn' : cms.courses?.[c.id] ? '· đã sửa' : ''}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </Card>

      {/* Biểu mẫu */}
      {draft ? (
        <div className="min-w-0 space-y-5">
          <Card
            title={draft.__new ? 'Khóa học mới' : 'Thông tin khóa học'}
            actions={
              !draft.__new && (
                <div className="flex gap-2">
                  {builtin && edited && (
                    <Btn onClick={() => saver.run(async () => { await removeCourseDoc(draft.id); await cms.reload(); })}>
                      <RotateCcw className="h-3.5 w-3.5" /> Về bản gốc
                    </Btn>
                  )}
                  {draft.deleted ? (
                    <Btn variant="success" onClick={() => saver.run(async () => { await saveCourse(draft.id, { ...draft, deleted: false }); await cms.reload(); })}>
                      Hiện lại
                    </Btn>
                  ) : builtin ? (
                    <Btn variant="danger" onClick={() => confirm('Ẩn khóa học này khỏi website?') && saver.run(async () => { await saveCourse(draft.id, { ...draft, deleted: true }); await cms.reload(); })}>
                      <EyeOff className="h-3.5 w-3.5" /> Ẩn
                    </Btn>
                  ) : (
                    <Btn variant="danger" onClick={() => confirm('Xóa hẳn khóa học này?') && saver.run(async () => { await removeCourseDoc(draft.id); await cms.reload(); setSelectedId(all[0]?.id); })}>
                      <Trash2 className="h-3.5 w-3.5" /> Xóa
                    </Btn>
                  )}
                </div>
              )
            }
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Mã khóa học (id)" hint={draft.__new ? 'Chữ thường, không dấu, vd python-co-ban' : 'Không đổi được sau khi tạo'}>
                <Input value={draft.id} onChange={(v) => set({ id: slugify(v), idTouched: true })} disabled={!draft.__new} placeholder="python-co-ban" />
              </Field>
              <Field label="Ngôn ngữ luyện code đi kèm">
                <Select value={draft.languageId} onChange={(v) => set({ languageId: v })} options={LANGUAGES.map((l) => ({ value: l.id, label: l.name }))} />
              </Field>
              <Field label="Danh mục">
                <Input value={draft.category} onChange={(v) => set({ category: v })} list="course-cats" />
                <datalist id="course-cats">{COURSE_CATEGORIES.filter((c) => c !== 'Tất cả').map((c) => <option key={c} value={c} />)}</datalist>
              </Field>
              <Field label="Trình độ">
                <Select value={draft.level} onChange={(v) => set({ level: v })} options={LEVELS} />
              </Field>
              <Field label="Giá bán (đ) — 0 là miễn phí">
                <NumberInput value={draft.price} min={0} step={1000} onChange={(v) => set({ price: v, tag: v === 0 ? 'Miễn phí' : draft.tag === 'Miễn phí' ? 'Pro' : draft.tag })} />
              </Field>
              <Field label="Giá gốc (đ) — gạch ngang">
                <NumberInput value={draft.originalPrice} min={0} step={1000} onChange={(v) => set({ originalPrice: v })} />
              </Field>
              <Field label="Nhãn">
                <Select value={draft.tag} onChange={(v) => set({ tag: v })} options={TAGS} />
              </Field>
              <Field label="Thời lượng">
                <Input value={draft.duration} onChange={(v) => set({ duration: v })} placeholder="12 giờ" />
              </Field>
              <Field label="Số bài học">
                <NumberInput value={draft.lessons} min={0} onChange={(v) => set({ lessons: v })} />
              </Field>
              <Field label="Thứ tự hiển thị" hint="Số nhỏ hiện trước">
                <NumberInput value={draft.order} onChange={(v) => set({ order: v })} />
              </Field>
              <Field label="Số học viên (chỉ ghi số thật)">
                <NumberInput value={draft.students} min={0} onChange={(v) => set({ students: v })} />
              </Field>
              <Field label="Đánh giá (chỉ ghi số thật)">
                <NumberInput value={draft.rating} min={0} max={5} step={0.1} onChange={(v) => set({ rating: v })} />
              </Field>
            </div>
            <div className="mt-4">
              <Field label="Màu ảnh bìa">
                <GradientPicker value={draft.accent} onChange={(v) => set({ accent: v })} />
              </Field>
            </div>
          </Card>

          <Card title="Nội dung" actions={<LocaleTabs value={loc} onChange={setLoc} missing={{ en: !draft.en?.title }} />}>
            {loc === 'vi' ? (
              <div className="space-y-4">
                <Field label="Tên khóa học"><Input value={draft.title} onChange={(v) => set({ title: v, id: draft.__new && !draft.idTouched ? slugify(v) : draft.id })} /></Field>
                <Field label="Mô tả ngắn"><TextArea value={draft.shortDesc} onChange={(v) => set({ shortDesc: v })} /></Field>
                <Field label="Học xong làm được gì"><ListEditor items={draft.highlights} onChange={(v) => set({ highlights: v })} placeholder="Thêm ý (Enter)" /></Field>
                <Field label="Chương trình học" hint="Mỗi bài giảng: tên, thời lượng, link video, tóm tắt. Bật “Học thử” để ai cũng xem được bài đó."><SyllabusEditor value={draft.syllabus} onChange={(v) => set({ syllabus: v })} /></Field>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-[11px] text-slate-500">Bỏ trống ô nào thì bản tiếng Anh dùng nội dung tiếng Việt.</p>
                <Field label="Course title"><Input value={draft.en.title} onChange={(v) => setEn({ title: v })} placeholder={draft.title} /></Field>
                <Field label="Short description"><TextArea value={draft.en.shortDesc} onChange={(v) => setEn({ shortDesc: v })} placeholder={draft.shortDesc} /></Field>
                <Field label="Outcomes"><ListEditor items={draft.en.highlights} onChange={(v) => setEn({ highlights: v })} placeholder="Add (Enter)" /></Field>
                <Field label="Syllabus (titles only — videos are shared with the Vietnamese version)"><SyllabusEditor simple value={draft.en.syllabus} onChange={(v) => setEn({ syllabus: v })} /></Field>
              </div>
            )}
          </Card>
          <SaveBar dirty={dirty || draft.__new} saving={saver.saving} saved={saver.saved} error={saver.error} onSave={save} onReset={original ? () => setDraft(JSON.parse(original)) : null} />
        </div>
      ) : (
        <Card><p className="text-sm text-slate-400">Chọn một khóa học để sửa.</p></Card>
      )}

      {/* Xem trước */}
      {draft && (
        <div className="hidden xl:block">
          <div className="sticky top-24 space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Xem trước thẻ khóa học</p>
            <CoursePreview c={loc === 'en' ? { ...draft, title: draft.en.title || draft.title, shortDesc: draft.en.shortDesc || draft.shortDesc } : draft} />
            {isNew && <Toggle checked={!draft.deleted} onChange={(v) => set({ deleted: !v })} label="Hiện trên website" />}
          </div>
        </div>
      )}
    </div>
    </>
  );
}
