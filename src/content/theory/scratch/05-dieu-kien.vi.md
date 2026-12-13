---
title: Điều kiện và cảm biến
summary: Dùng nếu... thì để nhân vật phản ứng khi chạm vật, chạm màu hoặc khi bấm phím.
concept: conditions
minutes: 7
---

## Nếu... thì

Trò chơi nào cũng cần **ra quyết định**: *nếu* chạm quái vật *thì* mất mạng. Khối **nếu < > thì** chỉ chạy các khối bên trong khi điều kiện **đúng**.

Điều kiện là khối **lục giác** (hình có 6 cạnh), thường lấy từ nhóm **Cảm biến**.

```scratch title="Chạm vào cá mập là thua"
event: khi bấm vào 🏁
control: lặp lại mãi
  motion: đi tới [con trỏ chuột]
  control: nếu <đang chạm [Cá mập]?> thì
    looks: nói [Ối! Thua rồi!] trong (1) giây
    control: dừng [tất cả]
  end
end
```

> [!WARN]
> Điều kiện phải nằm **trong vòng lặp mãi** để Scratch kiểm tra liên tục. Nếu chỉ kiểm tra một lần lúc bấm cờ thì hầu như không bao giờ đúng!

## Nếu... thì... nếu không thì

```scratch title="Đèn giao thông"
event: khi bấm phím [phím trắng]
control: nếu <(trang phục [số]) = (1)> thì
  looks: nói [Đèn đỏ: dừng lại!]
control: nếu không thì
  looks: nói [Đèn xanh: đi thôi!]
end
```

## Các cảm biến hay dùng

| Khối cảm biến | Đúng khi |
| --- | --- |
| *đang chạm [nhân vật]?* | chạm vào nhân vật khác |
| *đang chạm màu [ ]?* | chạm vào một màu (ví dụ tường đỏ) |
| *phím [space] được bấm?* | đang giữ phím |
| *chuột được nhấn?* | đang nhấn chuột |

> [!TIP]
> Mẹo làm mê cung: vẽ tường cùng **một màu**, rồi dùng *đang chạm màu* để chặn nhân vật đi xuyên tường.
