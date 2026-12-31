### terminal | Dòng lệnh | 3
Máy chủ thường không có màn hình để bấm chuột. Quen dòng lệnh sớm thì phần sau nhẹ nhàng hơn nhiều.
- cd, ls, mkdir, cp, mv, xem nội dung file
- Đọc kỹ trước khi chạy lệnh xóa, dòng lệnh không có thùng rác
- Phím Tab để gõ nhanh, mũi tên lên để gọi lại lệnh cũ
? Tạo thư mục, tạo file, đổi tên file mà không dùng chuột.
> https://ubuntu.com/tutorials/command-line-for-beginners Ubuntu: The Linux command line for beginners

### py-nen-backend | Nền Python | 25
Cú pháp dễ đọc, hợp nếu bạn cũng quan tâm dữ liệu và AI. Cần vững tới hàm, dict, file, module và class trước khi viết máy chủ.
- Làm hết chủ đề Python trên web
- Tự làm một công cụ nhỏ đọc ghi file
? Bạn tự viết được chương trình quản lý danh bạ lưu vào file chưa?
> theory:python/ham
> theory:python/dict
> theory:python/xu-ly-loi
> theory:python/file
> theory:python/module
> theory:python/class

### js-nen-backend | Nền JavaScript với Node.js | 25
Một ngôn ngữ dùng cho cả frontend lẫn backend. Hợp nếu bạn đã học làm web.
- Vững hàm, mảng, object và async/await
- Node.js chạy JavaScript ngoài trình duyệt, không có DOM
- Đọc ghi file, đọc biến môi trường
? Vì sao `document.querySelector` không chạy trong Node.js?
> theory:javascript/ham
> theory:javascript/mang
> theory:javascript/object
> https://nodejs.org/learn Node.js: Learn

### java-nen-backend | Nền Java | 35
Phổ biến ở doanh nghiệp lớn và chương trình đại học. Viết dài hơn nhưng chặt chẽ, hướng đối tượng từ đầu.
- Kiểu dữ liệu rõ ràng, class, interface
- Collection và xử lý ngoại lệ
- Sau đó mới tới Spring Boot
? Vì sao Java bắt khai báo kiểu, điều đó giúp gì khi dự án lớn?
> theory:oop/oop-la-gi
> practice:java
> https://dev.java/learn/ Dev.java: Learn Java

### http | HTTP căn bản | 3
Mọi cuộc nói chuyện trên web đều theo HTTP. Biết phương thức và mã trạng thái là bạn đọc được nhật ký của bất kỳ hệ thống web nào.
- GET để lấy, POST để tạo, PUT hoặc PATCH để sửa, DELETE để xóa
- 2xx thành công, 3xx chuyển hướng, 4xx lỗi phía gửi, 5xx lỗi phía máy chủ
- Header, body, cookie
? 401 và 403 khác nhau thế nào?
> https://developer.mozilla.org/en-US/docs/Web/HTTP MDN: HTTP

### rest-api | Thiết kế REST API | 4
API là bản hợp đồng giữa máy chủ và những ai dùng nó. Rõ ràng, nhất quán thì người dùng API không phải hỏi bạn.
- Địa chỉ là danh từ: /sach, /sach/12
- Trả đúng mã trạng thái, lỗi có mô tả dễ hiểu
- Phân trang khi danh sách dài
- Đổi API thì nghĩ tới người đang dùng bản cũ
? Thiết kế các địa chỉ cho API quản lý thư viện trường.

### express | Express (Node.js) | 6
Khung nhỏ gọn, nhiều tài liệu, hợp để hiểu rõ từng phần của máy chủ.
- Định tuyến, middleware, đọc body
- Xử lý lỗi tập trung một chỗ
? Middleware chạy theo thứ tự nào?
> https://expressjs.com/en/starter/installing/ Express: Installing

