### py-lam-quen | Chạy chương trình Python đầu tiên | 1
Cài Python hoặc dùng ngay sân chơi trên web, viết một dòng lệnh và nhìn máy trả lời. Mục tiêu là quen với vòng: viết, chạy, sửa.
- print() để in, input() để hỏi người dùng
- Ghi chú bằng dấu #
- Python phân biệt chữ hoa và chữ thường
? Viết chương trình hỏi tên rồi chào đúng tên đó.
> theory:python/lam-quen
> playground:python Mở sân chơi Python

### py-bien-chuoi | Biến, kiểu dữ liệu và chuỗi | 3
Mọi chương trình đều phải nhớ dữ liệu. Biết dữ liệu đang là số hay là chữ sẽ tránh được lỗi hay gặp nhất của người mới.
- int, float, str, bool
- input() luôn trả về chuỗi, muốn tính toán phải đổi bằng int() hoặc float()
- f-string để ghép chữ với biến
- Cắt chuỗi, đổi hoa thường, tìm và thay thế
? Vì sao "2" + "3" lại ra "23"?
> theory:python/bien
> theory:python/chuoi

### py-dieu-kien | Rẽ nhánh với if | 2
Điều kiện giúp chương trình phản ứng khác nhau với dữ liệu khác nhau.
- if, elif, else và thụt lề
- So sánh bằng là ==, gán là =
- Kết hợp điều kiện bằng and, or, not
? Viết chương trình xếp loại học lực, thử cả các điểm ở ranh giới như 8.0 và 6.5.
> theory:python/dieu-kien

### py-vong-lap | Vòng lặp for và while | 3
Vòng lặp là lý do máy tính hữu ích: một việc lặp lại nghìn lần vẫn chỉ cần vài dòng code.
- for khi biết trước số lần, while khi chờ một điều kiện
- range(a, b) dừng trước b
- break để thoát, continue để bỏ qua một lượt
? Điều gì xảy ra nếu trong while bạn quên thay đổi biến điều kiện?
> theory:python/vong-lap
> practice:python/basic

### py-ham | Hàm: đặt tên cho một việc | 3
Hàm giúp chia chương trình thành từng phần nhỏ có tên, viết một lần dùng nhiều nơi. Đây là bước chuyển từ "viết cho chạy" sang "viết cho gọn".
- Tham số là đầu vào, return là kết quả trả ra
- print hiện ra màn hình, return đưa giá trị cho phần code khác dùng
- Mỗi hàm làm một việc, tên hàm nói rõ việc đó
? Hàm chỉ print mà không return thì gán vào biến sẽ được gì?
> theory:python/ham

### py-cau-truc | List, tuple, set và dict | 6
Chọn đúng kiểu chứa dữ liệu thì code ngắn đi một nửa. Đây là phần dùng nhiều nhất trong mọi dự án Python.
- list: danh sách có thứ tự, thay đổi được
- tuple: không đổi sau khi tạo; set: không trùng lặp
- dict: tra cứu theo khóa, giống danh bạ
- Danh sách chứa dict là dạng dữ liệu gặp rất nhiều trong thực tế
? Lưu điểm của cả lớp thì dùng list hay dict? Vì sao?
> theory:python/list
> theory:python/tuple-set
> theory:python/dict

### py-comprehension | Comprehension | 2
Cách viết gọn để tạo list, set hoặc dict từ dữ liệu có sẵn. Dùng đúng chỗ thì dễ đọc, lạm dụng thì rối.
- `[x * 2 for x in so if x > 0]`
- Chỉ nên dùng khi đọc một lần là hiểu
? Viết lại một vòng for có append thành comprehension.
> theory:python/comprehension

### py-loi | Xử lý lỗi với try/except | 2
Người dùng sẽ nhập chữ vào ô số, file sẽ bị xóa mất. Chương trình tốt báo nhẹ nhàng thay vì dừng đột ngột.
- Chỉ bắt đúng loại lỗi mình chờ đợi, ví dụ ValueError
- Đừng viết except trống rồi bỏ qua, lỗi sẽ bị giấu đi
- finally hoặc with để luôn dọn dẹp
? Nhập "abc" vào chương trình tính tuổi của bạn thì chuyện gì xảy ra?
> theory:python/xu-ly-loi
> https://docs.python.org/3/tutorial/errors.html Tài liệu Python: Errors and Exceptions

