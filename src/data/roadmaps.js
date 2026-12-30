// =============================================================
//  LỘ TRÌNH HỌC  #/lo-trinh/{id}
//  Mỗi bước trỏ tới một phần có sẵn trên web:
//   theory: { track }            → đánh dấu xong khi đọc hết bài của chủ đề
//   practice: { language, level } → xong khi giải hết bài của cấp độ đó
//   course: { courseId }          → khóa học video
//   playground: { lang }          → sân chơi code
// =============================================================

export const ROADMAPS = [
  {
    id: 'lam-web',
    icon: '🌐',
    accent: 'from-sky-500 to-cyan-400',
    title: { vi: 'Làm website', en: 'Build websites' },
    goal: { vi: 'Tự làm trang web cá nhân, đưa lên mạng và hiểu React — nền tảng để làm Frontend.', en: 'Build and publish your own site, then learn React — the path to Frontend.' },
    age: { vi: 'Từ lớp 6', en: 'Age 11+' },
    weeks: 12,
    steps: [
      { type: 'theory', track: 'htmlcss', title: { vi: 'HTML & CSS căn bản', en: 'HTML & CSS basics' }, note: { vi: 'Thẻ HTML, CSS, Flexbox, Grid, responsive', en: 'Tags, CSS, Flexbox, Grid, responsive' } },
      { type: 'playground', lang: 'web', title: { vi: 'Tự vẽ trang "Về mình"', en: 'Build an "About me" page' }, note: { vi: 'Thử ngay trong Sân chơi code', en: 'Try it in the playground' } },
      { type: 'practice', language: 'htmlcss', title: { vi: 'Luyện HTML & CSS', en: 'Practice HTML & CSS' } },
      { type: 'theory', track: 'javascript', title: { vi: 'JavaScript', en: 'JavaScript' }, note: { vi: 'Biến, hàm, mảng, DOM, sự kiện', en: 'Variables, functions, arrays, DOM, events' } },
      { type: 'practice', language: 'javascript', title: { vi: 'Luyện JavaScript', en: 'Practice JavaScript' } },
      { type: 'theory', track: 'git', title: { vi: 'Git & làm việc nhóm', en: 'Git & teamwork' }, note: { vi: 'Commit, nhánh, Pull Request, gỡ conflict', en: 'Commits, branches, pull requests, conflicts' } },
      { type: 'course', courseId: 'web-basic-01', title: { vi: 'Khóa Web Basic Thực Chiến', en: 'Web Basics course' } },
      { type: 'course', courseId: 'js-core-02', title: { vi: 'Khóa JavaScript làm dự án', en: 'JavaScript projects course' } },
      { type: 'course', courseId: 'react-tailwind-pro-03', title: { vi: 'React + Tailwind Pro', en: 'React + Tailwind Pro' } },
    ],
  },
  {
    id: 'lam-game',
    icon: '🎮',
    accent: 'from-rose-500 to-orange-500',
    title: { vi: 'Làm game', en: 'Make games' },
    goal: { vi: 'Bắt đầu bằng kéo thả Scratch, rồi tự làm game 2D thật với GameMaker và tư duy hướng đối tượng.', en: 'Start with Scratch blocks, then build real 2D games in GameMaker with OOP thinking.' },
    age: { vi: 'Từ lớp 3', en: 'Age 8+' },
    weeks: 10,
    steps: [
      { type: 'theory', track: 'scratch', title: { vi: 'Scratch', en: 'Scratch' }, note: { vi: 'Chuyển động, vòng lặp, điều kiện, biến, game hứng táo', en: 'Motion, loops, conditions, variables, a catch game' } },
      { type: 'theory', track: 'python', title: { vi: 'Python căn bản (6 bài đầu)', en: 'Python basics (first 6 lessons)' }, note: { vi: 'Làm quen code bằng chữ', en: 'Get used to text-based code' } },
      { type: 'theory', track: 'oop', title: { vi: 'Lập trình hướng đối tượng', en: 'Object-oriented programming' }, note: { vi: 'Nhân vật, quái vật đều là đối tượng', en: 'Heroes and monsters are objects' } },
      { type: 'theory', track: 'gamemaker', title: { vi: 'GameMaker', en: 'GameMaker' }, note: { vi: 'Sprite, object, va chạm, bắn đạn, game phi thuyền', en: 'Sprites, objects, collisions, a space shooter' } },
      { type: 'playground', lang: 'js', title: { vi: 'Thử logic game bằng JavaScript', en: 'Prototype game logic in JS' } },
    ],
  },
  {
    id: 'thi-tin-hoc',
    icon: '🏆',
    accent: 'from-amber-400 to-orange-500',
    title: { vi: 'Thi Tin học trẻ & HSG', en: 'Coding contests' },
    goal: { vi: 'Nắm chắc thuật toán, cấu trúc dữ liệu và luyện đề — chuẩn bị cho Tin học trẻ, thi học sinh giỏi.', en: 'Master algorithms and data structures and practice problems for contests.' },
    age: { vi: 'Lớp 6 – 12', en: 'Grades 6–12' },
    weeks: 16,
    steps: [
      { type: 'theory', track: 'python', title: { vi: 'Python (hoặc C++)', en: 'Python (or C++)' }, note: { vi: 'Một ngôn ngữ thật chắc là đủ để bắt đầu', en: 'One solid language is enough to start' } },
      { type: 'practice', language: 'python', level: 'basic', title: { vi: 'Luyện Python — Cơ bản', en: 'Python practice — Basic' } },
      { type: 'theory', track: 'dsa', title: { vi: 'Thuật toán & Cấu trúc dữ liệu', en: 'Algorithms & data structures' }, note: { vi: 'Độ phức tạp, tìm kiếm, sắp xếp, đệ quy, bảng băm', en: 'Complexity, search, sort, recursion, hashing' } },
      { type: 'practice', language: 'python', level: 'intermediate', title: { vi: 'Luyện Python — Trung bình', en: 'Python practice — Intermediate' } },
      { type: 'practice', language: 'python', level: 'advanced', title: { vi: 'Luyện Python — Nâng cao', en: 'Python practice — Advanced' } },
      { type: 'theory', track: 'cpp', title: { vi: 'C++ cho kỳ thi', en: 'C++ for contests' }, note: { vi: 'Chạy nhanh nhất, được dùng nhiều nhất khi thi', en: 'Fastest and most used in contests' } },
      { type: 'course', courseId: 'dsa-cpp-05', title: { vi: 'Khóa Cấu trúc dữ liệu & Giải thuật C++', en: 'DSA with C++ course' } },
    ],
  },
  {
    id: 'python-ung-dung',
    icon: '🐍',
    accent: 'from-emerald-400 to-teal-500',
    title: { vi: 'Python & phần mềm', en: 'Python & desktop apps' },
    goal: { vi: 'Từ Python cơ bản đến tự làm phần mềm có giao diện bằng Qt Designer và ứng dụng AI.', en: 'From Python basics to desktop apps with Qt Designer and AI tools.' },
    age: { vi: 'Từ lớp 7', en: 'Age 12+' },
    weeks: 12,
    steps: [
      { type: 'theory', track: 'python', title: { vi: 'Python từ A đến Z', en: 'Python from A to Z' }, note: { vi: '15 bài, có dự án cuối', en: '15 lessons with a final project' } },
      { type: 'playground', lang: 'python', title: { vi: 'Viết thử chương trình nhỏ', en: 'Write small programs' } },
      { type: 'practice', language: 'python', title: { vi: 'Luyện 21 bài Python', en: 'Solve 21 Python exercises' } },
      { type: 'theory', track: 'oop', title: { vi: 'Hướng đối tượng', en: 'Object-oriented programming' } },
      { type: 'theory', track: 'qtdesigner', title: { vi: 'Qt Designer — phần mềm có cửa sổ', en: 'Qt Designer — desktop apps' }, note: { vi: 'Kéo thả giao diện, signal & slot, đóng gói .exe', en: 'Drag-and-drop UI, signals & slots, packaging' } },
      { type: 'course', courseId: 'python-ai-04', title: { vi: 'Khóa Python Thực Chiến & AI', en: 'Python & AI course' } },
    ],
  },
];
