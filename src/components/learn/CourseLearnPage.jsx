import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Check,
  Lock,
  PlayCircle,
  FileText,
  Bookmark,
  BookmarkCheck,
  X,
  ListVideo,
  Trophy,
  StickyNote,
  MessagesSquare,
  Info,
  Plus,
  Trash2,
  Pencil,
  Clock,
  Star,
  Users,
  BarChart3,
  ShoppingCart,
  Send,
  CornerDownRight,
  RotateCcw,
  Loader2,
  GraduationCap,
} from 'lucide-react';
import { useI18n } from '../../i18n';
import { locCourse } from '../../i18n/data';
import { getCourses } from '../../data/courses';
import { useCoursesVisible } from '../../cms/coursesFlag';
import { hrefFor, navigate } from '../../router';
import { buildCurriculum, fmtTime, fmtTotal } from '../../learn/syllabus';
import {
  loadCourseProgress,
  saveCourseProgress,
  listNotes,
  addNote,
  updateNote,
  removeNote,
  listComments,
  addComment,
  removeComment,
  commentsEnabled,
} from '../../learn/store';
import { parseBlocks } from '../../content/markdown';
import Markdown from '../content/Markdown';
import ThemeToggle from '../ThemeToggle';
import VideoPlayer from './VideoPlayer';

// =============================================================
//  TRANG HỌC KHÓA VIDEO  #/hoc/{courseId}/{lectureId}
//  Bố cục theo kiểu Udemy: video lớn, mục lục bên phải,
//  bên dưới có tab Tổng quan · Hỏi đáp · Ghi chú.
// =============================================================

const TXT = {
  vi: {
    back: 'Về danh sách khóa học',
    progress: 'Tiến độ',
    progressOf: '{d}/{n} bài đã hoàn thành',
    content: 'Nội dung khóa học',
    savedOnly: 'Chỉ bài đã lưu',
    overview: 'Tổng quan',
    qa: 'Hỏi đáp',
    notes: 'Ghi chú',
    lecture: 'Bài {n}',
    markDone: 'Đánh dấu đã học',
    done: 'Đã học xong',
    save: 'Lưu bài',
    saved: 'Đã lưu',
    noVideo: 'Bài này chưa có video',
    noVideoSub: 'Đọc phần tóm tắt bên dưới, rồi đánh dấu đã học để sang bài tiếp.',
    doneNext: 'Đã học — sang bài tiếp',
    locked: 'Bài giảng thuộc khóa học trả phí',
    lockedSub: 'Mua khóa học để mở toàn bộ {n} bài giảng, ghi chú và hỏi đáp cùng giảng viên.',
    buy: 'Mua khóa học',
    inCart: 'Xem giỏ hàng',
    login: 'Đã mua? Đăng nhập',
    preview: 'Học thử',
    upNext: 'Bài tiếp theo',
    playNext: 'Học tiếp',
    replay: 'Xem lại',
    finished: 'Chúc mừng! Bạn đã học hết khóa học 🎉',
    prev: 'Bài trước',
    next: 'Bài sau',
    about: 'Về khóa học này',
    learn: 'Bạn sẽ học được',
    instructor: 'Giảng viên',
    instructorBio: 'Kênh dạy tin học, lập trình và AI cho học sinh và người mới bắt đầu. Từ số không tròn, tới khi code chuẩn.',
    level: 'Trình độ',
    students: 'Học viên',
    rating: 'Đánh giá',
    lectures: 'Bài giảng',
    length: 'Thời lượng',
    summary: 'Tóm tắt bài học',
    noteAt: 'Tạo ghi chú tại {t}',
    notePh: 'Ghi lại điều quan trọng ở thời điểm này của video…',
    noteAdd: 'Lưu ghi chú',
    notesEmpty: 'Chưa có ghi chú nào. Bấm “Tạo ghi chú” khi xem video — bấm lại vào mốc thời gian để tua đúng chỗ đó.',
    thisLecture: 'Bài hiện tại',
    allLectures: 'Tất cả bài',
    localNote: 'Ghi chú đang lưu trên máy này. Đăng nhập để đồng bộ mọi thiết bị.',
    askPh: 'Bạn chưa hiểu chỗ nào trong bài này? Hỏi tại đây…',
    ask: 'Đặt câu hỏi',
    reply: 'Trả lời',
    replyPh: 'Viết câu trả lời…',
    qaEmpty: 'Chưa có câu hỏi nào. Hãy là người đầu tiên!',
    qaLogin: 'Đăng nhập để đặt câu hỏi và trả lời.',
    qaOff: 'Hỏi đáp sẽ hoạt động khi website kết nối Firebase.',
    qaLocked: 'Mua khóa học để tham gia hỏi đáp.',
    teacher: 'Giảng viên',
    you: 'Bạn',
    del: 'Xóa',
    edit: 'Sửa',
    cancel: 'Hủy',
    notFound: 'Không tìm thấy khóa học',
    loading: 'Đang tải…',
    error: 'Có lỗi, thử lại sau nhé.',
  },
  en: {
    back: 'Back to courses',
    progress: 'Progress',
    progressOf: '{d} of {n} lectures completed',
    content: 'Course content',
    savedOnly: 'Saved only',
    overview: 'Overview',
    qa: 'Q&A',
    notes: 'Notes',
    lecture: 'Lecture {n}',
    markDone: 'Mark as complete',
    done: 'Completed',
    save: 'Save',
    saved: 'Saved',
    noVideo: 'No video for this lecture yet',
    noVideoSub: 'Read the summary below, then mark it complete to move on.',
    doneNext: 'Complete & continue',
    locked: 'This lecture is part of a paid course',
    lockedSub: 'Buy the course to unlock all {n} lectures, notes and Q&A with the instructor.',
    buy: 'Buy this course',
    inCart: 'View cart',
    login: 'Already bought? Log in',
    preview: 'Preview',
    upNext: 'Up next',
    playNext: 'Continue',
    replay: 'Replay',
    finished: 'Congratulations! You finished the course 🎉',
    prev: 'Previous',
    next: 'Next',
    about: 'About this course',
    learn: "What you'll learn",
    instructor: 'Instructor',
    instructorBio: 'A channel teaching computing, coding and AI to students and beginners. From absolute zero to clean code.',
    level: 'Level',
    students: 'Students',
    rating: 'Rating',
    lectures: 'Lectures',
    length: 'Length',
    summary: 'Lecture summary',
    noteAt: 'Create a note at {t}',
    notePh: 'Write down what matters at this moment of the video…',
    noteAdd: 'Save note',
    notesEmpty: 'No notes yet. Click “Create a note” while watching — click its timestamp later to jump right back.',
    thisLecture: 'Current lecture',
    allLectures: 'All lectures',
    localNote: 'Notes are saved on this device. Log in to sync across devices.',
    askPh: 'Something unclear in this lecture? Ask here…',
    ask: 'Ask a question',
    reply: 'Reply',
    replyPh: 'Write a reply…',
    qaEmpty: 'No questions yet. Be the first!',
    qaLogin: 'Log in to ask and answer questions.',
    qaOff: 'Q&A works once the site is connected to Firebase.',
    qaLocked: 'Buy the course to join the Q&A.',
    teacher: 'Instructor',
    you: 'You',
    del: 'Delete',
    edit: 'Edit',
    cancel: 'Cancel',
    notFound: 'Course not found',
    loading: 'Loading…',
    error: 'Something went wrong, please try again.',
  },
};

