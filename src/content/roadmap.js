import { getTrackLessons } from './theory';

// =============================================================
//  LỘ TRÌNH HỌC  (nội dung là file Markdown, sửa ở src/content/roadmap/)
//
//  topics/*.md   kho chủ đề dùng chung. Một chủ đề có thể nằm trong nhiều lộ trình,
//                tích xong ở lộ trình này thì lộ trình khác cũng xong.
//    ### ma-chu-de | Tên chủ đề | số giờ
//    Đoạn giải thích vì sao cần học.
//    - ý cần nắm
//    ? câu tự kiểm tra
//    > theory:python/bien            bài lý thuyết trên web (đọc hết là tự tích xong)
//    > practice:python/basic         bài luyện code (cấp độ có thể bỏ trống)
//    > playground:python Tên hiện    sân chơi code
//    > blog:ten-bai-viet
//    > course:ma-khoa-hoc            chỉ hiện khi phần Khóa học đang bật
//    > https://... Tên hiện          tài liệu ngoài
//
//  paths/*.md    từng lộ trình: phần đầu --- là thông tin, sau đó là các chặng
//    ## Tên chặng
//    Mục tiêu của chặng.
//    - ma-chu-de              nên học
//    - ma-chu-de (chọn 1)     các dòng (chọn 1) liền nhau là một nhóm, học một cái là đủ
//    - ma-chu-de (tùy chọn)
//    ! ma-du-an | Tên dự án | số giờ
//    Mô tả dự án.
//    * yêu cầu
//    ## FAQ
//    ? câu hỏi
//    câu trả lời
//
//  Mã (id) đã dùng thì đừng đổi: tiến độ của người học lưu theo mã.
// =============================================================

const topicFiles = import.meta.glob('./roadmap/topics/*.md', { query: '?raw', import: 'default', eager: true });
const pathFiles = import.meta.glob('./roadmap/paths/*.md', { query: '?raw', import: 'default', eager: true });

const lines = (raw) => raw.replace(/\r/g, '').split('\n').map((l) => l.trim());

function parseLink(s) {
  const [target, ...rest] = s.split(' ');
  const label = rest.join(' ');
  if (/^https?:/.test(target)) return { type: 'web', href: target, label: label || target };
  const [type, path = ''] = target.split(':');
  const [a, b] = path.split('/');
  return { type, a, b, label };
}

function head(s) {
  const [id, title, hours] = s.split('|').map((x) => x.trim());
  return { id, title, hours: Number(hours) || 1 };
}

export const TOPICS = {};
for (const raw of Object.values(topicFiles)) {
  let cur = null;
  for (const l of lines(raw)) {
    if (!l || l.startsWith('//')) continue;
    if (l.startsWith('### ')) {
      cur = { ...head(l.slice(4)), desc: '', points: [], checks: [], links: [] };
      TOPICS[cur.id] = cur;
    } else if (!cur) continue;
    else if (l.startsWith('- ')) cur.points.push(l.slice(2));
    else if (l.startsWith('? ')) cur.checks.push(l.slice(2));
    else if (l.startsWith('> ')) cur.links.push(parseLink(l.slice(2)));
    else cur.desc += (cur.desc ? ' ' : '') + l;
  }
}

