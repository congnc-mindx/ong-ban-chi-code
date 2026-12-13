---
title: Đóng gói — bảo vệ dữ liệu
summary: Gom dữ liệu với phương thức liên quan và chỉ cho phép thay đổi dữ liệu qua những "cửa" được kiểm soát.
concept: encapsulation
minutes: 7
---

## Câu hỏi mở đầu

Nếu người chơi có thể tự sửa máu nhân vật từ **100** thành **999999** thì sao?

→ Game mất cân bằng, ai cũng gian lận được. Vì vậy, **cách thay đổi máu phải được kiểm soát**.

| Hành động | Cho phép? |
| --- | --- |
| Tự gõ máu = 999999 | ❌ |
| Uống bình hồi máu | ✅ |
| Bị quái vật đánh | ✅ |
| Hồi máu vượt quá tối đa | ❌ |

## Code không đóng gói — dễ bị phá

```python run
class NguoiChoi:
    def __init__(self):
        self.mau = 100

p = NguoiChoi()
p.mau = 999999      # sửa thẳng, không ai ngăn được!
print(p.mau)
```

## Code có đóng gói

Đặt hai dấu gạch dưới `__` trước tên để biến thuộc tính thành **"riêng tư"**, rồi chỉ cho sửa qua phương thức:

```python run
class NguoiChoi:
    MAU_TOI_DA = 100

    def __init__(self):
        self.__mau = 100

    def hoi_mau(self, luong):
        if luong > 0:
            self.__mau = min(self.MAU_TOI_DA, self.__mau + luong)

    def bi_danh(self, sat_thuong):
        if sat_thuong > 0:
            self.__mau = max(0, self.__mau - sat_thuong)

    def lay_mau(self):
        return self.__mau


p = NguoiChoi()
p.bi_danh(30)
p.hoi_mau(500)            # muốn hồi 500 cũng chỉ lên tối đa 100
print("Máu:", p.lay_mau())
```

Mọi thay đổi máu đều phải đi qua `hoi_mau` hoặc `bi_danh` — nơi đã có **luật kiểm tra**.

## Liên hệ đời thật

Máy **ATM** cho bạn rút tiền qua các nút có sẵn. Bạn **không thể** mở máy ra sửa số dư tài khoản. Ngân hàng đã "đóng gói" số dư lại.

> [!TIP]
> **Chốt:** Đóng gói = gom dữ liệu và phương thức liên quan vào cùng một lớp, đồng thời **kiểm soát** cách dữ liệu được đọc và thay đổi.
