---
title: Đưa code lên GitHub với push, pull, clone
summary: Kết nối máy bạn với kho chung, phân biệt fetch với pull, và xử lý khi push bị từ chối.
chapter: Chương 1 · Git một mình
concept: remote
minutes: 8
---

## Máy bạn và kho chung

![Hai máy cùng đẩy lên và kéo về từ một kho chung trên GitHub](git/kho-chung.svg "Mỗi máy đều có bản đầy đủ. Mọi người gặp nhau ở kho chung")

Mỗi thành viên có một bản repo **đầy đủ** trên máy. GitHub giữ bản chung. Sửa trên máy xong mà chưa đẩy lên thì cả nhóm chưa thấy gì.

## Lần đầu kết nối

**Bạn đã có dự án trên máy.** Tạo repo trống trên GitHub (không tích thêm README), rồi gõ:

```bash
git remote add origin https://github.com/ten-ban/web-lop.git
git push -u origin main
```

`-u` để Git nhớ cặp nhánh này, lần sau chỉ cần gõ `git push`.

**Dự án đã có trên GitHub.** Tải về bằng một lệnh:

```bash
git clone https://github.com/ten-ban/web-lop.git
```

> [!NOTE]
> GitHub không nhận mật khẩu tài khoản khi push bằng dòng lệnh. Cách dễ nhất cho người mới là đăng nhập bằng **GitHub Desktop**, bằng VS Code, hoặc cài GitHub CLI rồi gõ `gh auth login`.

## Fetch khác pull chỗ nào?

| Lệnh | Việc nó làm | Có đổi file của bạn không |
| --- | --- | --- |
| `git fetch` | tải tin mới về để xem | không |
| `git pull` | `fetch` rồi gộp luôn vào nhánh đang đứng | có |

Ví dụ `git pull origin main` làm hai việc gộp lại:

```bash
git fetch origin main
git merge FETCH_HEAD
```

Muốn xem trước người khác đã làm gì rồi mới gộp, dùng `fetch`:

```bash
git fetch origin
git log --oneline main..origin/main
```

## Khi push bị từ chối

Sớm muộn bạn cũng gặp thông báo này:

```text
 ! [rejected]        main -> main (fetch first)
error: failed to push some refs to '../remote.git'
hint: Updates were rejected because the remote contains work that you do not
hint: have locally.
```

Git đang nói: *"Trên kho chung có commit bạn chưa có. Lấy về trước đã."* Đây là Git **bảo vệ** bài của bạn cùng nhóm.

```bash
git pull --no-rebase
git push
```

> [!NOTE]
> Nếu chỉ gõ `git pull` mà Git báo `Need to specify how to reconcile divergent branches`, nó đang hỏi bạn muốn gộp kiểu nào. `--no-rebase` là kiểu merge thông thường, hợp với người mới. Muốn khỏi bị hỏi lại: `git config --global pull.rebase false`.

> [!WARN]
> Đừng chữa bằng `git push -f`. Chữ `-f` nghĩa là "đè luôn, mặc kệ bên kia có gì", và commit của bạn cùng nhóm có thể biến mất khỏi kho chung.
