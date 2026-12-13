---
title: Màu sắc, chữ và hình nền
summary: Chọn màu bằng mã hex/rgb, đổi phông chữ, cỡ chữ và tạo nền chuyển màu.
concept: colors
minutes: 6
---

## Ba cách viết màu

```html preview
<style>
  .a { color: red; }                 /* tên màu */
  .b { color: #0ea5e9; }             /* mã hex */
  .c { color: rgb(16, 185, 129); }   /* đỏ, xanh lá, xanh dương: 0–255 */
</style>
<p class="a">Màu theo tên</p>
<p class="b">Màu theo mã hex</p>
<p class="c">Màu theo rgb</p>
```

> [!TIP]
> Không cần nhớ mã màu! Trong VS Code, rê chuột lên mã màu sẽ hiện bảng chọn. Trang **coolors.co** giúp bạn tìm bộ màu đẹp.

## Chữ: phông, cỡ, độ đậm

```html preview
<style>
  h1 {
    font-family: Georgia, serif;
    font-size: 32px;
    font-weight: bold;
    text-align: center;
  }
  p {
    font-family: Arial, sans-serif;
    font-size: 16px;
    line-height: 1.6;
    letter-spacing: 1px;
  }
</style>
<h1>Tiêu đề sang trọng</h1>
<p>Đoạn văn dễ đọc nhờ khoảng cách dòng 1.6 và giãn chữ một chút.</p>
```

| Thuộc tính | Ý nghĩa |
| --- | --- |
| `font-family` | phông chữ |
| `font-size` | cỡ chữ |
| `font-weight` | độ đậm (`normal`, `bold`, 100–900) |
| `text-align` | căn trái / giữa / phải |
| `line-height` | khoảng cách giữa các dòng |

## Hình nền và nền chuyển màu

```html preview
<style>
  .the {
    padding: 24px;
    border-radius: 16px;
    color: white;
    background: linear-gradient(135deg, #0ea5e9, #6366f1);
  }
</style>
<div class="the">
  <h3>Thẻ thành viên</h3>
  <p>Nền chuyển màu chỉ với một dòng CSS.</p>
</div>
```

Muốn dùng ảnh làm nền: `background-image: url("anh.jpg"); background-size: cover;`.
