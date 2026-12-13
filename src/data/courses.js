export const COURSE_CATEGORIES = [
  'Tất cả',
  'Web Frontend',
  'JavaScript & React',
  'Python & AI',
  'Thuật toán',
  'Backend & Firebase',
];

export const COURSES = [
  {
    id: 'web-basic-01',
    title: 'Web Basic Thực Chiến: HTML5, CSS3 & Responsive',
    shortDesc: 'Tự tay dựng 5 giao diện thực tế từ con số 0, làm chủ Flexbox, Grid và tư duy chia layout.',
    category: 'Web Frontend',
    level: 'Cơ bản',
    duration: '14 giờ',
    lessons: 36,
    students: 4820,
    rating: 4.9,
    price: 0,
    originalPrice: 0,
    tag: 'Miễn phí',
    accent: 'from-sky-500 to-cyan-400',
    instructor: 'Ông Bạn Chí Code',
    languageId: 'htmlcss',
    highlights: [
      'Nắm chắc cấu trúc Semantic HTML chuẩn SEO',
      'Thành thạo CSS Flexbox, Grid và Responsive mọi màn hình',
      'Hoàn thiện Portfolio cá nhân & đưa lên GitHub Pages',
    ],
    syllabus: [
      {
        module: 'Chương 1: Khởi động cùng HTML5 chuẩn chỉnh',
        items: ['Cấu trúc trang web & DevTools', 'Thẻ ngữ nghĩa & Biểu mẫu Form', 'Thực hành: Trang hồ sơ cá nhân'],
      },
      {
        module: 'Chương 2: Làm chủ CSS Layout & Flexbox',
        items: ['Box Model không còn nhầm lẫn', 'Flexbox cho thanh điều hướng & Card', 'CSS Grid cho bố cục phức tạp'],
      },
      {
        module: 'Chương 3: Responsive & Triển khai thực tế',
        items: ['Media Queries chuẩn Mobile-first', 'Hiệu ứng mượt với Transition', 'Deploy miễn phí lên GitHub Pages'],
      },
    ],
  },
  {
    id: 'js-core-02',
    title: 'JavaScript Từ Bản Chất Đến Làm Dự Án',
    shortDesc: 'Hiểu sâu ES6+, DOM, Async/Await, Fetch API và tư duy giải quyết vấn đề thông qua 45 bài code chấm tự động.',
    category: 'JavaScript & React',
    level: 'Cơ bản - Trung cấp',
    duration: '22 giờ',
    lessons: 54,
    students: 3910,
    rating: 4.9,
    price: 0,
    originalPrice: 0,
    tag: 'Miễn phí',
    accent: 'from-amber-400 to-orange-500',
    instructor: 'Ông Bạn Chí Code',
    languageId: 'javascript',
    highlights: [
      'Hiểu bản chất Scope, Closure, Event Loop không học vẹt',
      'Xử lý mảng/object mượt mà với map, filter, reduce',
      'Thực chiến xây ứng dụng quản lý chi tiêu & gọi API thật',
    ],
    syllabus: [
      {
        module: 'Chương 1: Nền tảng & Tư duy logic JS',
        items: ['Biến, Kiểu dữ liệu & Ép kiểu', 'Hàm, Arrow Function & Scope', 'Mảng & Phương thức xử lý dữ liệu'],
      },
      {
        module: 'Chương 2: Tương tác DOM & Sự kiện',
        items: ['Truy vấn & Thao tác DOM hiệu quả', 'Event Delegation & Validation', 'Lưu trữ dữ liệu với LocalStorage'],
      },
      {
        module: 'Chương 3: Bất đồng bộ & Dự án cuối khóa',
        items: ['Promise, Async/Await dễ hiểu', 'Gọi REST API & xử lý lỗi', 'Dự án: App Quản lý Công việc Pro'],
      },
    ],
  },
  {
    id: 'react-tailwind-pro-03',
    title: 'ReactJS + Tailwind CSS + Vite Pro: Dựng Hệ Thống Thật',
    shortDesc: 'Lộ trình toàn diện xây dựng ứng dụng SPA tốc độ cao, kiến trúc Component chuẩn sạch, kết nối Firebase.',
    category: 'JavaScript & React',
    level: 'Trung cấp',
    duration: '34 giờ',
    lessons: 78,
    students: 2450,
    rating: 5.0,
    price: 790000,
    originalPrice: 1290000,
    tag: 'Bán chạy',
    accent: 'from-sky-500 to-indigo-500',
    instructor: 'Ông Bạn Chí Code',
    languageId: 'javascript',
    highlights: [
      'Tư duy chia Component, Custom Hooks & State Management',
      'Thiết kế UI chuẩn Dribbble bằng Tailwind CSS & Dark Mode',
      'Tích hợp Authentication, Firestore & triển khai Production',
    ],
    syllabus: [
      {
        module: 'Chương 1: Kiến trúc React hiện đại với Vite',
        items: ['JSX, Props & State tư duy một chiều', 'useEffect đúng cách không bị vòng lặp', 'Custom Hooks tái sử dụng logic'],
      },
      {
        module: 'Chương 2: UI/UX chuyên nghiệp với Tailwind CSS',
        items: ['Design Token & Dark Mode mượt mà', 'Modal, Drawer, Toast không cần thư viện nặng', 'Tối ưu Responsive & Hiệu năng render'],
      },
      {
        module: 'Chương 3: Fullstack cùng Firebase',
        items: ['Đăng nhập Google / Email với Auth', 'CRUD dữ liệu thời gian thực Firestore', 'Build & Deploy tối ưu SEO'],
      },
    ],
  },
  {
    id: 'python-ai-04',
    title: 'Python Thực Chiến: Tự Động Hóa & Nhập Môn AI Agent',
    shortDesc: 'Học Python từ đầu theo hướng ứng dụng: xử lý file, crawl dữ liệu, viết script tự động và gọi LLM API.',
    category: 'Python & AI',
    level: 'Cơ bản - Trung cấp',
    duration: '26 giờ',
    lessons: 62,
    students: 1980,
    rating: 4.9,
    price: 690000,
    originalPrice: 1090000,
    tag: 'Pro',
    accent: 'from-emerald-400 to-teal-500',
    instructor: 'Ông Bạn Chí Code',
    languageId: 'python',
    highlights: [
      'Nắm vững cấu trúc dữ liệu List, Dict, Set & OOP trong Python',
      'Tự viết tool xử lý Excel, PDF, đổi tên file hàng loạt',
      'Xây dựng trợ lý AI cá nhân chạy cục bộ với Python Engine',
    ],
    syllabus: [
      {
        module: 'Chương 1: Python cốt lõi nhanh & gọn',
        items: ['Cú pháp sạch chuẩn PEP8', 'List Comprehension & Lambda', 'Xử lý ngoại lệ & Module hóa'],
      },
      {
        module: 'Chương 2: Tự động hóa công việc hàng ngày',
        items: ['Đọc ghi CSV, JSON, Excel tự động', 'Gọi API & thu thập dữ liệu web', 'Lập lịch chạy script thông minh'],
      },
      {
        module: 'Chương 3: Xây dựng AI Assistant cơ bản',
        items: ['Kết nối API mô hình ngôn ngữ', 'Quản lý ngữ cảnh & Prompt động', 'Đóng gói công cụ desktop'],
      },
    ],
  },
  {
    id: 'dsa-cpp-05',
    title: 'Cấu Trúc Dữ Liệu & Giải Thuật Với C++ (Luyện Phỏng Vấn)',
    shortDesc: 'Gỡ rối tư duy thuật toán qua hình ảnh trực quan, 80+ bài tập chia cấp độ từ Easy đến Hard.',
    category: 'Thuật toán',
    level: 'Trung cấp - Nâng cao',
    duration: '30 giờ',
    lessons: 70,
    students: 1640,
    rating: 4.8,
    price: 590000,
    originalPrice: 950000,
    tag: 'Pro',
    accent: 'from-violet-500 to-fuchsia-500',
    instructor: 'Ông Bạn Chí Code',
    languageId: 'cpp',
    highlights: [
      'Đánh giá độ phức tạp Big-O không còn mơ hồ',
      'Làm chủ Two Pointers, Sliding Window, Hash Map, BFS/DFS',
      'Bộ đề phỏng vấn thực tế tại các công ty công nghệ',
    ],
    syllabus: [
      {
        module: 'Chương 1: Phân tích Big-O & STL C++',
        items: ['Vector, Unordered Map, Set, Priority Queue', 'Kỹ thuật Hai con trỏ & Cửa sổ trượt', 'Sắp xếp & Tìm kiếm nhị phân'],
      },
      {
        module: 'Chương 2: Cấu trúc dữ liệu cốt lõi',
        items: ['Linked List, Stack & Queue', 'Cây nhị phân & Đệ quy', 'Đồ thị: BFS, DFS & Đường đi ngắn nhất'],
      },
      {
        module: 'Chương 3: Quy hoạch động & Thực chiến',
        items: ['Tư duy chia nhỏ bài toán DP', 'Giải 15 bài LeetCode kinh điển', 'Chiến thuật trả lời phỏng vấn live coding'],
      },
    ],
  },
  {
    id: 'firebase-fullstack-06',
    title: 'Xây Dựng Web App Fullstack Với Java & Spring / REST API',
    shortDesc: 'Thiết kế hệ thống Backend chuẩn doanh nghiệp, bảo mật JWT, phân quyền và quản lý cơ sở dữ liệu.',
    category: 'Backend & Firebase',
    level: 'Nâng cao',
    duration: '28 giờ',
    lessons: 64,
    students: 1290,
    rating: 4.9,
    price: 890000,
    originalPrice: 1450000,
    tag: 'Mới nhất',
    accent: 'from-rose-500 to-orange-500',
    instructor: 'Ông Bạn Chí Code',
    languageId: 'java',
    highlights: [
      'Thành thạo lập trình hướng đối tượng (OOP) chuẩn Java',
      'Thiết kế RESTful API chuẩn sạch, dễ mở rộng',
      'Xác thực người dùng, phân quyền & triển khai Docker',
    ],
    syllabus: [
      {
        module: 'Chương 1: Java OOP & Collection Framework',
        items: ['4 tính chất OOP qua bài toán thật', 'Stream API & Optional', 'Xử lý ngoại lệ & Generic'],
      },
      {
        module: 'Chương 2: Xây dựng REST API thực tế',
        items: ['Kiến trúc Controller - Service - Repository', 'Kết nối Database & Validation', 'Xác thực JWT & Phân quyền Role'],
      },
      {
        module: 'Chương 3: Kiểm thử & Triển khai',
        items: ['Unit Test cơ bản', 'Tối ưu truy vấn & Logging', 'Đóng gói hệ thống lên Cloud'],
      },
    ],
  },
];

