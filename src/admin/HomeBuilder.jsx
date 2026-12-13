import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Eye, EyeOff, ChevronUp, ChevronDown, RotateCcw } from 'lucide-react';
import HomePage, { resolveHomeSections } from '../components/HomePage';
import { I18nProvider } from '../i18n';
import { MESSAGES } from '../i18n/messages';
import { saveSite } from '../cms/api';
import { useCms } from '../cms/store';
import { Field, LocaleTabs, SaveBar, useSaver, Card, IconBtn, inputCls } from './ui';

// Khối trang chủ + các đoạn chữ sửa được trong từng khối
const SECTIONS = {
  hero: { name: 'Mở đầu (Hero)', keys: ['home.badge', 'home.titleLead', 'home.subtitle', 'cta.startFree', 'home.ctaTheory', 'home.statLearnersValue', 'home.statLearners', 'home.statExercisesValue', 'home.statExercises', 'home.statRatingValue', 'home.statRating'] },
  languages: { name: 'Chọn ngôn ngữ', keys: ['home.langEyebrow', 'home.langTitle', 'home.theorySub'] },
  why: { name: 'Vì sao chọn', keys: ['home.whyTitle', 'home.whySub', 'home.why1Title', 'home.why1Desc', 'home.why2Title', 'home.why2Desc', 'home.why3Title', 'home.why3Desc'] },
  featured: { name: 'Khóa học nổi bật', keys: ['home.featuredEyebrow', 'home.featuredTitle', 'home.featuredAll'] },
  blog: { name: 'Bài viết mới', keys: ['home.blogEyebrow', 'home.blogTitle', 'home.blogAll'] },
  testimonials: { name: 'Cảm nhận học viên', keys: ['home.testiEyebrow', 'home.testiTitle'], note: 'Nội dung cảm nhận sửa ở mục “Cảm nhận”.' },
  cta: { name: 'Lời kêu gọi cuối trang', keys: ['home.bannerCoupon', 'home.bannerTitle', 'home.bannerSub', 'home.startFreeNow', 'home.viewCourses'] },
};

const LABELS = {
  'home.badge': 'Nhãn nhỏ phía trên',
  'home.titleLead': 'Tiêu đề (dòng 1)',
  'home.subtitle': 'Đoạn giới thiệu',
  'cta.startFree': 'Nút chính',
  'home.ctaTheory': 'Nút phụ',
  'home.statLearnersValue': 'Số liệu 1',
  'home.statLearners': 'Chú thích số liệu 1',
  'home.statExercisesValue': 'Số liệu 2',
  'home.statExercises': 'Chú thích số liệu 2',
  'home.statRatingValue': 'Số liệu 3',
  'home.statRating': 'Chú thích số liệu 3',
};
const isLong = (k) => /subtitle|Sub|Desc/.test(k);

// Thu nhỏ trang thật vào khung xem trước
function ScaledPreview({ width, children }) {
  const outer = useRef(null);
  const inner = useRef(null);
  const [scale, setScale] = useState(0.5);
  const [height, setHeight] = useState(600);
  useLayoutEffect(() => {
    const ro = new ResizeObserver(() => {
      if (!outer.current || !inner.current) return;
      const s = Math.min(1, outer.current.clientWidth / width);
      setScale(s);
      setHeight(inner.current.scrollHeight * s);
    });
    if (outer.current) ro.observe(outer.current);
    if (inner.current) ro.observe(inner.current);
    return () => ro.disconnect();
  }, [width]);
  return (
    <div ref={outer} className="relative w-full overflow-hidden rounded-xl border border-slate-700 bg-[#0B1120]" style={{ height }}>
      <div ref={inner} style={{ width, transform: `scale(${scale})`, transformOrigin: 'top left' }} className="absolute left-0 top-0 bg-[#0B1120]">
        {children}
      </div>
    </div>
  );
}

