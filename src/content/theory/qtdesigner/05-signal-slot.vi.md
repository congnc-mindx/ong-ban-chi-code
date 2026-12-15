---
title: Signal và Slot — khi bấm nút thì làm gì?
summary: Nối tín hiệu clicked, textChanged với hàm xử lý; đọc chữ từ ô nhập và hiện kết quả.
concept: events
minutes: 8
---

## Signal & Slot là gì?

- **Signal** (tín hiệu): widget "hô lên" khi có chuyện xảy ra — nút được bấm (`clicked`), chữ trong ô thay đổi (`textChanged`).
- **Slot** (khe cắm): **hàm** của bạn, chạy khi nhận tín hiệu.

Nối hai thứ bằng `.connect()`:

```python
self.ui.btnTinh.clicked.connect(self.tinh_tong)
```

Đọc là: *khi nút `btnTinh` được bấm, hãy gọi hàm `tinh_tong`*. Giống `addEventListener("click", ...)` trong JavaScript!

> [!WARN]
> Viết `connect(self.tinh_tong)` — **không có dấu ngoặc** `()`. Có ngoặc nghĩa là gọi hàm ngay lập tức, chứ không phải "đưa hàm để gọi sau".

## Ví dụ: máy tính cộng

Giao diện có `txtA`, `txtB` (Line Edit), `btnCong` (Push Button), `lblKetQua` (Label).

```python
class CuaSoChinh(QMainWindow):
    def __init__(self):
        super().__init__()
        self.ui = Ui_MainWindow()
        self.ui.setupUi(self)
        self.ui.btnCong.clicked.connect(self.cong)

    def cong(self):
        a = float(self.ui.txtA.text())      # đọc chữ trong ô → đổi thành số
        b = float(self.ui.txtB.text())
        self.ui.lblKetQua.setText(f"Kết quả: {a + b}")
```

| Muốn | Viết |
| --- | --- |
| Đọc chữ trong ô nhập | `self.ui.txtA.text()` |
| Ghi chữ vào nhãn | `self.ui.lblKetQua.setText("...")` |
| Xóa ô nhập | `self.ui.txtA.clear()` |
| Lấy mục đang chọn của Combo Box | `self.ui.cboLop.currentText()` |
| Kiểm tra Check Box | `self.ui.chkDongY.isChecked()` |

## Bắt lỗi khi người dùng gõ chữ thay vì số

```python
    def cong(self):
        try:
            a = float(self.ui.txtA.text())
            b = float(self.ui.txtB.text())
        except ValueError:
            self.ui.lblKetQua.setText("⚠️ Hãy nhập số!")
            return
        self.ui.lblKetQua.setText(f"Kết quả: {a + b}")
```

## Một vài tín hiệu hay dùng

| Widget | Signal | Xảy ra khi |
| --- | --- | --- |
| `QPushButton` | `clicked` | bấm nút |
| `QLineEdit` | `textChanged` | gõ từng chữ |
| `QLineEdit` | `returnPressed` | nhấn Enter |
| `QComboBox` | `currentIndexChanged` | đổi lựa chọn |
| `QListWidget` | `itemDoubleClicked` | nháy đúp vào một dòng |

> [!TIP]
> Nối `returnPressed` của ô nhập với cùng hàm của nút để người dùng nhấn **Enter** cũng tính được — trải nghiệm tốt hơn hẳn!
