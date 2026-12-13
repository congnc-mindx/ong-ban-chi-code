---
title: Kế thừa — tận dụng những gì đã có
summary: Lớp con nhận lại thuộc tính và phương thức của lớp cha, chỉ cần viết thêm phần riêng.
concept: inheritance
minutes: 7
---

## Câu hỏi mở đầu

Game có **Chiến binh, Pháp sư, Cung thủ**. Cả ba đều có tên, máu và biết di chuyển. Có cần viết lại đoạn code giống nhau **ba lần** không?

→ Không cần! Dùng **kế thừa**.

```text
            Nhân vật
      (tên, máu, di chuyển)
       /        |        \
 Chiến binh   Pháp sư   Cung thủ
  (đỡ đòn) (dịch chuyển) (tăng tốc)
```

## Lớp cha và lớp con

```python run
class NhanVat:                      # lớp CHA
    def __init__(self, ten):
        self.ten = ten
        self.mau = 100

    def di_chuyen(self):
        print(f"{self.ten} đang di chuyển")


class PhapSu(NhanVat):              # lớp CON: viết tên cha trong ngoặc
    def dich_chuyen(self):
        print(f"{self.ten} dịch chuyển tức thời! ✨")


class ChienBinh(NhanVat):
    def do_don(self):
        print(f"{self.ten} giơ khiên đỡ đòn! 🛡️")


p = PhapSu("Merlin")
p.di_chuyen()       # không viết trong PhapSu, nhưng vẫn dùng được!
p.dich_chuyen()

c = ChienBinh("Arthur")
c.di_chuyen()
c.do_don()
print(c.mau)
```

## Câu hỏi kiểm tra

Trong lớp `PhapSu`, mình **không hề viết** `di_chuyen()`. Vậy tại sao pháp sư vẫn di chuyển được?

→ Vì `PhapSu` đã **kế thừa** phương thức đó từ `NhanVat`.

## Lợi ích

- **Viết một lần, dùng nhiều nơi**: sửa `di_chuyen` ở lớp cha → mọi lớp con tự cập nhật.
- **Dễ mở rộng**: muốn thêm *Sát thủ*, chỉ cần tạo lớp con mới.

> [!NOTE]
> Trong đời thật: con cái thừa hưởng đặc điểm từ bố mẹ (màu mắt, dáng người) nhưng vẫn có tài năng riêng.

> [!TIP]
> **Chốt:** Kế thừa cho phép lớp con **dùng lại** thuộc tính, phương thức của lớp cha và **phát triển thêm** đặc điểm riêng.
