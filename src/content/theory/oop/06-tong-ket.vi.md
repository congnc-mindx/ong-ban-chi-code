---
title: Tổng kết và minigame đoán tính chất
summary: Bảng tóm tắt 4 tính chất OOP, câu thần chú dễ nhớ và 8 tình huống để tự kiểm tra.
concept: project
minutes: 6
---

## Bảng ghi vở

| Tính chất | Tiếng Anh | Từ khóa | Ví dụ trong game |
| --- | --- | --- | --- |
| 🔒 Đóng gói | Encapsulation | Bảo vệ | Máu chỉ đổi qua hồi máu / bị đánh |
| 🧬 Kế thừa | Inheritance | Tái sử dụng | Pháp sư kế thừa Nhân vật |
| 🎭 Đa hình | Polymorphism | Linh hoạt | Cùng tấn công, mỗi lớp một kiểu |
| 🎮 Trừu tượng | Abstraction | Đơn giản hóa | Nhấn Space là nhảy |

## Câu thần chú

> **Đóng gói để bảo vệ – Kế thừa để tái sử dụng – Đa hình để linh hoạt – Trừu tượng để đơn giản hóa.**

## Ghép cả 4 trong một chương trình

```python run
class NhanVat:                                  # trừu tượng: người dùng chỉ cần gọi hanh_dong()
    def __init__(self, ten):
        self.ten = ten
        self.__mau = 100                        # đóng gói

    def bi_danh(self, n):
        self.__mau = max(0, self.__mau - n)

    def lay_mau(self):
        return self.__mau

    def tan_cong(self):
        return "đấm"

    def hanh_dong(self):
        print(f"{self.ten} {self.tan_cong()} (máu {self.lay_mau()})")


class ChienBinh(NhanVat):                       # kế thừa
    def tan_cong(self):                         # đa hình
        return "vung kiếm ⚔️"


class PhapSu(NhanVat):
    def tan_cong(self):
        return "tung phép 🔥"


doi = [ChienBinh("Arthur"), PhapSu("Merlin")]
doi[1].bi_danh(25)
for nv in doi:
    nv.hanh_dong()
```

## Minigame: giơ ngón tay!

**1** = Đóng gói · **2** = Kế thừa · **3** = Đa hình · **4** = Trừu tượng

| # | Tình huống | Đáp án |
| --- | --- | --- |
| 1 | Chó và mèo đều có ăn, ngủ nhờ lớp *Động vật*. | 2 |
| 2 | Gọi `keu()`: chó "gâu gâu", mèo "meo meo". | 3 |
| 3 | Học sinh không tự sửa được điểm trên hệ thống nhà trường. | 1 |
| 4 | Bấm một nút để chụp ảnh, không cần hiểu camera xử lý thế nào. | 4 |
| 5 | Xe điện và xe xăng cùng *khởi động* nhưng chạy khác nhau. | 3 |
| 6 | Nhân vật chỉ tăng cấp bằng cách tích lũy kinh nghiệm. | 1 |
| 7 | Lớp *Boss* làm từ lớp *Quái vật* và có thêm chiêu đặc biệt. | 2 |
| 8 | Bấm *Lưu game* mà không cần biết dữ liệu ghi xuống ổ cứng ra sao. | 4 |

> [!TIP]
> Muốn đi sâu hơn? Sau khi vững 4 ý trên, hãy tìm hiểu thêm `super()`, `@property` và lớp trừu tượng `ABC` trong Python.
