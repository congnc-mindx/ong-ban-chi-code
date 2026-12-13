---
title: Dự án tổng kết — Sổ chi tiêu mini
summary: Ghép mọi kiến thức đã học (biến, điều kiện, vòng lặp, hàm, list, dict, file, xử lý lỗi) thành một chương trình hoàn chỉnh.
chapter: Chương 4 · Viết chương trình thật
concept: project
minutes: 10
---

## Mục tiêu

Viết chương trình **ghi chép chi tiêu** chạy trong Terminal:

- Thêm khoản chi (tên, số tiền, nhóm).
- Xem danh sách và tổng tiền.
- Thống kê theo nhóm (ăn uống, đi lại…).
- Lưu ra file để lần sau mở lại vẫn còn.

## Bước 1: Dữ liệu và hàm xử lý

Mỗi khoản chi là một **dict**, cả sổ là một **list**. Chạy thử phần lõi:

```python run
chi_tieu = []

def them(ten, tien, nhom):
    chi_tieu.append({"ten": ten, "tien": tien, "nhom": nhom})

def tong():
    return sum(k["tien"] for k in chi_tieu)

def theo_nhom():
    kq = {}
    for k in chi_tieu:
        kq[k["nhom"]] = kq.get(k["nhom"], 0) + k["tien"]
    return kq

them("Trà sữa", 30000, "Ăn uống")
them("Xăng xe", 50000, "Đi lại")
them("Bánh mì", 20000, "Ăn uống")

for i, k in enumerate(chi_tieu, start=1):
    print(f"{i}. {k['ten']:<10} {k['tien']:>8,}đ  [{k['nhom']}]")
print(f"Tổng: {tong():,}đ")
for nhom, tien in sorted(theo_nhom().items(), key=lambda x: -x[1]):
    print(f"  {nhom}: {tien:,}đ")
```

## Bước 2: Lưu và đọc file JSON

```python run
import json

chi_tieu = [{"ten": "Trà sữa", "tien": 30000, "nhom": "Ăn uống"}]

def luu(file="chi_tieu.json"):
    with open(file, "w", encoding="utf-8") as f:
        json.dump(chi_tieu, f, ensure_ascii=False, indent=2)

def doc(file="chi_tieu.json"):
    try:
        with open(file, encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        return []   # lần đầu chưa có file

luu()
print(doc())
```

## Bước 3: Chương trình hoàn chỉnh

Ghép lại với menu, `input()` và xử lý lỗi. Lưu thành `so_chi_tieu.py` rồi chạy trên máy (hoặc bấm **Chạy thử** — trình duyệt sẽ hỏi bằng hộp thoại):

```python run title="so_chi_tieu.py"
import json

FILE = "chi_tieu.json"

def doc():
    try:
        with open(FILE, encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        return []

def luu(ds):
    with open(FILE, "w", encoding="utf-8") as f:
        json.dump(ds, f, ensure_ascii=False, indent=2)

def nhap_so(cau_hoi):
    while True:
        try:
            so = int(input(cau_hoi))
            if so <= 0:
                raise ValueError
            return so
        except ValueError:
            print("  → Hãy nhập một số dương nhé!")

def xem(ds):
    if not ds:
        print("  Sổ đang trống.")
        return
    for i, k in enumerate(ds, start=1):
        print(f"  {i}. {k['ten']:<12} {k['tien']:>9,}đ  [{k['nhom']}]")
    print(f"  TỔNG: {sum(k['tien'] for k in ds):,}đ")

def thong_ke(ds):
    nhom = {}
    for k in ds:
        nhom[k["nhom"]] = nhom.get(k["nhom"], 0) + k["tien"]
    for ten, tien in sorted(nhom.items(), key=lambda x: -x[1]):
        print(f"  {ten:<10} {tien:>9,}đ")

def main():
    ds = doc()
    while True:
        print("\n=== SỔ CHI TIÊU ===")
        print("1. Thêm khoản chi   2. Xem sổ   3. Thống kê   0. Thoát")
        chon = input("Chọn: ").strip()
        if chon == "1":
            ten = input("Tên khoản chi: ").strip() or "Không tên"
            tien = nhap_so("Số tiền: ")
            nhom = input("Nhóm (Ăn uống, Đi lại...): ").strip().title() or "Khác"
            ds.append({"ten": ten, "tien": tien, "nhom": nhom})
            luu(ds)
            print("  ✔ Đã lưu!")
        elif chon == "2":
            xem(ds)
        elif chon == "3":
            thong_ke(ds)
        elif chon == "0":
            print("Hẹn gặp lại!")
            break
        else:
            print("  Chọn 0, 1, 2 hoặc 3 thôi nhé.")

main()
```

## Kiến thức đã dùng

| Bài | Dùng ở đâu |
| --- | --- |
| Biến, chuỗi, f-string | in bảng thẳng hàng `{:<12}`, `{:,}` |
| Điều kiện, vòng lặp | menu `while True` + `if/elif` |
| Hàm | `doc`, `luu`, `xem`, `thong_ke`, `nhap_so` |
| List, dict | mỗi khoản chi là dict, cả sổ là list |
| Xử lý lỗi | nhập sai số tiền, chưa có file |
| File, module | lưu JSON bằng `import json` |

> [!TIP]
> Thử nâng cấp: thêm chức năng **xóa khoản chi**, lưu **ngày** bằng `datetime`, hoặc viết lại bằng **class** `SoChiTieu`. Làm được là bạn đã vững Python cơ bản rồi đấy!
