---
title: Chuỗi (string) — làm việc với chữ
summary: Cắt, ghép, tìm, thay thế và định dạng chuỗi — những việc bạn sẽ làm mỗi ngày.
chapter: Chương 1 · Khởi động
concept: strings
minutes: 8
---

## Chuỗi là một dãy ký tự

Chuỗi đặt trong nháy đơn `'...'` hoặc nháy kép `"..."`. Mỗi ký tự có một **chỉ số** (vị trí), bắt đầu từ **0**:

```text
 C   h   í   C   o   d   e
 0   1   2   3   4   5   6
-7  -6  -5  -4  -3  -2  -1
```

```python run
ten = "ChíCode"
print(ten[0])    # C  — ký tự đầu
print(ten[-1])   # e  — ký tự cuối (đếm ngược)
print(len(ten))  # 7  — độ dài
```

## Cắt chuỗi (slicing)

Cú pháp `chuoi[bat_dau:ket_thuc]` lấy từ vị trí `bat_dau` đến **trước** `ket_thuc`:

```python run
s = "Lập trình Python"
print(s[0:9])    # Lập trình
print(s[10:])    # Python  (bỏ trống = đến hết)
print(s[:3])     # Lập
print(s[::-1])   # đảo ngược chuỗi
```

## Các phương thức hay dùng

| Phương thức | Tác dụng | Ví dụ → kết quả |
| --- | --- | --- |
| `upper()` / `lower()` | viết hoa / thường | `"abc".upper()` → `"ABC"` |
| `title()` | viết hoa chữ đầu mỗi từ | `"chí code".title()` → `"Chí Code"` |
| `strip()` | bỏ khoảng trắng 2 đầu | `"  hi ".strip()` → `"hi"` |
| `replace(a, b)` | thay a bằng b | `"mèo".replace("m", "k")` → `"kèo"` |
| `split()` | tách thành danh sách | `"a b c".split()` → `['a','b','c']` |
| `join(ds)` | nối danh sách thành chuỗi | `"-".join(['a','b'])` → `"a-b"` |
| `find(x)` | vị trí xuất hiện đầu tiên | `"hello".find("l")` → `2` |
| `count(x)` | đếm số lần xuất hiện | `"banana".count("a")` → `3` |
| `startswith(x)` | có bắt đầu bằng x không | `"python".startswith("py")` → `True` |

```python run
cau = "  ông bạn chỉ code, còn lại bạn tự làm nhé  "
cau = cau.strip()
print(cau.title())
print(cau.count("bạn"), "lần chữ 'bạn'")
print(cau.replace("code", "CODE"))
tu = cau.split()
print(len(tu), "từ")
```

> [!NOTE]
> Chuỗi **không thể sửa trực tiếp**: `s[0] = "X"` sẽ báo lỗi. Các phương thức như `upper()` đều tạo ra **chuỗi mới**, nên phải gán lại: `s = s.upper()`.

## f-string nâng cao

```python run
gia = 1250000
diem = 8.6666
print(f"Giá: {gia:,}đ")          # thêm dấu phân cách nghìn
print(f"Điểm: {diem:.1f}")       # làm tròn 1 chữ số
print(f"[{'Chí':^10}]")          # căn giữa trong 10 ô
```

## Duyệt từng ký tự và kiểm tra

```python run
mat_khau = "ChiCode2026"
co_so = any(c.isdigit() for c in mat_khau)
co_hoa = any(c.isupper() for c in mat_khau)
print("Đủ mạnh!" if len(mat_khau) >= 8 and co_so and co_hoa else "Mật khẩu yếu")
```

> [!TIP]
> `"code" in "Ông bạn Chí Code".lower()` trả về `True` — cách nhanh nhất để kiểm tra một chuỗi có chứa chữ nào đó không.
