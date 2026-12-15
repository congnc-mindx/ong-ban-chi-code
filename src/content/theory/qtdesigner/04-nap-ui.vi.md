---
title: Nạp file .ui vào Python
summary: Hai cách đưa giao diện thiết kế vào code — nạp trực tiếp bằng QUiLoader hoặc dịch sang file .py bằng pyside6-uic.
concept: modules
minutes: 7
---

## Cách 1: Dịch file .ui thành code Python (khuyên dùng)

Mở Terminal ở thư mục chứa `giaodien.ui` và chạy:

```sh
pyside6-uic giaodien.ui -o ui_giaodien.py
```

Lệnh này tạo file `ui_giaodien.py` chứa lớp `Ui_MainWindow`. Rồi viết file `main.py`:

```python
import sys
from PySide6.QtWidgets import QApplication, QMainWindow
from ui_giaodien import Ui_MainWindow


class CuaSoChinh(QMainWindow):
    def __init__(self):
        super().__init__()
        self.ui = Ui_MainWindow()
        self.ui.setupUi(self)          # "dựng" giao diện lên cửa sổ

        # Gọi widget bằng objectName đã đặt trong Designer
        self.ui.lblKetQua.setText("Sẵn sàng!")


app = QApplication(sys.argv)
cua_so = CuaSoChinh()
cua_so.show()
sys.exit(app.exec())
```

> [!WARN]
> Mỗi lần sửa giao diện trong Designer, nhớ chạy lại lệnh `pyside6-uic`. **Đừng sửa tay** file `ui_giaodien.py` — lần dịch sau sẽ ghi đè mất.

## Cách 2: Nạp file .ui trực tiếp khi chạy

Không cần bước dịch, tiện khi đang thử nghiệm:

```python
import sys
from PySide6.QtWidgets import QApplication
from PySide6.QtUiTools import QUiLoader
from PySide6.QtCore import QFile

app = QApplication(sys.argv)

file = QFile("giaodien.ui")
file.open(QFile.ReadOnly)
cua_so = QUiLoader().load(file)
file.close()

cua_so.lblKetQua.setText("Nạp trực tiếp!")
cua_so.show()
sys.exit(app.exec())
```

| | Cách 1: `pyside6-uic` | Cách 2: `QUiLoader` |
| --- | --- | --- |
| Gợi ý code trong VS Code | ✅ có | ❌ không |
| Sửa giao diện xong chạy luôn | ❌ phải dịch lại | ✅ |
| Dùng khi | làm dự án thật | thử nhanh |

## Ý tưởng chính: tách giao diện và xử lý

- File `.ui` / `ui_giaodien.py`: **trông như thế nào** — do Designer quản lý.
- File `main.py`: **làm gì khi bấm** — do bạn viết.

Đây chính là tính **đóng gói** và **trừu tượng** trong bài OOP: mỗi phần lo một việc.
