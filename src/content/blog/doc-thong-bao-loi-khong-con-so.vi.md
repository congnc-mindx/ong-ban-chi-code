---
title: Đọc thông báo lỗi không còn sợ — 3 bước "dịch" lỗi
description: Màn hình đỏ lòm toàn chữ tiếng Anh? Đây là cách đọc lỗi Python và JavaScript mà dân code lâu năm vẫn làm mỗi ngày.
date: 2026-12-10
tags: [Mẹo học, Sửa lỗi]
cover: rose
---

Người mới thấy lỗi thường nghĩ "mình dốt quá". Thật ra lập trình viên giỏi **gặp lỗi nhiều hơn** bạn, chỉ là họ đọc lỗi nhanh hơn. Hôm nay mình chỉ bạn 3 bước để làm được điều đó.

## Bước 1: Tìm tên lỗi

Tên lỗi thường nằm ở **dòng cuối cùng**, dạng `TenLoi: mô tả`:

```text
Traceback (most recent call last):
  File "main.py", line 3, in <module>
    print(tuoi + 1)
TypeError: can only concatenate str (not "int") to str
```

Tên lỗi là `TypeError` — lỗi **sai kiểu dữ liệu**.

## Bước 2: Tìm số dòng

Dòng `line 3` cho biết lỗi nằm ở dòng số 3. Mở đúng dòng đó ra xem. Ở ví dụ trên, `tuoi` là chuỗi (lấy từ `input()`), không cộng với số được.

> [!TIP]
> Đôi khi lỗi thật nằm ở **dòng ngay phía trên** dòng được báo, nhất là khi quên đóng ngoặc hoặc quên dấu nháy.

## Bước 3: Đối chiếu bảng lỗi hay gặp

| Lỗi | Nghĩa là | Thường do |
| --- | --- | --- |
| `SyntaxError` | sai cú pháp | thiếu `:`, `)`, dấu nháy |
| `IndentationError` | thụt lề sai (Python) | trộn Tab và dấu cách |
| `NameError` / `ReferenceError` | dùng tên chưa tồn tại | gõ sai tên biến, quên tạo biến |
| `TypeError` | sai kiểu dữ liệu | cộng chuỗi với số, gọi thứ không phải hàm |
| `IndexError` | vượt quá danh sách | lấy phần tử thứ 5 của danh sách 5 phần tử |
| `ZeroDivisionError` | chia cho 0 | quên kiểm tra mẫu số |

## Thử ngay trong JavaScript

Bấm **Chạy thử**, đọc lỗi trong Console, rồi bấm **Sửa code** để chữa:

```js run
const ten = "Chí Code";
console.log("Xin chào " + tn);
```

> [!NOTE]
> Gợi ý: `ReferenceError: tn is not defined` nghĩa là JS không tìm thấy biến `tn`. Bạn gõ thiếu chữ gì?

## Khi vẫn bí

1. Copy **nguyên văn** dòng lỗi cuối, dán lên Google.
2. Hỏi AI (ChatGPT, Claude): dán cả code và lỗi, hỏi *"giải thích lỗi này cho người mới"*.
3. Thêm lệnh in (`print`, `console.log`) trước dòng lỗi để xem biến đang chứa gì.

Lỗi không phải kẻ thù. Nó là ông bạn khó tính nhưng luôn nói thật!
