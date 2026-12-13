---
title: Biến toàn cục, điểm số và giao diện
summary: Dùng biến global để lưu điểm và mạng, vẽ chữ HUD lên màn hình bằng sự kiện Draw GUI.
concept: variables
minutes: 7
---

## Ba loại biến trong GameMaker

| Loại | Viết | Sống ở đâu |
| --- | --- | --- |
| Biến tạm | `var a = 1;` | chỉ trong đoạn code đang chạy |
| Biến của object | `mau = 100;` | trong từng instance (mỗi quái có máu riêng) |
| Biến toàn cục | `global.diem = 0;` | dùng chung cho cả game |

Điểm số, mạng sống dùng chung cho cả game nên đặt là **global**.

## Object quản lý game

Tạo `obj_game` (không cần sprite), đặt **một** cái vào room.

**Create**:

```gml
global.diem = 0;
global.mang = 3;
```

**Draw GUI** (vẽ cố định trên màn hình, không trôi theo camera):

```gml
draw_set_color(c_white);
draw_text(16, 16, "Điểm: " + string(global.diem));
draw_text(16, 40, "Mạng: " + string(global.mang));
```

> [!WARN]
> Phải dùng `string()` để đổi số thành chữ trước khi ghép bằng dấu `+`. Viết `"Điểm: " + global.diem` sẽ báo lỗi.

## Vẽ mạng bằng hình trái tim

```gml
for (var i = 0; i < global.mang; i++) {
    draw_sprite(spr_heart, 0, 16 + i * 36, 70);
}
```

Mỗi vòng lặp vẽ một trái tim, cách nhau 36 pixel.

## Thắng khi đủ điểm

**Step** của `obj_game`:

```gml
if (global.diem >= 10) {
    room_goto_next();   // sang màn tiếp theo
}
```
