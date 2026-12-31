import { useCms } from './store';

// Công tắc ẩn/hiện toàn bộ phần Khóa học trên website.
// Bật/tắt trong Quản trị → Khóa học (lưu ở cms/site.showCourses).
// Chưa từng bật thì phần Khóa học ẩn.
export const coursesVisible = (site) => site?.showCourses === true;

export function useCoursesVisible() {
  return coursesVisible(useCms().site);
}

// Chữ thay thế khi phần Khóa học đang ẩn (chữ đã sửa trong Quản trị vẫn được ưu tiên)
export const NO_COURSE_TEXTS = {
  vi: {
    'home.subtitle': 'Đọc lý thuyết ngắn gọn, dễ hiểu cho nhiều ngôn ngữ, gõ code trực tiếp trên trình duyệt với hệ thống chấm test tự động và tích lũy XP mỗi ngày.',
    'home.why3Title': 'Lộ trình rõ từng bước',
    'home.why3Desc': 'Chọn mục tiêu làm web, làm game hay thi Tin học, các bước học đã được xếp sẵn theo đúng thứ tự.',
    'home.bannerCoupon': 'Lý thuyết và luyện code miễn phí',
    'acc.signInSub': 'Tạo tài khoản miễn phí để lưu điểm XP, chuỗi Streak và tiến độ học của bạn.',
    'dash.userSub': 'Tiến độ luyện code và lý thuyết của bạn được đồng bộ trực tiếp tại đây.',
    'auth.sub': 'Một tài khoản duy nhất để luyện code nhiều ngôn ngữ, lưu điểm XP và tiến độ học.',
    'auth.perk3': 'Đọc toàn bộ lý thuyết miễn phí',
  },
  en: {
    'home.subtitle': 'Read short, clear theory for many languages, write code right in your browser with automatic test grading and earn XP every day.',
    'home.why3Title': 'Clear step-by-step paths',
    'home.why3Desc': 'Pick a goal: websites, games or coding contests. The steps are already laid out in the right order.',
    'home.bannerCoupon': 'Free theory and practice',
    'acc.signInSub': 'Create a free account to keep your XP, streak and learning progress.',
    'dash.userSub': 'Your practice and theory progress are synced here.',
    'auth.sub': 'One account to practise many languages and save your XP and progress.',
    'auth.perk3': 'Read every theory lesson for free',
  },
};
