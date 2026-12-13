---
title: Tìm kiếm tuyến tính và nhị phân
summary: Tìm lần lượt từng phần tử, hoặc chia đôi liên tục trên danh sách đã sắp xếp để tìm cực nhanh.
concept: search
minutes: 8
---

## Trò chơi đoán số

Mình nghĩ một số từ **1 đến 100**. Mỗi lần bạn đoán, mình nói "lớn hơn" hoặc "nhỏ hơn". Cần đoán **tối đa bao nhiêu lần**?

- Đoán 1, 2, 3, 4... → tệ nhất **100 lần**.
- Đoán **50** trước, rồi chia đôi phần còn lại → tối đa chỉ **7 lần**!

Đó chính là hai thuật toán tìm kiếm.

## Tìm kiếm tuyến tính — xem từng cái

```python run
def tim_tuyen_tinh(ds, x):
    for i in range(len(ds)):
        if ds[i] == x:
            return i
    return -1          # không thấy

ds = [12, 7, 3, 25, 8, 19]
print(tim_tuyen_tinh(ds, 25))
print(tim_tuyen_tinh(ds, 100))
```

Đơn giản, dùng được với **mọi danh sách**, nhưng chậm: **O(n)**.

## Tìm kiếm nhị phân — chia đôi liên tục

Chỉ dùng được khi danh sách **đã sắp xếp**. Nhìn phần tử ở **giữa**:

- Bằng `x` → tìm thấy!
- Lớn hơn `x` → bỏ nửa **phải**.
- Nhỏ hơn `x` → bỏ nửa **trái**.

```python run
def tim_nhi_phan(ds, x):
    trai, phai = 0, len(ds) - 1
    lan = 0
    while trai <= phai:
        lan += 1
        giua = (trai + phai) // 2
        print(f"  Lần {lan}: xét vị trí {giua} (giá trị {ds[giua]})")
        if ds[giua] == x:
            return giua
        if ds[giua] < x:
            trai = giua + 1
        else:
            phai = giua - 1
    return -1

so = list(range(1, 101))        # 1, 2, ..., 100 (đã sắp xếp)
print("Vị trí:", tim_nhi_phan(so, 73))
```

Mỗi lần bỏ đi **một nửa** → **O(log n)**. Danh sách 1 tỷ phần tử cũng chỉ cần khoảng **30 lần**!

| | Tuyến tính | Nhị phân |
| --- | --- | --- |
| Cần sắp xếp trước? | Không | **Có** |
| 100 phần tử | tối đa 100 lần | tối đa 7 lần |
| 1 000 000 phần tử | tối đa 1 000 000 lần | tối đa 20 lần |

> [!NOTE]
> Bạn đã dùng tìm kiếm nhị phân ngoài đời: tra **từ điển giấy** — mở giữa, xem chữ cái, rồi lật về trước hoặc sau.
