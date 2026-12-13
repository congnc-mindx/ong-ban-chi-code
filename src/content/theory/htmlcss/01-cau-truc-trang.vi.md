---
title: Cấu trúc một trang HTML
summary: HTML là gì, thẻ hoạt động thế nào và bộ khung chuẩn của mọi trang web.
concept: intro
minutes: 6
---

## HTML là bộ khung

**HTML** (HyperText Markup Language) không phải ngôn ngữ lập trình mà là ngôn ngữ **đánh dấu**: bạn dùng các **thẻ** để nói với trình duyệt "đây là tiêu đề", "đây là đoạn văn", "đây là ảnh".

```html preview
<h1>Xin chào!</h1>
<p>Đây là trang web đầu tiên của mình.</p>
```

Bấm **Sửa code** để đổi chữ, kết quả bên dưới cập nhật ngay.

## Thẻ mở, thẻ đóng

```html
<p>Nội dung nằm giữa thẻ mở và thẻ đóng</p>
```

- `<p>` là **thẻ mở**, `</p>` là **thẻ đóng** (có dấu `/`).
- Một số thẻ không cần đóng như `<img>`, `<br>`, `<input>`.

## Bộ khung chuẩn

Mọi file `.html` đều nên có bộ khung này:

```html title="index.html"
<!DOCTYPE html>
<html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Trang của mình</title>
  </head>
  <body>
    <h1>Xin chào!</h1>
  </body>
</html>
```

| Phần | Vai trò |
| --- | --- |
| `<!DOCTYPE html>` | báo đây là HTML5 |
| `<head>` | thông tin "hậu trường": tên tab, mã hóa chữ, CSS |
| `<meta charset="UTF-8">` | hiện đúng tiếng Việt có dấu |
| `<body>` | mọi thứ người xem nhìn thấy |

> [!TIP]
> Trong VS Code, gõ `!` rồi nhấn **Tab** là tự sinh bộ khung trên. Tiết kiệm cả phút gõ tay!

## Thuộc tính

Thẻ có thể mang thêm **thuộc tính** để bổ sung thông tin, viết trong thẻ mở:

```html preview
<a href="https://www.youtube.com/@ongbanchicode">Kênh YouTube của Chí Code</a>
```

`href` là thuộc tính cho biết liên kết dẫn đi đâu.
