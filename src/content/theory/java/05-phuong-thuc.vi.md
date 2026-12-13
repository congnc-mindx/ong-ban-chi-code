---
title: Phương thức (method) & bước đầu với class
summary: Viết phương thức static, truyền tham số, trả về giá trị và tạo class đầu tiên.
concept: functions
minutes: 8
---

## Phương thức static

Trong Java, hàm được gọi là **phương thức** (method) và luôn nằm trong một class:

```java
public class Main {
    static int tong(int a, int b) {
        return a + b;
    }

    static boolean laNamNhuan(int nam) {
        return (nam % 400 == 0) || (nam % 4 == 0 && nam % 100 != 0);
    }

    public static void main(String[] args) {
        System.out.println(tong(2, 3));          // 5
        System.out.println(laNamNhuan(2024));    // true
    }
}
```

Cấu trúc: `static kieuTraVe tenPhuongThuc(kieu thamSo) { ... }`. Không trả gì thì dùng `void`.

## Nạp chồng (overloading)

Cùng tên nhưng khác tham số, Java tự chọn bản phù hợp:

```java
static int tong(int a, int b) { return a + b; }
static double tong(double a, double b) { return a + b; }
static int tong(int a, int b, int c) { return a + b + c; }
```

## Class đầu tiên: khuôn bánh

**Class** giống chiếc khuôn bánh, mỗi **đối tượng** (object) là một chiếc bánh làm từ khuôn đó:

```java
class HocSinh {
    String ten;
    double diem;

    HocSinh(String ten, double diem) {   // hàm khởi tạo
        this.ten = ten;
        this.diem = diem;
    }

    String xepLoai() {
        return diem >= 8 ? "Giỏi" : diem >= 6.5 ? "Khá" : "Trung bình";
    }
}

public class Main {
    public static void main(String[] args) {
        HocSinh minh = new HocSinh("Minh", 8.5);
        HocSinh hanh = new HocSinh("Hạnh", 7.0);
        System.out.println(minh.ten + ": " + minh.xepLoai());
        System.out.println(hanh.ten + ": " + hanh.xepLoai());
    }
}
```

> [!TIP]
> Đây là cánh cửa vào **lập trình hướng đối tượng (OOP)** — sức mạnh lớn nhất của Java. Bốn ý chính cần học tiếp: đóng gói, kế thừa, đa hình, trừu tượng.

> [!NOTE]
> Quy ước đặt tên Java: class viết **HoaMoiChu** (`HocSinh`), biến và phương thức viết **camelCase** (`xepLoai`, `diemTrungBinh`).
