---
title: Biến, kiểu dữ liệu & nhập với cin
summary: Khai báo biến có kiểu rõ ràng, nhập dữ liệu từ bàn phím và tính toán.
concept: variables
minutes: 7
---

## Khai báo biến: kiểu + tên

Khác Python, C++ bắt bạn ghi **kiểu dữ liệu** trước tên biến. Hộp nào đựng đồ nấy:

```cpp
int tuoi = 13;            // số nguyên
double diem = 9.5;        // số thực
char xepLoai = 'A';       // một ký tự (nháy đơn)
bool dangHoc = true;      // đúng / sai
string ten = "Minh";      // chuỗi (cần #include <string>)
```

| Kiểu | Lưu gì | Ví dụ |
| --- | --- | --- |
| `int` | số nguyên | `42` |
| `long long` | số nguyên rất lớn | `9000000000` |
| `double` | số thực | `3.14` |
| `char` | 1 ký tự | `'A'` |
| `bool` | đúng/sai | `true` |
| `string` | chuỗi chữ | `"Chí Code"` |

> [!TIP]
> Bài thi Tin học hay có số rất lớn. Gặp số vượt 2 tỷ thì dùng `long long` thay cho `int` để không bị **tràn số**.

## Nhập dữ liệu với cin

`cin >>` đọc từ bàn phím vào biến (mũi tên chỉ dữ liệu chảy **vào** biến):

```cpp
#include <iostream>
using namespace std;

int main() {
    int a, b;
    cout << "Nhập hai số: ";
    cin >> a >> b;
    cout << "Tổng = " << a + b << endl;
    return 0;
}
```

## Phép toán

| Phép | Ví dụ | Kết quả |
| --- | --- | --- |
| `+ - *` | `3 + 2 * 4` | `11` |
| `/` với 2 số nguyên | `7 / 2` | `3` (bỏ phần lẻ!) |
| `/` có số thực | `7.0 / 2` | `3.5` |
| `%` | `7 % 2` | `1` |

> [!WARN]
> `7 / 2` ra `3` vì cả hai là `int`. Muốn ra `3.5`, ít nhất một số phải là số thực: `7.0 / 2` hoặc `(double)a / b`.

## Hằng số

```cpp
const double PI = 3.14159;
// PI = 3; // ❌ lỗi: không được đổi hằng số
```
