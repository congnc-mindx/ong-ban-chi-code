---
title: Sắp xếp — nổi bọt và chọn
summary: Hai thuật toán sắp xếp dễ hiểu nhất, đếm số bước và so sánh với hàm sort có sẵn.
concept: sort
minutes: 8
---

## Vì sao cần sắp xếp?

Bảng xếp hạng game, danh sách điểm thi, sản phẩm "giá thấp đến cao"... và bài trước: muốn tìm kiếm nhị phân thì **phải sắp xếp trước**.

## Sắp xếp nổi bọt (Bubble Sort)

Đi từ đầu đến cuối, **so sánh hai bạn đứng cạnh nhau**, ai cao hơn thì đổi chỗ ra sau. Sau mỗi lượt, số lớn nhất "**nổi**" lên cuối — như bong bóng nổi lên mặt nước.

```python run
def noi_bot(ds):
    ds = ds[:]                       # làm trên bản sao
    n = len(ds)
    for luot in range(n - 1):
        for i in range(n - 1 - luot):
            if ds[i] > ds[i + 1]:
                ds[i], ds[i + 1] = ds[i + 1], ds[i]   # đổi chỗ
        print(f"Sau lượt {luot + 1}: {ds}")
    return ds

noi_bot([5, 1, 4, 2, 8])
```

## Sắp xếp chọn (Selection Sort)

Mỗi lượt **chọn bạn thấp nhất** trong nhóm chưa xếp, đưa lên đầu.

```python run
def sap_xep_chon(ds):
    ds = ds[:]
    n = len(ds)
    for i in range(n):
        vi_tri_min = i
        for j in range(i + 1, n):
            if ds[j] < ds[vi_tri_min]:
                vi_tri_min = j
        ds[i], ds[vi_tri_min] = ds[vi_tri_min], ds[i]
    return ds

print(sap_xep_chon([29, 10, 14, 37, 13]))
```

Cả hai đều có **hai vòng lặp lồng nhau** → **O(n²)**: dễ hiểu nhưng chậm với dữ liệu lớn.

## Dùng hàm có sẵn

Python có `sorted()` dùng thuật toán thông minh hơn nhiều (**O(n log n)**):

```python run
diem = [7.5, 9, 6, 10, 8]
print(sorted(diem))                  # tăng dần
print(sorted(diem, reverse=True))    # giảm dần

hoc_sinh = [("An", 8), ("Bình", 9.5), ("Chi", 7)]
print(sorted(hoc_sinh, key=lambda hs: hs[1], reverse=True))   # xếp theo điểm
```

> [!TIP]
> Khi làm dự án, cứ dùng `sorted()`. Còn học nổi bọt, chọn là để **hiểu cách máy tính suy nghĩ** — và chúng rất hay xuất hiện trong đề thi Tin học!
