---
title: Các thẻ HTML hay dùng nhất
summary: Tiêu đề, đoạn văn, danh sách, liên kết, hình ảnh và nút bấm — đủ để dựng hầu hết trang web.
concept: tags
minutes: 7
---

## Tiêu đề và đoạn văn

Có 6 cấp tiêu đề từ `<h1>` (to nhất) đến `<h6>` (nhỏ nhất):

```html preview
<h1>Tiêu đề chính</h1>
<h2>Tiêu đề phụ</h2>
<p>Một đoạn văn bình thường với chữ <strong>in đậm</strong> và <em>in nghiêng</em>.</p>
```

> [!TIP]
> Mỗi trang chỉ nên có **một** `<h1>`. Google dựa vào nó để hiểu trang của bạn nói về gì.

## Danh sách

```html preview
<p>Việc cần làm hôm nay:</p>
<ul>
  <li>Học HTML</li>
  <li>Luyện 1 bài code</li>
</ul>

<p>Các bước pha mì:</p>
<ol>
  <li>Đun nước</li>
  <li>Thả mì vào</li>
  <li>Đợi 3 phút</li>
</ol>
```

- `<ul>`: danh sách dấu chấm (không thứ tự).
- `<ol>`: danh sách đánh số (có thứ tự).
- `<li>`: từng mục bên trong.

## Liên kết và hình ảnh

```html preview
<a href="https://www.python.org" target="_blank">Trang chủ Python</a>
<br />
<img src="https://placehold.co/240x120/0ea5e9/ffffff?text=Chi+Code" alt="Ảnh minh họa" />
```

- `target="_blank"` mở liên kết ở tab mới.
- `alt` là mô tả ảnh, hiện ra khi ảnh lỗi và giúp người khiếm thị nghe được nội dung.

## Nút bấm và ô nhập

```html preview
<input type="text" placeholder="Nhập tên của bạn" />
<button>Gửi</button>
```

## Thẻ nhóm: div và span

- `<div>`: một "hộp" khối, chiếm trọn một hàng, dùng để chia bố cục.
- `<span>`: hộp nhỏ nằm trong dòng chữ, dùng để tô điểm một vài chữ.

> [!NOTE]
> HTML5 có các thẻ **ngữ nghĩa** như `<header>`, `<nav>`, `<main>`, `<footer>`. Chúng hoạt động như `<div>` nhưng có tên rõ nghĩa, tốt cho SEO và người đọc code.
