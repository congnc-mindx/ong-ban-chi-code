### thi-the-le | Biết rõ kỳ thi mình nhắm tới | 1
Mỗi kỳ thi có ngôn ngữ, thời gian và cách chấm khác nhau. Đọc thể lệ trước để không luyện sai hướng.
- Quy chế vòng loại quốc gia Tin học trẻ 2025: Bảng A dùng Scratch hoặc Python; Bảng B, C1, C2 dùng Pascal, C++ hoặc Python
- Thể lệ có thể đổi mỗi năm, luôn xem bản mới nhất của ban tổ chức
- Thi học sinh giỏi theo quy định của từng tỉnh, hỏi thầy cô dạy Tin
? Kỳ thi của bạn dài bao nhiêu phút, bao nhiêu bài, chấm thế nào?
> https://www.tainangviet.vn/source/files/THT2025_Quychethi_Vongloaiquocgia_phathanh.pdf Quy chế vòng loại quốc gia Tin học trẻ 2025

### thi-python | Python để thi | 20
Viết nhanh, ít lỗi cú pháp, hợp với người mới và các bài không quá nặng về tốc độ.
- Vững biến, điều kiện, vòng lặp, hàm, list, dict
- Đọc dữ liệu nhanh bằng `sys.stdin`
- Vòng lặp khoảng 10 triệu bước trong Python thuần có thể đã mất cỡ một giây
? Đọc một dòng nhiều số và tính tổng, bạn viết hết mấy dòng?
> theory:python/bien
> theory:python/dieu-kien
> theory:python/vong-lap
> theory:python/ham
> theory:python/list
> theory:python/dict
> practice:python/basic

### thi-cpp | C++ để thi | 25
Chạy nhanh và có thư viện STL, được dùng nhiều nhất ở các kỳ thi thuật toán. Đáng đầu tư nếu bạn nhắm tới học sinh giỏi.
- vector, map, set, sort trong STL
- Dùng `long long` khi số lớn hơn khoảng 2 tỷ
- Thêm dòng tắt đồng bộ để đọc dữ liệu nhanh
? 100000 * 100000 lưu vào int thì ra gì?
> theory:cpp/lam-quen
> theory:cpp/bien
> theory:cpp/dieu-kien
> theory:cpp/vong-lap
> theory:cpp/ham
> practice:cpp
> course:dsa-cpp-05

### thi-he-thong-cham | Nộp bài trên hệ thống chấm | 2
Máy chấm so từng ký tự, thừa một chữ "Kết quả:" là sai. Làm quen sớm để không mất điểm oan.
- Đọc và in đúng định dạng đề yêu cầu
- Các kết quả: đúng, sai, quá thời gian, lỗi khi chạy
- Tạo tài khoản và nộp vài bài dễ
? Bài đúng ví dụ mẫu nhưng vẫn bị báo sai, bạn kiểm tra gì trước?
> https://oj.vnoi.info/ VNOJ, hệ thống chấm bài của VNOI

### thi-do-phuc-tap | Độ phức tạp thuật toán | 3
Nhìn giới hạn của n là đoán được cần thuật toán cỡ nào, trước cả khi viết code.
- O(1), O(log n), O(n), O(n log n), O(n²)
- C++ làm được khoảng 100 triệu phép tính đơn giản mỗi giây
- n tới 100000 thì O(n²) gần như chắc chắn quá thời gian
? n = 5000 thì hai vòng lặp lồng nhau có kịp không?
> theory:dsa/do-phuc-tap

### thi-mang-chuoi | Mảng và chuỗi | 5
Phần lớn bài dễ và trung bình xoay quanh mảng và chuỗi. Vững phần này là đã có điểm nền.
- Duyệt, tìm lớn nhất, nhỏ nhất, đếm
- Mảng đếm khi giá trị nhỏ
- Cẩn thận chỉ số đầu và cuối
? Tìm số lớn thứ hai khi các số có thể bằng nhau.
> theory:dsa/mang

### thi-sap-xep | Sắp xếp | 4
Nhiều bài trông khó, sắp xếp lại là thấy lời giải. Hiểu cách hoạt động, còn khi thi thì dùng hàm có sẵn.
- Hiểu sắp xếp nổi bọt, chọn, trộn
- Dùng sort của ngôn ngữ, O(n log n)
- Sắp xếp theo nhiều tiêu chí
? Sắp học sinh theo điểm giảm dần, bằng điểm thì theo tên.
> theory:dsa/sap-xep
> https://visualgo.net/en/sorting VisuAlgo: Sorting

