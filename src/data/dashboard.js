// Huy hiệu thành tích. unlockedBy({ solved, pro, streak, read }) → true khi mở khóa.
export const INITIAL_BADGES = [
  {
    id: 'first-blood',
    name: 'Phát Súng Đầu Tiên',
    desc: 'Hoàn thành bài luyện code đầu tiên',
    unlockedBy: ({ solved }) => solved >= 1,
  },
  {
    id: 'streak-7',
    name: 'Chí Cốt 7 Ngày',
    desc: 'Duy trì chuỗi học tập 7 ngày liên tiếp',
    unlockedBy: ({ streak }) => streak >= 7,
  },
  {
    id: 'scholar',
    name: 'Mọt Sách Code',
    desc: 'Đánh dấu đã hiểu 5 bài lý thuyết',
    unlockedBy: ({ read }) => read >= 5,
  },
  {
    id: 'polyglot',
    name: 'Đa Ngôn Ngữ',
    desc: 'Giải ít nhất 3 bài tập lập trình',
    unlockedBy: ({ solved }) => solved >= 3,
  },
  {
    id: 'pro-learner',
    name: 'Chiến Binh Pro',
    desc: 'Sở hữu ít nhất 1 khóa học Pro',
    unlockedBy: ({ pro }) => pro >= 1,
  },
];
