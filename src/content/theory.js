import { parseFrontmatter, parseBlocks, readingMinutes, headingsOf } from './markdown';

// =============================================================
//  LÝ THUYẾT — mỗi bài là một file Markdown:
//     src/content/theory/<ngon-ngu>/<so-thu-tu>-<duong-dan>.<vi|en>.md
//  vd: src/content/theory/python/02-bien.vi.md
//
//  Frontmatter:
//  ---
//  title: Biến & kiểu dữ liệu
//  summary: Một câu mô tả bài học
//  chapter: Chương 1 · Khởi động   (tùy chọn: nhóm bài theo chương ở thanh bên)
//  concept: variables   (khóa chung giữa các ngôn ngữ: intro, variables,
//                        conditions, loops, functions... — dùng để chuyển
//                        sang cùng chủ đề ở ngôn ngữ khác)
//  ---
//  Thêm ngôn ngữ mới: thêm một mục vào THEORY_TRACKS bên dưới rồi tạo
//  thư mục cùng id trong src/content/theory/.
// =============================================================

// Nhóm chủ đề: ngôn ngữ lập trình tách riêng với công cụ và kiến thức nền tảng
export const THEORY_GROUPS = [
  {
    id: 'languages',
    label: { vi: 'Ngôn ngữ lập trình', en: 'Programming languages' },
    desc: { vi: 'Cú pháp, ví dụ chạy được ngay — đổi qua lại giữa các ngôn ngữ cùng một khái niệm.', en: 'Syntax with runnable examples — switch languages on the same concept.' },
  },
  {
    id: 'tools',
    label: { vi: 'Kéo thả, làm game & phần mềm', en: 'Visual tools, games & apps' },
    desc: { vi: 'Scratch, GameMaker, Qt Designer — làm ra sản phẩm có hình ảnh, cửa sổ thật.', en: 'Scratch, GameMaker, Qt Designer — build visual games and desktop apps.' },
  },
  {
    id: 'foundations',
    label: { vi: 'Kiến thức nền tảng', en: 'Computer science fundamentals' },
    desc: { vi: 'Tư duy dùng được với mọi ngôn ngữ: hướng đối tượng, thuật toán, cấu trúc dữ liệu, Git và làm việc nhóm.', en: 'Ideas that work in any language: OOP, algorithms, data structures, Git and teamwork.' },
  },
];

