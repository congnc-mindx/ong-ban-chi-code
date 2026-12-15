// =============================================================
//  BÀI GIẢNG CỦA KHÓA HỌC
//  Mỗi chương trong syllabus có items. Một item có thể là:
//   - chuỗi: "Biến và kiểu dữ liệu"           (chưa có video)
//   - object: { id, title, duration: "08:30", video: "https://youtu.be/...",
//               summary: "markdown tóm tắt", preview: true }   (sửa trong #/admin)
//  id bài giảng cố định để tiến độ / ghi chú / hỏi đáp không bị mất khi đổi thứ tự.
// =============================================================

export function slugify(s) {
  return String(s || '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

export function toLecture(item) {
  if (item && typeof item === 'object') return { ...item, id: item.id || slugify(item.title) };
  return { id: slugify(item), title: String(item || '') };
}

// "08:30" | "8" (phút) | "1:02:10" → giây
export function toSeconds(d) {
  if (!d) return 0;
  const parts = String(d).trim().split(':').map((x) => Number(x) || 0);
  if (parts.length === 1) return parts[0] * 60;
  return parts.reduce((acc, x) => acc * 60 + x, 0);
}

export function fmtTime(sec) {
  sec = Math.max(0, Math.floor(sec || 0));
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  const mm = h ? String(m).padStart(2, '0') : String(m);
  return `${h ? `${h}:` : ''}${mm}:${String(s).padStart(2, '0')}`;
}

export function fmtTotal(sec, lang = 'vi') {
  const h = Math.floor(sec / 3600);
  const m = Math.round((sec % 3600) / 60);
  if (lang === 'en') return h ? `${h}h ${m}m` : `${m} min`;
  return h ? `${h} giờ ${m} phút` : `${m} phút`;
}

/**
 * @param course    khóa học gốc (tiếng Việt, có object bài giảng)
 * @param localized khóa học đã dịch (locCourse) — chỉ lấy tên chương / bài
 */
export function buildCurriculum(course, localized = course) {
  const sections = (course?.syllabus || []).map((mod, si) => {
    const locMod = localized?.syllabus?.[si];
    const lectures = (mod.items || []).map((it, li) => {
      const lec = toLecture(it);
      const locItem = locMod?.items?.[li];
      const locTitle = typeof locItem === 'string' ? locItem : locItem?.title;
      return { ...lec, title: locTitle || lec.title, sectionIndex: si, seconds: toSeconds(lec.duration) };
    });
    return {
      title: (localized?.syllabus?.[si]?.module) || mod.module,
      lectures,
      seconds: lectures.reduce((s, l) => s + l.seconds, 0),
    };
  });
  const flat = [];
  sections.forEach((s) => s.lectures.forEach((l) => flat.push({ ...l, number: flat.length + 1 })));
  sections.forEach((s) => s.lectures.forEach((l) => (l.number = flat.find((f) => f.id === l.id && f.sectionIndex === l.sectionIndex)?.number)));
  return { sections, lectures: flat, seconds: flat.reduce((s, l) => s + l.seconds, 0) };
}
