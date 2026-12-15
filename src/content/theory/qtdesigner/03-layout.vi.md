---
title: Layout — sắp xếp tự co giãn
summary: Dùng Vertical, Horizontal, Grid và Form layout để giao diện gọn gàng và tự co giãn khi phóng to cửa sổ.
concept: layout
minutes: 7
---

## Vấn đề khi thả widget "tự do"

Nếu chỉ kéo thả widget vào vị trí bất kỳ, khi người dùng **phóng to cửa sổ**, các widget vẫn đứng yên ở góc, để lại khoảng trống xấu xí. **Layout** giải quyết việc này: widget tự xếp hàng và tự co giãn.

## Bốn loại layout

| Layout | Sắp xếp | Giống trong CSS |
| --- | --- | --- |
| **Vertical** (`QVBoxLayout`) | xếp chồng từ trên xuống | `flex-direction: column` |
| **Horizontal** (`QHBoxLayout`) | xếp hàng ngang | `flex-direction: row` |
| **Grid** (`QGridLayout`) | lưới hàng × cột | `display: grid` |
| **Form** (`QFormLayout`) | hai cột: nhãn bên trái, ô nhập bên phải | form đăng ký |

## Cách dùng trong Qt Designer

1. Chọn (giữ **Ctrl/⌘** để chọn nhiều) các widget muốn xếp chung.
2. Bấm chuột phải → **Lay out** → chọn kiểu layout.
3. Cuối cùng, bấm vào **nền cửa sổ** (chỗ trống) → chuột phải → **Lay out → Lay out Vertically**. Bước này giúp mọi thứ co giãn theo cửa sổ.

> [!WARN]
> Quên bước 3 là lỗi phổ biến nhất! Nếu trong Object Inspector, `centralwidget` có biểu tượng 🚫 màu đỏ, nghĩa là cửa sổ chưa có layout.

## Ví dụ bố cục máy tính cộng

```text
┌──────────────────────────────┐
│ Số thứ nhất:  [ txtA       ] │  ← Form layout
│ Số thứ hai:   [ txtB       ] │
├──────────────────────────────┤
│   [ Cộng ]   [ Trừ ]  [Xóa]  │  ← Horizontal layout
├──────────────────────────────┤
│        Kết quả: lblKetQua    │
└──────────────────────────────┘
      cả cửa sổ: Vertical layout
```

## Khoảng trống co giãn (Spacer)

Kéo **Horizontal Spacer** (biểu tượng lò xo 🌀) vào layout để đẩy các nút sang phải hoặc căn giữa — giống `justify-content` trong CSS.

## Layout bằng code

Đây là cùng ý tưởng nếu viết bằng Python thuần:

```python
from PySide6.QtWidgets import QWidget, QVBoxLayout, QHBoxLayout, QPushButton, QLineEdit

khung = QWidget()
doc = QVBoxLayout(khung)          # xếp dọc
doc.addWidget(QLineEdit())

hang_nut = QHBoxLayout()          # một hàng nút
hang_nut.addWidget(QPushButton("Cộng"))
hang_nut.addWidget(QPushButton("Trừ"))
doc.addLayout(hang_nut)           # đặt hàng nút vào layout dọc
```
