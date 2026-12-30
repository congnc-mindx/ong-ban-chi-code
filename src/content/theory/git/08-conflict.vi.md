---
title: Conflict không đáng sợ như bạn nghĩ
summary: Hai người sửa cùng một dòng thì chuyện gì xảy ra? Đọc các dấu mũi tên và xử lý từng bước.
chapter: Chương 2 · Git theo nhóm
concept: conflict
minutes: 8
---

## Conflict không phải là lỗi

An đổi tiêu đề thành "Lớp 8A - Năm học 2026". Cùng lúc, Bình đổi thành "Lớp 8A - Siêu quậy". Git không đoán được nhóm muốn câu nào, nên nó **dừng lại hỏi**. Thế thôi.

Sửa hai file khác nhau, hoặc hai chỗ cách xa nhau trong một file, thì Git tự gộp được.

## Nó trông như thế nào

Bình đang ở nhánh của mình và lấy `main` mới về:

```bash
git fetch origin
git merge origin/main
```

```text
Auto-merging index.html
CONFLICT (content): Merge conflict in index.html
Automatic merge failed; fix conflicts and then commit the result.
```

Mở `index.html` ra sẽ thấy:

```text
<<<<<<< HEAD
<h1>Lớp 8A - Siêu quậy</h1>
=======
<h1>Lớp 8A - Năm học 2026</h1>
>>>>>>> origin/main
<p>Xin chào!</p>
```

- Từ `<<<<<<< HEAD` đến `=======` là bản **đang có ở nhánh bạn đứng**.
- Từ `=======` đến `>>>>>>> origin/main` là bản **đang gộp vào**.

## Bốn bước xử lý

1. `git status` để xem những file nào đang bị *both modified*.
2. Mở từng file, quyết định giữ bản nào hoặc ghép cả hai. **Xóa hết** các dòng có dấu `<<<<<<<`, `=======`, `>>>>>>>`.
3. Chạy thử trang web. Đừng bỏ bước này.
4. Báo cho Git là đã xong.

Bình hỏi An, hai bạn chọn ghép cả hai ý:

```html
<h1>Lớp 8A - Siêu quậy 2026</h1>
<p>Xin chào!</p>
```

```bash
git add index.html
git commit --no-edit
git push
```

> [!TIP]
> VS Code tô màu hai bản và có sẵn nút **Accept Current**, **Accept Incoming**, **Accept Both**. Nhớ đọc lại kết quả, vì "giữ cả hai" nhiều khi cho ra hai tiêu đề liền nhau.

## Rối quá thì rút lui

```bash
git merge --abort
```

Mọi thứ trở về như trước khi merge. Hít thở, gọi bạn cùng nhóm, rồi làm lại.

## Ba điều người có kinh nghiệm luôn làm

- **Hỏi người viết đoạn kia.** Tự ý xóa phần của người khác cho hết báo đỏ là cách nhanh nhất để mất một tính năng mà không ai hay.
- **Gộp `main` về nhánh mình thường xuyên.** Mười conflict nhỏ trong tuần dễ hơn một conflict khổng lồ ngày nộp bài.
- **Không định dạng lại cả file** khi chỉ sửa một dòng. Git sẽ coi như bạn sửa tất cả các dòng, và ai cũng bị conflict với bạn.
