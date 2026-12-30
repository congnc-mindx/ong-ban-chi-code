---
title: Cẩm nang cứu hộ khi lỡ tay
summary: Commit nhầm nhánh, muốn bỏ commit, mất code, lộ mật khẩu. Tìm đúng tình huống và làm theo.
chapter: Chương 3 · Cứu hộ & thực chiến
concept: undo
minutes: 10
---

## Trước hết: bình tĩnh

Đã commit thì gần như luôn cứu được. Câu hỏi quan trọng nhất trước khi gõ lệnh sửa chữa là:

> Commit này đã push lên nhánh có người khác dùng chưa?

- **Chưa push**: thoải mái sửa lại lịch sử (`amend`, `reset`, `rebase`).
- **Đã push lên nhánh chung**: không sửa lịch sử, hãy thêm commit mới để đảo ngược (`revert`).

## Tra nhanh

| Tình huống | Lệnh |
| --- | --- |
| Bỏ thay đổi chưa commit của một file | `git restore ten-file` |
| Lỡ `git add` nhầm file | `git restore --staged ten-file` |
| Sai lời nhắn commit cuối, chưa push | `git commit --amend -m "lời nhắn mới"` |
| Bỏ commit cuối, giữ lại code, chưa push | `git reset --soft HEAD~1` |
| Đảo ngược một commit đã push | `git revert ma-commit` |
| Đang dở việc mà phải sang nhánh khác | `git stash`, xong thì `git stash pop` |

> [!WARN]
> `git restore ten-file` và `git reset --hard` xóa thay đổi **chưa commit**, và Git không cứu lại được. Không chắc thì commit tạm hoặc `git stash` trước đã.

## Code nhầm nhánh

**Chưa commit**: chỉ cần tạo nhánh mới, thay đổi đi theo bạn.

```bash
git switch -c feature/dung-nhanh
```

**Đã commit nhầm vào `main`, chưa push**: đánh dấu chỗ này bằng nhánh mới, rồi đưa `main` về như trên kho chung.

```bash
git status                      # phải sạch, không còn gì chưa commit
git branch feature/dung-nhanh   # nhánh mới giữ lại commit
git reset --hard origin/main    # main trở về như kho chung
git switch feature/dung-nhanh   # làm tiếp ở đây
```

## Lỡ gộp thứ hỏng vào main

```bash
git switch main
git pull
git log --oneline
git revert ma-commit
git push
```

`revert` tạo một commit mới làm ngược lại commit kia. Lịch sử còn nguyên, không ai bị ảnh hưởng. Nếu commit đó là **merge commit** thì thêm `-m 1`: `git revert -m 1 ma-commit`. Với PR trên GitHub, bấm nút **Revert** ngay trong PR là nhanh nhất.

## Lỡ reset mất commit

Git ghi nhật ký mọi bước di chuyển của bạn trong `reflog`:

```bash
git reflog
```

```text
30f1b33 HEAD@{0}: reset: moving to origin/main
44b7d90 HEAD@{1}: commit: feat: thêm thư viện ảnh
```

Thấy commit bị mất rồi thì cho nó một cái nhánh:

```bash
git branch cuu-ho 44b7d90
```

> [!NOTE]
> `reflog` chỉ nằm trên máy bạn và commit "mồ côi" sẽ bị dọn sau một thời gian (mặc định khoảng 30 ngày). Phát hiện mất thì cứu ngay.

## Force push và rebase

Hai lệnh này **viết lại lịch sử**. Trên nhánh riêng của mình thì được. Trên nhánh chung như `main` hay `develop` thì không, vì lịch sử trên máy mọi người sẽ lệch nhau.

Khi buộc phải đè lên nhánh **của riêng bạn**, hãy dùng bản an toàn hơn:

```bash
git push --force-with-lease
```

Lệnh này từ chối đè nếu trên kho có commit mà máy bạn chưa biết, còn `-f` thì đè luôn.

## Lỡ đẩy mật khẩu, khóa API lên

1. **Đổi hoặc hủy khóa đó ngay.** Làm trước mọi việc khác, coi như nó đã lộ.
2. Bỏ file khỏi Git: `git rm --cached .env`, thêm vào `.gitignore`, commit và push.
3. Báo người quản lý dự án.
4. Cần xóa hẳn khỏi lịch sử thì làm theo [hướng dẫn của GitHub](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository).

Xóa file rồi commit tiếp là chưa đủ, vì bản cũ vẫn nằm trong lịch sử cho ai cũng xem được.
