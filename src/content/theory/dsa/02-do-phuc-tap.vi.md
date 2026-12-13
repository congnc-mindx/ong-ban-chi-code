---
title: Thuật toán nhanh hay chậm?
summary: So sánh thuật toán bằng cách đếm số bước khi dữ liệu lớn dần — làm quen ý tưởng độ phức tạp O(n).
concept: complexity
minutes: 7
---

## Hai cách tính tổng 1 + 2 + ... + n

**Cách 1** — cộng lần lượt từng số:

```python run
n = 100
tong = 0
so_buoc = 0
for i in range(1, n + 1):
    tong += i
    so_buoc += 1
print("Tổng:", tong, "| Số bước:", so_buoc)
```

**Cách 2** — công thức của nhà toán học Gauss khi ông còn là học sinh tiểu học:

```python run
n = 100
tong = n * (n + 1) // 2
print("Tổng:", tong, "| Số bước: 1")
```

Với `n = 1 000 000`, cách 1 cần **một triệu** bước, cách 2 vẫn chỉ **một** bước!

## Đếm bước theo kích thước dữ liệu

Ta không đo bằng giây (vì máy nhanh máy chậm), mà xem **số bước tăng thế nào khi dữ liệu tăng**. Người ta ghi bằng ký hiệu **O(...)** (đọc là "Ô lớn").

| Ký hiệu | Tên gọi | Dữ liệu ×10 thì số bước | Ví dụ |
| --- | --- | --- | --- |
| O(1) | hằng số | không đổi | công thức Gauss, lấy `ds[0]` |
| O(log n) | logarit | chỉ tăng thêm vài bước | tìm kiếm nhị phân |
| O(n) | tuyến tính | ×10 | duyệt danh sách một lượt |
| O(n²) | bình phương | ×100 | hai vòng lặp lồng nhau |

## Cảm nhận bằng số liệu

```python run
import math

for n in [10, 100, 1000, 10000]:
    print(f"n={n:>6} | O(log n)≈{round(math.log2(n)):>3} | O(n)={n:>6} | O(n²)={n*n:>10}")
```

> [!TIP]
> Quy tắc nhanh: **một vòng lặp** qua dữ liệu thường là O(n), **hai vòng lặp lồng nhau** thường là O(n²). Khi thi, n lớn (100 000) mà dùng O(n²) là dễ bị "quá thời gian".
