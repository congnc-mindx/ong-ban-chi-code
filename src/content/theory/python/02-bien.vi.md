---
title: Biến, kiểu dữ liệu & input
summary: Lưu dữ liệu vào biến, phân biệt chuỗi/số và hỏi người dùng nhập vào.
chapter: Chương 1 · Khởi động
concept: variables
minutes: 7
---

## Tạo biến

Trong Python, chỉ cần đặt tên và dùng dấu `=`. Không cần từ khóa gì thêm:

```python run
ten = "Minh"
tuoi = 13
chieu_cao = 1.55
dang_hoc = True

print(ten, tuoi, chieu_cao, dang_hoc)
```

> [!TIP]
> Tên biến Python viết thường, nối bằng dấu gạch dưới: `diem_trung_binh`, `so_luong`. Cách này gọi là **snake_case**.

## Các kiểu dữ liệu cơ bản

| Kiểu | Ví dụ | Ý nghĩa |
| --- | --- | --- |
| `str` | `"Xin chào"` | chuỗi chữ |
| `int` | `42` | số nguyên |
| `float` | `9.5` | số thực (có phần thập phân) |
| `bool` | `True`, `False` | đúng / sai |
| `list` | `[1, 2, 3]` | danh sách |

Kiểm tra kiểu bằng `type()`:

```python run
print(type("Chí"))   # <class 'str'>
print(type(9.5))     # <class 'float'>
```

## f-string: chèn biến vào câu

Thêm chữ `f` trước dấu nháy và đặt biến trong `{}`:

```python run
ten = "Hạnh"
diem = 9
print(f"Bạn {ten} được {diem} điểm!")
```

## Hỏi người dùng với input()

```python run
ten = input("Bạn tên gì? ")
print(f"Chào {ten}!")
```

> [!WARN]
> `input()` **luôn trả về chuỗi**. Muốn tính toán phải đổi sang số:
> `tuoi = int(input("Bạn bao nhiêu tuổi? "))`

```python run
nam_sinh = int(input("Bạn sinh năm nào? "))
print(f"Năm 2026 bạn {2026 - nam_sinh} tuổi")
```

## Phép toán hay dùng

| Phép | Ví dụ | Kết quả |
| --- | --- | --- |
| Cộng, trừ, nhân | `3 + 2 * 4` | `11` |
| Chia | `7 / 2` | `3.5` |
| Chia lấy nguyên | `7 // 2` | `3` |
| Chia lấy dư | `7 % 2` | `1` |
| Lũy thừa | `2 ** 3` | `8` |
