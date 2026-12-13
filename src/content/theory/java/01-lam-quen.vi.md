---
title: Làm quen Java & chương trình đầu tiên
summary: Java dùng ở đâu, vì sao mọi thứ nằm trong class và cách in ra màn hình.
concept: intro
minutes: 6
---

## Java ở quanh bạn

Ứng dụng Android, hệ thống ngân hàng, website thương mại điện tử lớn, cả game **Minecraft** bản gốc… đều viết bằng Java. Khẩu hiệu nổi tiếng của Java là *"Viết một lần, chạy mọi nơi"*: code Java chạy trên máy ảo **JVM** nên dùng được trên Windows, macOS lẫn Linux.

## Chương trình đầu tiên

```java title="Main.java"
public class Main {
    public static void main(String[] args) {
        System.out.println("Xin chào, mình là Chí Code!");
        System.out.println(2 + 3);
    }
}
```

## Giải thích

| Phần | Ý nghĩa |
| --- | --- |
| `public class Main` | mọi code Java nằm trong một **class**; tên class trùng tên file `Main.java` |
| `public static void main(String[] args)` | điểm bắt đầu của chương trình |
| `System.out.println(...)` | in ra rồi xuống dòng |
| `System.out.print(...)` | in ra nhưng **không** xuống dòng |

> [!WARN]
> Java **phân biệt chữ hoa chữ thường**: `System` khác `system`, `String` khác `string`. Viết sai hoa/thường là lỗi ngay.

## Chạy chương trình

```bash
javac Main.java
java Main
```

> [!TIP]
> Người mới có thể dùng **IntelliJ IDEA Community** (miễn phí) hoặc VS Code kèm gói "Extension Pack for Java". Bấm nút ▶ là chạy, không cần gõ lệnh.

## Chú thích

```java
// Chú thích một dòng
/* Chú thích nhiều dòng */
```
