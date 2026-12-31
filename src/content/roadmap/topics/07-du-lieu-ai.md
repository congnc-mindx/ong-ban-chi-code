### ai-tong-quan | AI, học máy và dữ liệu | 2
AI, machine learning, deep learning, LLM là những vòng tròn lồng nhau. Phân biệt được thì đọc tin tức không bị cuốn theo lời quảng cáo.
- Học máy: tìm quy luật từ dữ liệu thay vì viết luật bằng tay
- Deep learning là một nhánh của học máy, LLM là một loại mô hình deep learning
- Không phải bài toán nào cũng cần AI
? Lọc điểm trên 8 có cần AI không? Nhận ra chữ viết tay thì sao?
> https://developers.google.com/machine-learning/crash-course/ml-intro Google: Introduction to Machine Learning

### thong-ke | Thống kê căn bản | 6
Dữ liệu biết nói, nhưng cũng dễ bị hiểu sai. Thống kê giúp bạn không tự lừa mình.
- Trung bình, trung vị, độ lệch chuẩn
- Phân phối và giá trị ngoại lai
- Tương quan không có nghĩa là nguyên nhân
? Một người thu nhập rất cao bước vào phòng, trung bình và trung vị thay đổi thế nào?

### dai-so | Vector và ma trận | 6
Ảnh, văn bản, bảng số liệu đều được biến thành dãy số trước khi đưa vào mô hình. Hiểu ý nghĩa là đủ để bắt đầu, chưa cần chứng minh.
- Vector là danh sách số, ma trận là bảng số
- Nhân ma trận và ý nghĩa của nó
- Khoảng cách giữa hai vector cho biết chúng giống nhau cỡ nào
? Một tấm ảnh đen trắng 28x28 có bao nhiêu con số?

### xac-suat | Xác suất | 4
Mô hình ít khi nói "chắc chắn", nó nói "khả năng 87%". Xác suất giúp bạn đọc đúng con số đó.
- Xác suất có điều kiện
- Kỳ vọng và ngẫu nhiên
- Mẫu nhỏ thì kết luận dễ sai
? Tung đồng xu 5 lần đều ngửa, lần thứ 6 khả năng ngửa là bao nhiêu?

### notebook | Jupyter Notebook | 2
Viết code thành từng ô, chạy ô nào xem kết quả ô đó, kèm biểu đồ và ghi chú. Rất hợp để khám phá dữ liệu.
- Google Colab dùng ngay trên trình duyệt, không cần cài
- Chạy lại từ đầu trước khi chia sẻ để chắc không phụ thuộc ô đã xóa
? Bấm chạy lại toàn bộ, notebook của bạn còn ra đúng kết quả không?
> https://docs.jupyter.org/en/latest/ Tài liệu Jupyter

### numpy | NumPy | 4
Tính toán trên cả mảng số cùng lúc, nhanh hơn nhiều so với vòng lặp Python. Là nền của hầu hết thư viện dữ liệu.
- Mảng nhiều chiều và shape
- Tính trên cả mảng, lọc bằng điều kiện
? Cộng 1 vào một triệu số bằng vòng lặp và bằng NumPy, đo xem chênh nhau bao nhiêu.
> https://numpy.org/doc/stable/user/absolute_beginners.html NumPy: the absolute basics for beginners

### pandas | pandas | 8
Bảng tính trong tay lập trình viên: đọc CSV, lọc, nhóm, ghép bảng chỉ với vài dòng.
- DataFrame, chọn cột, lọc hàng
- groupby để tính theo nhóm
- merge để ghép hai bảng
? Tính điểm trung bình từng lớp từ file điểm toàn trường.
> https://pandas.pydata.org/docs/user_guide/10min.html 10 minutes to pandas
> https://www.kaggle.com/learn/pandas Kaggle Learn: Pandas

