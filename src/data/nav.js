import {
  Home,
  BookOpen,
  GraduationCap,
  Code2,
  SquareTerminal,
  Route,
  Trophy,
  Newspaper,
  Info,
  Youtube,
  Users,
  Sparkles,
  ExternalLink,
  Heart,
  Gamepad2,
  Mail,
} from 'lucide-react';

// =============================================================
//  THANH MENU (sửa được trong #/admin → Menu)
//  Mục cấp 1: liên kết đơn (page | href) hoặc nhóm thả xuống (children).
//  Mục con: icon + màu + tên + mô tả ngắn.
// =============================================================

export const NAV_ICONS = {
  home: Home,
  book: BookOpen,
  cap: GraduationCap,
  code: Code2,
  terminal: SquareTerminal,
  route: Route,
  trophy: Trophy,
  news: Newspaper,
  info: Info,
  youtube: Youtube,
  users: Users,
  sparkles: Sparkles,
  link: ExternalLink,
  heart: Heart,
  game: Gamepad2,
  mail: Mail,
};

export const NAV_TONES = {
  sky: 'bg-sky-500/15 text-sky-400',
  violet: 'bg-violet-500/15 text-violet-300',
  emerald: 'bg-emerald-500/15 text-emerald-300',
  amber: 'bg-amber-500/15 text-amber-400',
  rose: 'bg-rose-500/15 text-rose-400',
  cyan: 'bg-cyan-500/15 text-cyan-300',
  indigo: 'bg-indigo-500/15 text-indigo-300',
};

// Trang có thể chọn làm đích của một mục menu
export const NAV_PAGES = {
  home: 'Trang chủ',
  roadmap: 'Lộ trình học',
  courses: 'Khóa học',
  theory: 'Lý thuyết',
  practice: 'Luyện code',
  playground: 'Sân chơi code',
  leaderboard: 'Bảng xếp hạng',
  blog: 'Blog',
  about: 'Giới thiệu & Liên hệ',
  account: 'Tài khoản',
};

export const DEFAULT_NAV = [
  { id: 'home', page: 'home', label: { vi: 'Trang chủ', en: 'Home' } },
  {
    id: 'learn',
    label: { vi: 'Góc học tập', en: 'Learn' },
    children: [
      { id: 'roadmap', page: 'roadmap', icon: 'route', tone: 'amber', label: { vi: 'Lộ trình học', en: 'Learning paths' }, desc: { vi: 'Chọn mục tiêu, học đúng thứ tự từng bước', en: 'Pick a goal, learn step by step' } },
      { id: 'courses', page: 'courses', icon: 'book', tone: 'sky', label: { vi: 'Khóa học', en: 'Courses' }, desc: { vi: 'Khóa video bài bản, từ miễn phí đến Pro', en: 'Structured video courses, free to Pro' } },
      { id: 'theory', page: 'theory', icon: 'cap', tone: 'violet', label: { vi: 'Lý thuyết', en: 'Theory' }, desc: { vi: 'Ngôn ngữ, công cụ, kiến thức nền tảng — đọc là hiểu', en: 'Languages, tools and fundamentals made simple' } },
      { id: 'practice', page: 'practice', icon: 'code', tone: 'emerald', label: { vi: 'Luyện code', en: 'Practice' }, desc: { vi: 'Bài tập 3 cấp độ, chấm điểm tự động', en: 'Auto-graded exercises in 3 levels' } },
      { id: 'playground', page: 'playground', icon: 'terminal', tone: 'cyan', label: { vi: 'Sân chơi code', en: 'Playground' }, desc: { vi: 'Gõ và chạy thử JS, Python, HTML tự do', en: 'Write and run JS, Python, HTML freely' } },
    ],
  },
  {
    id: 'community',
    label: { vi: 'Cộng đồng', en: 'Community' },
    children: [
      { id: 'leaderboard', page: 'leaderboard', icon: 'trophy', tone: 'amber', label: { vi: 'Bảng xếp hạng', en: 'Leaderboard' }, desc: { vi: 'Đua top XP tuần này cùng các bạn', en: 'Race for the weekly XP top spot' } },
      { id: 'blog', page: 'blog', icon: 'news', tone: 'rose', label: { vi: 'Blog', en: 'Blog' }, desc: { vi: 'Mẹo học, lộ trình, chuyện nghề lập trình', en: 'Study tips, paths and dev stories' } },
      { id: 'youtube', href: 'https://www.youtube.com/@ongbanchicode', icon: 'youtube', tone: 'rose', label: { vi: 'Kênh YouTube', en: 'YouTube channel' }, desc: { vi: 'Video ngắn dạy tin học, lập trình mỗi ngày', en: 'Daily short coding videos' } },
    ],
  },
  { id: 'about', page: 'about', label: { vi: 'Giới thiệu', en: 'About' } },
];

export function navItemHref(item, hrefFor) {
  if (item.href) return item.href;
  return hrefFor(item.page || 'home');
}

// Trang nào thuộc mục menu nào (để tô sáng mục đang mở)
export function isNavActive(item, activePage) {
  if (item.page && item.page === activePage) return true;
  return (item.children || []).some((c) => c.page === activePage);
}
