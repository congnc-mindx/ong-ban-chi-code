---
title: Va chạm — chạm tường, nhặt đồ
summary: Dùng place_meeting để chặn tường và sự kiện Collision để nhặt đồng xu, chạm kẻ địch.
concept: collision
minutes: 8
---

## Hai cách kiểm tra va chạm

1. **Sự kiện Collision**: GameMaker tự gọi khi hai object chạm nhau — hợp với nhặt đồ, trúng đạn.
2. **Hàm `place_meeting`**: tự hỏi "*nếu mình đi tới chỗ kia thì có chạm không?*" — hợp với chặn tường.

## Nhặt đồng xu

Trong `obj_player`, thêm sự kiện **Collision → obj_coin**:

```gml
// other = đồng xu vừa chạm vào
instance_destroy(other);
global.diem += 1;
audio_play_sound(snd_coin, 1, false);
```

`other` là **đối tượng còn lại** trong vụ va chạm.

## Chặn tường

Tạo `obj_wall` (bức tường). Trong **Step** của `obj_player`:

```gml
var ngang = keyboard_check(vk_right) - keyboard_check(vk_left);
var doc   = keyboard_check(vk_down)  - keyboard_check(vk_up);

// Chỉ di chuyển nếu chỗ sắp tới KHÔNG có tường
if (!place_meeting(x + ngang * toc_do, y, obj_wall)) x += ngang * toc_do;
if (!place_meeting(x, y + doc * toc_do, obj_wall))  y += doc * toc_do;
```

> [!TIP]
> Kiểm tra **ngang** và **dọc** riêng nhau giúp nhân vật "trượt" dọc theo tường thay vì đứng khựng lại.

## Chạm kẻ địch

Sự kiện **Collision → obj_enemy** của `obj_player`:

```gml
global.mang -= 1;
x = xstart;   // quay về vị trí ban đầu
y = ystart;

if (global.mang <= 0) {
    room_restart();
}
```

| Hàm | Tác dụng |
| --- | --- |
| `instance_destroy()` | xoá chính mình |
| `instance_destroy(other)` | xoá object còn lại |
| `place_meeting(x, y, obj)` | ở vị trí (x, y) có chạm obj không |
| `room_restart()` | chơi lại màn |
