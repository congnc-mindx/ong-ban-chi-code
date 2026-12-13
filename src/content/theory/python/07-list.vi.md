---
title: List — danh sách
summary: Lưu nhiều giá trị trong một biến, thêm, xóa, sắp xếp và duyệt danh sách.
chapter: Chương 3 · Cấu trúc dữ liệu
concept: lists
minutes: 8
---

## List là gì?

List giống một **danh sách đi chợ**: nhiều món xếp theo thứ tự, thêm bớt thoải mái. Viết trong ngoặc vuông `[ ]`, các phần tử cách nhau bởi dấu phẩy:

```python run
mon_hoc = ["Toán", "Văn", "Tin học"]
diem = [8, 9.5, 7, 10]
hon_hop = ["Chí", 13, True]   # chứa nhiều kiểu cũng được

print(mon_hoc[0])     # Toán
print(diem[-1])       # 10
print(len(mon_hoc))   # 3
```

Chỉ số và cắt (slicing) giống hệt chuỗi: `diem[1:3]` → `[9.5, 7]`.

## Thêm, sửa, xóa

```python run
ds = ["Toán", "Văn"]
ds.append("Tin học")       # thêm vào cuối
ds.insert(0, "Anh")        # chèn vào vị trí 0
ds[1] = "Toán nâng cao"    # sửa phần tử
ds.remove("Văn")           # xóa theo giá trị
cuoi = ds.pop()            # lấy ra & xóa phần tử cuối
print(ds, "| vừa lấy ra:", cuoi)
```

| Phương thức | Tác dụng |
| --- | --- |
| `append(x)` | thêm x vào cuối |
| `insert(i, x)` | chèn x vào vị trí i |
| `remove(x)` | xóa phần tử có giá trị x (đầu tiên) |
| `pop()` / `pop(i)` | lấy ra và xóa phần tử cuối / thứ i |
| `sort()` | sắp xếp tăng dần (thêm `reverse=True` để giảm dần) |
| `reverse()` | đảo ngược thứ tự |
| `index(x)` | vị trí của x |
| `count(x)` | số lần x xuất hiện |

> [!NOTE]
> Khác chuỗi, list **sửa trực tiếp được** (gọi là *mutable*). `ds.sort()` sửa luôn `ds` và trả về `None`, còn `sorted(ds)` tạo ra list mới đã sắp xếp.

## Các hàm có sẵn cho list số

```python run
diem = [7, 9.5, 6, 8, 10]
print("Cao nhất:", max(diem))
print("Thấp nhất:", min(diem))
print("Tổng:", sum(diem))
print("Trung bình:", round(sum(diem) / len(diem), 2))
print("Tăng dần:", sorted(diem))
print("Có điểm 10?", 10 in diem)
```

## Duyệt list

```python run
ban_be = ["Minh", "Hạnh", "Huân"]

for ten in ban_be:
    print("Chào", ten)

# Cần cả vị trí lẫn giá trị: dùng enumerate
for i, ten in enumerate(ban_be, start=1):
    print(f"{i}. {ten}")
```

## List lồng nhau (bảng)

```python run
bang_diem = [
    ["Minh", 8, 9],
    ["Hạnh", 10, 9.5],
]
for hang in bang_diem:
    ten, toan, tin = hang
    print(f"{ten}: TB = {(toan + tin) / 2}")
```

> [!WARN]
> `b = a` **không** sao chép list mà chỉ đặt thêm một cái tên cho cùng một list — sửa `b` thì `a` cũng đổi theo. Muốn bản sao độc lập, dùng `b = a.copy()`.
