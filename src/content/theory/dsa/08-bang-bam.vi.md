---
title: Bảng băm (dict) — tra cứu tức thì
summary: Dict lưu theo cặp khóa – giá trị, tìm theo khóa gần như ngay lập tức; ứng dụng đếm tần suất và danh bạ.
concept: dict
minutes: 7
---

## Danh bạ điện thoại

Tìm số của "Mẹ" trong danh bạ, bạn **không** lướt từng người từ chữ A. Bạn gõ tên → số hiện ra ngay. **Bảng băm** (trong Python là `dict`) hoạt động như vậy: tra theo **khóa** gần như **tức thì — O(1)**.

```python run
danh_ba = {
    "Mẹ": "0901 234 567",
    "Bố": "0912 345 678",
    "Cô giáo": "0987 654 321",
}

print(danh_ba["Mẹ"])
danh_ba["Bạn thân"] = "0933 111 222"    # thêm
print("Bố" in danh_ba)                   # có khóa này không?
```

## Vì sao nhanh?

Máy tính dùng một **hàm băm** biến khóa (ví dụ chữ "Mẹ") thành **số thứ tự ngăn kéo**. Lần sau tra "Mẹ", tính lại ra đúng ngăn đó và mở luôn — không cần lục từng ngăn.

```python run
for ten in ["Mẹ", "Bố", "Cô giáo"]:
    print(ten, "→ ngăn số", hash(ten) % 8)
```

## So sánh tốc độ với list

```python run
import time

n = 200_000
ds = list(range(n))
bang = set(ds)            # set cũng là bảng băm

t = time.time()
for _ in range(200):
    (n - 1) in ds         # list: phải xem từng phần tử
print("list:", round(time.time() - t, 4), "giây")

t = time.time()
for _ in range(200):
    (n - 1) in bang       # bảng băm: tra thẳng
print("set :", round(time.time() - t, 4), "giây")
```

## Ứng dụng kinh điển: đếm tần suất

Đếm mỗi chữ xuất hiện bao nhiêu lần trong câu:

```python run
cau = "con mèo con chó con gà"
dem = {}
for tu in cau.split():
    dem[tu] = dem.get(tu, 0) + 1

print(dem)
```

> [!TIP]
> Gặp bài "đếm bao nhiêu lần", "có trùng không", "tìm cặp có tổng bằng X" — hãy nghĩ ngay đến **dict/set**. Thường biến lời giải O(n²) thành O(n)!

## Tổng kết cả khóa

| Cấu trúc | Mạnh nhất ở | Yếu ở |
| --- | --- | --- |
| Mảng (list) | lấy theo vị trí | chèn/xoá đầu, tìm giá trị |
| Stack | hoàn tác, quay lại | chỉ lấy được phần tử trên cùng |
| Queue | phục vụ theo thứ tự | không lấy ngẫu nhiên được |
| Dict/Set | tra cứu theo khóa | không có thứ tự vị trí |
