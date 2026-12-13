---
title: Hàm trong C++
summary: Viết hàm có kiểu trả về, truyền tham số và hiểu truyền tham chiếu với dấu &.
concept: functions
minutes: 7
---

## Cấu trúc một hàm

```cpp
kieuTraVe tenHam(kieu thamSo1, kieu thamSo2) {
    // thân hàm
    return ketQua;
}
```

```cpp
#include <iostream>
using namespace std;

int tong(int a, int b) {
    return a + b;
}

bool laSoChan(int n) {
    return n % 2 == 0;
}

int main() {
    cout << tong(2, 3) << endl;      // 5
    cout << laSoChan(7) << endl;     // 0 (false)
    return 0;
}
```

> [!NOTE]
> Hàm phải được viết (hoặc khai báo) **phía trên** chỗ gọi nó, thường là trên `main()`.

## Hàm không trả về: void

```cpp
void chao(string ten) {
    cout << "Chào " << ten << "!" << endl;
}
```

## Truyền giá trị và truyền tham chiếu

Mặc định C++ **sao chép** giá trị vào hàm, sửa bên trong không ảnh hưởng bên ngoài. Thêm dấu `&` để hàm làm việc trực tiếp trên biến gốc:

```cpp
void tangMot(int &x) {
    x++;
}

int main() {
    int diem = 9;
    tangMot(diem);
    cout << diem; // 10
}
```

> [!TIP]
> Hàm `swap(a, b)` có sẵn trong C++ dùng chính kỹ thuật tham chiếu này để đổi chỗ hai biến.

## Ví dụ: kiểm tra số nguyên tố

```cpp
bool laNguyenTo(int n) {
    if (n < 2) return false;
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) return false;
    }
    return true;
}
```

Chỉ cần thử đến căn bậc hai của `n` (`i * i <= n`) là đủ — mẹo tối ưu kinh điển trong các đề thi.
