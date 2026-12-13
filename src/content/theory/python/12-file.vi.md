---
title: Đọc và ghi file
summary: Lưu dữ liệu ra file để tắt máy không mất, đọc lại file văn bản và CSV.
chapter: Chương 4 · Viết chương trình thật
concept: files
minutes: 7
---

## Vì sao cần file?

Biến chỉ sống khi chương trình đang chạy. Muốn **lưu lại** danh sách việc cần làm, điểm số, nhật ký chi tiêu… bạn phải ghi ra **file**.

## Ghi file

```python run
with open("ghi_chu.txt", "w", encoding="utf-8") as f:
    f.write("Học Python\n")
    f.write("Luyện 1 bài code\n")
print("Đã ghi xong!")
```

- `"w"` (write): ghi mới, **xóa sạch** nội dung cũ.
- `"a"` (append): ghi **nối thêm** vào cuối.
- `"r"` (read): chỉ đọc (mặc định).
- `encoding="utf-8"`: để tiếng Việt có dấu không bị lỗi font.

> [!TIP]
> Luôn dùng `with open(...) as f:`. Ra khỏi khối `with`, Python tự **đóng file** giúp bạn, kể cả khi có lỗi.

## Đọc file

```python run
# tạo file mẫu trước
with open("viec_can_lam.txt", "w", encoding="utf-8") as f:
    f.write("Học Python\nĐọc sách\nTập thể dục\n")

# đọc toàn bộ
with open("viec_can_lam.txt", encoding="utf-8") as f:
    print(f.read())

# đọc từng dòng
with open("viec_can_lam.txt", encoding="utf-8") as f:
    for i, dong in enumerate(f, start=1):
        print(i, dong.strip())
```

## Ghi nối thêm (append)

```python run
with open("nhat_ky.txt", "a", encoding="utf-8") as f:
    f.write("Hôm nay học xong bài file!\n")

with open("nhat_ky.txt", encoding="utf-8") as f:
    print(f.read())
```

Chạy ô trên vài lần, bạn sẽ thấy nhật ký dài dần.

## File CSV — bảng tính dạng chữ

CSV là file bảng mà Excel mở được, mỗi dòng một hàng, các cột cách nhau bằng dấu phẩy:

```python run
import csv

with open("diem.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f)
    w.writerow(["Tên", "Điểm"])
    w.writerow(["Minh", 8.5])
    w.writerow(["Hạnh", 9.5])

with open("diem.csv", encoding="utf-8") as f:
    for hang in csv.DictReader(f):
        print(hang["Tên"], "→", hang["Điểm"])
```

> [!WARN]
> Đọc file không tồn tại sẽ báo `FileNotFoundError`. Hãy bọc trong `try / except FileNotFoundError` như bài trước.

> [!NOTE]
> Các ví dụ ở đây chạy trong "ổ đĩa ảo" của trình duyệt, tải lại trang là mất. Trên máy bạn, file sẽ nằm cạnh file `.py`.
