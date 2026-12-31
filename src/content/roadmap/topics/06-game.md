### game-y-tuong | Ý tưởng và phạm vi game | 2
Game đầu tay nên nhỏ đến mức làm xong trong một hai tuần. Làm xong một game nhỏ dạy bạn nhiều hơn bỏ dở một game lớn.
- Mô tả game bằng một câu: người chơi làm gì, để đạt điều gì, điều gì cản trở
- Liệt kê tính năng rồi gạch bớt một nửa
- Tham khảo cơ chế thì được, chép hình và tên thì không
? Câu mô tả game của bạn có đủ để người khác hình dung không?

### game-loop | Vòng lặp game | 2
Mọi game đều lặp ba việc rất nhanh: đọc phím, cập nhật thế giới, vẽ lại. Hiểu vòng này thì đổi công cụ nào cũng không bỡ ngỡ.
- Mỗi lượt vẽ gọi là một khung hình (frame)
- Nhân tốc độ với thời gian giữa hai khung để máy nhanh máy chậm chơi như nhau
? Game chạy 30 và 60 khung hình mỗi giây, nhân vật có đi nhanh gấp đôi không?

### game-code-nen | Lập trình bằng chữ cho game | 8
Trước khi vào công cụ làm game, bạn cần vững biến, điều kiện, vòng lặp và hàm. Python là chỗ tập tốt.
- Biến lưu máu, điểm, tốc độ
- Điều kiện quyết định thắng thua
- Hàm cho từng hành động: nhảy, bắn, nhận sát thương
? Viết trò đoán số có đếm lượt và cho chơi lại.
> theory:python/bien
> theory:python/dieu-kien
> theory:python/vong-lap
> theory:python/ham

### gamemaker | GameMaker | 8
Mình gợi ý cho người mới làm game 2D: kéo thả hoặc viết GML đều được, ra kết quả nhanh. Web có sẵn cả chủ đề bằng tiếng Việt.
- Sprite, object, room
- Sự kiện Create, Step, Draw
- Xem điều khoản giấy phép trước khi bán game
? Phân biệt object và instance.
> theory:gamemaker/lam-quen
> theory:gamemaker/su-kien
> https://gamemaker.io/en/tutorials GameMaker: Tutorials

### godot | Godot | 10
Miễn phí, mã nguồn mở, làm được cả 2D và 3D. Ngôn ngữ GDScript khá giống Python.
- Mọi thứ là node, ghép node thành scene
- Signal để các phần báo cho nhau
? Làm theo hướng dẫn game 2D đầu tiên rồi đổi luật chơi theo ý bạn.
> https://docs.godotengine.org/en/stable/getting_started/first_2d_game/index.html Godot: Your first 2D game

### unity | Unity | 15
Rất phổ biến cho game điện thoại và 3D, dùng C#. Nặng hơn và nhiều thứ phải học hơn, hợp khi bạn đã có nền lập trình.
- GameObject, component, prefab
- Nên biết hướng đối tượng trước
? Máy của bạn có đủ mạnh để chạy Unity mượt không?
> https://learn.unity.com/pathways Unity Learn: Pathways

### pygame | Pygame | 8
Làm game bằng Python thuần, tự viết vòng lặp game. Học được bản chất, nhưng nhiều việc phải tự làm.
- Cửa sổ, sự kiện bàn phím, vẽ hình
- Đồng hồ để giữ tốc độ khung hình
? Vẽ một hình vuông di chuyển bằng phím mũi tên.
> https://www.pygame.org/docs/tut/PygameIntro.html Pygame Intro

### game-di-chuyen | Di chuyển và điều khiển | 3
Cảm giác điều khiển quyết định người chơi ở lại hay bỏ đi. Hãy chỉnh cho đến khi chỉ đi qua đi lại thôi cũng thấy thích.
- Tốc độ theo trục x và y
- Đi chéo dễ bị nhanh hơn, cần chuẩn hóa
- Thêm gia tốc và quán tính nhẹ
? Nhân vật đi chéo có nhanh hơn đi thẳng không?
> theory:gamemaker/di-chuyen

### game-va-cham | Va chạm | 3
Nhặt đồ, trúng đạn, đứng trên mặt đất đều là va chạm. Đây là nơi sinh ra nhiều lỗi buồn cười nhất.
- Vùng va chạm không cần khớp từng điểm ảnh, thường nhỏ hơn hình một chút
- Kiểm tra trước khi di chuyển để không kẹt vào tường
- Vật bay quá nhanh có thể xuyên qua tường mỏng
? Vì sao viên đạn nhanh đôi khi xuyên tường?
> theory:gamemaker/va-cham

### game-diem-mang | Điểm, mạng và tạo quái | 4
Có điểm, có mạng, có quái xuất hiện là đã thành trò chơi.
- Biến riêng của từng đối tượng và biến chung của cả game
- Tạo và xóa đối tượng đúng lúc, đạn bay ra ngoài phải xóa
- Bộ đếm giờ để tạo quái theo nhịp
? Chơi 10 phút, số đối tượng trong game có tăng mãi không?
> theory:gamemaker/bien-diem
> theory:gamemaker/tao-xoa

### game-du-an-gm | Hoàn thiện một game có hướng dẫn | 5
Đi theo một dự án từ đầu đến cuối để biết "xong" nghĩa là thế nào: có mở đầu, có kết thúc, chơi lại được.
- Làm theo hướng dẫn trước, sau đó thay luật và hình
? Game của bạn khác bản hướng dẫn ở điểm nào?
> theory:gamemaker/du-an

