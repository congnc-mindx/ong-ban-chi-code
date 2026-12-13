---
title: Vòng lặp for, while & mảng
summary: Lặp với for và while, lưu nhiều giá trị trong mảng và vector.
concept: loops
minutes: 7
---

## Vòng lặp for

```cpp
for (int i = 1; i <= 5; i++) {
    cout << "Lần " << i << endl;
}
```

Ba phần: **khởi tạo** `int i = 1` → **điều kiện** `i <= 5` → **bước nhảy** `i++`.

## Tính tổng 1 đến n

```cpp
int n;
cin >> n;
long long tong = 0;
for (int i = 1; i <= n; i++) {
    tong += i;
}
cout << tong;
```

## while và do-while

```cpp
int n = 1234, demChuSo = 0;
while (n > 0) {
    n /= 10;
    demChuSo++;
}
cout << demChuSo; // 4
```

`do { ... } while (dieuKien);` chạy **ít nhất một lần** rồi mới kiểm tra điều kiện — hợp với menu hỏi người dùng.

## Mảng và vector

Mảng lưu nhiều giá trị cùng kiểu, đánh số từ **0**:

```cpp
int diem[5] = {7, 9, 6, 8, 10};
cout << diem[0]; // 7
```

`vector` là "mảng co giãn", thêm bớt phần tử thoải mái — dân thi Tin dùng rất nhiều:

```cpp
#include <vector>

vector<int> ds = {4, 8, 15};
ds.push_back(16);              // thêm vào cuối
for (int x : ds) {             // duyệt từng phần tử
    cout << x << " ";
}
cout << "\nCó " << ds.size() << " phần tử";
```

> [!WARN]
> Truy cập `diem[5]` khi mảng chỉ có 5 phần tử (chỉ số 0→4) là **vượt mảng**. C++ không báo lỗi rõ ràng mà cho kết quả rác hoặc làm chương trình dừng đột ngột.

## break và continue

- `break`: thoát vòng lặp.
- `continue`: bỏ qua phần còn lại của lượt hiện tại.
