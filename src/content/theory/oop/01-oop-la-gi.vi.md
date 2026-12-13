---
title: Lập trình hướng đối tượng là gì?
summary: Hiểu class là bản thiết kế, object là sản phẩm, thuộc tính là đặc điểm và phương thức là hành động — qua ví dụ game nhập vai.
concept: intro
minutes: 7
---

## Thử nghĩ như một nhà làm game

Nếu cả lớp cùng làm một **game nhập vai**, trong game sẽ có những gì? Nhân vật, quái vật, vật phẩm, thú cưng, NPC bán hàng...

Mỗi thứ đó đều có:

- **Đặc điểm** — tên, máu, cấp độ → gọi là **thuộc tính** (attribute).
- **Hành động** — di chuyển, tấn công, hồi máu → gọi là **phương thức** (method).

Lập trình hướng đối tượng (**OOP** — *Object-Oriented Programming*) là cách **tổ chức chương trình thành các đối tượng**, mỗi đối tượng tự giữ đặc điểm và hành động của riêng nó.

| 🧙 Pháp sư | |
| --- | --- |
| Thuộc tính | tên, máu, năng lượng, cấp độ |
| Phương thức | di chuyển, tung phép, hồi máu |

## Class và Object

- **Class (lớp)** = **bản thiết kế**. Giống bản vẽ của một chiếc xe.
- **Object (đối tượng)** = **sản phẩm thật** làm theo bản thiết kế. Từ một bản vẽ, nhà máy làm ra hàng nghìn chiếc xe, mỗi chiếc một màu.

```python run
class NhanVat:
    def __init__(self, ten, mau):
        self.ten = ten      # thuộc tính
        self.mau = mau

    def chao(self):         # phương thức
        print(f"Ta là {self.ten}, máu {self.mau}")

# Từ MỘT class tạo ra NHIỀU object
a = NhanVat("Hiệp sĩ", 120)
b = NhanVat("Pháp sư", 80)

a.chao()
b.chao()
```

- `__init__` chạy **tự động** khi tạo object — dùng để gán thuộc tính ban đầu.
- `self` nghĩa là "**chính mình**" — object đang được nói tới.

> [!NOTE]
> Bạn đã dùng object từ lâu mà không biết! Trong Python, chuỗi `"abc"` là một object, nên mới gọi được `"abc".upper()`.

## Bốn tính chất của OOP

Để dùng OOP hiệu quả, có 4 ý tưởng quan trọng — mỗi bài tiếp theo học một ý:

| Tính chất | Nhớ bằng một từ |
| --- | --- |
| 🔒 Đóng gói | **Bảo vệ** |
| 🧬 Kế thừa | **Tái sử dụng** |
| 🎭 Đa hình | **Linh hoạt** |
| 🎮 Trừu tượng | **Đơn giản hóa** |