### fastapi | FastAPI (Python) | 6
Viết nhanh, tự kiểm tra dữ liệu và tự sinh trang tài liệu cho API.
- Khai báo kiểu là có kiểm tra dữ liệu
- Trang /docs để thử API ngay trên trình duyệt
? Gửi chữ vào chỗ cần số thì FastAPI trả về mã gì?
> https://fastapi.tiangolo.com/tutorial/first-steps/ FastAPI: First Steps

### spring-boot | Spring Boot (Java) | 10
Khung phổ biến cho backend Java, nhiều thứ dựng sẵn, cần thời gian để quen.
- Controller, service, repository
- Dependency injection
? Vì sao tách controller và service?
> https://spring.io/guides/gs/spring-boot Spring: Building an Application with Spring Boot

### kiem-tra-du-lieu | Kiểm tra dữ liệu đầu vào | 2
Frontend kiểm tra để tiện cho người dùng, backend kiểm tra để bảo vệ hệ thống. Bất kỳ ai cũng có thể gọi thẳng API của bạn.
- Kiểm tra kiểu, độ dài, khoảng giá trị
- Từ chối sớm, báo rõ trường nào sai
- Chỉ nhận những trường mình cho phép
? Gửi giá tiền là số âm thì API của bạn làm gì?

### cau-hinh | Biến môi trường và cấu hình | 2
Mật khẩu cơ sở dữ liệu trên máy bạn khác trên máy chủ. Tách cấu hình khỏi code để đổi nơi chạy mà không sửa code.
- File `.env` dùng trên máy, không đưa lên Git
- Đưa lên một file `.env.example` chỉ có tên biến
- Thiếu cấu hình thì báo lỗi ngay khi khởi động
? Người mới vào nhóm biết cần những biến nào không?
> https://12factor.net/config The Twelve-Factor App: Config

### sql-co-ban | SQL căn bản | 8
SQL đã hơn 40 tuổi và vẫn là kỹ năng dùng hằng ngày của backend, phân tích dữ liệu lẫn kiểm thử.
- SELECT, WHERE, `ORDER BY`, LIMIT
- INSERT, UPDATE, DELETE, nhớ WHERE trước khi chạy
- COUNT, SUM, AVG với `GROUP BY`
? Quên WHERE trong câu DELETE thì chuyện gì xảy ra?
> https://sqlbolt.com/ SQLBolt, học SQL tương tác

### sql-join | Quan hệ và JOIN | 5
Dữ liệu được chia ra nhiều bảng để không lặp lại, JOIN ghép chúng lại khi cần xem.
- Khóa chính, khóa ngoại
- INNER JOIN và LEFT JOIN
- Quan hệ một nhiều, nhiều nhiều cần bảng trung gian
? Liệt kê cả những học sinh chưa mượn cuốn sách nào thì dùng JOIN nào?
> https://sqlbolt.com/lesson/select_queries_with_joins SQLBolt: JOINs

### thiet-ke-csdl | Thiết kế cơ sở dữ liệu | 4
Sửa code thì dễ, sửa cấu trúc dữ liệu khi đã có người dùng thì rất mệt. Vẽ ra giấy trước.
- Mỗi bảng một loại đối tượng
- Mỗi thông tin chỉ lưu ở một chỗ
- Đặt ràng buộc ngay trong cơ sở dữ liệu: NOT NULL, UNIQUE
? Học sinh đổi lớp giữa năm thì thiết kế của bạn còn đúng không?

### postgresql | PostgreSQL | 4
Cơ sở dữ liệu quan hệ miễn phí, mạnh, được dùng rộng rãi. Mình gợi ý chọn khi chưa có lý do dùng loại khác.
- Cài đặt, tạo người dùng và cơ sở dữ liệu
- Sao lưu và phục hồi
? Bạn đã thử phục hồi từ bản sao lưu lần nào chưa?
> https://www.postgresql.org/docs/current/tutorial.html PostgreSQL: Tutorial

