// =============================================================
//  CẢM NHẬN HỌC VIÊN (hiện ở cuối trang chủ)
//  Chỉ đăng cảm nhận THẬT, đã được học viên/phụ huynh đồng ý cho đăng
//  (đăng cảm nhận tự bịa là vi phạm Luật Bảo vệ quyền lợi người tiêu dùng).
//
//  Mỗi mục:
//  {
//    name: 'Minh Anh',                  // tên hoặc tên viết tắt
//    role: { vi: 'Học sinh lớp 8', en: 'Grade 8 student' },
//    quote: { vi: '...', en: '...' },    // có thể chỉ có vi
//    avatar: 'testimonials/minh-anh.jpg', // tùy chọn, ảnh trong public/
//    rating: 5,                          // tùy chọn, 1–5 sao
//    source: 'Bình luận YouTube',        // tùy chọn: nơi nhận cảm nhận
//  }
//
//  Danh sách rỗng thì phần này tự ẩn trên web thật. Khi chạy thử trên máy
//  (npm run dev) sẽ hiện 3 thẻ MẪU để bạn xem bố cục.
// =============================================================

export const TESTIMONIALS = [];

// Chỉ dùng để xem bố cục khi chạy thử trên máy — không bao giờ lên web thật.
export const SAMPLE_TESTIMONIALS = [
  {
    name: 'Tên học viên',
    role: { vi: 'Học sinh lớp 8', en: 'Grade 8 student' },
    quote: { vi: 'Dán cảm nhận thật của học viên vào đây.', en: 'Paste a real student quote here.' },
    rating: 5,
  },
  {
    name: 'Tên phụ huynh',
    role: { vi: 'Phụ huynh học viên', en: 'Parent' },
    quote: { vi: 'Ví dụ: con tự làm được game đầu tiên sau khóa Scratch.', en: 'e.g. My child built a first game after the Scratch course.' },
    rating: 5,
  },
  {
    name: 'Tên người đi làm',
    role: { vi: 'Nhân viên văn phòng', en: 'Office worker' },
    quote: { vi: 'Ví dụ: mẹo Excel giúp mình tiết kiệm cả tiếng mỗi ngày.', en: 'e.g. The Excel tips save me an hour a day.' },
  },
];
