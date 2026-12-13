---
title: CSS cơ bản — tô màu cho trang web
summary: Cách viết CSS, chọn phần tử bằng selector và đổi màu, cỡ chữ, phông chữ.
concept: css
minutes: 7
---

## CSS là lớp áo

Nếu HTML là bộ khung thì **CSS** (Cascading Style Sheets) là quần áo và lớp trang điểm: màu sắc, cỡ chữ, khoảng cách, bố cục.

```html preview
<style>
  h1 {
    color: #0ea5e9;
    font-family: sans-serif;
  }
  p {
    color: #475569;
    font-size: 18px;
  }
</style>

<h1>Ông Bạn Chí Code</h1>
<p>Ông bạn chỉ code, còn lại bạn tự làm nhé!</p>
```

## Cú pháp một quy tắc CSS

```css
selector {
  thuoc-tinh: gia-tri;
}
```

- **selector**: chọn phần tử nào để tô.
- **thuộc tính**: muốn đổi cái gì (màu, cỡ chữ…).
- **giá trị**: đổi thành gì. Mỗi dòng kết thúc bằng `;`.

## Ba loại selector hay dùng

| Selector | Viết | Chọn |
| --- | --- | --- |
| Thẻ | `p` | mọi thẻ `<p>` |
| Class | `.noi-bat` | mọi phần tử có `class="noi-bat"` |
| ID | `#logo` | phần tử duy nhất có `id="logo"` |

```html preview
<style>
  .noi-bat {
    background: #fef3c7;
    padding: 4px 8px;
    border-radius: 6px;
  }
</style>

<p>Hôm nay học <span class="noi-bat">CSS selector</span> nhé!</p>
<p>Class dùng lại được <span class="noi-bat">nhiều lần</span>.</p>
```

> [!TIP]
> Ưu tiên dùng **class**. ID chỉ dùng một lần mỗi trang nên khó tái sử dụng.

## Thuộc tính hay gặp

| Thuộc tính | Ví dụ |
| --- | --- |
| `color` | `color: red;` |
| `background` | `background: #0ea5e9;` |
| `font-size` | `font-size: 20px;` |
| `font-weight` | `font-weight: bold;` |
| `text-align` | `text-align: center;` |
| `border-radius` | `border-radius: 12px;` |

## Viết CSS ở đâu?

1. Trong thẻ `<style>` ở phần `<head>` (như ví dụ trên).
2. **File riêng** `style.css`, rồi nối vào HTML: `<link rel="stylesheet" href="style.css">` — cách được dùng nhiều nhất.