function useIsLg() {
  const q = '(min-width: 1024px)';
  const [lg, setLg] = useState(() => window.matchMedia(q).matches);
  useEffect(() => {
    const m = window.matchMedia(q);
    const on = () => setLg(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  return lg;
}

function ProgressRing({ value, size = 36 }) {
  const r = (size - 5) / 2;
  const c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} className="-rotate-90" aria-hidden>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth="3.5" className="stroke-slate-700" />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - value)}
        className="stroke-sky-400 transition-[stroke-dashoffset] duration-700"
      />
    </svg>
  );
}

const ago = (ms, lang) => {
  const s = Math.max(1, Math.floor((Date.now() - ms) / 1000));
  const units = [
    [31536000, 'năm', 'y'],
    [2592000, 'tháng', 'mo'],
    [86400, 'ngày', 'd'],
    [3600, 'giờ', 'h'],
    [60, 'phút', 'm'],
  ];
  for (const [u, vi, en] of units) if (s >= u) return lang === 'en' ? `${Math.floor(s / u)}${en} ago` : `${Math.floor(s / u)} ${vi} trước`;
  return lang === 'en' ? 'just now' : 'vừa xong';
};

// ------------------------------------------------------------------
//  Mục lục bài giảng
// ------------------------------------------------------------------
function Curriculum({ cur, currentId, progress, canWatch, onPick, onToggleDone, T, lang, onClose, inline }) {
  const [open, setOpen] = useState(() => new Set([cur.lectures.find((l) => l.id === currentId)?.sectionIndex ?? 0]));
  const [savedOnly, setSavedOnly] = useState(false);
  useEffect(() => {
    const si = cur.lectures.find((l) => l.id === currentId)?.sectionIndex;
    if (si !== undefined) setOpen((o) => (o.has(si) ? o : new Set([...o, si])));
  }, [currentId, cur]);

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-2 border-b border-slate-800 px-4 py-3">
        <h2 className="text-sm font-extrabold text-white">{inline ? `${cur.lectures.length} ${T('lectures').toLowerCase()}${cur.seconds ? ` · ${fmtTotal(cur.seconds, lang)}` : ''}` : T('content')}</h2>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setSavedOnly((v) => !v)}
            aria-pressed={savedOnly}
            title={T('savedOnly')}
            className={`rounded-lg p-2 transition ${savedOnly ? 'bg-amber-500/15 text-amber-400' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
          >
            <Bookmark className="h-4 w-4" />
          </button>
          {onClose && (
            <button onClick={onClose} aria-label={T('cancel')} className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto">
        {cur.sections.map((s, si) => {
          const lectures = savedOnly ? s.lectures.filter((l) => progress.saved.includes(l.id)) : s.lectures;
          if (savedOnly && !lectures.length) return null;
          const isOpen = savedOnly || open.has(si);
          const done = s.lectures.filter((l) => progress.done.includes(l.id)).length;
          return (
            <section key={si} className="border-b border-slate-800">
              <button
                onClick={() => setOpen((o) => {
                  const n = new Set(o);
                  n.has(si) ? n.delete(si) : n.add(si);
                  return n;
                })}
                aria-expanded={isOpen}
                className="flex w-full items-start gap-3 bg-panel px-4 py-3 text-left transition hover:bg-elevated/60"
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold leading-snug text-white">{s.title}</span>
                  <span className="mt-0.5 block text-[11px] text-slate-500">
                    {done}/{s.lectures.length} {s.seconds ? `· ${fmtTotal(s.seconds, lang)}` : ''}
                  </span>
                </span>
                <ChevronDown className={`mt-0.5 h-4 w-4 shrink-0 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
              </button>
              {isOpen && (
                <ul>
                  {lectures.map((l) => {
                    const active = l.id === currentId;
                    const isDone = progress.done.includes(l.id);
                    const watchable = canWatch(l);
                    return (
                      <li key={l.id} className={`flex gap-3 px-4 py-2.5 transition ${active ? 'bg-sky-500/10' : 'hover:bg-slate-800/50'}`}>
                        <button
                          onClick={() => watchable && onToggleDone(l.id)}
                          disabled={!watchable}
                          aria-label={T('markDone')}
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition ${
                            isDone ? 'border-sky-500 bg-sky-500 text-white' : 'border-slate-600 hover:border-sky-400'
                          } disabled:opacity-40`}
                        >
                          {isDone && <Check className="h-3 w-3" strokeWidth={3} />}
                        </button>
                        <button onClick={() => onPick(l.id)} className="min-w-0 flex-1 text-left">
                          <span className={`block text-[13px] leading-snug ${active ? 'font-bold text-white' : 'text-slate-300'}`}>
                            {l.number}. {l.title}
                          </span>
                          <span className="mt-1 flex items-center gap-2 text-[11px] text-slate-500">
                            {watchable ? (
                              l.video ? <PlayCircle className="h-3.5 w-3.5" /> : <FileText className="h-3.5 w-3.5" />
                            ) : (
                              <Lock className="h-3.5 w-3.5" />
                            )}
                            {l.duration || ''}
                            {l.preview && !canWatch({}) && <span className="rounded bg-emerald-500/15 px-1.5 font-bold text-emerald-400">{T('preview')}</span>}
                            {progress.saved.includes(l.id) && <BookmarkCheck className="ml-auto h-3.5 w-3.5 text-amber-400" />}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}

// ------------------------------------------------------------------
//  Tab Ghi chú
// ------------------------------------------------------------------
function NotesTab({ uid, courseId, cur, lecture, getTime, onJump, T, canWrite }) {
  const [notes, setNotes] = useState(null);
  const [draft, setDraft] = useState(null); // { t, text }
  const [scope, setScope] = useState('lecture');
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    let alive = true;
    listNotes(uid, courseId).then((n) => alive && setNotes(n)).catch(() => alive && setNotes([]));
    return () => {
      alive = false;
    };
  }, [uid, courseId]);

  const order = (n) => (cur.lectures.find((l) => l.id === n.lectureId)?.number || 0) * 1e6 + n.t;
  const shown = (notes || []).filter((n) => scope === 'all' || n.lectureId === lecture.id).sort((a, b) => order(a) - order(b));

  const save = async () => {
    const text = draft.text.trim();
    if (!text) return;
    const n = await addNote(uid, courseId, { lectureId: lecture.id, t: draft.t, text });
    setNotes((xs) => [...(xs || []), n]);
    setDraft(null);
  };

  return (
    <div className="space-y-4">
      {canWrite &&
        (draft ? (
          <div className="rounded-2xl border border-sky-500/40 bg-surface p-3">
            <span className="inline-flex rounded-full bg-slate-900 px-2.5 py-1 font-mono text-xs font-bold text-white">{fmtTime(draft.t)}</span>
            <textarea
              autoFocus
              rows={3}
              maxLength={2000}
              value={draft.text}
              onChange={(e) => setDraft({ ...draft, text: e.target.value })}
              placeholder={T('notePh')}
              className="mt-2 w-full resize-y rounded-xl border border-slate-800 bg-canvas px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-sky-500/60 focus:outline-none"
            />
            <div className="mt-2 flex justify-end gap-2">
              <button onClick={() => setDraft(null)} className="rounded-lg px-3 py-1.5 text-xs font-bold text-slate-400 hover:text-white">
                {T('cancel')}
              </button>
              <button onClick={save} className="rounded-lg bg-sky-500 px-3 py-1.5 text-xs font-bold text-white hover:bg-sky-600">
                {T('noteAdd')}
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setDraft({ t: getTime(), text: '' })}
            className="flex w-full items-center justify-between rounded-2xl border border-slate-800 bg-surface px-4 py-3 text-left text-sm text-slate-400 transition hover:border-sky-500/40 hover:text-white"
          >
            {T('noteAt', { t: fmtTime(getTime()) })}
            <Plus className="h-4 w-4" />
          </button>
        ))}
      {!uid && <p className="text-[11px] text-slate-500">{T('localNote')}</p>}

      <div className="flex rounded-xl border border-slate-800 bg-canvas p-1 text-xs font-bold sm:w-max">
        {[['lecture', T('thisLecture')], ['all', T('allLectures')]].map(([id, label]) => (
          <button key={id} onClick={() => setScope(id)} className={`flex-1 rounded-lg px-3 py-1.5 sm:flex-none ${scope === id ? 'bg-slate-700 text-white' : 'text-slate-400'}`}>
            {label}
          </button>
        ))}
      </div>

      {notes === null ? (
        <p className="py-6 text-center text-sm text-slate-500">{T('loading')}</p>
      ) : shown.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-slate-800 p-6 text-center text-sm leading-relaxed text-slate-500">{T('notesEmpty')}</p>
      ) : (
        <ul className="space-y-3">
          {shown.map((n) => {
            const lec = cur.lectures.find((l) => l.id === n.lectureId);
            return (
              <li key={n.id} className="flex gap-3">
                <button
                  onClick={() => onJump(n.lectureId, n.t)}
                  className="h-max shrink-0 rounded-full bg-slate-900 px-2.5 py-1 font-mono text-xs font-bold text-white ring-1 ring-slate-700 transition hover:bg-sky-500 hover:ring-sky-500"
                >
                  {fmtTime(n.t)}
                </button>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-white">
                    {lec ? `${lec.number}. ${lec.title}` : ''}
                  </p>
                  {editing?.id === n.id ? (
                    <div className="mt-2">
                      <textarea
                        rows={3}
                        value={editing.text}
                        onChange={(e) => setEditing({ ...editing, text: e.target.value })}
                        className="w-full rounded-xl border border-slate-800 bg-canvas px-3 py-2 text-sm text-white focus:border-sky-500/60 focus:outline-none"
                      />
                      <div className="mt-1 flex justify-end gap-2">
                        <button onClick={() => setEditing(null)} className="px-2 py-1 text-xs font-bold text-slate-400">
                          {T('cancel')}
                        </button>
                        <button
                          onClick={async () => {
                            await updateNote(uid, courseId, n.id, editing.text.trim());
                            setNotes((xs) => xs.map((x) => (x.id === n.id ? { ...x, text: editing.text.trim() } : x)));
                            setEditing(null);
                          }}
                          className="rounded-lg bg-sky-500 px-3 py-1 text-xs font-bold text-white"
                        >
                          {T('noteAdd')}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-2 rounded-xl bg-surface p-3 ring-1 ring-slate-800">
                      <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-200">{n.text}</p>
                    </div>
                  )}
                </div>
                {editing?.id !== n.id && (
                  <div className="flex shrink-0 flex-col gap-1">
                    <button onClick={() => setEditing({ id: n.id, text: n.text })} aria-label={T('edit')} className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-800 hover:text-white">
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={async () => {
                        await removeNote(uid, courseId, n.id);
                        setNotes((xs) => xs.filter((x) => x.id !== n.id));
                      }}
                      aria-label={T('del')}
                      className="rounded-lg p-1.5 text-slate-500 hover:bg-rose-500/10 hover:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

// ------------------------------------------------------------------
//  Tab Hỏi đáp
// ------------------------------------------------------------------
function Avatar({ name, teacher }) {
  if (teacher) return <img src={`${import.meta.env.BASE_URL}avatar.png`} alt="" className="h-9 w-9 shrink-0 rounded-full ring-2 ring-sky-500/50" />;
  return (
    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-sky-500 text-sm font-bold text-white">
      {(name || '?')[0].toUpperCase()}
    </span>
  );
}

function QATab({ courseId, cur, lecture, user, profileName, isAdmin, canPost, onOpenAuth, onJumpLecture, T, lang }) {
  const [items, setItems] = useState(null);
  const [scope, setScope] = useState('lecture');
  const [text, setText] = useState('');
  const [replyTo, setReplyTo] = useState(null);
  const [replyText, setReplyText] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  useEffect(() => {
    if (!commentsEnabled) return;
    let alive = true;
    listComments(courseId)
      .then((c) => alive && setItems(c))
      .catch(() => alive && setItems([]));
    return () => {
      alive = false;
    };
  }, [courseId]);

  if (!commentsEnabled) return <p className="rounded-2xl border border-dashed border-slate-800 p-6 text-center text-sm text-slate-500">{T('qaOff')}</p>;

  const post = async (body, parentId = '') => {
    if (!body.trim()) return;
    setBusy(true);
    setErr('');
    try {
      const c = await addComment({
        uid: user.uid,
        name: isAdmin ? 'Ông Bạn Chí Code' : profileName,
        courseId,
        lectureId: lecture.id,
        parentId,
        text: body.trim(),
        instructor: isAdmin,
      });
      setItems((xs) => [...(xs || []), c]);
      if (parentId) {
        setReplyTo(null);
        setReplyText('');
      } else setText('');
    } catch {
      setErr(T('error'));
    }
    setBusy(false);
  };

  const del = async (c) => {
    if (!window.confirm(`${T('del')}?`)) return;
    await removeComment(c.id);
    setItems((xs) => xs.filter((x) => x.id !== c.id && x.parentId !== c.id));
  };

  const roots = (items || [])
    .filter((c) => !c.parentId && (scope === 'all' || c.lectureId === lecture.id))
    .sort((a, b) => b.createdAt - a.createdAt);
  const repliesOf = (id) => (items || []).filter((c) => c.parentId === id).sort((a, b) => a.createdAt - b.createdAt);

  const Row = ({ c, small }) => {
    const lec = cur.lectures.find((l) => l.id === c.lectureId);
    const mine = user?.uid === c.uid;
    return (
      <div className="flex gap-3">
        <Avatar name={c.name} teacher={c.instructor} />
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-center gap-x-2 text-xs">
            <span className="font-bold text-white">{c.name}</span>
            {c.instructor && <span className="rounded bg-sky-500/15 px-1.5 py-0.5 text-[10px] font-bold text-sky-300">{T('teacher')}</span>}
            {mine && !c.instructor && <span className="text-[10px] text-slate-500">({T('you')})</span>}
            <span className="text-slate-500">· {ago(c.createdAt, lang)}</span>
            {!small && scope === 'all' && lec && (
              <button onClick={() => onJumpLecture(lec.id)} className="text-sky-400 hover:underline">
                · {T('lecture', { n: lec.number })}
              </button>
            )}
          </p>
          <p className={`mt-1 whitespace-pre-wrap break-words leading-relaxed text-slate-200 ${small ? 'text-[13px]' : 'text-sm'}`}>{c.text}</p>
          <div className="mt-1.5 flex gap-3 text-xs font-bold text-slate-500">
            {!small && canPost && (
              <button onClick={() => setReplyTo(replyTo === c.id ? null : c.id)} className="hover:text-sky-400">
                {T('reply')}
              </button>
            )}
            {(mine || isAdmin) && (
              <button onClick={() => del(c)} className="hover:text-rose-400">
                {T('del')}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-5">
      {!user ? (
        <button onClick={onOpenAuth} className="w-full rounded-2xl border border-dashed border-slate-700 p-4 text-sm font-semibold text-slate-400 hover:border-sky-500/50 hover:text-white">
          {T('qaLogin')}
        </button>
      ) : !canPost ? (
        <p className="rounded-2xl border border-dashed border-slate-800 p-4 text-center text-sm text-slate-500">{T('qaLocked')}</p>
      ) : (
        <div className="flex gap-3">
          <Avatar name={profileName} teacher={isAdmin} />
          <div className="flex-1">
            <textarea
              rows={3}
              maxLength={2000}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={T('askPh')}
              className="w-full resize-y rounded-2xl border border-slate-800 bg-surface px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-500/60 focus:outline-none"
            />
            {err && <p className="mt-1 text-xs text-rose-400">{err}</p>}
            <div className="mt-2 flex justify-end">
              <button
                disabled={busy || !text.trim()}
                onClick={() => post(text)}
                className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2 text-xs font-bold text-white hover:bg-sky-600 disabled:opacity-50"
              >
                {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
                {T('ask')}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex rounded-xl border border-slate-800 bg-canvas p-1 text-xs font-bold sm:w-max">
        {[['lecture', T('thisLecture')], ['all', T('allLectures')]].map(([id, label]) => (
          <button key={id} onClick={() => setScope(id)} className={`flex-1 rounded-lg px-3 py-1.5 sm:flex-none ${scope === id ? 'bg-slate-700 text-white' : 'text-slate-400'}`}>
            {label}
          </button>
        ))}
      </div>

      {items === null ? (
        <p className="py-6 text-center text-sm text-slate-500">{T('loading')}</p>
      ) : roots.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-slate-800 p-6 text-center text-sm text-slate-500">{T('qaEmpty')}</p>
      ) : (
        <ul className="space-y-5">
          {roots.map((c) => (
            <li key={c.id} className="rounded-2xl border border-slate-800 bg-surface p-4">
              <Row c={c} />
              {(repliesOf(c.id).length > 0 || replyTo === c.id) && (
                <div className="ml-6 mt-4 space-y-4 border-l-2 border-slate-800 pl-4">
                  {repliesOf(c.id).map((r) => (
                    <Row key={r.id} c={r} small />
                  ))}
                  {replyTo === c.id && (
                    <div className="flex items-start gap-2">
                      <CornerDownRight className="mt-2.5 h-4 w-4 shrink-0 text-slate-600" />
                      <textarea
                        autoFocus
                        rows={2}
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder={T('replyPh')}
                        className="flex-1 rounded-xl border border-slate-800 bg-canvas px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-sky-500/60 focus:outline-none"
                      />
                      <button
                        disabled={busy || !replyText.trim()}
                        onClick={() => post(replyText, c.id)}
                        aria-label={T('reply')}
                        className="rounded-xl bg-sky-500 p-2.5 text-white disabled:opacity-50"
                      >
                        <Send className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// ------------------------------------------------------------------
//  Tab Tổng quan
// ------------------------------------------------------------------
function OverviewTab({ course, cur, lecture, T, lang, num }) {
  const blocks = useMemo(() => (lecture.summary ? parseBlocks(lecture.summary) : null), [lecture.summary]);
  const stats = [
    [BarChart3, T('level'), course.level],
    [Users, T('students'), num(course.students || 0)],
    [Star, T('rating'), course.rating ? `${course.rating} / 5` : '—'],
    [ListVideo, T('lectures'), cur.lectures.length],
    [Clock, T('length'), cur.seconds ? fmtTotal(cur.seconds, lang) : course.duration],
  ];
  return (
    <div className="space-y-8">
      {blocks && (
        <section>
          <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-sky-400">{T('summary')}</h3>
          <div className="prose-learn">
            <Markdown blocks={blocks} />
          </div>
        </section>
      )}

      <section>
        <h3 className="text-lg font-extrabold text-white">{T('about')}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">{course.shortDesc}</p>
        <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
          {stats.map(([Icon, label, v]) => (
            <div key={label} className="rounded-xl border border-slate-800 bg-surface p-3">
              <dt className="flex items-center gap-1.5 text-[11px] text-slate-500">
                <Icon className="h-3.5 w-3.5" /> {label}
              </dt>
              <dd className="mt-1 text-sm font-bold text-white">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {course.highlights?.length > 0 && (
        <section className="rounded-2xl border border-slate-800 p-5">
          <h3 className="text-base font-extrabold text-white">{T('learn')}</h3>
          <ul className="mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-2">
            {course.highlights.map((h) => (
              <li key={h} className="flex gap-2.5 text-sm text-slate-300">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" /> {h}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <h3 className="text-base font-extrabold text-white">{T('instructor')}</h3>
        <div className="mt-3 flex items-center gap-4">
          <img src={`${import.meta.env.BASE_URL}avatar.png`} alt="" className="h-16 w-16 rounded-full ring-2 ring-sky-500/40" />
          <div>
            <p className="font-bold text-sky-300">{course.instructor || 'Ông Bạn Chí Code'}</p>
            <p className="mt-1 max-w-xl text-sm leading-relaxed text-slate-400">{T('instructorBio')}</p>
          </div>
        </div>
      </section>
    </div>
  );
}

// ------------------------------------------------------------------
//  Trang chính
// ------------------------------------------------------------------
export default function CourseLearnPage({ courseId, lectureId, user, profileName, ownedCourseIds = [], isAdmin, inCart, onBuy, onOpenCart, onOpenAuth }) {
  const { lang, money, num } = useI18n();
  const dict = TXT[lang] || TXT.vi;
  const T = useCallback((k, vars) => (dict[k] || TXT.vi[k] || k).replace(/\{(\w+)\}/g, (_, v) => vars?.[v] ?? ''), [dict]);
  const isLg = useIsLg();
  const uid = user?.uid || '';

  // Phần Khóa học đang ẩn thì quay về danh sách khóa của mình
  const backHref = useCoursesVisible() ? hrefFor('courses') : hrefFor('account', 'khoa-hoc');
  const raw = getCourses().find((c) => c.id === courseId);
  const course = useMemo(() => (raw ? locCourse(raw, lang) : null), [raw, lang]);
  const cur = useMemo(() => (raw ? buildCurriculum(raw, course) : { sections: [], lectures: [], seconds: 0 }), [raw, course]);
  const unlocked = !!raw && (raw.price === 0 || ownedCourseIds.includes(raw.id) || isAdmin);
  const canWatch = useCallback((l) => unlocked || !!l?.preview, [unlocked]);

  const [progress, setProgress] = useState(null);
  const [tab, setTab] = useState(isLg ? 'overview' : 'content');
  const [sidebar, setSidebar] = useState(true);
  const [ended, setEnded] = useState(false);
  const player = useRef(null);
  const lastPosSave = useRef(0);
  const pendingSeek = useRef(null);

  // Tải tiến độ
  useEffect(() => {
    if (!raw) return undefined;
    let alive = true;
    setProgress(null);
    loadCourseProgress(uid, raw.id)
      .then((p) => alive && setProgress(p))
      .catch(() => alive && setProgress({ done: [], saved: [], last: '', pos: {} }));
    return () => {
      alive = false;
    };
  }, [uid, raw?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  // Lưu tiến độ (gộp nhiều thay đổi liên tiếp)
  const firstSave = useRef(true);
  useEffect(() => {
    if (!progress || !raw) return undefined;
    if (firstSave.current) {
      firstSave.current = false;
      return undefined;
    }
    const t = window.setTimeout(() => saveCourseProgress(uid, raw.id, progress).catch(() => {}), 1200);
    return () => window.clearTimeout(t);
  }, [progress]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!isLg && tab === 'content') return;
    if (isLg && tab === 'content') setTab('overview');
  }, [isLg]); // eslint-disable-line react-hooks/exhaustive-deps

  const lecture = useMemo(() => {
    const byId = (id) => cur.lectures.find((l) => l.id === id);
    return byId(lectureId) || byId(progress?.last) || cur.lectures.find(canWatch) || cur.lectures[0] || null;
  }, [cur, lectureId, progress?.last, canWatch]);

  const idx = lecture ? cur.lectures.findIndex((l) => l.id === lecture.id) : -1;
  const prev = idx > 0 ? cur.lectures[idx - 1] : null;
  const next = idx >= 0 && idx < cur.lectures.length - 1 ? cur.lectures[idx + 1] : null;
  const watchable = lecture && canWatch(lecture);

  // Ghi nhớ bài đang học
  useEffect(() => {
    setEnded(false);
    pendingSeek.current = null;
    if (lecture && watchable && progress && progress.last !== lecture.id) setProgress((p) => ({ ...p, last: lecture.id }));
    document.title = lecture ? `${lecture.title} · ${course?.title || ''}` : document.title;
    window.scrollTo({ top: 0 });
  }, [lecture?.id, progress === null]); // eslint-disable-line react-hooks/exhaustive-deps

  const go = (id, t) => {
    if (t !== undefined) pendingSeek.current = t;
    if (id === lecture?.id && t !== undefined) {
      player.current?.seek(t);
      pendingSeek.current = null;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    navigate('learn', courseId, id);
    if (!isLg && tab === 'content') setTab('overview');
  };

  const setDone = (id, value) =>
    setProgress((p) => {
      const has = p.done.includes(id);
      const want = value ?? !has;
      if (want === has) return p;
      return { ...p, done: want ? [...p.done, id] : p.done.filter((x) => x !== id) };
    });
  const toggleSaved = (id) => setProgress((p) => ({ ...p, saved: p.saved.includes(id) ? p.saved.filter((x) => x !== id) : [...p.saved, id] }));

  if (!raw)
    return (
      <div className="flex min-h-[100dvh] flex-col items-center justify-center gap-4 text-center">
        <p className="text-lg font-bold text-white">{T('notFound')}</p>
        <a href={backHref} className="text-sm font-bold text-sky-400 hover:underline">
          ← {T('back')}
        </a>
      </div>
    );

  const doneCount = progress ? cur.lectures.filter((l) => progress.done.includes(l.id)).length : 0;
  const pct = cur.lectures.length ? doneCount / cur.lectures.length : 0;
  const start = pendingSeek.current ?? (lecture && progress?.pos?.[lecture.id]) ?? 0;
  const resumeAt = lecture?.seconds && start > lecture.seconds - 15 ? 0 : start;
  const isDone = lecture && progress?.done.includes(lecture.id);
  const isSaved = lecture && progress?.saved.includes(lecture.id);

  const curriculum = progress && (
    <Curriculum cur={cur} currentId={lecture?.id} progress={progress} canWatch={canWatch} onPick={(id) => go(id)} onToggleDone={(id) => setDone(id)} T={T} lang={lang} onClose={isLg ? () => setSidebar(false) : null} inline={!isLg} />
  );

  const tabs = [
    ...(isLg ? [] : [['content', T('content'), ListVideo]]),
    ['overview', T('overview'), Info],
    ['qa', T('qa'), MessagesSquare],
    ['notes', T('notes'), StickyNote],
  ];

  return (
    <div className="min-h-[100dvh] bg-canvas">
      {/* ---------- Thanh trên ---------- */}
      <header className="sticky top-0 z-40 flex h-14 items-center gap-3 border-b border-slate-800 bg-panel/95 px-3 backdrop-blur sm:px-4">
        <a href={backHref} aria-label={T('back')} title={T('back')} className="flex shrink-0 items-center gap-2 rounded-lg p-1.5 text-slate-300 hover:bg-slate-800 hover:text-white">
          <ArrowLeft className="h-5 w-5" />
          <img src={`${import.meta.env.BASE_URL}avatar.png`} alt="" className="hidden h-8 w-8 rounded-lg sm:block" />
        </a>
        <span className="hidden h-6 w-px bg-slate-800 sm:block" />
        <h1 className="min-w-0 flex-1 truncate text-sm font-bold text-white sm:text-base">{course.title}</h1>
        <div className="group relative flex shrink-0 items-center gap-2" tabIndex={0}>
          <span className="relative flex items-center justify-center">
            <ProgressRing value={pct} />
            <Trophy className="absolute h-3.5 w-3.5 text-slate-400" />
          </span>
          <span className="hidden text-xs font-semibold text-slate-300 md:block">{T('progress')}</span>
          <div className="invisible absolute right-0 top-11 z-50 w-56 rounded-xl border border-slate-800 bg-surface p-3 text-xs opacity-0 shadow-2xl transition group-hover:visible group-hover:opacity-100 group-focus:visible group-focus:opacity-100">
            <p className="font-bold text-white">{T('progressOf', { d: doneCount, n: cur.lectures.length })}</p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-800">
              <div className="h-full rounded-full bg-sky-400" style={{ width: `${pct * 100}%` }} />
            </div>
          </div>
        </div>
        <ThemeToggle />
      </header>

      <div className={`lg:grid ${sidebar ? 'lg:grid-cols-[minmax(0,1fr)_clamp(320px,24vw,420px)]' : ''}`}>
        <main className="min-w-0">
          {/* ---------- Video ---------- */}
          <div className="keep-dark group/video relative bg-black">
            <div className="relative mx-auto aspect-video max-h-[calc(100dvh-9rem)] w-full">
              {!lecture || !progress ? (
                <div className="flex h-full items-center justify-center text-slate-500">
                  <Loader2 className="h-6 w-6 animate-spin" />
                </div>
              ) : !watchable ? (
                <div className="flex h-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-900 to-[#0b1a33] p-6 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
                    <Lock className="h-6 w-6 text-white" />
                  </span>
                  <p className="text-lg font-extrabold text-white sm:text-xl">{T('locked')}</p>
                  <p className="max-w-md text-sm text-slate-300">{T('lockedSub', { n: cur.lectures.length })}</p>
                  <div className="mt-2 flex flex-wrap justify-center gap-2">
                    <button onClick={inCart ? onOpenCart : onBuy} className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-bold text-white hover:bg-sky-600">
                      <ShoppingCart className="h-4 w-4" /> {inCart ? T('inCart') : `${T('buy')} · ${money(raw.price)}`}
                    </button>
                    {!user && (
                      <button onClick={onOpenAuth} className="rounded-xl border border-white/20 px-5 py-2.5 text-sm font-bold text-white hover:bg-white/10">
                        {T('login')}
                      </button>
                    )}
                  </div>
                </div>
              ) : lecture.video ? (
                <VideoPlayer
                  ref={player}
                  key={lecture.id}
                  src={lecture.video}
                  start={resumeAt}
                  title={lecture.title}
                  onProgress={(t) => {
                    if (Date.now() - lastPosSave.current > 20000) {
                      lastPosSave.current = Date.now();
                      setProgress((p) => ({ ...p, pos: { ...p.pos, [lecture.id]: Math.floor(t) } }));
                    }
                  }}
                  onEnded={() => {
                    setDone(lecture.id, true);
                    setProgress((p) => ({ ...p, pos: { ...p.pos, [lecture.id]: 0 } }));
                    setEnded(true);
                  }}
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-sky-950 via-slate-900 to-indigo-950 p-6 text-center">
                  <FileText className="h-10 w-10 text-sky-300" />
                  <p className="max-w-xl text-lg font-extrabold text-white sm:text-2xl">{lecture.title}</p>
                  <p className="max-w-md text-sm text-slate-300">
                    {T('noVideo')}. {T('noVideoSub')}
                  </p>
                  {!isDone && (
                    <button
                      onClick={() => {
                        setDone(lecture.id, true);
                        if (next) go(next.id);
                      }}
                      className="mt-2 inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-bold text-white hover:bg-sky-600"
                    >
                      <Check className="h-4 w-4" /> {T('doneNext')}
                    </button>
                  )}
                </div>
              )}

              {/* Hết video: gợi ý bài tiếp */}
              {ended && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 bg-black/85 p-6 text-center">
                  {next ? (
                    <>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">{T('upNext')}</p>
                      <p className="max-w-lg text-lg font-extrabold text-white sm:text-xl">
                        {next.number}. {next.title}
                      </p>
                      <div className="flex gap-2">
                        <button onClick={() => { setEnded(false); player.current?.seek(0); }} className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-4 py-2 text-sm font-bold text-white hover:bg-white/10">
                          <RotateCcw className="h-4 w-4" /> {T('replay')}
                        </button>
                        <button onClick={() => go(next.id)} className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-2 text-sm font-bold text-white hover:bg-sky-600">
                          <PlayCircle className="h-4 w-4" /> {T('playNext')}
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <GraduationCap className="h-12 w-12 text-amber-400" />
                      <p className="text-lg font-extrabold text-white">{T('finished')}</p>
                    </>
                  )}
                </div>
              )}

              {/* Mũi tên bài trước / sau (hiện khi rê chuột) */}
              {prev && (
                <button
                  onClick={() => go(prev.id)}
                  aria-label={T('prev')}
                  title={`${T('prev')}: ${prev.title}`}
                  className="absolute left-0 top-1/2 z-20 hidden -translate-y-1/2 rounded-r-lg bg-black/70 px-1.5 py-5 text-white opacity-0 transition hover:bg-black group-hover/video:opacity-100 sm:block"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
              )}
              {next && (
                <button
                  onClick={() => go(next.id)}
                  aria-label={T('next')}
                  title={`${T('next')}: ${next.title}`}
                  className="absolute right-0 top-1/2 z-20 hidden -translate-y-1/2 rounded-l-lg bg-black/70 px-1.5 py-5 text-white opacity-0 transition hover:bg-black group-hover/video:opacity-100 sm:block"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              )}
              {isLg && !sidebar && (
                <button
                  onClick={() => setSidebar(true)}
                  className="absolute right-0 top-4 z-20 flex items-center gap-2 rounded-l-lg border border-r-0 border-slate-700 bg-slate-900/90 px-3 py-2 text-xs font-bold text-white opacity-0 transition group-hover/video:opacity-100"
                >
                  <ListVideo className="h-4 w-4" /> {T('content')}
                </button>
              )}
            </div>
          </div>

          {/* ---------- Tiêu đề bài + thao tác ---------- */}
          {lecture && (
            <div className="mx-auto max-w-5xl px-4 pt-5 sm:px-6 lg:px-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-500">
                    {T('lecture', { n: lecture.number })} · {cur.sections[lecture.sectionIndex]?.title}
                  </p>
                  <h2 className="mt-1 text-xl font-extrabold leading-snug text-white sm:text-2xl">{lecture.title}</h2>
                </div>
                {watchable && progress && (
                  <div className="flex shrink-0 gap-2">
                    <button
                      onClick={() => toggleSaved(lecture.id)}
                      aria-pressed={!!isSaved}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                        isSaved ? 'border-amber-500/50 bg-amber-500/10 text-amber-400' : 'border-slate-700 text-slate-300 hover:border-slate-500 hover:text-white'
                      }`}
                    >
                      {isSaved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                      {isSaved ? T('saved') : T('save')}
                    </button>
                    <button
                      onClick={() => setDone(lecture.id)}
                      aria-pressed={!!isDone}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                        isDone ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-400' : 'border-slate-700 text-slate-300 hover:border-slate-500 hover:text-white'
                      }`}
                    >
                      <Check className="h-4 w-4" />
                      {isDone ? T('done') : T('markDone')}
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ---------- Tabs ---------- */}
          <div className="sticky top-14 z-30 mt-4 border-b border-slate-800 bg-canvas/95 backdrop-blur">
            <nav className="mx-auto flex max-w-5xl gap-1 overflow-x-auto px-2 [scrollbar-width:none] sm:px-4 lg:px-6" role="tablist">
              {tabs.map(([id, label, Icon]) => (
                <button
                  key={id}
                  role="tab"
                  aria-selected={tab === id}
                  onClick={() => setTab(id)}
                  className={`relative flex shrink-0 items-center gap-2 px-3 py-3.5 text-sm font-bold transition ${tab === id ? 'text-white' : 'text-slate-400 hover:text-white'}`}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                  {tab === id && <span className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-sky-400" />}
                </button>
              ))}
            </nav>
          </div>

          <div className={`mx-auto max-w-5xl pb-24 ${tab === 'content' ? '' : 'px-4 py-6 sm:px-6 lg:px-8'}`}>
            {!progress || !lecture ? (
              <p className="py-10 text-center text-sm text-slate-500">{T('loading')}</p>
            ) : tab === 'content' ? (
              <div className="border-b border-slate-800">{curriculum}</div>
            ) : tab === 'overview' ? (
              <OverviewTab course={course} cur={cur} lecture={lecture} T={T} lang={lang} num={num} />
            ) : tab === 'notes' ? (
              <NotesTab
                uid={uid}
                courseId={raw.id}
                cur={cur}
                lecture={lecture}
                canWrite={watchable}
                getTime={() => player.current?.getTime() || 0}
                onJump={(id, t) => go(id, t)}
                T={T}
              />
            ) : (
              <QATab
                courseId={raw.id}
                cur={cur}
                lecture={lecture}
                user={user}
                profileName={profileName}
                isAdmin={isAdmin}
                canPost={unlocked}
                onOpenAuth={onOpenAuth}
                onJumpLecture={(id) => go(id)}
                T={T}
                lang={lang}
              />
            )}
          </div>
        </main>

        {/* ---------- Mục lục (máy tính) ---------- */}
        {isLg && sidebar && (
          <aside className="sticky top-14 h-[calc(100dvh-3.5rem)] border-l border-slate-800 bg-surface">{curriculum}</aside>
        )}
      </div>
    </div>
  );
}
