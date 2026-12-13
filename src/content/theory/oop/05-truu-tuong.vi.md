---
title: Trừu tượng — ẩn đi sự phức tạp
summary: Người dùng chỉ cần biết dùng chức năng gì, còn chi tiết xử lý phức tạp được giấu bên trong.
concept: abstraction
minutes: 6
---

## Câu hỏi mở đầu

Để nhân vật **nhảy**, bạn làm gì? → Nhấn phím **Space**.

Bạn có phải tự tính trọng lực, vận tốc, độ cao, thời gian tiếp đất không? → **Không!**

| Người chơi thấy | Chương trình làm bên trong |
| --- | --- |
| Nhấn Space để nhảy | Kiểm tra đang đứng trên đất |
| | Tính vận tốc bật lên |
| | Áp dụng trọng lực |
| | Chạy hoạt ảnh nhảy |
| | Kiểm tra va chạm khi rơi |

## Code minh họa

```python run
class NguoiChoi:
    def __init__(self):
        self.tren_mat_dat = True

    # ----- Phần "bên trong", người dùng không cần biết -----
    def _kiem_tra_mat_dat(self):
        return self.tren_mat_dat

    def _tinh_van_toc(self):
        print("  ...tính vận tốc bật lên")

    def _ap_dung_trong_luc(self):
        print("  ...kéo xuống bằng trọng lực")

    def _chay_hoat_anh(self):
        print("  ...phát hoạt ảnh nhảy")

    # ----- Phần người dùng thấy: chỉ MỘT lệnh -----
    def nhay(self):
        if self._kiem_tra_mat_dat():
            print("Nhảy!")
            self._tinh_van_toc()
            self._ap_dung_trong_luc()
            self._chay_hoat_anh()


p = NguoiChoi()
p.nhay()      # chỉ cần biết dòng này
```

Dấu `_` ở đầu tên là quy ước của Python: "*đây là đồ dùng nội bộ, bên ngoài đừng gọi*".

## Phân biệt với Đóng gói

Hai tính chất này dễ nhầm nhất:

| Đóng gói 🔒 | Trừu tượng 🎮 |
| --- | --- |
| Kiểm soát quyền **thay đổi dữ liệu** | **Giấu chi tiết** xử lý phức tạp |
| "Tôi được phép sửa những gì?" | "Tôi cần biết gì để sử dụng?" |
| Không được tự sửa số dư ATM | Chỉ cần biết bấm nút để rút tiền |

> [!NOTE]
> Đời thật: bạn bấm điều khiển TV để chuyển kênh mà không cần biết mạch điện bên trong hoạt động ra sao.

> [!TIP]
> **Chốt:** Trừu tượng = tập trung vào **chức năng cần thiết**, ẩn đi **chi tiết phức tạp** bên trong.
