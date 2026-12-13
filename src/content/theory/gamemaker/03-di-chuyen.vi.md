---
title: Điều khiển nhân vật bằng bàn phím
summary: Dùng keyboard_check để di chuyển 4 hướng, lật hình theo hướng đi và giới hạn trong màn hình.
concept: conditions
minutes: 7
---

## Kiểm tra phím

| Hàm | Đúng khi |
| --- | --- |
| `keyboard_check(vk_right)` | **đang giữ** phím → |
| `keyboard_check_pressed(vk_space)` | **vừa bấm** Space (chỉ 1 khung hình) |
| `keyboard_check(ord("A"))` | đang giữ phím chữ A |

## Di chuyển 4 hướng

**Create** của `obj_player`:

```gml
toc_do = 4;
```

**Step** của `obj_player`:

```gml
if (keyboard_check(vk_right)) x += toc_do;
if (keyboard_check(vk_left))  x -= toc_do;
if (keyboard_check(vk_down))  y += toc_do;
if (keyboard_check(vk_up))    y -= toc_do;
```

## Gọn hơn và lật hình theo hướng đi

```gml
// Phải = 1, trái = -1, không bấm = 0
var ngang = keyboard_check(vk_right) - keyboard_check(vk_left);
var doc   = keyboard_check(vk_down)  - keyboard_check(vk_up);

x += ngang * toc_do;
y += doc * toc_do;

// Quay mặt theo hướng đi
if (ngang != 0) image_xscale = ngang;
```

`keyboard_check` trả về `1` (đang bấm) hoặc `0`. Lấy *phải trừ trái* là ra hướng đi!

> [!NOTE]
> `var` tạo **biến tạm**, chỉ sống trong lần chạy Step này. Biến không có `var` (như `toc_do`) là của object, sống mãi.

## Không cho chạy ra khỏi màn hình

```gml
x = clamp(x, 0, room_width);
y = clamp(y, 0, room_height);
```

`clamp(giá_trị, nhỏ_nhất, lớn_nhất)` "kẹp" giá trị nằm trong khoảng cho phép.

## Thử thách

Giữ **Shift** để chạy nhanh gấp đôi (gợi ý: `keyboard_check(vk_shift)`).
