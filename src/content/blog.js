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
//  featured: true        (tùy chọn: ghim lên đầu trang blog)
//  draft: true           (tùy chọn: ẩn bài đang viết dở)
//  ---
// =============================================================

const FILES = import.meta.glob('./blog/*.md', { query: '?raw', import: 'default', eager: true });

const BY_SLUG = {};
for (const [path, raw] of Object.entries(FILES)) {
  const m = path.match(/\/([^/]+)\.(vi|en)\.md$/);
  if (!m) continue;
  const [, slug, locale] = m;
  const { data, body } = parseFrontmatter(raw);
  if (data.draft === 'true' || data.draft === true) continue;
  const blocks = parseBlocks(body);
  BY_SLUG[slug] = BY_SLUG[slug] || {};
  BY_SLUG[slug][locale] = {
    slug,
    locale,
    title: data.title || slug,
    description: data.description || '',
    date: String(data.date || ''),
    tags: Array.isArray(data.tags) ? data.tags : data.tags ? [data.tags] : [],
    cover: data.cover || 'sky',
    featured: data.featured === 'true' || data.featured === true,
    readMinutes: readingMinutes(body),
    blocks,
    headings: headingsOf(blocks),
  };
}

function pickVersion(versions, lang) {
  const v = versions[lang] || versions.vi || versions.en;
  return v ? { ...v, fallback: v.locale !== lang } : null;
}

export function getAllPosts(lang) {
  return Object.values(BY_SLUG)
    .map((versions) => pickVersion(versions, lang))
    .filter(Boolean)
    .sort((a, b) => (b.featured - a.featured) || b.date.localeCompare(a.date));
}

export function getPost(slug, lang) {
  const versions = BY_SLUG[slug];
  return versions ? pickVersion(versions, lang) : null;
}