export const THEORY_TRACKS = [
  {
    id: 'javascript',
    group: 'languages',
    name: 'JavaScript',
    shortTag: 'JS',
    badgeColor: 'bg-amber-400/15 text-amber-300 border-amber-400/30',
    glowColor: 'hover:border-amber-400/50',
    accent: 'from-amber-400 to-orange-500',
    practiceId: 'javascript',
    desc: {
      vi: 'Làm web động, game nhỏ và cả server Node.js.',
      en: 'Interactive websites, small games and Node.js servers.',
    },
  },
  {
    id: 'python',
    group: 'languages',
    name: 'Python',
    shortTag: 'PY',
    badgeColor: 'bg-emerald-400/15 text-emerald-300 border-emerald-400/30',
    glowColor: 'hover:border-emerald-400/50',
    accent: 'from-emerald-400 to-teal-500',
    practiceId: 'python',
    desc: {
      vi: 'Dễ đọc như tiếng Anh, hợp người mới, AI.',
      en: 'Reads like English — great for beginners and AI.',
    },
  },
  {
    id: 'htmlcss',
    group: 'languages',
    name: 'HTML & CSS',
    shortTag: 'UI',
    badgeColor: 'bg-sky-400/15 text-sky-300 border-sky-400/30',
    glowColor: 'hover:border-sky-400/50',
    accent: 'from-sky-500 to-cyan-400',
    practiceId: 'htmlcss',
    desc: {
      vi: 'Khung và giao diện của mọi trang web.',
      en: 'The structure and style of every web page.',
    },
  },
  {
    id: 'cpp',
    group: 'languages',
    name: 'C++',
    shortTag: 'C++',
    badgeColor: 'bg-violet-400/15 text-violet-300 border-violet-400/30',
    glowColor: 'hover:border-violet-400/50',
    accent: 'from-violet-500 to-fuchsia-500',
    practiceId: 'cpp',
    desc: {
      vi: 'Nhanh, mạnh: thi Tin học, thuật toán, game.',
      en: 'Fast and powerful: contests, algorithms, games.',
    },
  },
  {
    id: 'scratch',
    group: 'tools',
    name: 'Scratch',
    shortTag: 'SC',
    badgeColor: 'bg-orange-400/15 text-orange-300 border-orange-400/30',
    glowColor: 'hover:border-orange-400/50',
    accent: 'from-orange-400 to-amber-500',
    practiceId: null,
    desc: {
      vi: 'Kéo thả khối lệnh, làm game và hoạt hình.',
      en: 'Drag-and-drop blocks to make games and animations.',
    },
  },
  {
    id: 'gamemaker',
    group: 'tools',
    name: 'GameMaker',
    shortTag: 'GM',
    badgeColor: 'bg-rose-400/15 text-rose-300 border-rose-400/30',
    glowColor: 'hover:border-rose-400/50',
    accent: 'from-rose-500 to-orange-500',
    practiceId: null,
    desc: {
      vi: 'Làm game 2D thật với ngôn ngữ GML.',
      en: 'Build real 2D games with the GML language.',
    },
  },
  {
    id: 'qtdesigner',
    group: 'tools',
    name: 'Qt Designer',
    shortTag: 'QT',
    badgeColor: 'bg-lime-400/15 text-lime-300 border-lime-400/30',
    glowColor: 'hover:border-lime-400/50',
    accent: 'from-lime-400 to-emerald-500',
    practiceId: null,
    desc: {
      vi: 'Kéo thả giao diện, làm phần mềm Python có cửa sổ.',
      en: 'Drag-and-drop UIs for desktop Python apps.',
    },
  },
  {
    id: 'oop',
    group: 'foundations',
    name: 'Hướng đối tượng',
    nameEn: 'Object-Oriented',
    shortTag: 'OOP',
    badgeColor: 'bg-indigo-400/15 text-indigo-300 border-indigo-400/30',
    glowColor: 'hover:border-indigo-400/50',
    accent: 'from-indigo-500 to-violet-500',
    practiceId: 'python',
    desc: {
      vi: '4 tính chất OOP qua ví dụ game nhập vai.',
      en: 'The 4 pillars of OOP through an RPG game.',
    },
  },
  {
    id: 'dsa',
    group: 'foundations',
    name: 'Thuật toán & CTDL',
    nameEn: 'Algorithms & DS',
    shortTag: 'DSA',
    badgeColor: 'bg-teal-400/15 text-teal-300 border-teal-400/30',
    glowColor: 'hover:border-teal-400/50',
    accent: 'from-teal-400 to-cyan-500',
    practiceId: 'python',
    desc: {
      vi: 'Tìm kiếm, sắp xếp, đệ quy — nền tảng thi Tin.',
      en: 'Searching, sorting, recursion — contest basics.',
    },
  },
  {
    id: 'git',
    group: 'foundations',
    name: 'Git & làm việc nhóm',
    nameEn: 'Git & Teamwork',
    shortTag: 'GIT',
    badgeColor: 'bg-rose-400/15 text-rose-300 border-rose-400/30',
    glowColor: 'hover:border-rose-400/50',
    accent: 'from-rose-500 to-orange-500',
    practiceId: null,
    desc: {
      vi: 'Commit, nhánh, Pull Request, gỡ conflict.',
      en: 'Commits, branches, pull requests, conflicts.',
    },
  },
];

const FILES = import.meta.glob('./theory/*/*.md', { query: '?raw', import: 'default', eager: true });