### thi-nhi-phan | Tìm kiếm nhị phân | 4
Mỗi bước loại đi một nửa. Không chỉ để tìm trong mảng, mà còn để tìm đáp án của cả bài toán.
- Dữ liệu phải có tính tăng hoặc giảm
- Cẩn thận vòng lặp vô tận ở biên
- Nhị phân trên đáp án: "với x này có làm được không?"
? Tìm trong một triệu phần tử cần nhiều nhất bao nhiêu bước?
> theory:dsa/tim-kiem

### thi-tong-tien-to | Tổng tiền tố | 3
Tính trước một lần để trả lời hàng nghìn câu hỏi "tổng từ vị trí a đến b" ngay lập tức.
- `p[i] = p[i-1] + a[i]`, tổng đoạn = `p[b] - p[a-1]`
- Mở rộng cho bảng hai chiều
? 100000 câu hỏi trên mảng 100000 số, cách tính trực tiếp chậm cỡ nào?
> https://usaco.guide/silver/prefix-sums USACO Guide: Prefix Sums

### thi-hai-con-tro | Hai con trỏ và cửa sổ trượt | 4
Hai chỉ số cùng chạy trên mảng, biến O(n²) thành O(n).
- Mảng đã sắp xếp: một đầu trái, một đầu phải
- Cửa sổ trượt cho đoạn liên tiếp
? Tìm hai số có tổng bằng S trong mảng đã sắp xếp mà chỉ duyệt một lượt.
> https://usaco.guide/silver/two-pointers USACO Guide: Two Pointers

### thi-stack-queue | Stack, queue và bảng băm | 5
Chọn đúng cấu trúc dữ liệu là xong nửa bài.
- Stack: vào sau ra trước, kiểm tra ngoặc đúng
- Queue: vào trước ra trước, dùng cho BFS
- Bảng băm: kiểm tra "đã gặp chưa" rất nhanh
? Kiểm tra dãy ngoặc ([)] có hợp lệ không, bằng stack.
> theory:dsa/stack-queue
> theory:dsa/bang-bam

### thi-so-hoc | Số học | 5
Ước, bội, số nguyên tố, đồng dư xuất hiện ở gần như mọi đề cấp hai.
- Kiểm tra nguyên tố tới căn bậc hai
- Sàng Eratosthenes khi cần nhiều số nguyên tố
- Ước chung lớn nhất bằng thuật toán Euclid
- Lấy phần dư ở từng bước để tránh tràn số
? Đếm số nguyên tố đến 1 triệu trong dưới một giây.
> https://cp-algorithms.com/algebra/sieve-of-eratosthenes.html cp-algorithms: Sieve of Eratosthenes

### thi-de-quy | Đệ quy và quay lui | 6
Thử mọi khả năng một cách có trật tự: xếp hậu, sinh hoán vị, giải mê cung. Bài khó cũng ăn được vài subtask nhờ cách này.
- Luôn có điểm dừng
- Thử, đi tiếp, rồi trả lại trạng thái cũ
- Cắt nhánh sớm khi biết chắc không được
? In mọi cách chọn 3 bạn trong 5 bạn.
> theory:dsa/de-quy

### thi-tham-lam | Tham lam | 5
Mỗi bước chọn cái tốt nhất trước mắt. Nhanh và gọn, nhưng phải chắc rằng nó đúng.
- Thường đi kèm sắp xếp
- Tìm một ví dụ phản lại trước khi tin
? Đổi 6 đồng bằng các tờ 1, 3, 4: lấy tờ lớn nhất trước có ra ít tờ nhất không?
> https://usaco.guide/bronze/intro-greedy USACO Guide: Greedy

### thi-dp | Quy hoạch động | 12
Bước ngoặt giữa mức khá và giỏi. Ý tưởng: giải bài nhỏ, ghi lại, dùng cho bài lớn.
- Trạng thái là gì, tính từ đâu, bắt đầu từ đâu
- Bài kinh điển: leo cầu thang, dãy con tăng, cái túi
- Viết đệ quy có nhớ trước, rồi đổi sang vòng lặp
? Viết công thức cho bài cái túi mà không nhìn tài liệu.
> https://wiki.vnoi.info/translate/topcoder/dynamic-programming VNOI Wiki: Nhập môn Quy hoạch động