### bieu-do | Vẽ biểu đồ | 4
Một biểu đồ đúng nói thay cả trang số. Biểu đồ sai làm người xem hiểu ngược.
- Đường cho thời gian, cột để so sánh, chấm để xem quan hệ
- Trục cột bắt đầu từ 0, có tên và đơn vị
- Mỗi biểu đồ một thông điệp
? Che tiêu đề đi, người xem có đoán được bạn muốn nói gì không?
> https://matplotlib.org/stable/users/explain/quick_start.html Matplotlib: Quick start guide

### lam-sach | Làm sạch dữ liệu | 6
Dữ liệu thật luôn thiếu, trùng, sai định dạng. Người làm dữ liệu dành rất nhiều thời gian ở đây, và nó đáng.
- Giá trị thiếu: bỏ, điền, hay để riêng, đều phải có lý do
- Ngày tháng, đơn vị, chữ hoa chữ thường
- Giữ bản gốc, ghi lại từng bước sửa
? Vì sao điền đại số 0 vào ô thiếu lại nguy hiểm?
> https://www.kaggle.com/learn/data-cleaning Kaggle Learn: Data Cleaning

### kham-pha | Khám phá dữ liệu | 5
Trước khi dựng mô hình, hãy làm quen với dữ liệu: nó có gì, thiếu gì, lạ chỗ nào.
- Đặt câu hỏi trước, vẽ sau
- Xem phân phối từng cột, rồi quan hệ giữa các cột
- Nghi ngờ những kết quả quá đẹp
? Nêu ba điều bất ngờ bạn tìm thấy trong bộ dữ liệu.

### ml-quy-trinh | Quy trình học máy | 4
Chia dữ liệu, huấn luyện, đánh giá. Sai ngay ở bước chia thì điểm cao đến mấy cũng vô nghĩa.
- Tập huấn luyện để học, tập kiểm tra để chấm, không được lẫn
- Bắt đầu bằng mô hình đơn giản nhất làm mốc
- Rò rỉ dữ liệu: vô tình cho mô hình thấy đáp án
? Vì sao chấm điểm trên chính dữ liệu đã học là vô nghĩa?
> https://developers.google.com/machine-learning/crash-course Google: Machine Learning Crash Course

### ml-hoi-quy | Dự đoán con số | 4
Giá nhà, điểm thi, nhiệt độ ngày mai. Hồi quy tuyến tính là mô hình đầu tiên nên hiểu tận gốc.
- Kẻ đường thẳng gần các điểm nhất
- Sai số trung bình cho biết lệch cỡ nào, bằng đơn vị thật
? Mô hình dự đoán lệch trung bình 200 triệu, vậy là tốt hay xấu?
> https://scikit-learn.org/stable/getting_started.html scikit-learn: Getting Started

### ml-phan-loai | Phân loại | 5
Thư rác hay không, ảnh mèo hay chó. Bài toán gặp nhiều nhất trong thực tế.
- Cây quyết định và rừng ngẫu nhiên
- Độ chính xác không đủ khi dữ liệu lệch
- Precision và recall: báo nhầm hay bỏ sót tệ hơn?
? 99% thư là thư thường, mô hình luôn nói "thư thường" đúng 99%, vậy có tốt không?
> https://www.kaggle.com/learn/intro-to-machine-learning Kaggle Learn: Intro to Machine Learning

### ml-qua-khop | Quá khớp | 3
Mô hình học thuộc lòng thay vì hiểu bài: làm lại đề cũ được 10, gặp đề mới được 4.
- Điểm huấn luyện cao, điểm kiểm tra thấp là dấu hiệu
- Cách chữa: thêm dữ liệu, mô hình đơn giản hơn, kiểm định chéo
? So điểm hai tập của bạn, có chênh lệch lớn không?
> https://www.kaggle.com/learn/intermediate-machine-learning Kaggle Learn: Intermediate Machine Learning

