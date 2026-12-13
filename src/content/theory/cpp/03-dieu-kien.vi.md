---
title: Câu điều kiện if / else & switch
summary: Rẽ nhánh chương trình với if, else if, else và switch.
concept: conditions
minutes: 6
---

## if / else if / else

Điều kiện đặt trong ngoặc tròn `( )`, khối lệnh đặt trong ngoặc nhọn `{ }`:

```cpp
double diem;
cin >> diem;

if (diem >= 8) {
    cout << "Giỏi";
} else if (diem >= 6.5) {
    cout << "Khá";
} else if (diem >= 5) {
    cout << "Trung bình";
} else {
    cout << "Cố gắng thêm nhé";
}
```

## Toán tử so sánh và logic

| Ký hiệu | Nghĩa |
| --- | --- |
| `==`, `!=` | bằng, khác |
| `>`, `<`, `>=`, `<=` | so sánh lớn nhỏ |
| `&&` | và |
| `\|\|` | hoặc |
| `!` | phủ định (không phải) |

```cpp
int nam;
cin >> nam;
if ((nam % 4 == 0 && nam % 100 != 0) || nam % 400 == 0) {
    cout << nam << " là năm nhuận";
}
```

> [!WARN]
> Đừng nhầm `=` (gán) với `==` (so sánh). Viết `if (x = 5)` không báo lỗi nhưng luôn đúng và còn đổi giá trị của x!

## switch: chọn theo từng giá trị

Khi so sánh một biến với nhiều giá trị cụ thể, `switch` gọn hơn chuỗi if:

```cpp
int thu;
cin >> thu;
switch (thu) {
    case 2: cout << "Thứ Hai"; break;
    case 3: cout << "Thứ Ba"; break;
    case 8: cout << "Chủ nhật"; break;
    default: cout << "Ngày khác";
}
```

> [!NOTE]
> Quên `break` thì C++ sẽ chạy "lọt" xuống các `case` bên dưới. Luôn kết thúc mỗi `case` bằng `break`.