// =============================================================
//  NỘI DUNG TỪ TRANG QUẢN TRỊ (Firestore: cms_courses)
//  Khóa học sửa trong #/admin ghi đè lên khóa học mặc định ở trên (theo id),
//  khóa mới được thêm vào, khóa có deleted: true bị ẩn.
// =============================================================
let cmsCourses = null;
export function setCmsCourses(map) {
  cmsCourses = map;
}

export const COURSE_DEFAULTS = {
  title: '',
  shortDesc: '',
  category: 'Web Frontend',
  level: 'Cơ bản',
  duration: '10 giờ',
  lessons: 10,
  students: 0,
  rating: 5,
  price: 0,
  originalPrice: 0,
  tag: 'Mới nhất',
  accent: 'from-sky-500 to-cyan-400',
  instructor: 'Ông Bạn Chí Code',
  languageId: 'javascript',
  highlights: [],
  syllabus: [],
};

export function getCourses({ includeDeleted = false } = {}) {
  const base = COURSES.map((c, i) => ({ order: i, ...c, ...(cmsCourses?.[c.id] || {}), id: c.id, builtin: true }));
  const extra = Object.entries(cmsCourses || {})
    .filter(([id]) => !COURSES.some((c) => c.id === id))
    .map(([id, c]) => ({ ...COURSE_DEFAULTS, order: 100, ...c, id }));
  return [...base, ...extra].filter((c) => includeDeleted || !c.deleted).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}
