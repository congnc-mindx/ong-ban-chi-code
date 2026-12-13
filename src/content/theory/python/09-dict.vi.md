---
title: Dictionary — từ điển
summary: Lưu dữ liệu theo cặp "khóa: giá trị" để tra cứu nhanh như từ điển thật.
chapter: Chương 3 · Cấu trúc dữ liệu
concept: dicts
minutes: 8
---

## Tra từ điển

Từ điển Anh–Việt: tra **từ** (khóa) ra **nghĩa** (giá trị). Dictionary trong Python cũng vậy, viết bằng `{khoa: gia_tri}`:

```python run
hoc_sinh = {
    "ten": "Minh",
    "tuoi": 13,
    "lop": "7A",
}
print(hoc_sinh["ten"])       # Minh
print(len(hoc_sinh))         # 3 cặp
```

Thay vì nhớ "vị trí số 0 là tên, số 1 là tuổi" như list, bạn gọi thẳng **tên** của thông tin.

## Thêm, sửa, xóa

```python run
hs = {"ten": "Minh", "tuoi": 13}
hs["tuoi"] = 14            # sửa
hs["mon_thich"] = "Tin"    # thêm khóa mới
del hs["ten"]              # xóa
print(hs)
```

## Đọc an toàn với get()

```python run
hs = {"ten": "Hạnh"}
# print(hs["tuoi"])              # ❌ KeyError vì không có khóa "tuoi"
print(hs.get("tuoi"))            # None, không báo lỗi
print(hs.get("tuoi", "chưa rõ")) # giá trị mặc định
print("ten" in hs)               # True
```

## Duyệt dictionary

```python run
diem = {"Toán": 8, "Văn": 7.5, "Tin": 10}

for mon in diem:                       # duyệt khóa
    print(mon)

for mon, d in diem.items():            # duyệt cả khóa lẫn giá trị
    print(f"{mon}: {d}")

print("Trung bình:", sum(diem.values()) / len(diem))
```

| Phương thức | Trả về |
| --- | --- |
| `keys()` | các khóa |
| `values()` | các giá trị |
| `items()` | các cặp (khóa, giá trị) |
| `get(k, md)` | giá trị của k, không có thì trả md |
| `pop(k)` | lấy ra & xóa khóa k |
| `update(d2)` | gộp thêm dict d2 |

## Ví dụ: đếm số lần xuất hiện

```python run
cau = "học code học tiếng anh học vẽ"
dem = {}
for tu in cau.split():
    dem[tu] = dem.get(tu, 0) + 1
print(dem)   # {'học': 3, 'code': 1, ...}
```

## Danh sách các dict — "bảng dữ liệu"

```python run
lop = [
    {"ten": "Minh", "diem": 8.5},
    {"ten": "Hạnh", "diem": 9.5},
    {"ten": "Huân", "diem": 7},
]
gioi_nhat = max(lop, key=lambda hs: hs["diem"])
print("Điểm cao nhất:", gioi_nhat["ten"])
```

> [!TIP]
> Dữ liệu từ Internet (API, file JSON) gần như luôn có dạng **dict lồng list lồng dict**. Thành thạo dict là bạn đọc được dữ liệu thật.

> [!NOTE]
> Khóa phải là kiểu **không đổi được** (chuỗi, số, tuple). Không dùng list làm khóa.