### mysql | MySQL | 4
Rất phổ biến ở các gói lưu trữ web và hệ thống PHP. Kiến thức SQL gần như dùng chung.
- Dùng bảng mã `utf8mb4` để lưu tiếng Việt và emoji
- Công cụ quản lý trực quan giúp xem dữ liệu nhanh
? Dữ liệu tiếng Việt của bạn lưu vào đọc ra có đúng dấu không?
> https://dev.mysql.com/doc/refman/en/tutorial.html MySQL: Tutorial

### index-giao-dich | Index và transaction | 4
Index giúp tìm nhanh như mục lục sách. Transaction bảo đảm một chuỗi thay đổi hoặc xong hết, hoặc không có gì xảy ra.
- Đặt index cho cột hay dùng để lọc, sắp xếp
- Index làm ghi chậm hơn, đừng đặt bừa
- Chuyển tiền phải nằm trong transaction
? Trừ tiền xong mà máy chủ tắt trước khi cộng tiền thì sao?

### nosql | NoSQL | 3
MongoDB, Redis, Firestore giải những bài toán khác với bảng quan hệ. Biết khi nào cần, đừng chọn vì nghe hiện đại.
- Dạng tài liệu, dạng khóa giá trị
- Đánh đổi giữa linh hoạt và ràng buộc
? Dữ liệu của bạn có nhiều quan hệ không? Nếu có, vì sao vẫn muốn NoSQL?
> https://www.mongodb.com/docs/manual/introduction/ MongoDB: Introduction

### orm | ORM | 4
Thao tác cơ sở dữ liệu bằng object thay vì viết SQL. Tiện, nhưng vẫn phải biết SQL phía sau.
- Migration để thay đổi cấu trúc có lịch sử
- Lỗi N+1: vô tình chạy hàng trăm câu truy vấn
- Bật nhật ký SQL để xem nó thật sự làm gì
? Trang danh sách của bạn chạy bao nhiêu câu truy vấn?

### dang-nhap | Đăng nhập và mật khẩu | 5
Đây là chỗ sai thì hậu quả lớn nhất. Dùng thư viện đã được kiểm chứng, đừng tự chế cách mã hóa.
- Không bao giờ lưu mật khẩu gốc, chỉ lưu bản băm bằng Argon2 hoặc bcrypt
- Phiên đăng nhập bằng cookie hoặc token, có thời hạn
- Giới hạn số lần thử sai
- Báo lỗi chung, đừng nói rõ email có tồn tại hay không
? Cơ sở dữ liệu bị lộ thì kẻ xấu có đọc được mật khẩu người dùng không?
> https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html OWASP: Password Storage

### phan-quyen | Phân quyền | 3
Đăng nhập trả lời "bạn là ai", phân quyền trả lời "bạn được làm gì". Phải kiểm tra ở máy chủ cho từng yêu cầu.
- Vai trò: khách, thành viên, quản trị
- Kiểm tra cả quyền sở hữu: đơn hàng này có phải của bạn không
- Mặc định từ chối, chỉ mở khi cần
? Đổi số trên địa chỉ từ /don/12 sang /don/13, bạn có xem được đơn của người khác không?
> https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html OWASP: Authorization

### bao-mat-backend | Các lỗi bảo mật thường gặp | 4
Phần lớn vụ rò rỉ đến từ những lỗi đã biết từ lâu. Danh sách OWASP là điểm bắt đầu tốt.
- SQL injection: luôn dùng truy vấn có tham số
- Cập nhật thư viện có lỗ hổng
- Không trả chi tiết lỗi nội bộ cho người dùng
? Ô tìm kiếm của bạn xử lý ra sao khi nhập dấu nháy đơn?
> https://owasp.org/Top10/ OWASP Top 10

### test-backend | Kiểm thử API | 5
API không có giao diện để nhìn, nên test là cách nhanh nhất để biết nó còn đúng.
- Test phần tính toán riêng, test API qua yêu cầu thật
- Dùng cơ sở dữ liệu riêng cho test
- Thử cả trường hợp thiếu quyền và dữ liệu sai
? Test của bạn có kiểm tra người lạ bị từ chối không?

