---
title: Quy trình làm nhóm hằng ngày
summary: Bảy bước từ lúc nhận việc đến lúc code được gộp. Làm đúng bảy bước này là nhóm hết giẫm chân nhau.
chapter: Chương 2 · Git theo nhóm
concept: workflow
minutes: 8
---

## Luật số một

> Không ai sửa thẳng trên `main`.

`main` là bản **lúc nào cũng chạy được**. Mọi thay đổi đi qua nhánh riêng, được người khác xem rồi mới gộp vào. Chỉ một luật này thôi đã tránh được phần lớn tai nạn khi làm nhóm.

## Vòng lặp mỗi công việc

![Bảy bước của quy trình làm nhóm hằng ngày](git/vong-lap.svg "Mỗi công việc đi hết một vòng, rồi bắt đầu vòng mới từ main mới nhất")

### 1. Lấy main mới nhất

```bash
git switch main
git pull
```

Bước bị quên nhiều nhất. Tách nhánh từ `main` cũ của tuần trước thì khi gộp dễ đụng nhau.

### 2. Tạo nhánh cho đúng một việc

```bash
git switch -c feature/WEB-12-trang-lien-he
```

### 3. Code và commit từng bước nhỏ

```bash
git status
git diff
git add lien-he.html
git commit -m "feat: thêm form liên hệ"
```

### 4. Cập nhật main vào nhánh của mình

```bash
git fetch origin
git merge origin/main
```

Nếu có đụng độ, bạn xử lý **ngay trên nhánh của mình**, `main` không bị ảnh hưởng. Việc kéo dài nhiều ngày thì làm bước này mỗi ngày một lần.

### 5. Chạy thử rồi đẩy lên

```bash
git push -u origin feature/WEB-12-trang-lien-he
```

### 6. Mở Pull Request

Vào GitHub, bấm **Compare & pull request**, viết mô tả và mời một bạn xem giúp. Bài sau nói kỹ phần này.

### 7. Gộp xong thì dọn

```bash
git switch main
git pull
git branch -d feature/WEB-12-trang-lien-he
```

> [!NOTE]
> Nếu nhóm gộp bằng **Squash and merge**, `git branch -d` có thể báo nhánh *not fully merged*. Lý do là GitHub đã nén các commit thành một commit mới. Kiểm tra PR đã gộp thật rồi thì xóa bằng `git branch -D ten-nhanh`.

## Chia việc để ít đụng nhau

Git không cứu được một cách chia việc tệ. Kinh nghiệm là:

- Chia theo **tính năng** (An làm trang liên hệ, Bình làm thư viện ảnh), không chia kiểu "cả hai cùng sửa `index.html`".
- Việc nào cũng nên xong trong **một đến hai ngày**. Nhánh sống càng lâu, gộp càng đau.
- Định sửa file nhiều người dùng chung thì nhắn nhóm một câu trước.

> [!TIP]
> Cuối buổi, dù việc chưa xong, hãy commit và push lên nhánh của mình. Máy hỏng cũng không mất bài, và bạn cùng nhóm biết bạn đang làm tới đâu.
