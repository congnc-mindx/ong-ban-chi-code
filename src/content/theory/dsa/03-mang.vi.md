---
title: Danh sách (mảng) — hàng ghế đánh số
summary: Truy cập theo chỉ số rất nhanh, nhưng chèn/xoá ở giữa phải dịch chuyển nhiều phần tử.
concept: list
minutes: 6
---

## Hàng ghế trong rạp

**Mảng** giống hàng ghế đánh số 0, 1, 2... Muốn ngồi ghế số 5? Đi thẳng tới — **không cần đếm từ đầu**. Vì vậy lấy phần tử theo chỉ số là **O(1)**.

```python run
hang_ghe = ["An", "Bình", "Chi", "Dũng", "Em"]
print(hang_ghe[3])        # lấy ngay, không cần duyệt
```

## Nhưng chen vào giữa thì mệt

Muốn chen bạn "Hoa" vào ghế số 1: mọi người từ ghế 1 trở đi phải **dịch sang phải một ghế**.

```python run
hang_ghe = ["An", "Bình", "Chi", "Dũng", "Em"]
hang_ghe.insert(1, "Hoa")   # 4 người phải dịch chỗ
print(hang_ghe)

hang_ghe.pop(0)             # bạn đầu tiên ra về → mọi người dịch trái
print(hang_ghe)
```

| Thao tác | Tốc độ | Vì sao |
| --- | --- | --- |
| Lấy `ds[i]` | O(1) — rất nhanh | đi thẳng tới ghế |
| Thêm cuối `append` | O(1) | ghế cuối còn trống |
| Chèn/xoá ở đầu, giữa | O(n) — chậm | phải dịch nhiều người |
| Tìm "Chi" ngồi đâu | O(n) | phải nhìn từng ghế |

## Mảng hai chiều — bàn cờ

```python run
ban_co = [
    ["X", "O", "X"],
    [" ", "X", "O"],
    ["O", " ", "X"],
]

for hang in ban_co:
    print(" | ".join(hang))

print("Ô giữa:", ban_co[1][1])
```

`ban_co[hàng][cột]` — dùng cho bản đồ game, ảnh (lưới điểm ảnh), bảng điểm...

> [!TIP]
> Chọn cấu trúc theo việc làm nhiều nhất: cần **lấy theo vị trí** thì mảng rất hợp; cần **chèn/xoá ở đầu liên tục** thì xem bài sau (hàng đợi).
