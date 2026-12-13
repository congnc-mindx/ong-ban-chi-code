---
title: Đưa website lên mạng miễn phí với GitHub Pages
description: Làm xong trang HTML đầu tiên rồi? Chỉ 5 bước là bạn có đường link gửi cho cả lớp xem, không tốn đồng nào.
date: 2026-12-06
tags: [Web, Git & GitHub]
cover: emerald
---

Trang web này của mình cũng đang chạy trên **GitHub Pages** đấy! Dịch vụ này miễn phí, không cần thuê hosting, rất hợp để đăng portfolio, bài tập hay web thiệp mời.

## Chuẩn bị

- Một tài khoản [GitHub](https://github.com) (miễn phí).
- Thư mục website có file `index.html` — đây là trang được mở đầu tiên.

## 5 bước đưa web lên mạng

1. Trên GitHub, bấm **New repository**, đặt tên (ví dụ `trang-cua-minh`), chọn **Public**.
2. Bấm **uploading an existing file**, kéo thả toàn bộ file website vào, rồi bấm **Commit changes**.
3. Vào **Settings** → **Pages**.
4. Ở mục **Branch**, chọn `main` và thư mục `/ (root)`, bấm **Save**.
5. Đợi 1–2 phút, tải lại trang: GitHub hiện đường link dạng `https://ten-ban.github.io/trang-cua-minh/`.

> [!TIP]
> Đặt tên repository là `ten-ban.github.io` (đúng tên tài khoản) thì web của bạn có địa chỉ gọn nhất: `https://ten-ban.github.io`.

## Dùng Git cho chuyên nghiệp

Upload bằng tay thì dễ, nhưng mỗi lần sửa lại phải kéo thả. Dân code dùng **Git**:

```bash
git init
git add .
git commit -m "Trang web đầu tiên"
git branch -M main
git remote add origin https://github.com/ten-ban/trang-cua-minh.git
git push -u origin main
```

Từ lần sau chỉ cần ba lệnh:

```bash
git add .
git commit -m "Cập nhật nội dung"
git push
```

> [!WARN]
> Đường dẫn ảnh và file CSS nên viết **tương đối** (`img/logo.png`, `style.css`), không viết `C:\Users\...`. Đường dẫn trên máy bạn sẽ không tồn tại trên GitHub.

## Lỗi hay gặp

| Hiện tượng | Cách sửa |
| --- | --- |
| Báo lỗi 404 | kiểm tra có file `index.html` (chữ thường) ở thư mục gốc chưa |
| Mất CSS, ảnh | sửa đường dẫn thành tương đối; tên file phân biệt hoa thường |
| Sửa rồi mà web chưa đổi | đợi 1–2 phút rồi nhấn Ctrl + F5 |

Xong rồi thì gửi link cho mình xem với nhé, mình rất thích ngắm thành quả của các bạn!