// Bài gốc từ file: { 'python/bien': { track, slug, order, vi: { data, body }, en } }
export const FILE_LESSONS = {};
for (const [path, raw] of Object.entries(FILES)) {
  const m = path.match(/\/theory\/([^/]+)\/(\d+)-([^/]+)\.(vi|en)\.md$/);
  if (!m) continue;
  const [, track, order, slug, locale] = m;
  const key = `${track}/${slug}`;
  const { data, body } = parseFrontmatter(raw);
  FILE_LESSONS[key] = FILE_LESSONS[key] || { track, slug, order: Number(order) };
  FILE_LESSONS[key][locale] = { data, body };
}

// Bài sửa/thêm trong trang Quản trị (Firestore: cms_lessons, id = track__slug)
let cmsLessons = {};
let LESSONS = {};

export function getEditableLesson(key) {
  const c = cmsLessons[key];
  if (c) return { key, source: 'cms', ...c };
  const f = FILE_LESSONS[key];
  if (!f) return null;
  const pick = (v) =>
    v ? { title: v.data.title || '', summary: v.data.summary || '', chapter: v.data.chapter || '', concept: v.data.concept || '', minutes: Number(v.data.minutes) || 0, body: v.body } : null;
  return { key, source: 'file', track: f.track, slug: f.slug, order: f.order, hidden: false, vi: pick(f.vi), en: pick(f.en) };
}

export function listLessonKeys() {
  return Array.from(new Set([...Object.keys(FILE_LESSONS), ...Object.keys(cmsLessons)]));
}

function rebuild() {
  LESSONS = {};
  for (const key of listLessonKeys()) {
    const l = getEditableLesson(key);
    if (!l || l.hidden || l.deleted) continue;
    LESSONS[l.track] = LESSONS[l.track] || {};
    LESSONS[l.track][l.slug] = {};
    for (const loc of ['vi', 'en']) {
      const v = l[loc];
      if (!v || !(v.title || v.body)) continue;
      const blocks = parseBlocks(v.body || '');
      LESSONS[l.track][l.slug][loc] = {
        id: `${l.track}/${l.slug}`,
        track: l.track,
        slug: l.slug,
        locale: loc,
        order: Number(l.order) || 0,
        title: v.title || l.slug,
        summary: v.summary || '',
        concept: v.concept || l.slug,
        chapter: v.chapter || '',
        minutes: Number(v.minutes) || readingMinutes(v.body || ''),
        blocks,
        headings: headingsOf(blocks),
      };
    }
  }
}
rebuild();

export function setCmsLessons(map) {
  cmsLessons = map || {};
  rebuild();
}

function pick(versions, lang) {
  const v = versions[lang] || versions.vi || versions.en;
  return v ? { ...v, fallback: v.locale !== lang } : null;
}

export function tracksOfGroup(groupId) {
  return THEORY_TRACKS.filter((t) => t.group === groupId);
}

export function trackName(track, lang) {
  return (lang === 'en' && track?.nameEn) || track?.name || '';
}

export function getTrack(id) {
  return THEORY_TRACKS.find((t) => t.id === id) || null;
}

export function getTrackLessons(trackId, lang) {
  return Object.values(LESSONS[trackId] || {})
    .map((v) => pick(v, lang))
    .filter(Boolean)
    .sort((a, b) => a.order - b.order);
}

export function getLesson(trackId, slug, lang) {
  const lessons = getTrackLessons(trackId, lang);
  if (!lessons.length) return { lesson: null, lessons };
  const lesson = lessons.find((l) => l.slug === slug) || (slug ? null : lessons[0]);
  return { lesson, lessons };
}

// Tìm bài cùng chủ đề ở ngôn ngữ khác (để nút đổi ngôn ngữ lập trình giữ nguyên chủ đề)
export function findSameConcept(trackId, concept, order, lang) {
  const lessons = getTrackLessons(trackId, lang);
  return lessons.find((l) => l.concept === concept) || lessons.find((l) => l.order === order) || lessons[0] || null;
}