### mang-no-ron | Mạng nơ-ron | 8
Nhiều phép tính đơn giản xếp thành lớp, cùng nhau nhận ra những thứ phức tạp. Hiểu ý tưởng trước, công thức sau.
- Lớp, trọng số, hàm kích hoạt
- Học bằng cách giảm sai số từng chút một
- Cần nhiều dữ liệu và sức tính
? Kể lại bằng lời của bạn: mạng nơ-ron "học" nghĩa là làm gì?
> https://developers.google.com/machine-learning/crash-course/neural-networks Google: Neural networks

### pytorch | PyTorch | 10
Thư viện phổ biến để tự xây và huấn luyện mạng nơ-ron.
- Tensor, tự tính đạo hàm, vòng lặp huấn luyện
- Dùng lại mô hình có sẵn rồi tinh chỉnh thường tốt hơn tự huấn luyện từ đầu
? Huấn luyện mô hình nhận chữ số viết tay và thử với chữ của chính bạn.
> https://docs.pytorch.org/tutorials/beginner/basics/intro.html PyTorch: Learn the Basics

### llm | Mô hình ngôn ngữ lớn | 4
ChatGPT, Claude, Gemini đều dựa trên loại mô hình này. Biết nó hoạt động ra sao thì biết khi nào nên tin.
- Đoán phần chữ tiếp theo dựa trên những gì đã học
- Có thể bịa thông tin mà giọng vẫn rất chắc chắn
- Mỗi lần chỉ xử lý được một lượng chữ nhất định
? Vì sao mô hình có thể trích dẫn một cuốn sách không tồn tại?
> https://developers.google.com/machine-learning/crash-course/llm Google: Introduction to Large Language Models

### prompt | Viết yêu cầu cho AI | 3
Yêu cầu mơ hồ thì nhận câu trả lời mơ hồ. Viết rõ cho AI cũng giống giao việc rõ cho một người mới.
- Nêu bối cảnh, mục tiêu, định dạng muốn nhận
- Cho ví dụ mẫu
- Kiểm tra kết quả bằng một bộ câu hỏi thử, không chỉ một lần
? Đưa yêu cầu của bạn cho một người bạn, họ có làm được không?
> https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview Claude: Prompt engineering overview

### ai-api | Đưa AI vào ứng dụng | 5
Gọi mô hình qua API để làm trợ lý học tập, tóm tắt bài đọc hay phân loại phản hồi.
- Khóa API để ở máy chủ, không để trong trang web
- Đặt giới hạn chi phí ngay từ đầu
- Luôn có phương án khi AI trả lời sai hoặc không trả lời
? Nếu ai đó gọi ứng dụng của bạn một vạn lần, bạn mất bao nhiêu tiền?
> https://platform.claude.com/docs/en/get-started Claude: Get started
> course:python-ai-04

### rag | Cho AI đọc tài liệu của bạn | 6
Tìm đoạn liên quan trong tài liệu rồi đưa cho mô hình trả lời dựa vào đó. Cách này gọi là RAG.
- Cắt tài liệu thành đoạn, tìm theo ý nghĩa
- Yêu cầu trả lời kèm nguồn
- Chất lượng tìm kiếm quyết định chất lượng câu trả lời
? Hỏi điều không có trong tài liệu, trợ lý của bạn có dám nói "không biết" không?

### ai-dao-duc | Dùng AI có trách nhiệm | 3
Mô hình học từ dữ liệu của con người nên mang theo cả thiên lệch của con người. Người làm ra phải chịu trách nhiệm về hậu quả.
- Xin phép và bảo vệ dữ liệu cá nhân
- Kiểm tra xem kết quả có bất công với nhóm nào không
- Quyết định quan trọng phải có con người xem lại
? Mô hình chấm hồ sơ học bổng sai thì ai chịu trách nhiệm?

### ke-chuyen | Trình bày kết quả | 3
Phân tích hay mà không ai hiểu thì cũng không thay đổi được gì.
- Kết luận nói trước, chi tiết sau
- Nói rõ giới hạn của dữ liệu
- Bỏ những biểu đồ không phục vụ câu chuyện
? Tóm tắt dự án trong ba câu cho người không biết lập trình.