### py-file | Đọc và ghi file | 3
Có file thì dữ liệu còn lại sau khi tắt chương trình. Hầu hết công cụ nhỏ hữu ích đều đọc vào một file và ghi ra một file.
- Dùng `with open(...)` để file tự đóng
- Ghi `encoding="utf-8"` để không lỗi tiếng Việt
- CSV cho dữ liệu dạng bảng, JSON cho dữ liệu lồng nhau
? Mở file bằng chế độ "w" thì nội dung cũ còn không?
> theory:python/file
> https://docs.python.org/3/library/csv.html Tài liệu module csv
> https://docs.python.org/3/library/json.html Tài liệu module json

### py-module | Module và thư viện | 2
Python mạnh vì có sẵn rất nhiều thư viện. Biết tách code thành nhiều file và dùng thư viện có sẵn thì bạn không phải làm lại từ đầu.
- import, from ... import
- Thư viện chuẩn nên thử: random, datetime, math, pathlib
- Đừng đặt tên file trùng tên thư viện, ví dụ `random.py`
? Tách các hàm của bạn sang file khác rồi import lại.
> theory:python/module

### py-venv | Môi trường ảo và pip | 2
Mỗi dự án có thể cần phiên bản thư viện khác nhau. Môi trường ảo giữ chúng tách riêng để dự án này không làm hỏng dự án kia.
- `python -m venv .venv` rồi kích hoạt
- `pip install` để cài, ghi danh sách vào `requirements.txt`
- Không đưa thư mục `.venv` lên Git
? Bạn của bạn tải dự án về thì cần chạy những lệnh nào để dùng được?
> https://docs.python.org/3/tutorial/venv.html Tài liệu Python: Virtual Environments

### py-class | Class và object trong Python | 3
Khi dữ liệu và hành động đi cùng nhau (một học sinh có tên, có điểm, biết tính trung bình), class giúp gom chúng lại một chỗ.
- `__init__` chạy khi tạo đối tượng, self là chính đối tượng đó
- Class là bản thiết kế, object là sản phẩm làm ra từ bản thiết kế
- Không phải thứ gì cũng cần class, vài hàm đơn giản là đủ thì cứ dùng hàm
? Tạo class HocSinh và hai đối tượng có điểm khác nhau.
> theory:python/class
> theory:oop/oop-la-gi

### oop-bon-tinh-chat | Bốn tính chất của OOP | 6
Đóng gói, kế thừa, đa hình, trừu tượng nghe to tát nhưng đều trả lời một câu: làm sao để code lớn lên mà không rối.
- Đóng gói: giấu phần bên trong, chỉ mở những gì cần dùng
- Kế thừa: dùng lại phần chung
- Đa hình: cùng một lời gọi, mỗi loại làm theo cách riêng
- Trừu tượng: thống nhất "làm gì" trước khi bàn "làm thế nào"
? Trong game, Quái thường và Trùm nên có chung điều gì, khác điều gì?
> theory:oop/dong-goi
> theory:oop/ke-thua
> theory:oop/da-hinh
> theory:oop/truu-tuong
> theory:oop/tong-ket

### py-du-an-nho | Ghép kiến thức thành chương trình | 5
Học từng phần thì dễ, ghép lại mới khó. Bài dự án có hướng dẫn giúp bạn thấy một chương trình trọn vẹn được xây thế nào.
- Viết phần nhỏ nhất chạy được trước
- Thêm từng tính năng, chạy lại sau mỗi lần thêm
- Cuối cùng mới dọn lại code
? Thêm một tính năng của riêng bạn vào dự án trong bài.
> theory:python/du-an
> practice:python/intermediate

### py-test | Viết test với pytest | 4
Test là code kiểm tra code. Nhờ có test, bạn sửa một chỗ mà vẫn yên tâm những chỗ khác không hỏng.
- Hàm test bắt đầu bằng test_, dùng assert để so kết quả
- Thử cả trường hợp lạ: rỗng, số âm, số rất lớn
- Mỗi lần gặp lỗi, viết một test tái hiện lỗi đó trước khi sửa
? Hàm tính trung bình của bạn xử lý thế nào khi danh sách rỗng?
> https://docs.pytest.org/en/stable/getting-started.html pytest: Get Started