function parsePath(raw) {
  const all = lines(raw);
  const end = all.indexOf('---', 1);
  const meta = {};
  for (const l of all.slice(1, end)) {
    const i = l.indexOf(':');
    if (i > 0) meta[l.slice(0, i).trim()] = l.slice(i + 1).trim();
  }
  const ids = (s) => (s || '').split(',').map((x) => x.trim()).filter(Boolean);
  const stages = [];
  const faq = [];
  let st = null;
  let inFaq = false;
  for (const l of all.slice(end + 1)) {
    if (!l) continue;
    if (l.startsWith('## ')) {
      inFaq = l === '## FAQ';
      if (!inFaq) stages.push((st = { title: l.slice(3), goal: '', items: [], project: null }));
    } else if (inFaq) {
      if (l.startsWith('? ')) faq.push({ q: l.slice(2), a: '' });
      else if (faq.length) faq[faq.length - 1].a += (faq[faq.length - 1].a ? ' ' : '') + l;
    } else if (!st) continue;
    else if (l.startsWith('- ')) {
      const m = l.slice(2).match(/^(\S+)\s*(?:\((.+)\))?$/);
      const topic = m && TOPICS[m[1]];
      if (!topic) {
        if (import.meta.env.DEV) console.warn('[lo-trinh] không có chủ đề:', l);
        continue;
      }
      const kind = m[2] === 'chọn 1' ? 'alt' : m[2] === 'tùy chọn' ? 'opt' : 'core';
      const prev = st.items[st.items.length - 1];
      if (kind === 'alt' && prev?.kind === 'alt') prev.topics.push(topic);
      else st.items.push({ kind, topics: [topic] });
    } else if (l.startsWith('! ')) st.project = { ...head(l.slice(2)), project: true, desc: '', points: [], checks: [], links: [] };
    else if (l.startsWith('* ')) st.project?.points.push(l.slice(2));
    else if (st.project) st.project.desc += (st.project.desc ? ' ' : '') + l;
    else st.goal += (st.goal ? ' ' : '') + l;
  }
  const flat = stages.flatMap((s, i) => [
    ...s.items.flatMap((it) => it.topics.map((t) => ({ topic: t, kind: it.kind, stage: i }))),
    ...(s.project ? [{ topic: s.project, kind: 'project', stage: i }] : []),
  ]);
  const hours = stages.reduce(
    (sum, s) => sum + (s.project?.hours || 0) + s.items.reduce((n, it) => n + (it.kind === 'opt' ? 0 : Math.min(...it.topics.map((t) => t.hours))), 0),
    0
  );
  return {
    id: meta.id,
    icon: meta.icon,
    accent: meta.accent,
    group: meta.group,
    title: { vi: meta.title, en: meta.titleEn },
    goal: { vi: meta.goal, en: meta.goalEn },
    age: { vi: meta.age, en: meta.ageEn },
    before: ids(meta.before),
    next: ids(meta.next),
    stages,
    faq,
    flat,
    hours,
  };
}

export const ROADMAPS = Object.keys(pathFiles)
  .sort()
  .map((k) => parsePath(pathFiles[k]));

export const getRoadmap = (id) => ROADMAPS.find((r) => r.id === id) || null;

// ---------- Trạng thái của một chủ đề ----------
// Người học tự chọn thì theo người học, chưa chọn thì suy ra từ các bài lý thuyết đã đọc.
export function lessonsOf(topic) {
  return topic.links.filter((l) => l.type === 'theory').map((l) => `${l.a}/${l.b}`);
}

export function statusOf(topic, p, readIds = []) {
  if (p.done.includes(topic.id)) return 'done';
  if (p.saved.includes(topic.id)) return 'learning';
  if (p.pos[topic.id]) return p.pos[topic.id]; // 'skip' | 'todo'
  const ls = lessonsOf(topic);
  if (!ls.length) return 'todo';
  const n = ls.filter((id) => readIds.includes(id)).length;
  return n === ls.length ? 'done' : n ? 'learning' : 'todo';
}

// Phần bắt buộc: chủ đề nên học + mỗi nhóm "chọn 1" tính là một + dự án
export function progressOf(road, status) {
  const closed = (t) => ['done', 'skip'].includes(status(t));
  const units = road.stages.flatMap((s) => [
    ...s.items.filter((it) => it.kind !== 'opt').map((it) => ({ topics: it.topics })),
    ...(s.project ? [{ topics: [s.project] }] : []),
  ]);
  const isClosed = (u) => u.topics.some((t) => status(t) === 'done') || u.topics.every(closed);
  const open = units.find((u) => !isClosed(u));
  const next = open && (open.topics.find((t) => status(t) === 'learning') || open.topics.find((t) => status(t) !== 'skip'));
  const done = units.filter(isClosed).length;
  return {
    done,
    total: units.length,
    pct: units.length ? Math.round((done / units.length) * 100) : 0,
    next: next || null,
    started: road.flat.some((f) => ['done', 'learning'].includes(status(f.topic))),
  };
}

export const stageDone = (stage, status) => progressOf({ stages: [stage], flat: [] }, status);

// Tìm kiếm không cần gõ dấu
export const plain = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();

export function findLesson(link, lang) {
  return getTrackLessons(link.a, lang).find((l) => l.slug === link.b) || null;
}
