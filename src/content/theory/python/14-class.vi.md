---
title: Class & đối tượng (OOP cơ bản)
summary: Gom dữ liệu và hành động vào một "khuôn" để tạo ra nhiều đối tượng giống nhau.
chapter: Chương 4 · Viết chương trình thật
concept: classes
minutes: 9
---

## Khuôn bánh và chiếc bánh

**Class** là chiếc khuôn bánh. Mỗi **đối tượng** (object) là một chiếc bánh đổ từ khuôn đó: cùng hình dạng nhưng nhân có thể khác nhau.

Ví dụ class `HocSinh`: mỗi học sinh đều có **tên, điểm** (dữ liệu — gọi là *thuộc tính*) và đều biết **giới thiệu, xếp loại** (hành động — gọi là *phương thức*).

```python run
class HocSinh:
    def __init__(self, ten, diem):
        self.ten = ten
        self.diem = diem

    def gioi_thieu(self):
        print(f"Mình là {self.ten}, điểm {self.diem}")

    def xep_loai(self):
        if self.diem >= 8:
            return "Giỏi"
        return "Khá" if self.diem >= 6.5 else "Trung bình"

minh = HocSinh("Minh", 8.5)
hanh = HocSinh("Hạnh", 7)
minh.gioi_thieu()
print(hanh.ten, "→", hanh.xep_loai())
```

## Giải thích

| Thành phần | Ý nghĩa |
| --- | --- |
| `class HocSinh:` | khai báo khuôn, tên viết **HoaChữĐầu** |
| `__init__` | hàm khởi tạo, chạy tự động khi tạo đối tượng mới |
| `self` | "chính đối tượng này" — luôn là tham số đầu tiên |
| `self.ten = ten` | gắn dữ liệu vào đối tượng |
| `HocSinh("Minh", 8.5)` | đổ khuôn ra một chiếc bánh mới |

> [!NOTE]
> `self` giống như chữ "tôi": khi Minh gọi `gioi_thieu()`, `self` là Minh; khi Hạnh gọi, `self` là Hạnh.

## Thay đổi trạng thái đối tượng

```python run
class TaiKhoan:
    def __init__(self, chu, so_du=0):
        self.chu = chu
        self.so_du = so_du

    def nap(self, tien):
        self.so_du += tien

    def rut(self, tien):
        if tien > self.so_du:
            print("Không đủ tiền!")
        else:
            self.so_du -= tien

    def __str__(self):
        return f"{self.chu}: {self.so_du:,}đ"

tk = TaiKhoan("Chí", 100000)
tk.nap(50000)
tk.rut(300000)
tk.rut(20000)
print(tk)
```

`__str__` quyết định đối tượng hiện ra thế nào khi `print()`.

## Kế thừa: khuôn con dùng lại khuôn cha

```python run
class ConVat:
    def __init__(self, ten):
        self.ten = ten

    def keu(self):
        return "..."

    def gioi_thieu(self):
        print(f"{self.ten} kêu: {self.keu()}")

class Meo(ConVat):
    def keu(self):
        return "Meo meo"

class Cho(ConVat):
    def keu(self):
        return "Gâu gâu"

for con in [Meo("Mimi"), Cho("Lu")]:
    con.gioi_thieu()
```

`Meo` và `Cho` **kế thừa** mọi thứ từ `ConVat`, chỉ viết lại phần khác biệt.

> [!TIP]
> Khi nào nên dùng class? Khi bạn có **nhiều thứ cùng loại**, mỗi thứ có dữ liệu riêng và hành động giống nhau: nhân vật game, sản phẩm trong cửa hàng, tài khoản người dùng.
