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

export const THEORY_TRACKS = [
  {
    id: 'javascript',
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
    id: 'java',
    name: 'Java',
    shortTag: 'JV',
    badgeColor: 'bg-rose-400/15 text-rose-300 border-rose-400/30',
    glowColor: 'hover:border-rose-400/50',
    accent: 'from-rose-500 to-orange-500',
    practiceId: 'java',
    desc: {
      vi: 'Chặt chẽ, hướng đối tượng: Android, backend.',
      en: 'Strict, object-oriented: Android and backends.',
    },
  },
];

const FILES = import.meta.glob('./theory/*/*.md', { query: '?raw', import: 'default', eager: true });

const LESSONS = {}; // trackId -> slug -> { vi, en }
for (const [path, raw] of Object.entries(FILES)) {
  const m = path.match(/\/theory\/([^/]+)\/(\d+)-([^/]+)\.(vi|en)\.md$/);
  if (!m) continue;
  const [, track, order, slug, locale] = m;
  const { data, body } = parseFrontmatter(raw);
  const blocks = parseBlocks(body);
  LESSONS[track] = LESSONS[track] || {};
  LESSONS[track][slug] = LESSONS[track][slug] || {};
  LESSONS[track][slug][locale] = {
    id: `${track}/${slug}`,
    track,
    slug,
    locale,
    order: Number(order),
    title: data.title || slug,
    summary: data.summary || '',
    concept: data.concept || slug,
    chapter: data.chapter || '',
    minutes: Number(data.minutes) || readingMinutes(body),
    blocks,
    headings: headingsOf(blocks),
  };
}

function pick(versions, lang) {
  const v = versions[lang] || versions.vi || versions.en;
  return v ? { ...v, fallback: v.locale !== lang } : null;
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
