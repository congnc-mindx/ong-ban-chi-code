---
title: Đa hình — cùng một lệnh, nhiều cách làm
summary: Các đối tượng khác nhau cùng nhận một lời gọi phương thức nhưng mỗi đối tượng thực hiện theo cách riêng.
concept: polymorphism
minutes: 6
---

## Câu hỏi mở đầu

Khi bạn bấm nút **Tấn công**, mọi nhân vật có làm cùng một việc không?

| Nhân vật | Cùng nhận lệnh `tan_cong()` | Kết quả |
| --- | --- | --- |
| ⚔️ Chiến binh | Tấn công | Vung kiếm |
| 🧙 Pháp sư | Tấn công | Tung cầu lửa |
| 🏹 Cung thủ | Tấn công | Bắn tên |

**Cùng một lệnh**, nhưng **mỗi đối tượng làm theo kiểu của mình** — đó là **đa hình** (*nhiều hình dạng*).

## Code minh họa

```python run
class NhanVat:
    def tan_cong(self):
        print("Đấm một cái...")

class ChienBinh(NhanVat):
    def tan_cong(self):
        print("⚔️ Vung kiếm!")

class PhapSu(NhanVat):
    def tan_cong(self):
        print("🔥 Tung cầu lửa!")

class CungThu(NhanVat):
    def tan_cong(self):
        print("🏹 Bắn tên!")


doi_hinh = [ChienBinh(), PhapSu(), CungThu(), NhanVat()]

for nv in doi_hinh:
    nv.tan_cong()     # cùng một dòng lệnh
```

Lớp con viết lại phương thức cùng tên với lớp cha — gọi là **ghi đè** (override).

## Vì sao hữu ích?

Vòng lặp `for` ở trên **không cần biết** ai là chiến binh, ai là pháp sư. Thêm *Sát thủ* vào đội hình? Không phải sửa vòng lặp một chữ nào!

> [!NOTE]
> Đời thật: cô giáo bảo cả lớp "**vẽ một con vật**". Cùng một yêu cầu, bạn vẽ mèo, bạn vẽ cá, bạn vẽ khủng long.

> [!TIP]
> **Chốt:** Đa hình cho phép các đối tượng khác nhau **phản hồi cùng một lời gọi** theo **những cách khác nhau**.
