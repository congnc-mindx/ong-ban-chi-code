export const WEEKLY_ACTIVITY = [
  { day: 'T2', minutes: 35 },
  { day: 'T3', minutes: 50 },
  { day: 'T4', minutes: 25 },
  { day: 'T5', minutes: 70 },
  { day: 'T6', minutes: 45 },
  { day: 'T7', minutes: 90 },
  { day: 'CN', minutes: 60 },
];

// 12 weeks x 7 days = 84 cells deterministic intensity (0-4)
export const HEATMAP_DATA = Array.from({ length: 84 }, (_, idx) => {
  const seed = (idx * 17 + 9) % 11;
  if (idx > 76) return Math.min(4, (idx % 4) + 1);
  if (seed < 3) return 0;
  if (seed < 6) return 1;
  if (seed < 8) return 2;
  if (seed < 10) return 3;
  return 4;
});

export const INITIAL_BADGES = [
  {
    id: 'first-blood',
    name: 'Phát Súng Đầu Tiên',
    desc: 'Hoàn thành bài luyện code đầu tiên',
    unlockedBy: (solvedCount) => solvedCount >= 1,
  },
  {
    id: 'streak-7',
    name: 'Chí Cốt 7 Ngày',
    desc: 'Duy trì chuỗi học tập 7 ngày liên tiếp',
    unlockedBy: () => true,
  },
  {
    id: 'polyglot',
    name: 'Đa Ngôn Ngữ',
    desc: 'Giải ít nhất 3 bài tập lập trình',
    unlockedBy: (solvedCount) => solvedCount >= 3,
  },
  {
    id: 'pro-learner',
    name: 'Chiến Binh Pro',
    desc: 'Sở hữu ít nhất 1 khóa học Pro',
    unlockedBy: (_, ownedProCount) => ownedProCount >= 1,
  },
];
