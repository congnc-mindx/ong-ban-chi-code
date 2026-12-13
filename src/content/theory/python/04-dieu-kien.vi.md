---
title: if / elif / else
summary: Chương trình biết tự quyết định — và vì sao thụt lề cực kỳ quan trọng trong Python.
chapter: Chương 2 · Điều khiển luồng & hàm
concept: conditions
minutes: 6
---

## Cấu trúc cơ bản

```python run
diem = 7.5

if diem >= 8:
    print("Giỏi")
elif diem >= 6.5:
    print("Khá")
elif diem >= 5:
    print("Trung bình")
else:
    print("Cố gắng thêm nhé")
```

Ba điều cần nhớ:

1. Cuối dòng `if`, `elif`, `else` luôn có **dấu hai chấm** `:`.
2. Các lệnh bên trong phải **thụt vào 4 dấu cách**.
3. Python kiểm tra từ trên xuống, gặp điều kiện đúng đầu tiên là dừng.

> [!WARN]
> Python dùng **thụt lề** thay cho dấu ngoặc nhọn. Thụt lệch một dấu cách là báo lỗi `IndentationError`. Hãy để trình soạn thảo tự thụt lề bằng phím Tab.

## Phép so sánh

| Ký hiệu | Nghĩa |
| --- | --- |
| `==` | bằng |
| `!=` | khác |
| `>`, `<`, `>=`, `<=` | lớn hơn, nhỏ hơn… |
| `in` | có nằm trong danh sách/chuỗi không |

```python run
mon_yeu_thich = ["Tin học", "Toán"]
if "Tin học" in mon_yeu_thich:
    print("Chuẩn dân code!")
```

## and, or, not

Python dùng **chữ** thay vì ký hiệu, đọc như câu tiếng Anh:

```python run
tuoi = 15
co_ve = True

if tuoi >= 13 and co_ve:
    print("Mời vào rạp!")

if not co_ve:
    print("Bạn cần mua vé trước")
```

## Ví dụ nhỏ: kiểm tra chẵn lẻ

```python run
so = int(input("Nhập một số: "))
if so % 2 == 0:
    print(f"{so} là số chẵn")
else:
    print(f"{so} là số lẻ")
```

> [!TIP]
> Viết gọn trên một dòng: `ket_qua = "Đạt" if diem >= 5 else "Chưa đạt"`
