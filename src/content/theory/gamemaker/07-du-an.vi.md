---
title: Dự án — Game bắn phi thuyền
summary: Ghép toàn bộ kiến thức thành game bắn súng không gian có điểm, mạng, kẻ địch và màn Game Over.
concept: project
minutes: 12
---

## Kế hoạch

| Object | Nhiệm vụ |
| --- | --- |
| `obj_ship` | di chuyển trái/phải, bắn đạn |
| `obj_bullet` | bay lên, trúng địch thì cộng điểm |
| `obj_enemy` | rơi xuống, chạm tàu thì mất mạng |
| `obj_game` | lưu điểm, sinh địch, vẽ HUD, xử lý thua |

## obj_game

**Create**

```gml
global.diem = 0;
global.mang = 3;
alarm[0] = 60;
```

**Alarm 0**

```gml
instance_create_layer(irandom_range(32, room_width - 32), -32, "Instances", obj_enemy);
// Càng nhiều điểm, địch ra càng nhanh (nhanh nhất mỗi 20 khung hình)
alarm[0] = max(20, 60 - global.diem * 2);
```

**Draw GUI**

```gml
draw_text(16, 16, "Điểm: " + string(global.diem));
draw_text(16, 40, "Mạng: " + string(global.mang));

if (global.mang <= 0) {
    draw_set_halign(fa_center);
    draw_text(display_get_gui_width() / 2, 200, "GAME OVER - bấm R để chơi lại");
    draw_set_halign(fa_left);
}
```

**Step**

```gml
if (global.mang <= 0 && keyboard_check_pressed(ord("R"))) {
    room_restart();
}
```

## obj_ship

**Step**

```gml
if (global.mang <= 0) exit;   // thua rồi thì không điều khiển nữa

var ngang = keyboard_check(vk_right) - keyboard_check(vk_left);
x = clamp(x + ngang * 6, 16, room_width - 16);

if (keyboard_check_pressed(vk_space)) {
    var dan = instance_create_layer(x, y - 20, "Instances", obj_bullet);
    dan.direction = 90;
    dan.speed = 12;
}
```

**Collision → obj_enemy**

```gml
instance_destroy(other);
global.mang -= 1;
```

## obj_enemy

**Create**

```gml
direction = 270;            // rơi xuống
speed = random_range(2, 4);
```

**Outside Room**

```gml
instance_destroy();
```

## obj_bullet

**Collision → obj_enemy**

```gml
instance_destroy(other);
instance_destroy();
global.diem += 1;
```

**Outside Room**

```gml
instance_destroy();
```

> [!TIP]
> Nhấn **F5** để chạy thử. Game lỗi? Mở cửa sổ **Output** phía dưới — GameMaker ghi rõ lỗi ở object nào, sự kiện nào, dòng nào.

## Nâng cấp

- Thêm **vụ nổ**: tạo `obj_explosion` tại chỗ địch bị bắn, tự xoá khi hết hoạt ảnh (sự kiện *Animation End*).
- Thêm **vật phẩm hồi mạng** rơi ngẫu nhiên.
- Lưu **điểm cao nhất** bằng `ini_write_real`.
