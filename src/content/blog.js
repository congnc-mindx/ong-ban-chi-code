import { parseFrontmatter, parseBlocks, readingMinutes, headingsOf } from './markdown';

// =============================================================
//  BLOG — mỗi bài là một file Markdown trong src/content/blog/
//
//  Tên file:  <duong-dan-bai>.<ngon-ngu>.md
//     vd:     bat-dau-hoc-lap-trinh.vi.md   (bản tiếng Việt)
//             bat-dau-hoc-lap-trinh.en.md   (bản tiếng Anh, có thể bỏ qua)
//  Thiếu bản tiếng Anh thì người xem tiếng Anh sẽ đọc bản tiếng Việt
//  kèm một dòng thông báo nhỏ.
//
//  Đầu file (frontmatter):
//  ---
//  title: Tiêu đề bài
//  description: Một câu tóm tắt (hiện ở thẻ bài và khi chia sẻ)
//  date: 2026-12-13
//  tags: [Lộ trình, Người mới]
//  cover: sky            (sky | amber | emerald | violet | rose | indigo)
//  image: https://...     (thumbnail; bỏ trống = tự vẽ thumbnail mặc định)
//  featured: true        (tùy chọn: ghim lên đầu trang blog)
//  draft: true           (tùy chọn: ẩn bài đang viết dở)
//  ---
// =============================================================

const FILES = import.meta.glob('./blog/*.md', { query: '?raw', import: 'default', eager: true });

// Bài gốc từ file .md: { slug: { vi: { data, body }, en: {...} } }
export const FILE_POSTS = {};
for (const [path, raw] of Object.entries(FILES)) {
  const m = path.match(/\/([^/]+)\.(vi|en)\.md$/);
  if (!m) continue;
  const { data, body } = parseFrontmatter(raw);
  FILE_POSTS[m[1]] = FILE_POSTS[m[1]] || {};
  FILE_POSTS[m[1]][m[2]] = { data, body };
}

// Bài sửa/thêm trong trang Quản trị (Firestore: cms_posts)
// { slug: { hidden, featured, draft, cover, vi: { title, description, date, tags, body }, en: {...} } }
let cmsPosts = {};
let BY_SLUG = {};

function makeVersion(slug, locale, d, body, shared = {}) {
  const blocks = parseBlocks(body || '');
  return {
    slug,
    locale,
    title: d.title || slug,
    description: d.description || '',
    date: String(d.date || ''),
    tags: Array.isArray(d.tags) ? d.tags : d.tags ? String(d.tags).split(',').map((x) => x.trim()).filter(Boolean) : [],
    cover: shared.cover || d.cover || 'sky',
    image: shared.image || d.image || '',
    featured: shared.featured ?? (d.featured === 'true' || d.featured === true),
    readMinutes: readingMinutes(body || ''),
    blocks,
    headings: headingsOf(blocks),
  };
}

// Bản đầy đủ để trang Quản trị chỉnh sửa (ưu tiên bản trong Firestore)
export function getEditablePost(slug) {
  const c = cmsPosts[slug];
  if (c) return { slug, source: 'cms', ...c };
  const f = FILE_POSTS[slug];
  if (!f) return null;
  const pick = (v) => (v ? { title: v.data.title || '', description: v.data.description || '', date: String(v.data.date || ''), tags: v.data.tags || [], body: v.body } : null);
  return { slug, source: 'file', hidden: false, draft: false, featured: f.vi?.data.featured === 'true' || f.vi?.data.featured === true, cover: f.vi?.data.cover || 'sky', image: f.vi?.data.image || '', vi: pick(f.vi), en: pick(f.en) };
}

export function listPostSlugs() {
  return Array.from(new Set([...Object.keys(FILE_POSTS), ...Object.keys(cmsPosts)]));
}

function rebuild() {
  BY_SLUG = {};
  for (const slug of listPostSlugs()) {
    const p = getEditablePost(slug);
    if (!p || p.hidden || p.draft || p.deleted) continue;
    if (p.source === 'file' && (FILE_POSTS[slug].vi?.data.draft === 'true' || FILE_POSTS[slug].vi?.data.draft === true)) continue;
    BY_SLUG[slug] = {};
    for (const loc of ['vi', 'en']) {
      if (p[loc]?.title || p[loc]?.body) BY_SLUG[slug][loc] = makeVersion(slug, loc, p[loc], p[loc].body, { cover: p.cover, image: p.image, featured: p.featured });
    }
  }
}
rebuild();

export function setCmsPosts(map) {
  cmsPosts = map || {};
  rebuild();
}

function pickVersion(versions, lang) {
  const v = versions[lang] || versions.vi || versions.en;
  return v ? { ...v, fallback: v.locale !== lang } : null;
}

export function getAllPosts(lang) {
  return Object.values(BY_SLUG)
    .map((versions) => pickVersion(versions, lang))
    .filter(Boolean)
    .sort((a, b) => b.featured - a.featured || b.date.localeCompare(a.date));
}

export function getPost(slug, lang) {
  const versions = BY_SLUG[slug];
  return versions ? pickVersion(versions, lang) : null;
}
