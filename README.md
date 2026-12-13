# Ông Bạn Chí Code — React + Tailwind CSS + Vite

Hệ thống website học lập trình tương tác và bán khóa học cho thương hiệu **Ông Bạn Chí Code**.

## Tính năng chính
- **Trang chủ**: Giới thiệu thương hiệu, khung code minh họa, chọn nhanh ngôn ngữ và khóa học nổi bật.
- **Trang Khóa học**: Tìm kiếm, lọc danh mục, lọc Miễn phí / Pro, Modal xem lộ trình chi tiết (Accordion), Giỏ hàng hỗ trợ mã giảm giá `CHICODE20` (-20%) và mở khóa tự động.
- **Luyện code Python**: 21 bài chia 3 cấp Cơ bản / Trung bình / Nâng cao (`src/data/pythonExercises.js`), chấm bằng cách **chạy code Python thật** trong Web Worker (Pyodide), tự dừng code lặp vô tận sau 8 giây.
- **Trang Luyện code**:
  - Bước 1: Chọn ngôn ngữ trước khi học (`JavaScript`, `Python`, `HTML/CSS`, `C++`, `Java`).
  - Bước 2: IDE 3 khung chấm bài trực tiếp, gợi ý mở dần từng bước, Live Preview cho HTML/CSS, cộng XP đồng bộ tức thì.
- **Thanh điều hướng gọn**: Trang chủ · Góc học tập ▾ (Khóa học, Lý thuyết, Luyện code) · Blog.
- **Trang tài khoản** (`#/tai-khoan`, kiểu hồ sơ GitHub): mở từ avatar khi đã đăng nhập, gồm các tab Tổng quan, Tiến độ, Khóa học, Huy hiệu (Streak, XP, bản đồ nhiệt, tiến độ lý thuyết/luyện code).
- **Lý thuyết** (`#/ly-thuyet`): Python đầy đủ 15 bài cơ bản chia 4 chương, chạy code Python ngay trên trình duyệt (Pyodide); 5 ngôn ngữ (JavaScript, Python, HTML/CSS, C++, Java), mỗi bài có code chạy thử / xem trước, mục lục, đánh dấu "đã hiểu" (+10 XP), chuyển sang cùng chủ đề ở ngôn ngữ khác và bảng **So sánh nhanh** cú pháp.
- **Blog** (`#/blog`): lọc theo thẻ, tìm kiếm, bài nổi bật, mục lục, chia sẻ, bài liên quan.
- **Song ngữ Việt / Anh**: tự chọn theo ngôn ngữ trình duyệt, đổi bằng nút VI/EN trên thanh điều hướng.
- **Tài khoản**: nút **Đăng nhập** riêng và nút **Bắt đầu miễn phí** (tạo tài khoản), hỗ trợ Google, quên mật khẩu.
- **Điện thoại**: thanh điều hướng dưới đáy, hộp thoại dạng trượt lên, IDE luyện code chia tab Đề bài / Code / Kết quả.

## Firebase
Đăng nhập (Email/Mật khẩu, Google) và lưu tiến độ trên Firestore. Hướng dẫn kết nối từng bước: **[FIREBASE.md](FIREBASE.md)**. Chưa kết nối thì web chạy ở chế độ thử (lưu trên trình duyệt).

## Hướng dẫn chạy dự án
```bash
npm install
npm run dev
```

Build bản Production:
```bash
npm run build
```

## Viết bài blog mới
Tạo file `src/content/blog/<duong-dan-bai>.vi.md` (thêm `.en.md` nếu có bản tiếng Anh):
```md
---
title: Tiêu đề bài
description: Một câu tóm tắt
date: 2026-12-20
tags: [Mẹo học, Python]
cover: sky        # sky | amber | emerald | violet | rose | indigo
featured: true    # tùy chọn: ghim lên đầu
---

## Tiêu đề mục
Nội dung **Markdown**, `code`, [link](https://...).

```js run
console.log("Khối JS có nút Chạy thử");
```

> [!TIP]
> Hộp mẹo (còn có [!NOTE] và [!WARN])
```
Ảnh để trong `public/blog/` rồi chèn `![mô tả](blog/anh.png)`.

## Thêm bài lý thuyết
Tạo file `src/content/theory/<ngon-ngu>/<so-thu-tu>-<duong-dan>.vi.md` với frontmatter `title`, `summary`, `concept` (intro, variables, conditions, loops, functions…). Thêm ngôn ngữ mới: khai báo trong `THEORY_TRACKS` ở `src/content/theory.js`.

## Đa ngôn ngữ
- Chữ giao diện: `src/i18n/messages.js` (mỗi khóa có ở cả `vi` và `en`).
- Bản tiếng Anh của khóa học, bài tập: `src/i18n/data.js`.
- Trang chính sách chỉ có tiếng Việt (bản chính thức theo quy định).