### game-toan | Toán dùng trong game | 5
Không cần giỏi toán mới làm được game, nhưng vài công cụ nhỏ mở ra rất nhiều thứ.
- Tọa độ và vector: hướng đi, tốc độ
- Khoảng cách giữa hai điểm theo định lý Pythagoras
- Góc với sin, cos để bắn đạn theo hướng
- Số ngẫu nhiên có kiểm soát
? Làm quái luôn quay mặt về phía người chơi.

### game-trang-thai | Máy trạng thái | 3
Nhân vật đang đứng, chạy, nhảy hay bị thương? Quản lý bằng trạng thái thì hết cảnh vừa chết vừa bắn.
- Mỗi lúc chỉ ở một trạng thái
- Ghi rõ từ trạng thái nào sang được trạng thái nào
- Dùng cho cả màn hình: menu, đang chơi, tạm dừng, thua
? Vẽ sơ đồ trạng thái cho nhân vật chính.

### game-ai | Trí khôn cho kẻ địch | 4
Kẻ địch thú vị không cần thông minh, chỉ cần người chơi đoán được và tìm cách vượt qua.
- Tuần tra, phát hiện, đuổi theo, quay về
- Báo hiệu trước khi tấn công để người chơi kịp phản ứng
- Tìm đường khi bản đồ có vật cản
? Người chơi thua có biết vì sao mình thua không?

### game-camera | Camera và bản đồ | 3
Bản đồ lớn hơn màn hình thì cần camera đi theo nhân vật.
- Camera trượt theo mềm mại, không giật
- Ghép bản đồ từ các ô (tilemap)
- Giới hạn camera trong bản đồ
? Chạy tới mép bản đồ, camera có lộ khoảng trống không?

### game-do-hoa | Hình ảnh và hoạt ảnh | 6
Hình không cần đẹp xuất sắc, chỉ cần thống nhất một phong cách. Pixel art cỡ nhỏ là chỗ bắt đầu dễ chịu.
- Giới hạn bảng màu
- Hoạt ảnh vài khung là đủ: đứng, chạy, nhảy
- Dùng hình miễn phí thì đọc giấy phép và ghi nguồn
? Các hình trong game đặt cạnh nhau có giống cùng một thế giới không?
> https://kenney.nl/ Kenney, hình và âm thanh miễn phí cho game

### game-am-thanh | Âm thanh | 2
Tắt tiếng một game bạn thích rồi chơi thử, sẽ thấy mất đi rất nhiều.
- Tiếng phản hồi cho hành động quan trọng
- Nhạc nền nhỏ hơn hiệu ứng
- Có nút tắt tiếng
? Nhắm mắt lại, nghe có biết mình vừa ghi điểm hay vừa bị trúng đòn không?

### game-cam-giac | Cảm giác chơi | 3
Cùng một cú nhảy, thêm chút bụi, chút rung và âm thanh là khác hẳn. Người làm game gọi phần này là game feel.
- Rung màn hình nhẹ, chớp khi trúng đòn
- Cho phép nhảy trễ một chút sau khi rời mép đất
- Đừng lạm dụng, có nút tắt rung
? Quay lại video trước và sau khi thêm hiệu ứng, bạn chọn bản nào?

### game-thiet-ke-man | Thiết kế màn và độ khó | 4
Màn chơi tốt tự dạy người chơi mà không cần đọc hướng dẫn.
- Giới thiệu một thứ mới ở nơi an toàn, sau đó mới tăng thử thách
- Xen kẽ căng và nghỉ
- Thua thì chơi lại nhanh
? Người chưa từng chơi có qua được màn 1 mà không cần bạn chỉ không?

### game-giao-dien | Menu, tạm dừng và lưu game | 4
Những phần ít ai khen nhưng thiếu là thấy ngay.
- Menu, tạm dừng, chơi lại, cài đặt âm lượng
- Lưu tiến trình ra file, đọc lại an toàn khi file hỏng
- Chữ đủ to trên màn hình nhỏ
? Tắt game giữa chừng rồi mở lại, người chơi mất những gì?

### game-choi-thu | Cho người khác chơi thử | 3
Bạn đã chơi game của mình cả trăm lần nên không còn thấy chỗ khó hiểu. Người lạ sẽ thấy ngay.
- Ngồi im quan sát, đừng chỉ cách chơi
- Ghi lại chỗ họ dừng, chỗ họ cười, chỗ họ bỏ
- Sửa vấn đề nhiều người cùng gặp trước
? Ba người chơi thử vướng ở cùng một chỗ, đó là lỗi của ai?

### game-xuat-ban | Đưa game đến người chơi | 3
Phát hành một game nhỏ là cột mốc đáng tự hào, và bạn sẽ học được những điều không có trong bài học nào.
- Xuất bản bản web hoặc bản máy tính
- Trang giới thiệu có ảnh, mô tả ngắn, cách điều khiển
- Đăng lên itch.io, bạn nhỏ thì nhờ bố mẹ tạo tài khoản
? Người lạ xem trang game có hiểu cách chơi trong 10 giây không?
> https://itch.io/docs/creators/getting-started itch.io: Getting started

### game-jam | Tham gia game jam | 10
Làm một game trong vài ngày theo chủ đề cho sẵn. Vui, có hạn chót thật và gặp nhiều người cùng sở thích.
- Chọn ý tưởng nhỏ hơn bạn nghĩ
- Có bản chơi được ngay trong nửa thời gian đầu
? Nếu chỉ còn 3 giờ, bạn cắt tính năng nào?
> https://itch.io/jams Danh sách game jam trên itch.io
