---
title: Tuple & Set
summary: Tuple — danh sách "khóa cứng" không đổi được; Set — tập hợp không trùng lặp.
chapter: Chương 3 · Cấu trúc dữ liệu
concept: tuples-sets
minutes: 6
---

## Tuple: danh sách không đổi

Tuple viết trong ngoặc tròn `( )`. Đọc như list, nhưng **không thêm, sửa, xóa** được. Dùng cho dữ liệu cố định: tọa độ, ngày tháng, màu RGB.

```python run
toa_do = (10, 20)
mau_xanh = (14, 165, 233)
print(toa_do[0], mau_xanh)

# toa_do[0] = 5   # ❌ TypeError: tuple không sửa được
```

### Gán nhiều biến cùng lúc (unpacking)

```python run
x, y = (3, 7)
print(x, y)

# Đổi chỗ hai biến chỉ trong 1 dòng
a, b = 1, 2
a, b = b, a
print(a, b)   # 2 1
```

> [!TIP]
> Khi một hàm `return a, b`, thực chất nó trả về một **tuple**. Đó là lý do bạn viết được `thap, cao = thong_ke(ds)`.

## Set: tập hợp không trùng lặp

Set viết trong ngoặc nhọn `{ }`. Mỗi giá trị chỉ xuất hiện **một lần** và **không có thứ tự**:

```python run
lop = ["Minh", "Hạnh", "Minh", "Huân", "Hạnh"]
khong_trung = set(lop)
print(khong_trung)
print("Có", len(khong_trung), "bạn khác nhau")
```

```python run
s = {"Python", "JS"}
s.add("C++")
s.add("Python")      # đã có rồi, không thêm nữa
s.discard("JS")
print(s, "Python" in s)
```

## Phép toán tập hợp

```python run
thich_toan = {"Minh", "Hạnh", "Huân"}
thich_tin = {"Hạnh", "Huân", "Chí"}

print("Thích cả hai:", thich_toan & thich_tin)     # giao
print("Thích ít nhất 1 môn:", thich_toan | thich_tin)  # hợp
print("Chỉ thích Toán:", thich_toan - thich_tin)   # hiệu
```

## Khi nào dùng gì?

| Cần | Chọn |
| --- | --- |
| Danh sách có thứ tự, hay thay đổi | `list` |
| Dữ liệu cố định, không muốn ai sửa | `tuple` |
| Loại trùng lặp, kiểm tra "có trong đó không" thật nhanh | `set` |

> [!WARN]
> `{}` rỗng là **dict** rỗng, không phải set. Muốn set rỗng phải viết `set()`.
