---
title: Làm quen C++ & chương trình đầu tiên
summary: C++ dùng để làm gì, cấu trúc một chương trình và cách in ra màn hình bằng cout.
concept: intro
minutes: 6
---

## Vì sao học C++?

C++ là ngôn ngữ **chạy rất nhanh**, được dùng cho game engine, phần mềm hệ thống và đặc biệt là **thi Tin học** (học sinh giỏi, Olympic). C++ chặt chẽ hơn Python một chút, nhưng học xong bạn hiểu rất rõ máy tính làm việc thế nào.

## Chương trình đầu tiên

```cpp title="main.cpp"
#include <iostream>
using namespace std;

int main() {
    cout << "Xin chào, mình là Chí Code!" << endl;
    cout << 2 + 3 << endl;
    return 0;
}
```

Kết quả:

```text
Xin chào, mình là Chí Code!
5
```

## Giải thích từng dòng

| Dòng | Ý nghĩa |
| --- | --- |
| `#include <iostream>` | "mượn" thư viện nhập/xuất để dùng `cout`, `cin` |
| `using namespace std;` | viết `cout` thay vì `std::cout` cho gọn |
| `int main() { ... }` | **hàm chính** — chương trình bắt đầu chạy từ đây |
| `cout << ...` | in ra màn hình (mũi tên `<<` chỉ hướng dữ liệu chảy ra) |
| `endl` | xuống dòng |
| `return 0;` | báo chương trình kết thúc thành công |

> [!WARN]
> Mỗi câu lệnh C++ phải kết thúc bằng dấu **chấm phẩy** `;`. Quên dấu này là lỗi phổ biến nhất của người mới.

## Biên dịch và chạy

C++ cần **biên dịch** (dịch code sang ngôn ngữ máy) trước khi chạy:

```bash
g++ main.cpp -o main
./main
```

> [!TIP]
> Người mới nên dùng **Code::Blocks** hoặc **Dev-C++** (có sẵn trình biên dịch, bấm F9 là chạy), hoặc trang online như onlinegdb.com.

## Chú thích

```cpp
// Chú thích một dòng
/* Chú thích
   nhiều dòng */
```
