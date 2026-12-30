---
title: Git là gì và vì sao ai code cũng dùng?
summary: Hết cảnh "bai-cuoi-cung-that-su.zip". Hiểu Git, GitHub, repo, commit và cài đặt trong 5 phút.
chapter: Chương 1 · Git một mình
concept: intro
minutes: 7
---

## Bạn có thư mục như thế này không?

```text
web-lop.zip
web-lop-moi.zip
web-lop-moi-sua-2.zip
web-lop-cuoi-cung.zip
web-lop-cuoi-cung-THAT-SU.zip
```

Ba tuần sau, trang web hỏng. Bản nào còn chạy được? Ai đã sửa gì, và sửa để làm gì? Không ai nhớ.

**Git** sinh ra để trả lời đúng những câu hỏi đó. Nó là **hệ thống quản lý phiên bản**: mỗi lần bạn bấm "lưu mốc", Git ghi lại toàn bộ dự án lúc ấy, kèm người sửa, thời gian và lý do. Giống như **điểm lưu trong game**: đánh trùm thua thì quay lại điểm lưu gần nhất.

## Git và GitHub là hai thứ khác nhau

Người mới hay nhầm chỗ này nhất.

| | Git | GitHub |
| --- | --- | --- |
| Là gì | phần mềm chạy trên máy bạn | trang web chứa các dự án Git |
| Cần mạng không | không | có |
| Ví như | máy ảnh chụp từng mốc của dự án | album chung để cả nhóm cùng xem |
| Tương tự | | GitLab, Bitbucket, Azure DevOps |

Bạn dùng Git một mình trên máy vẫn được. Khi làm nhóm mới cần một nơi chung như GitHub.

## 5 từ phải thuộc

- **Repository (repo)**: thư mục dự án được Git theo dõi.
- **Commit**: một mốc lưu, có mã riêng và lời nhắn.
- **Branch (nhánh)**: một đường phát triển riêng, sửa ở đây không ảnh hưởng chỗ khác.
- **Remote**: bản repo đặt trên mạng, thường có tên là `origin`.
- **Merge**: gộp thay đổi của nhánh này vào nhánh kia.

## Cài đặt

1. **Windows**: tải ở [git-scm.com](https://git-scm.com), bấm Next đến hết, sau đó mở **Git Bash**.
2. **macOS**: mở Terminal, gõ `git --version`. Nếu chưa có, máy sẽ tự hỏi cài.
3. **Linux (Ubuntu)**: `sudo apt install git`.

Cài xong, giới thiệu bản thân với Git. Chỉ cần làm một lần cho mỗi máy:

```bash
git config --global user.name "Tên của bạn"
git config --global user.email "email-cua-ban@example.com"
git config --global init.defaultBranch main
```

> [!NOTE]
> Dòng cuối đặt tên nhánh chính là `main`. Tài liệu cũ hay gọi là `master`. Hai tên này cùng một vai trò, chỉ khác chữ.

> [!WARN]
> Tên và email này nằm trong mọi commit, ai xem repo công khai cũng thấy. Nếu không muốn lộ email, bật **Keep my email addresses private** trong Settings → Emails của GitHub rồi dùng địa chỉ dạng `...@users.noreply.github.com` mà GitHub cấp.

## Tự kiểm tra

- Mất mạng thì có commit được không? *Được, vì commit nằm trên máy bạn.*
- Xóa repo trên GitHub thì bản trên máy có mất không? *Không, máy bạn vẫn giữ đủ lịch sử.*
