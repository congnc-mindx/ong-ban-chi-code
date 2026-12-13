---
title: Sự kiện Create, Step và Draw
summary: Ba sự kiện quan trọng nhất: chạy một lần khi tạo, chạy mỗi khung hình và vẽ lên màn hình.
concept: events
minutes: 7
---

## Game chạy theo từng khung hình

Game giống phim hoạt hình: mỗi giây vẽ lại màn hình khoảng **60 lần** (60 khung hình — FPS). Mỗi lần vẽ lại, GameMaker chạy code trong các **sự kiện** của từng object.

| Sự kiện | Chạy khi nào | Thường dùng để |
| --- | --- | --- |
| **Create** | **một lần** khi instance được tạo | đặt giá trị ban đầu: máu, tốc độ |
| **Step** | **mỗi khung hình** (60 lần/giây) | di chuyển, kiểm tra phím, va chạm |
| **Draw** | mỗi khung hình, lúc vẽ | vẽ chữ, thanh máu, hình |

## Ví dụ: đồng xu xoay tròn

**Create** của `obj_coin`:

```gml
// Chạy một lần
toc_do_xoay = 3;
```

**Step** của `obj_coin`:

```gml
// Chạy 60 lần mỗi giây
image_angle += toc_do_xoay;
```

`image_angle` là **góc xoay** của hình. Mỗi khung hình cộng thêm 3 độ → đồng xu quay liên tục.

## Biến có sẵn của mọi object

| Biến | Ý nghĩa |
| --- | --- |
| `x`, `y` | vị trí (y tăng là đi **xuống**!) |
| `image_angle` | góc xoay |
| `image_xscale` | lật hoặc phóng to theo chiều ngang (`-1` là lật) |
| `speed`, `direction` | tốc độ và hướng tự di chuyển |
| `visible` | có hiển thị hay không |

> [!WARN]
> Khác với toán học, trong GameMaker **y tăng là đi xuống dưới**. Góc trên cùng bên trái của room là (0, 0).

## Vẽ chữ trong Draw

```gml
draw_self();                       // vẽ sprite của chính mình
draw_text(x, y - 40, "Xin chào!"); // vẽ chữ phía trên đầu
```

> [!TIP]
> Khi đã viết sự kiện **Draw**, nhớ gọi `draw_self();` — nếu không, nhân vật sẽ biến mất vì bạn đã "giành" quyền vẽ.
