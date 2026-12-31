### git-co-ban | Git: lưu lại từng bước | 3
Git là nút "lưu game" cho dự án. Làm hỏng thì quay về điểm lưu trước, không cần đặt tên file kiểu ban-cuoi-cung-2.
- Ba khu vực: thư mục làm việc, khu chờ, kho lưu
- `git add` rồi `git commit`
- Commit nhỏ, mỗi commit một ý
? `git add` và `git commit` khác nhau ở điểm nào?
> theory:git/git-la-gi
> theory:git/commit
> https://git-scm.com/learn Trang học Git chính thức

### git-lich-su | Xem lịch sử và so sánh | 2
Lịch sử chỉ có ích khi bạn biết đọc nó: ai đổi gì, khi nào, vì sao.
- `git log --oneline` xem danh sách ngắn gọn
- `git diff` xem thay đổi chưa đưa vào khu chờ
- `git show` xem một commit cụ thể
? Dòng code này được thêm từ commit nào?
> https://git-scm.com/book/en/v2/Git-Basics-Viewing-the-Commit-History Pro Git: Viewing the Commit History

### gitignore | File .gitignore và bí mật | 1
Không phải file nào cũng nên đưa lên. Thư viện cài lại được, còn mật khẩu thì tuyệt đối không.
- Bỏ qua: `node_modules`, `.venv`, file build, `.env`
- File đã commit rồi thì thêm vào `.gitignore` cũng không tự biến mất
- Lỡ đưa khóa bí mật lên thì phải thu hồi và tạo khóa mới ngay
? Kho của bạn có file nào chứa mật khẩu không?
> https://docs.github.com/en/get-started/git-basics/ignoring-files GitHub Docs: Ignoring files

### git-nhanh | Nhánh và gộp nhánh | 3
Nhánh cho bạn thử ý tưởng mới mà không động vào bản đang chạy tốt.
- Tạo và chuyển bằng `git switch -c ten-nhanh`
- Gộp lại bằng `git merge`
- Nhánh sống ngắn vài ngày, gộp xong thì xóa
? Đang làm dở trên nhánh này mà cần sửa gấp ở main thì làm sao?
> theory:git/nhanh
> https://learngitbranching.js.org/ Learn Git Branching, tập Git bằng hình vẽ

### github | Đưa code lên GitHub | 2
GitHub giữ bản sao dự án trên mạng để làm chung, chia sẻ và không lo hỏng máy.
- push đẩy lên, pull kéo về, clone tải cả kho
- Kho công khai và kho riêng tư
- Pull trước khi bắt đầu làm mỗi ngày
? Máy tính hỏng hôm nay thì bạn mất bao nhiêu code?
> theory:git/github
> https://docs.github.com/en/get-started/using-github/hello-world GitHub Docs: Hello World

### quy-trinh-nhom | Quy trình làm việc hằng ngày | 2
Cả nhóm theo cùng một nhịp thì ít giẫm chân nhau. Quy trình đơn giản mà ai cũng theo tốt hơn quy trình hoàn hảo không ai nhớ.
- Kéo bản mới, tạo nhánh, làm, commit, đẩy lên, mở Pull Request
- Không đẩy thẳng lên main
- Đồng bộ với main thường xuyên để tránh lệch xa
? Viết ra sáu bước từ lúc nhận việc đến lúc code vào main.
> theory:git/quy-trinh

### pull-request | Pull Request | 2
Pull Request là lời mời: "mình làm xong phần này, mọi người xem giúp". Mô tả tốt giúp người xem duyệt nhanh.
- Nhỏ, một mục đích
- Ghi rõ làm gì, vì sao, thử thế nào, kèm ảnh nếu đổi giao diện
- Tự đọc lại thay đổi trước khi nhờ người khác
? Người chưa biết gì về việc này đọc mô tả của bạn có hiểu không?
> theory:git/pull-request

### code-review | Review code cho nhau | 3
Review để code tốt lên và để cả nhóm cùng hiểu dự án, không phải để bắt lỗi nhau.
- Góp ý vào code, không vào người
- Phân biệt "phải sửa" và "gợi ý"
- Hỏi khi chưa hiểu, khen khi thấy hay
- Người được góp ý trả lời từng ý, đừng im lặng
? Viết lại câu "đoạn này dở quá" thành một góp ý có ích.
> https://google.github.io/eng-practices/review/ Google: Code Review Guide

### commit-message | Viết commit message | 1
Ba tháng sau, "sửa lỗi" hay "update" chẳng nói lên điều gì. Một dòng rõ ràng tiết kiệm hàng giờ dò lại.
- Bắt đầu bằng loại việc: feat, fix, docs, refactor
- Nói kết quả, không kể quá trình
- Lý do phức tạp thì viết thêm ở phần thân
? Đọc năm commit gần nhất của bạn, có biết từng cái làm gì không?
> theory:git/commit-message
> https://www.conventionalcommits.org/ Conventional Commits

### conflict | Xử lý conflict | 3
Hai người sửa cùng một chỗ thì Git hỏi bạn chọn. Conflict là chuyện bình thường, bình tĩnh đọc là gỡ được.
- Đọc cả hai phía trong các dấu `<<<<<<<`, `=======`, `>>>>>>>`
- Hỏi người viết phần kia nếu chưa chắc
- Gỡ xong phải chạy lại chương trình
- Rối quá thì `git merge --abort` và làm lại
? Tự tạo một conflict trên máy rồi gỡ.
> theory:git/conflict

