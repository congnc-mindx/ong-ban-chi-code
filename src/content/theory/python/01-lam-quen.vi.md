---
title: Làm quen Python & lệnh print
summary: Vì sao Python hợp cho người mới, cách cài đặt và in dòng chữ đầu tiên.
chapter: Chương 1 · Khởi động
concept: intro
minutes: 5
---

## Python là gì?

Python là ngôn ngữ lập trình đọc **gần giống tiếng Anh**, ít ký hiệu rườm rà, nên rất hợp để bắt đầu. Python được dùng để tự động hóa công việc (đổi tên hàng trăm file, xử lý Excel), phân tích dữ liệu và làm **AI**.

## Cài đặt trong 2 phút

1. Vào [python.org/downloads](https://www.python.org/downloads/) tải bản mới nhất.
2. Khi cài trên Windows, **nhớ tích ô "Add Python to PATH"**.
3. Mở Terminal / Command Prompt, gõ `python --version` để kiểm tra.

> [!TIP]
> Chưa muốn cài? Mọi ví dụ Python trên trang này đều có nút **Chạy thử** — bấm là chạy ngay trên trình duyệt. Lần đầu sẽ mất vài giây để tải trình chạy Python.

## Dòng code đầu tiên

```python run title="hello.py"
print("Xin chào, mình là Chí Code!")
print(2 + 3)
print("Năm nay là", 2026)
```

Kết quả:

```text
Xin chào, mình là Chí Code!
5
Năm nay là 2026
```

## Chú thích

Dòng bắt đầu bằng `#` là ghi chú, Python bỏ qua:

```python run
# Đây là ghi chú
print("Dòng này chạy")  # ghi chú cuối dòng
```

## Đọc thông báo lỗi

Gõ sai là chuyện bình thường. Python sẽ báo lỗi kèm **số dòng**:

```python run
print("Thiếu dấu nháy)
```

```text
SyntaxError: unterminated string literal (detected at line 1)
```

> [!NOTE]
> Đọc lỗi từ **dòng cuối lên**: dòng cuối cho biết loại lỗi, các dòng trên chỉ ra lỗi nằm ở đâu.
