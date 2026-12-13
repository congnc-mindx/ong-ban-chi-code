---
title: Vòng lặp for, while & range
summary: Lặp lại công việc với for và while, đếm số bằng range().
chapter: Chương 2 · Điều khiển luồng & hàm
concept: loops
minutes: 7
---

## for với range()

`range(a, b)` tạo dãy số từ `a` đến **trước** `b`:

```python run
for i in range(1, 6):
    print("Lần", i)
```

```text
Lần 1
Lần 2
Lần 3
Lần 4
Lần 5
```

| Viết | Dãy số |
| --- | --- |
| `range(5)` | 0, 1, 2, 3, 4 |
| `range(1, 6)` | 1, 2, 3, 4, 5 |
| `range(0, 10, 2)` | 0, 2, 4, 6, 8 |
| `range(5, 0, -1)` | 5, 4, 3, 2, 1 |

> [!NOTE]
> `range` **không lấy số cuối**. Muốn đếm đến 10 thì viết `range(1, 11)`.

## for duyệt danh sách và chuỗi

```python run
mon_hoc = ["Toán", "Văn", "Tin học"]
for mon in mon_hoc:
    print("Hôm nay học", mon)

for chu in "CODE":
    print(chu)
```

## while: lặp khi điều kiện còn đúng

```python run
tien = 100000
so_ngay = 0
while tien >= 30000:
    tien -= 30000
    so_ngay += 1
print(f"Đủ tiêu {so_ngay} ngày, dư {tien}đ")
```

## break và continue

```python run
while True:
    mat_khau = input("Nhập mật khẩu: ")
    if mat_khau == "chicode":
        print("Đúng rồi, mời vào!")
        break
    print("Sai rồi, thử lại nhé")
```

- `break`: thoát khỏi vòng lặp ngay.
- `continue`: bỏ qua phần còn lại của lượt này.

## Ví dụ: tính tổng 1 đến 100

```python run
tong = 0
for i in range(1, 101):
    tong += i
print(tong)  # 5050
```

> [!TIP]
> Python có sẵn hàm `sum()`: `print(sum(range(1, 101)))` cho cùng kết quả trong một dòng.