### log-loi | Ghi nhật ký và xử lý lỗi | 2
Khi hệ thống hỏng lúc nửa đêm, nhật ký là thứ duy nhất kể cho bạn chuyện gì đã xảy ra.
- Các mức: info, warning, error
- Ghi đủ ngữ cảnh, không ghi mật khẩu và token
- Người dùng nhận lời báo dễ hiểu, chi tiết nằm trong nhật ký
? Đọc nhật ký hôm qua, bạn có biết yêu cầu nào bị lỗi và vì sao không?

### cache | Cache | 4
Việc nặng mà kết quả ít đổi thì làm một lần, cất lại dùng tiếp. Phần khó là biết khi nào phải làm mới.
- Cache ở trình duyệt, ở CDN, ở máy chủ
- Đặt thời hạn cho mỗi loại dữ liệu
- Đo trước, chỉ cache khi thật sự chậm
? Người dùng đổi ảnh đại diện mà vẫn thấy ảnh cũ, lỗi nằm ở đâu?
> https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching MDN: HTTP caching

### hang-doi | Hàng đợi và việc chạy nền | 4
Gửi email hay xử lý video mất thời gian, đừng bắt người dùng chờ. Nhận việc, trả lời ngay, làm sau.
- Người gửi việc và người xử lý việc tách riêng
- Việc có thể chạy lại, nên làm hai lần vẫn không sai
? Email gửi lỗi thì hệ thống thử lại mấy lần, có gửi trùng không?

### linux-server | Linux cho máy chủ | 5
Phần lớn máy chủ web chạy Linux. Bạn không cần thành chuyên gia, chỉ cần đủ để cài, xem và sửa.
- Quyền file, người dùng, sudo
- Kết nối SSH bằng khóa
- Xem tiến trình, dung lượng ổ, nhật ký
? Ổ đĩa máy chủ đầy thì tìm thủ phạm bằng cách nào?

### docker | Docker | 6
"Trên máy em vẫn chạy" là câu nói Docker sinh ra để xóa bỏ. Đóng gói ứng dụng cùng mọi thứ nó cần.
- Image là khuôn, container là bản đang chạy
- Dockerfile mô tả cách dựng
- Dữ liệu cần giữ thì để trong volume
? Xóa container đi thì dữ liệu của bạn còn không?
> https://docs.docker.com/get-started/introduction/ Docker: Introduction

### deploy-backend | Đưa máy chủ lên mạng | 5
Backend cần một nơi chạy liên tục. Bắt đầu với dịch vụ quản lý sẵn cho nhẹ, tự quản máy chủ khi đã hiểu.
- Tên miền và HTTPS
- Cơ sở dữ liệu không mở ra Internet
- Sao lưu tự động, có cách quay về bản trước
? Bản mới hỏng, bạn mất bao lâu để quay lại bản cũ?

### giam-sat | Giám sát hệ thống | 3
Đừng để người dùng là người báo cho bạn biết web bị sập.
- Theo dõi: còn sống không, chậm không, lỗi nhiều không
- Cảnh báo chỉ khi cần hành động, báo nhiều quá thì ai cũng tắt
? Web sập lúc 2 giờ sáng thì bao lâu sau bạn biết?

### thiet-ke-he-thong | Nhập môn thiết kế hệ thống | 8
Khi người dùng tăng gấp trăm lần, chỗ nào hỏng trước? Phần này nên đọc sau khi đã có một hệ thống thật chạy.
- Bắt đầu bằng một khối duy nhất, tách ra khi có lý do
- Cân bằng tải, bản sao cơ sở dữ liệu
- Mọi lựa chọn đều có đánh đổi
? Vẽ sơ đồ hệ thống của bạn, chỉ ra một điểm mà hỏng là sập hết.
> https://github.com/donnemartin/system-design-primer System Design Primer
