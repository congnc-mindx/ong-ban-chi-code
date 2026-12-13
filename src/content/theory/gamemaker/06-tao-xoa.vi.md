---
title: Tạo và xoá instance — bắn đạn, sinh quái
summary: Dùng instance_create_layer để bắn đạn, alarm để sinh kẻ địch theo thời gian và xoá khi ra khỏi màn hình.
concept: functions
minutes: 8
---

## Bắn đạn

Tạo `obj_bullet` với sprite viên đạn.

**Create** của `obj_bullet`:

```gml
speed = 10;   // tự bay với tốc độ 10
```

**Step** của `obj_player` — bấm Space để bắn:

```gml
if (keyboard_check_pressed(vk_space)) {
    var dan = instance_create_layer(x, y, "Instances", obj_bullet);
    dan.direction = 90;   // 90 độ = bay lên trên
    audio_play_sound(snd_shoot, 1, false);
}
```

`instance_create_layer(x, y, lớp, object)` tạo một instance mới và **trả về** nó để ta chỉnh tiếp.

| Góc `direction` | Hướng |
| --- | --- |
| 0 | phải |
| 90 | lên |
| 180 | trái |
| 270 | xuống |

## Xoá đạn khi bay ra ngoài

Sự kiện **Other → Outside Room** của `obj_bullet`:

```gml
instance_destroy();
```

> [!WARN]
> Không xoá thì đạn bay mãi ngoài màn hình, hàng nghìn viên tích tụ làm game **chậm dần**.

## Sinh kẻ địch mỗi giây bằng Alarm

**Alarm** là đồng hồ hẹn giờ, tính bằng **khung hình** (60 khung = 1 giây).

**Create** của `obj_game`:

```gml
alarm[0] = 60;
```

**Alarm 0** của `obj_game`:

```gml
var vi_tri_x = irandom_range(32, room_width - 32);
instance_create_layer(vi_tri_x, -32, "Instances", obj_enemy);
alarm[0] = 60;   // hẹn giờ lại → lặp mãi
```

## Đạn trúng kẻ địch

Sự kiện **Collision → obj_enemy** của `obj_bullet`:

```gml
instance_destroy(other);   // xoá kẻ địch
instance_destroy();        // xoá viên đạn
global.diem += 1;
```
