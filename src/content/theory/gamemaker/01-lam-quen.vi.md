---
title: Làm quen với GameMaker
summary: GameMaker là gì, bốn thứ tạo nên một game — Sprite, Object, Room, Event — và cài đặt miễn phí.
concept: intro
minutes: 6
---

## GameMaker là gì?

**GameMaker** là phần mềm làm game 2D rất nổi tiếng. Nhiều game thật trên Steam và Nintendo Switch như *Undertale*, *Hotline Miami* được làm bằng GameMaker. Bạn có thể dùng **miễn phí** cho mục đích học và làm game không bán.

GameMaker có hai cách lập trình:

- **GML Visual**: kéo thả khối (giống Scratch, hợp khi mới bắt đầu).
- **GML Code**: gõ code — ngôn ngữ **GML** khá giống JavaScript.

Trong các bài này, mình dùng **GML Code** vì ngắn gọn và dễ chép.

## Bốn "nguyên liệu" của mọi game

| Thành phần | Giống như | Ví dụ |
| --- | --- | --- |
| **Sprite** | bức ảnh / bộ ảnh hoạt hình | hình nhân vật, đồng xu |
| **Object** | "diễn viên" biết hành động | `obj_player`, `obj_coin` |
| **Room** | màn chơi, nơi đặt các object | `rm_level1` |
| **Event** | "khi nào thì làm gì" | khi tạo ra, mỗi khung hình, khi va chạm |

> [!NOTE]
> **Sprite** chỉ là hình ảnh, không biết làm gì. **Object** mới là thứ có code. Một object thường *mặc* một sprite.

## Mỗi thứ đặt trên Room là một "instance"

Bạn tạo **một** object `obj_coin`, rồi kéo **20** đồng xu vào room. 20 đồng xu đó là 20 **instance** (bản sao) của cùng một object — chung code nhưng mỗi cái có vị trí riêng.

## Quy tắc đặt tên

Đặt tiền tố để không nhầm: `spr_` cho sprite, `obj_` cho object, `rm_` cho room, `snd_` cho âm thanh.

```gml
// Ví dụ tên chuẩn
spr_player
obj_player
rm_level1
snd_jump
```
