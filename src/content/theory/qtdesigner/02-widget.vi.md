---
title: Các widget cơ bản
summary: Nhãn, nút, ô nhập, hộp chọn, danh sách — kéo vào cửa sổ, đặt tên objectName và chỉnh thuộc tính.
concept: widgets
minutes: 7
---

## Widget là gì?

Mỗi thành phần trên giao diện — nút, ô nhập, nhãn chữ — gọi là một **widget**. Trong Qt Designer, bạn kéo widget từ **Widget Box** thả vào cửa sổ.

## Tạo cửa sổ mới

1. Mở Qt Designer → chọn **Main Window** → **Create**.
2. Kéo các widget vào cửa sổ.
3. **File → Save** thành `giaodien.ui`.

## Những widget hay dùng nhất

| Widget | Tên lớp | Dùng để |
| --- | --- | --- |
| Label | `QLabel` | hiện chữ hoặc ảnh |
| Push Button | `QPushButton` | nút bấm |
| Line Edit | `QLineEdit` | ô nhập một dòng (tên, email) |
| Text Edit | `QTextEdit` | ô nhập nhiều dòng |
| Spin Box | `QSpinBox` | chọn số bằng mũi tên lên/xuống |
| Combo Box | `QComboBox` | danh sách thả xuống |
| Check Box | `QCheckBox` | ô tích chọn |
| List Widget | `QListWidget` | danh sách nhiều dòng |

## Quan trọng nhất: đặt tên (objectName)

Qt Designer tự đặt tên kiểu `pushButton_2`, `lineEdit_3` — đọc code sẽ rất rối. Hãy chọn widget, rồi trong **Property Editor** sửa **objectName** thành tên dễ hiểu:

| Widget | Tên nên đặt |
| --- | --- |
| Ô nhập tên | `txtTen` |
| Nút tính | `btnTinh` |
| Nhãn kết quả | `lblKetQua` |

> [!TIP]
> Quy ước đặt tên: 3 chữ đầu cho biết **loại widget** (`btn`, `txt`, `lbl`, `cbo`, `lst`, `chk`), phần sau cho biết **công dụng**. Python sẽ gọi widget đúng bằng tên này.

## Chỉnh thuộc tính

Chọn widget → **Property Editor**:

- `text`: chữ hiển thị trên nút / nhãn.
- `font`: phông và cỡ chữ.
- `placeholderText` (của Line Edit): chữ mờ gợi ý, ví dụ *"Nhập tên của bạn…"*.
- `styleSheet`: tô màu bằng cú pháp giống CSS:

```css
background-color: #0ea5e9;
color: white;
border-radius: 8px;
padding: 6px;
```

Nhấn **Ctrl + R** (macOS: **⌘ + R**) để **xem trước** giao diện mà không cần chạy Python.
