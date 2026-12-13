---
title: Câu điều kiện if / else & switch
summary: Rẽ nhánh với if, so sánh chuỗi đúng cách và switch kiểu mới.
concept: conditions
minutes: 6
---

## if / else if / else

```java
double diem = 7.5;

if (diem >= 8) {
    System.out.println("Giỏi");
} else if (diem >= 6.5) {
    System.out.println("Khá");
} else if (diem >= 5) {
    System.out.println("Trung bình");
} else {
    System.out.println("Cố gắng thêm nhé");
}
```

Toán tử giống C++ và JavaScript: `==`, `!=`, `>`, `<`, `>=`, `<=`, `&&` (và), `||` (hoặc), `!` (không).

## So sánh chuỗi: dùng equals

> [!WARN]
> Với `String`, **đừng dùng `==`**. Dấu `==` so sánh "hai biến có trỏ cùng một chỗ trong bộ nhớ không", nên đôi khi hai chuỗi giống hệt vẫn ra `false`.

```java
String matKhau = sc.nextLine();

if (matKhau.equals("chicode")) {
    System.out.println("Đăng nhập thành công");
}

// Không phân biệt hoa thường:
if (matKhau.equalsIgnoreCase("CHICODE")) { /* ... */ }
```

## switch kiểu mới (Java 14+)

Viết bằng mũi tên `->`, không cần `break`, còn trả về giá trị được:

```java
int thu = 3;
String ten = switch (thu) {
    case 2 -> "Thứ Hai";
    case 3 -> "Thứ Ba";
    case 7, 8 -> "Cuối tuần";
    default -> "Ngày khác";
};
System.out.println(ten);
```

> [!TIP]
> Toán tử ba ngôi cho if/else ngắn: `String kq = diem >= 5 ? "Đạt" : "Chưa đạt";`