### github-flow | GitHub Flow | 1
Một nhánh main luôn chạy được, mỗi việc một nhánh ngắn, gộp qua Pull Request. Hợp với nhóm nhỏ và sản phẩm web cập nhật liên tục.
- main lúc nào cũng sẵn sàng phát hành
- Ít nhánh nên dễ nhớ
? Nhóm của bạn phát hành mỗi ngày hay theo đợt?
> https://docs.github.com/en/get-started/using-github/github-flow GitHub Docs: GitHub flow

### git-flow | Git Flow | 2
Có thêm develop, release và hotfix. Hợp với phần mềm phát hành theo phiên bản, ví dụ ứng dụng điện thoại hay game.
- develop gom việc, main chỉ chứa bản đã phát hành
- hotfix sửa gấp từ main, xong phải gộp ngược về develop
- Nhóm nhỏ dùng quy trình này dễ thấy nặng
? Vì sao hotfix quên gộp về develop thì lỗi cũ quay lại?
> theory:git/gitflow

### git-cuu-ho | Cứu hộ khi làm hỏng | 3
Gần như mọi thứ đã commit đều cứu được. Biết vài lệnh cứu hộ thì bạn sẽ mạnh dạn thử hơn.
- `git restore` bỏ thay đổi chưa commit, cẩn thận vì mất luôn
- `git revert` tạo commit đảo ngược, an toàn khi đã đẩy lên
- `git reset` viết lại lịch sử, chỉ dùng cho commit chưa chia sẻ
- `git reflog` tìm lại commit tưởng đã mất
? Commit nhầm lên main và đã push thì dùng revert hay reset?
> theory:git/cuu-ho

### git-stash | Cất tạm với stash | 1
Đang làm dở mà phải chuyển nhánh gấp, stash cất thay đổi vào ngăn kéo để lấy ra sau.
- `git stash` để cất, `git stash pop` để lấy lại
- Đừng để stash quá lâu, dễ quên
? Stash khác gì một commit tạm trên nhánh riêng?
> https://git-scm.com/docs/git-stash Tài liệu git stash

### git-rebase | Rebase | 3
Rebase xếp lại các commit để lịch sử thẳng hàng. Hữu ích nhưng dùng sai chỗ sẽ làm cả nhóm khổ.
- Chỉ rebase nhánh riêng của mình
- Không rebase nhánh người khác đang dùng chung
- Rối thì `git rebase --abort`
? Vì sao rebase nhánh chung lại gây rắc rối cho người khác?
> https://git-scm.com/book/en/v2/Git-Branching-Rebasing Pro Git: Rebasing

### git-phien-ban | Tag và phiên bản | 1
Đánh dấu "đây là bản 1.2.0" để sau này quay lại đúng bản người dùng đang có.
- Đánh số kiểu lớn.nhỏ.vá theo Semantic Versioning
- Dùng GitHub Releases để ghi những gì thay đổi
? Sửa một lỗi nhỏ thì từ 1.2.0 lên số mấy?
> https://semver.org/ Semantic Versioning

### chia-viec | Chia việc bằng Issue và bảng Kanban | 2
Phần lớn dự án nhóm trễ hạn vì không ai biết ai đang làm gì, không phải vì code khó.
- Mỗi việc đủ nhỏ để xong trong một hai ngày
- Mỗi việc có một người chịu trách nhiệm
- Ba cột là đủ: cần làm, đang làm, đã xong
? Nhìn vào bảng, bạn có biết hôm nay ai đang kẹt không?
> https://docs.github.com/en/issues GitHub Docs: Issues
> blog:git-lam-viec-nhom

### readme | Viết README | 2
README là trang bìa của dự án. Người khác quyết định có dùng hay không trong nửa phút đầu.
- Dự án làm gì, cho ai, trông ra sao
- Cách cài và chạy, đã thử lại trên máy sạch
- Hạn chế đã biết và người đóng góp
? Nhờ một bạn làm theo README, bạn đó có chạy được mà không hỏi gì không?
> blog:cach-viet-readme-hay

### ci-cd | Tự động kiểm tra và phát hành | 4
Mỗi lần đẩy code, máy tự chạy test và đưa bản mới lên. Bớt việc tay chân, bớt lỗi do quên.
- CI: tự build và test với mỗi Pull Request
- CD: tự phát hành khi vào main
- Khóa bí mật để trong phần Secrets, không để trong file
? Test hỏng thì Pull Request có bị chặn lại không?
> https://docs.github.com/en/actions/get-started/quickstart GitHub Actions: Quickstart

### deploy-web | Đưa trang lên mạng | 2
Trang chỉ nằm trên máy bạn thì chưa ai xem được. Trang tĩnh có thể đưa lên miễn phí.
- GitHub Pages cho trang tĩnh
- Kiểm tra lại đường dẫn ảnh, chữ hoa chữ thường
- Mở bằng điện thoại để thử thật
? Gửi liên kết cho một người, họ mở được không?
> blog:dua-website-len-github-pages

### git-du-an | Thực hành Git trọn vẹn | 3
Đi hết một vòng: tạo kho, chia nhánh, mở Pull Request, gây conflict rồi gỡ. Làm một lần thật sẽ nhớ hơn đọc mười lần.
- Rủ thêm một bạn để có hai người cùng sửa
- Đổi vai: người viết, người review
? Cả hai bạn đều tự gỡ được conflict chưa?
> theory:git/du-an