export default function HomeBuilder() {
  const cms = useCms();
  const initial = useMemo(
    () => ({ sections: resolveHomeSections(cms.site?.home?.sections), texts: { vi: { ...(cms.site?.texts?.vi || {}) }, en: { ...(cms.site?.texts?.en || {}) } } }),
    [cms.version] // eslint-disable-line react-hooks/exhaustive-deps
  );
  const [draft, setDraft] = useState(initial);
  const [selected, setSelected] = useState('hero');
  const [loc, setLoc] = useState('vi');
  const saver = useSaver();
  useEffect(() => setDraft(initial), [initial]);
  const dirty = JSON.stringify(draft) !== JSON.stringify(initial);

  const move = (i, d) =>
    setDraft((s) => {
      const next = [...s.sections];
      [next[i], next[i + d]] = [next[i + d], next[i]];
      return { ...s, sections: next };
    });
  const toggle = (id) => setDraft((s) => ({ ...s, sections: s.sections.map((x) => (x.id === id ? { ...x, visible: !x.visible } : x)) }));
  const setText = (key, value) =>
    setDraft((s) => {
      const texts = { ...s.texts, [loc]: { ...s.texts[loc] } };
      if (value === '' || value === MESSAGES[loc][key]) delete texts[loc][key];
      else texts[loc][key] = value;
      return { ...s, texts };
    });

  const save = () =>
    saver.run(async () => {
      await saveSite({ ...(cms.site || {}), home: { sections: draft.sections }, texts: draft.texts });
      await cms.reload();
    });

  const sec = SECTIONS[selected];

  return (
    <div className="grid grid-cols-1 gap-5 2xl:grid-cols-[340px_minmax(0,1fr)] xl:grid-cols-[320px_minmax(0,1fr)]">
      <div className="space-y-5">
        <Card title="Các khối trên trang chủ">
          <p className="-mt-2 mb-3 text-[11px] text-slate-500">Bấm vào khối trong bản xem trước hoặc trong danh sách để sửa chữ.</p>
          <ul className="space-y-1.5">
            {draft.sections.map((s, i) => (
              <li
                key={s.id}
                className={`flex items-center gap-1.5 rounded-xl border px-2 py-1.5 transition ${selected === s.id ? 'border-sky-500/50 bg-sky-500/10' : 'border-slate-800 bg-[#0B1120]'}`}
              >
                <button onClick={() => setSelected(s.id)} className={`flex-1 truncate px-1 text-left text-xs font-bold ${s.visible ? 'text-white' : 'text-slate-500 line-through'}`}>
                  {i + 1}. {SECTIONS[s.id].name}
                </button>
                <IconBtn label={s.visible ? 'Ẩn khối' : 'Hiện khối'} onClick={() => toggle(s.id)}>
                  {s.visible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                </IconBtn>
                <IconBtn label="Lên" disabled={i === 0} onClick={() => move(i, -1)}>
                  <ChevronUp className="h-4 w-4" />
                </IconBtn>
                <IconBtn label="Xuống" disabled={i === draft.sections.length - 1} onClick={() => move(i, 1)}>
                  <ChevronDown className="h-4 w-4" />
                </IconBtn>
              </li>
            ))}
          </ul>
        </Card>

        <Card title={`Chữ trong khối: ${sec.name}`} actions={<LocaleTabs value={loc} onChange={setLoc} />}>
          {sec.note && <p className="mb-3 text-[11px] text-slate-500">{sec.note}</p>}
          <div className="space-y-3">
            {sec.keys.map((key) => {
              const val = draft.texts[loc][key];
              const def = MESSAGES[loc][key];
              return (
                <Field key={key} label={LABELS[key] || key.replace('home.', '')}>
                  <div className="flex gap-1.5">
                    {isLong(key) ? (
                      <textarea rows={3} value={val ?? def ?? ''} onChange={(e) => setText(key, e.target.value)} className={`${inputCls} resize-y`} />
                    ) : (
                      <input value={val ?? def ?? ''} onChange={(e) => setText(key, e.target.value)} className={inputCls} />
                    )}
                    {val !== undefined && (
                      <IconBtn label="Về chữ mặc định" onClick={() => setText(key, '')}>
                        <RotateCcw className="h-3.5 w-3.5" />
                      </IconBtn>
                    )}
                  </div>
                </Field>
              );
            })}
          </div>
        </Card>
      </div>

      <div className="min-w-0">
        <div className="sticky top-20 space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Xem trước trực tiếp ({loc === 'vi' ? 'Tiếng Việt' : 'English'})</p>
          </div>
          <div>
            <div className="max-h-[calc(100vh-9rem)] overflow-y-auto rounded-xl">
              <ScaledPreview width={1280}>
                <I18nProvider overrides={draft.texts} forceLang={loc}>
                  <HomePage layout={draft.sections} highlight={selected} onSelectSection={setSelected} user={null} onOpenAuth={() => {}} onNavigate={() => {}} onStartLanguage={() => {}} onSelectCourse={() => {}} />
                </I18nProvider>
              </ScaledPreview>
            </div>
          </div>
        </div>
      </div>

      <div className="xl:col-span-2">
        <SaveBar dirty={dirty} saving={saver.saving} saved={saver.saved} error={saver.error} onSave={save} onReset={() => setDraft(initial)} />
      </div>
    </div>
  );
}
