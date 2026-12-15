---
title: Làm quen với Qt Designer
summary: Qt Designer là gì, cài PySide6 và mở trình thiết kế giao diện để làm phần mềm có cửa sổ, nút bấm thật.
concept: intro
minutes: 7
---

## Từ chương trình "màn hình đen" đến phần mềm có cửa sổ

Các chương trình Python bạn viết đến giờ đều chạy trong cửa sổ dòng lệnh. Muốn làm **phần mềm thật** như máy tính bỏ túi, trình phát nhạc, phần mềm quản lý điểm... bạn cần **giao diện đồ họa** (GUI): cửa sổ, nút bấm, ô nhập chữ.

**Qt** là bộ công cụ làm giao diện rất nổi tiếng (dùng trong VLC, Telegram Desktop, phần mềm của ô tô...). **Qt Designer** là phần mềm cho phép bạn **kéo thả** để vẽ giao diện, giống như vẽ trong PowerPoint, rồi dùng Python để "thổi hồn" cho nó.

| Phần việc | Làm bằng |
| --- | --- |
| Vẽ giao diện (cửa sổ, nút, ô nhập) | **Qt Designer** — kéo thả, lưu file `.ui` |
| Xử lý khi bấm nút, tính toán | **Python** + thư viện **PySide6** |

> [!NOTE]
> Có hai thư viện Python dùng Qt: **PySide6** (của chính hãng Qt, miễn phí cho mọi mục đích) và **PyQt6**. Cách viết gần như giống hệt nhau. Các bài này dùng **PySide6**.

## Cài đặt

Mở **Terminal** (macOS) hoặc **Command Prompt** (Windows) và gõ:

```sh
pip install pyside6
```

Sau khi cài xong, mở Qt Designer bằng lệnh:

```sh
pyside6-designer
```

> [!TIP]
> Nếu máy báo không tìm thấy lệnh, thử `python -m pip install pyside6`, rồi tìm file `designer` trong thư mục cài đặt PySide6. Trên Windows có thể gõ `pyside6-designer.exe`.

## Các vùng trong Qt Designer

| Vùng | Dùng để |
| --- | --- |
| **Widget Box** (bên trái) | kho các thành phần: nút, nhãn, ô nhập, danh sách… |
| **Khung thiết kế** (giữa) | nơi kéo thả và sắp xếp giao diện |
| **Object Inspector** (trên, phải) | cây các thành phần, nơi đặt **tên** cho từng cái |
| **Property Editor** (dưới, phải) | chỉnh thuộc tính: chữ, cỡ chữ, màu, kích thước |

## Chương trình cửa sổ đầu tiên (chưa cần Designer)

Chạy thử file `chao.py` này trên máy của bạn:

```python
import sys
from PySide6.QtWidgets import QApplication, QLabel

app = QApplication(sys.argv)          # 1. tạo ứng dụng
nhan = QLabel("Xin chào Qt! 👋")       # 2. tạo một nhãn chữ
nhan.resize(300, 100)
nhan.show()                            # 3. hiện cửa sổ
sys.exit(app.exec())                   # 4. chạy vòng lặp sự kiện
```

Mọi phần mềm Qt đều có 4 bước này. Dòng `app.exec()` giữ cửa sổ mở và **chờ người dùng bấm, gõ** — gọi là **vòng lặp sự kiện**.
