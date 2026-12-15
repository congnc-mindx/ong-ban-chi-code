---
title: Hộp thoại và danh sách
summary: Hiện thông báo bằng QMessageBox, hỏi xác nhận, mở file bằng QFileDialog và quản lý QListWidget.
concept: dialogs
minutes: 7
---

## Hộp thông báo QMessageBox

```python
from PySide6.QtWidgets import QMessageBox

QMessageBox.information(self, "Thành công", "Đã lưu điểm của bạn!")
QMessageBox.warning(self, "Chú ý", "Bạn chưa nhập tên.")
QMessageBox.critical(self, "Lỗi", "Không mở được file.")
```

## Hỏi Có / Không

```python
tra_loi = QMessageBox.question(self, "Xác nhận", "Xóa toàn bộ danh sách?")
if tra_loi == QMessageBox.Yes:
    self.ui.lstViec.clear()
```

## Chọn file với QFileDialog

```python
from PySide6.QtWidgets import QFileDialog

duong_dan, _ = QFileDialog.getOpenFileName(self, "Chọn ảnh", "", "Ảnh (*.png *.jpg)")
if duong_dan:
    self.ui.lblDuongDan.setText(duong_dan)
```

`getOpenFileName` trả về **2 giá trị**; ta chỉ cần cái đầu nên dùng `_` cho cái thứ hai.

## Làm việc với QListWidget

| Muốn | Viết |
| --- | --- |
| Thêm một dòng | `self.ui.lstViec.addItem("Học Qt")` |
| Lấy dòng đang chọn | `self.ui.lstViec.currentItem()` |
| Xóa dòng đang chọn | `self.ui.lstViec.takeItem(self.ui.lstViec.currentRow())` |
| Số dòng | `self.ui.lstViec.count()` |
| Xóa hết | `self.ui.lstViec.clear()` |

```python
    def xoa_viec(self):
        hang = self.ui.lstViec.currentRow()
        if hang < 0:
            QMessageBox.warning(self, "Chú ý", "Hãy chọn một việc để xóa.")
            return
        self.ui.lstViec.takeItem(hang)
```

> [!NOTE]
> `currentRow()` trả về `-1` khi chưa chọn dòng nào. Luôn kiểm tra trước khi xóa để chương trình không bị lỗi.
