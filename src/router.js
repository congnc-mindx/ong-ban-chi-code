// =============================================================
//  ĐIỀU HƯỚNG BẰNG HASH (#/...) — chạy tốt trên GitHub Pages, mỗi trang
//  có đường dẫn riêng để chia sẻ, nút Back của trình duyệt hoạt động.
//
//  #/                         Trang chủ
//  #/khoa-hoc                 Khóa học
//  #/ly-thuyet                Lý thuyết (chọn ngôn ngữ)
//  #/ly-thuyet/python         Bài đầu tiên của Python
//  #/ly-thuyet/python/bien    Một bài lý thuyết
//  #/luyen-code               Luyện code (chọn ngôn ngữ)
//  #/luyen-code/python        IDE luyện Python
//  #/blog                     Danh sách bài viết
//  #/blog/ten-bai-viet        Một bài viết
//  #/tai-khoan               Trang tài khoản (hồ sơ + tiến độ học tập)
//  #/tai-khoan/khoa-hoc      Tab Khóa học của tôi (tien-do, huy-hieu tương tự)
//  #/chinh-sach/bao-mat       Trang chính sách
//  #/admin                    Trang quản trị (chỉ tài khoản quản trị)
//  #/hoc/web-basic-01/bai-1   Học khóa video (kiểu Udemy)
//  #/lo-trinh/lam-web         Lộ trình học
//  #/san-choi/python          Sân chơi code
//  #/bang-xep-hang            Bảng xếp hạng
//  #/gioi-thieu               Giới thiệu & Liên hệ
// =============================================================

const PAGE_TO_SLUG = {
  home: '',
  courses: 'khoa-hoc',
  theory: 'ly-thuyet',
  practice: 'luyen-code',
  blog: 'blog',
  account: 'tai-khoan',
  legal: 'chinh-sach',
  admin: 'admin',
  learn: 'hoc',
  roadmap: 'lo-trinh',
  playground: 'san-choi',
  leaderboard: 'bang-xep-hang',
  about: 'gioi-thieu',
};
const SLUG_TO_PAGE = {
  ...Object.fromEntries(Object.entries(PAGE_TO_SLUG).map(([k, v]) => [v, k])),
  'goc-hoc-tap': 'account', // đường dẫn cũ vẫn chạy
};

export function parseHash(hash = window.location.hash) {
  const path = hash.replace(/^#\/?/, '').split('?')[0];
  const parts = path.split('/').filter(Boolean).map(decodeURIComponent);
  const page = SLUG_TO_PAGE[parts[0] || ''] || 'home';
  return { page, params: parts.slice(1) };
}

export function hrefFor(page, ...params) {
  const slug = PAGE_TO_SLUG[page] ?? '';
  const rest = params.filter(Boolean).map(encodeURIComponent);
  return '#/' + [slug, ...rest].filter(Boolean).join('/');
}

export function navigate(page, ...params) {
  const target = hrefFor(page, ...params);
  if (window.location.hash === target) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  window.location.hash = target;
}
