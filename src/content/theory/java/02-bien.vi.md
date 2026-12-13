---
title: Biến, kiểu dữ liệu & Scanner
summary: Khai báo biến có kiểu, phân biệt kiểu nguyên thủy với String và nhập dữ liệu bằng Scanner.
concept: variables
minutes: 7
---

## Khai báo biến

Giống C++, Java cần ghi **kiểu** trước tên biến:

```java
int tuoi = 13;
double diem = 9.5;
boolean dangHoc = true;
char xepLoai = 'A';
String ten = "Minh";   // String viết hoa chữ S
```

| Kiểu | Lưu gì | Ví dụ |
| --- | --- | --- |
| `int` | số nguyên | `42` |
| `long` | số nguyên lớn | `9000000000L` |
| `double` | số thực | `3.14` |
| `boolean` | đúng/sai | `true` |
| `char` | 1 ký tự | `'A'` |
| `String` | chuỗi chữ | `"Chí Code"` |

> [!NOTE]
> `int`, `double`, `boolean`, `char` là **kiểu nguyên thủy** (viết thường). `String` là một **class** (viết hoa) nên có sẵn nhiều phương thức như `ten.length()`, `ten.toUpperCase()`.

## var: để Java tự đoán kiểu

Từ Java 10, có thể viết `var` khi kiểu đã rõ ràng:

```java
var soLuong = 3;        // Java hiểu là int
var loiChao = "Hello";  // Java hiểu là String
```

## Nhập dữ liệu với Scanner

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Bạn tên gì? ");
        String ten = sc.nextLine();
        System.out.print("Bạn bao nhiêu tuổi? ");
        int tuoi = sc.nextInt();
        System.out.println("Chào " + ten + ", " + tuoi + " tuổi!");
    }
}
```

| Phương thức | Đọc |
| --- | --- |
| `nextLine()` | cả một dòng chữ |
| `nextInt()` | một số nguyên |
| `nextDouble()` | một số thực |

> [!WARN]
> Giống C++: `7 / 2` ra `3` vì cả hai là số nguyên. Viết `7.0 / 2` để được `3.5`.

## Ghép chuỗi

Dấu `+` vừa cộng số vừa nối chuỗi: `"Điểm: " + 9` thành `"Điểm: 9"`. Muốn định dạng đẹp hơn, dùng `String.format("%.1f", diem)`.
