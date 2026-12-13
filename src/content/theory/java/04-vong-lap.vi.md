---
title: Vòng lặp, mảng & ArrayList
summary: Lặp với for, for-each, while và lưu danh sách bằng mảng hoặc ArrayList.
concept: loops
minutes: 7
---

## for và while

```java
for (int i = 1; i <= 5; i++) {
    System.out.println("Lần " + i);
}

int n = 1234, dem = 0;
while (n > 0) {
    n /= 10;
    dem++;
}
System.out.println(dem + " chữ số");
```

## Mảng (array)

Kích thước cố định, chỉ số bắt đầu từ **0**:

```java
int[] diem = {7, 9, 6, 8, 10};
System.out.println(diem[0]);        // 7
System.out.println(diem.length);    // 5

int tong = 0;
for (int d : diem) {   // for-each: duyệt từng phần tử
    tong += d;
}
System.out.println("Trung bình: " + (double) tong / diem.length);
```

## ArrayList: danh sách co giãn

```java
import java.util.ArrayList;

ArrayList<String> mon = new ArrayList<>();
mon.add("Toán");
mon.add("Tin học");
mon.add("Anh");
mon.remove("Toán");

for (String m : mon) {
    System.out.println(m);
}
System.out.println("Còn " + mon.size() + " môn");
```

| Việc cần làm | Mảng | ArrayList |
| --- | --- | --- |
| Lấy phần tử | `a[i]` | `list.get(i)` |
| Số phần tử | `a.length` | `list.size()` |
| Thêm phần tử | không được | `list.add(x)` |

> [!NOTE]
> `ArrayList` chỉ chứa **đối tượng**, nên số nguyên phải viết `ArrayList<Integer>` (không phải `int`).

> [!WARN]
> Truy cập `diem[5]` trên mảng 5 phần tử sẽ báo lỗi `ArrayIndexOutOfBoundsException`. Chỉ số hợp lệ là 0 đến `length - 1`.
