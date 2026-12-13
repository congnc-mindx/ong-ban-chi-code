---
title: List comprehension — viết gọn kiểu Python
summary: Tạo list, dict từ dữ liệu có sẵn chỉ trong một dòng, kèm lọc điều kiện.
chapter: Chương 3 · Cấu trúc dữ liệu
concept: comprehensions
minutes: 6
---

## Từ 4 dòng xuống 1 dòng

Muốn tạo list bình phương các số từ 1 đến 5. Cách thường:

```python run
binh_phuong = []
for x in range(1, 6):
    binh_phuong.append(x * x)
print(binh_phuong)
```

Cách Python (list comprehension):

```python run
binh_phuong = [x * x for x in range(1, 6)]
print(binh_phuong)   # [1, 4, 9, 16, 25]
```

Đọc như câu tiếng Anh: *"x nhân x, **for** mỗi x **in** range(1, 6)"*.

## Cấu trúc

```text
[ biểu_thức  for  phần_tử  in  danh_sách  if  điều_kiện ]
     ①            ②                         ③ (không bắt buộc)
```

1. **Biểu thức**: mỗi phần tử biến thành gì.
2. **Vòng lặp**: lấy phần tử từ đâu.
3. **Điều kiện**: chỉ giữ phần tử thỏa mãn.

## Lọc dữ liệu

```python run
diem = [4, 8, 6.5, 9, 3, 10]
dat = [d for d in diem if d >= 5]
print("Điểm đạt:", dat)

ten = ["minh", "hạnh", "huân"]
print([t.title() for t in ten])

chan = [n for n in range(20) if n % 2 == 0]
print(chan)
```

## Dict comprehension

```python run
ten = ["Minh", "Hạnh", "Huân"]
do_dai = {t: len(t) for t in ten}
print(do_dai)

gia = {"trà sữa": 30000, "bánh mì": 20000}
giam_gia = {mon: int(g * 0.8) for mon, g in gia.items()}
print(giam_gia)
```

> [!TIP]
> Comprehension giúp code ngắn và nhanh hơn, nhưng nếu một dòng dài quá khó đọc, hãy quay về vòng `for` bình thường. **Dễ đọc quan trọng hơn ngắn.**

> [!NOTE]
> Đổi ngoặc vuông thành ngoặc tròn sẽ được *generator*: `sum(x * x for x in range(1000))` tính tổng mà không cần tạo cả list trong bộ nhớ.