### py-api | Lấy dữ liệu từ Internet | 4
Rất nhiều dịch vụ cho chương trình của bạn hỏi dữ liệu qua API: thời tiết, tỷ giá, bản đồ. Kết quả thường là JSON.
- Gửi yêu cầu bằng thư viện requests
- Kiểm tra mã trạng thái trước khi dùng dữ liệu
- Đặt timeout, mạng có thể chậm hoặc mất
- Không để khóa API trong code đưa lên mạng
? Nếu máy chủ trả mã 404 thì chương trình của bạn nói gì với người dùng?
> https://requests.readthedocs.io/en/latest/user/quickstart/ Requests: Quickstart

### py-sqlite | Lưu dữ liệu với SQLite | 4
SQLite là cơ sở dữ liệu gọn trong một file, có sẵn trong Python. Hợp với ứng dụng cá nhân: sổ chi tiêu, quản lý sách.
- Tạo bảng, thêm, sửa, xóa, truy vấn
- Luôn truyền giá trị qua dấu ?, không ghép chuỗi vào câu lệnh SQL
- Nhớ commit sau khi thay đổi
? Vì sao ghép chuỗi vào câu SQL lại nguy hiểm?
> https://docs.python.org/3/library/sqlite3.html Tài liệu module sqlite3

### py-tu-dong | Tự động hóa việc lặp lại | 4
Đổi tên 200 tấm ảnh, gộp nhiều bảng điểm, dọn thư mục tải về: những việc tay chân này là đất diễn của Python.
- pathlib để duyệt file và thư mục
- Luôn thử trên bản sao, in ra việc sẽ làm trước khi làm thật
- Chạy tự động theo lịch của hệ điều hành
? Việc nào bạn làm hằng tuần mà máy có thể làm thay?
> https://docs.python.org/3/library/pathlib.html Tài liệu module pathlib

### py-sach | Viết code dễ đọc | 3
Code được đọc nhiều hơn được viết. Người đọc khó tính nhất chính là bạn của ba tháng sau.
- Tên biến nói rõ ý nghĩa, tránh a, b, x1
- Theo quy ước PEP 8, để công cụ định dạng tự làm việc đó
- Ghi chú giải thích "vì sao", không kể lại code đang làm gì
- Thêm gợi ý kiểu (type hints) cho hàm quan trọng
? Đọc lại code bạn viết tháng trước, có đoạn nào phải nghĩ lâu mới hiểu?
> https://peps.python.org/pep-0008/ PEP 8, quy ước viết code Python

### qt-co-ban | Giao diện với Qt Designer | 6
Đưa chương trình từ cửa sổ dòng lệnh lên thành phần mềm có nút bấm. Bạn kéo thả giao diện, Python lo phần xử lý.
- Widget: nhãn, ô nhập, nút, bảng
- Layout giúp cửa sổ co giãn mà không vỡ
- Nạp file .ui vào Python
? Phóng to cửa sổ, các nút có còn nằm đúng chỗ không?
> theory:qtdesigner/lam-quen
> theory:qtdesigner/widget
> theory:qtdesigner/layout
> theory:qtdesigner/nap-ui

### qt-tuong-tac | Signal, slot và hộp thoại | 4
Giao diện đẹp mà bấm không có gì xảy ra thì chưa phải phần mềm. Signal báo "có người vừa bấm", slot là hàm xử lý việc đó.
- Nối bằng `.connect(ten_ham)`, không có dấu ngoặc sau tên hàm
- Hộp thoại để báo lỗi và xác nhận trước khi xóa
- Việc chạy lâu sẽ làm cửa sổ đứng, cần tách ra luồng khác
? Vì sao viết `.connect(luu())` lại sai?
> theory:qtdesigner/signal-slot
> theory:qtdesigner/hop-thoai
> theory:qtdesigner/du-an

### dong-goi-app | Đóng gói thành phần mềm | 3
Người dùng không cài Python. PyInstaller gom chương trình và thư viện thành một bản chạy được ngay.
- Đóng gói trên hệ điều hành nào thì chạy trên hệ điều hành đó
- Khai báo thêm file ảnh, file .ui đi kèm
- Thử trên một máy khác chưa cài Python
? Máy của bạn bè mở phần mềm có chạy không, có thiếu file nào không?
> https://pyinstaller.org/en/stable/usage.html PyInstaller: Using PyInstaller
