---
title: Responsive — đẹp trên cả điện thoại
summary: Dùng thẻ viewport, đơn vị co giãn và media query để trang web tự thích nghi mọi màn hình.
concept: responsive
minutes: 7
---

## Responsive là gì?

Một trang web **responsive** tự sắp xếp lại khi màn hình to hay nhỏ: máy tính thấy 3 cột, điện thoại chỉ còn 1 cột. Hơn một nửa người dùng web hiện nay xem bằng điện thoại!

## Bước 1: Thẻ viewport (bắt buộc)

Đặt trong `<head>`, nếu thiếu thì điện thoại sẽ thu nhỏ cả trang như xem ảnh chụp:

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

## Bước 2: Dùng kích thước co giãn

| Thay vì | Dùng | Vì sao |
| --- | --- | --- |
| `width: 800px` | `max-width: 800px; width: 100%` | không tràn màn hình nhỏ |
| `font-size: 14px` cố định | `rem` | đổi theo cỡ chữ gốc |
| ảnh to cố định | `img { max-width: 100%; }` | ảnh tự co lại |

## Bước 3: Media query — "nếu màn hình như thế này thì..."

```html preview
<style>
  .hop {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
    font-family: sans-serif;
  }
  .hop div { background: #0ea5e9; color: white; padding: 16px; border-radius: 8px; }

  /* Màn hình hẹp hơn 500px: chỉ 1 cột */
  @media (max-width: 500px) {
    .hop { grid-template-columns: 1fr; }
    .hop div { background: #10b981; }
  }
</style>
<div class="hop">
  <div>Thẻ 1</div><div>Thẻ 2</div><div>Thẻ 3</div>
</div>
<p>👉 Thu nhỏ cửa sổ trình duyệt (hoặc mở trên điện thoại) để thấy thẻ chuyển thành 1 cột màu xanh lá.</p>
```

> [!TIP]
> Mẹo **Mobile first**: viết CSS cho điện thoại trước, rồi dùng `@media (min-width: 768px)` để thêm bố cục cho màn to. Code gọn hơn và ít lỗi hơn.

## Kiểm tra trên máy tính

Nhấn **F12** → bấm biểu tượng điện thoại 📱 (Toggle device toolbar) để xem trang như trên iPhone, Samsung...