### thi-do-thi | Đồ thị, BFS và DFS | 10
Bản đồ, mạng bạn bè, mê cung đều là đồ thị. Hai cách duyệt này là chìa khóa mở ra cả một mảng bài.
- Danh sách kề
- BFS tìm đường ít cạnh nhất
- DFS đếm vùng, tìm chu trình
? Đếm số hòn đảo trên bản đồ gồm 0 và 1.
> https://wiki.vnoi.info/algo/graph-theory/graph VNOI Wiki: Tổng quan về đồ thị
> https://wiki.vnoi.info/algo/graph-theory/breadth-first-search.md VNOI Wiki: BFS

### thi-duong-di | Đường đi ngắn nhất | 6
Khi các con đường dài ngắn khác nhau, BFS không còn đủ. Dijkstra là lựa chọn quen thuộc.
- Dijkstra với hàng đợi ưu tiên, cạnh không âm
- Floyd khi số đỉnh nhỏ, vài trăm
? Vì sao Dijkstra sai khi có cạnh âm?
> https://cp-algorithms.com/graph/dijkstra.html cp-algorithms: Dijkstra

### thi-dsu | Disjoint Set Union | 4
Trả lời rất nhanh câu hỏi "hai người này có cùng nhóm không" khi các nhóm liên tục gộp lại.
- Nén đường đi và gộp theo kích thước
- Dùng để tìm cây khung nhỏ nhất
? Thêm dần từng con đường, khi nào cả thành phố nối liền?
> https://cp-algorithms.com/data_structures/disjoint_set_union.html cp-algorithms: Disjoint Set Union

### thi-segment-tree | Segment Tree | 8
Vừa sửa vừa hỏi trên đoạn với tốc độ cao. Dành cho mục tiêu học sinh giỏi cấp tỉnh trở lên.
- Chia đoạn thành các nút như cây
- Cập nhật và truy vấn đều O(log n)
- Fenwick Tree ngắn hơn khi chỉ cần tổng
? Tổng tiền tố hỏng ở đâu khi mảng thay đổi liên tục?
> https://cp-algorithms.com/data_structures/segment_tree.html cp-algorithms: Segment Tree

### thi-luyen-de | Luyện theo chủ đề rồi luyện đề | 40
Học thuật toán mới là một nửa. Nửa còn lại là làm đủ nhiều bài để nhận ra dạng.
- Mỗi chủ đề 10 đến 15 bài, từ dễ đến khó
- Kẹt quá 45 phút thì xem gợi ý, hôm sau tự viết lại từ đầu
- Ghi sổ: bài này khó ở đâu, mẹo là gì
? Bài bạn xem lời giải tuần trước, hôm nay tự viết lại được không?
> practice:python/intermediate
> practice:python/advanced
> https://cses.fi/problemset/ CSES Problem Set

### thi-sinh-test | Tự sinh test và so kết quả | 3
Viết một bản chậm nhưng chắc đúng, rồi cho hai bản chạy cùng hàng nghìn test ngẫu nhiên. Sai ở đâu lộ ra ngay.
- Test nhỏ dễ tìm lỗi hơn test lớn
- Nhớ thử n = 1, các số bằng nhau, giá trị lớn nhất
? Lấy một bài đang sai, tìm ra test làm nó sai.

### thi-chien-thuat | Chiến thuật trong phòng thi | 3
Hai bạn trình độ như nhau có thể chênh nhau rất nhiều điểm vì cách dùng thời gian.
- Đọc hết đề trong 10 phút đầu, xếp thứ tự dễ đến khó
- Lấy điểm subtask trước, tối ưu sau
- Chừa 15 phút cuối kiểm tra tên file, định dạng
- Kẹt thì chuyển bài, đừng cố chấp
? Lần thi thử gần nhất, bạn mất điểm vì không biết làm hay vì hết giờ?

### thi-thu | Thi thử có bấm giờ | 12
Ngồi đúng thời gian, không tra mạng, chấm nghiêm túc. Áp lực cũng cần luyện.
- Hai tuần một lần, tăng dần khi gần ngày thi
- Sau mỗi lần, làm lại những bài chưa ra
? Điểm thi thử của bạn đang tăng ở phần nào, đứng yên ở phần nào?
> https://oj.vnoi.info/contests/ VNOJ: các kỳ thi
