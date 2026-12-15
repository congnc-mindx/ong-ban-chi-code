---
title: Dự án — Ứng dụng quản lý việc cần làm
summary: Thiết kế giao diện bằng Qt Designer, nối signal & slot, lưu danh sách ra file JSON và đóng gói thành file chạy được.
concept: project
minutes: 12
---

## Giao diện cần vẽ trong Qt Designer

```text
┌────────────────────────────────────────┐
│  📝 Việc cần làm                        │  lblTieuDe
│  [ txtViec .................. ] [Thêm] │  btnThem
│  ┌──────────────────────────────────┐  │
│  │ lstViec                          │  │
│  └──────────────────────────────────┘  │
│  [Xong ✓]   [Xóa]          lblDem      │  btnXong, btnXoa
└────────────────────────────────────────┘
```

Nhớ đặt **objectName** đúng như trên và đặt **layout** cho cửa sổ. Lưu thành `todo.ui`, rồi dịch:

```sh
pyside6-uic todo.ui -o ui_todo.py
```

## main.py

```python
import sys, json, os
from PySide6.QtWidgets import QApplication, QMainWindow, QMessageBox
from ui_todo import Ui_MainWindow

FILE_LUU = "viec.json"


class TodoApp(QMainWindow):
    def __init__(self):
        super().__init__()
        self.ui = Ui_MainWindow()
        self.ui.setupUi(self)

        self.ui.btnThem.clicked.connect(self.them)
        self.ui.txtViec.returnPressed.connect(self.them)
        self.ui.btnXong.clicked.connect(self.danh_dau_xong)
        self.ui.btnXoa.clicked.connect(self.xoa)

        self.tai()

    # ---------- xử lý ----------
    def them(self):
        ten = self.ui.txtViec.text().strip()
        if not ten:
            return
        self.ui.lstViec.addItem(ten)
        self.ui.txtViec.clear()
        self.cap_nhat()

    def danh_dau_xong(self):
        muc = self.ui.lstViec.currentItem()
        if muc and not muc.text().startswith("✓ "):
            muc.setText("✓ " + muc.text())
            self.cap_nhat()

    def xoa(self):
        hang = self.ui.lstViec.currentRow()
        if hang < 0:
            QMessageBox.warning(self, "Chú ý", "Hãy chọn một việc.")
            return
        self.ui.lstViec.takeItem(hang)
        self.cap_nhat()

    # ---------- lưu & đọc file ----------
    def cap_nhat(self):
        viec = [self.ui.lstViec.item(i).text() for i in range(self.ui.lstViec.count())]
        con_lai = sum(1 for v in viec if not v.startswith("✓ "))
        self.ui.lblDem.setText(f"Còn {con_lai} việc")
        with open(FILE_LUU, "w", encoding="utf-8") as f:
            json.dump(viec, f, ensure_ascii=False)

    def tai(self):
        if os.path.exists(FILE_LUU):
            with open(FILE_LUU, encoding="utf-8") as f:
                for v in json.load(f):
                    self.ui.lstViec.addItem(v)
        self.cap_nhat()


app = QApplication(sys.argv)
cua_so = TodoApp()
cua_so.show()
sys.exit(app.exec())
```

## Bạn đã dùng

| Kiến thức | Ở đâu |
| --- | --- |
| Widget + objectName | `txtViec`, `lstViec`, `lblDem`… |
| Layout | cửa sổ tự co giãn |
| Signal & Slot | `clicked`, `returnPressed` |
| Hộp thoại | cảnh báo khi chưa chọn việc |
| Class (OOP) | `TodoApp` kế thừa `QMainWindow` |
| File JSON | lưu danh sách, mở lại vẫn còn |

## Đóng gói thành phần mềm gửi bạn bè

```sh
pip install pyinstaller
pyinstaller --onefile --windowed main.py
```

File chạy được nằm trong thư mục `dist/` — bạn bè mở là dùng, không cần cài Python.

> [!TIP]
> Nâng cấp: thêm `QComboBox` chọn mức ưu tiên, tô màu việc quan trọng bằng `item.setForeground(...)`, hoặc dùng `styleSheet` để làm giao diện tối như website này.
