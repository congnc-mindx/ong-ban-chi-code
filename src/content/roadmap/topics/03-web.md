### web-hoat-dong | Web hoạt động thế nào | 2
Gõ một địa chỉ rồi trang hiện ra, ở giữa có cả một chuyến đi. Hiểu chuyến đi đó thì gặp lỗi bạn biết phải nhìn vào đâu.
- Trình duyệt gửi yêu cầu, máy chủ trả về HTML, CSS, JavaScript
- DNS đổi tên miền thành địa chỉ máy chủ
- Frontend là phần người dùng thấy, backend là phần xử lý phía sau
? Kể lại điều xảy ra từ lúc bấm Enter đến lúc trang hiện lên.
> https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website MDN: Your first website

### cong-cu-code | VS Code và công cụ lập trình | 2
Một trình soạn thảo tốt tô màu code, gợi ý và báo lỗi sớm. Cài một lần, dùng nhiều năm.
- Mở cả thư mục dự án, không mở từng file lẻ
- Tiện ích nên có: định dạng tự động, chạy trang xem trước
- Bật tự động lưu và tự định dạng khi lưu
? Bạn tìm một từ trong toàn bộ dự án bằng phím tắt nào?
> https://code.visualstudio.com/docs Tài liệu VS Code

### devtools | Công cụ kiểm tra trong trình duyệt | 2
Bấm F12 là nhìn được bên trong bất kỳ trang web nào. Người làm web mở cửa sổ này suốt cả ngày.
- Elements: xem và sửa thử HTML, CSS
- Console: đọc lỗi và thử JavaScript
- Network: xem trang tải những gì, cái nào hỏng
- Chế độ giả lập điện thoại
? Đổi thử màu tiêu đề của một trang bất kỳ, rồi tải lại xem chuyện gì xảy ra.
> https://developer.chrome.com/docs/devtools Tài liệu Chrome DevTools

### html-cau-truc | HTML: khung của trang | 4
HTML nói cho trình duyệt biết đâu là tiêu đề, đâu là đoạn văn, đâu là ảnh. Khung chắc thì trang trí mới dễ.
- Cấu trúc html, head, body
- Tiêu đề h1 đến h6, đoạn văn, danh sách, liên kết, ảnh
- Ảnh phải có alt mô tả
- Lồng thẻ đúng thứ tự, mở thẻ nào thì đóng thẻ đó
? Bỏ hết CSS đi, trang của bạn đọc còn hiểu không?
> theory:htmlcss/cau-truc-trang
> theory:htmlcss/the-thuong-dung
> https://web.dev/learn/html web.dev: Learn HTML

### html-form | Form nhập liệu | 2
Đăng nhập, tìm kiếm, đặt hàng đều là form. Làm form tốt là làm cho người dùng đỡ gõ sai.
- Mỗi ô nhập có label đi kèm
- Chọn đúng loại: email, number, date để điện thoại hiện đúng bàn phím
- Kiểm tra dữ liệu bằng required, min, max
? Bấm vào chữ của nhãn thì con trỏ có nhảy vào ô nhập không?
> theory:htmlcss/form
> https://web.dev/learn/forms web.dev: Learn Forms

### html-ngu-nghia | HTML ngữ nghĩa và tiếp cận | 3
Dùng header, nav, main, button thay vì toàn div giúp máy đọc màn hình, công cụ tìm kiếm và cả đồng đội hiểu trang của bạn.
- Bấm được thì dùng button, đi trang khác thì dùng a
- Dùng được toàn bộ trang chỉ bằng phím Tab và Enter
- Chữ và nền đủ tương phản
? Cất chuột đi, bạn có dùng được trang của mình không?
> https://web.dev/learn/accessibility web.dev: Learn Accessibility
> https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility MDN: Accessibility

### css-co-ban | CSS căn bản | 3
CSS lo phần nhìn: màu, chữ, khoảng cách. Hiểu cách CSS chọn phần tử thì sẽ hết cảnh "viết đúng mà không ăn".
- Bộ chọn theo thẻ, class, id
- Luật nào thắng khi hai luật cùng áp lên một phần tử
- Ưu tiên class, hạn chế id và !important
? Hai class cùng đặt màu cho một thẻ, màu nào được dùng?
> theory:htmlcss/css-co-ban
> https://web.dev/learn/css web.dev: Learn CSS

### css-hop | Box model, màu và chữ | 3
Mọi thứ trên trang đều là những chiếc hộp. Nắm được padding, border, margin là nắm được khoảng cách.
- `box-sizing: border-box` để tính kích thước dễ hơn
- padding ở trong viền, margin ở ngoài viền
- Dùng rem cho cỡ chữ, giới hạn chiều dài dòng cho dễ đọc
? Hộp rộng 200px, padding 20px thì thực tế rộng bao nhiêu? Trả lời cho cả hai kiểu box-sizing.
> theory:htmlcss/box-model
> theory:htmlcss/mau-chu

### css-flexbox | Flexbox | 3
Xếp các phần tử theo hàng hoặc cột: thanh menu, dãy nút, thẻ sản phẩm. Đây là công cụ dàn trang dùng nhiều nhất.
- Trục chính và trục phụ
- `justify-content`, `align-items`, gap
- `flex-wrap` để tự xuống dòng
? Căn một hộp vào chính giữa màn hình bằng ba dòng CSS.
> theory:htmlcss/flexbox

### css-grid | CSS Grid | 3
Khi cần cả hàng lẫn cột cùng lúc như thư viện ảnh hay trang tổng quan, Grid gọn hơn Flexbox.
- `grid-template-columns` và đơn vị fr
- `repeat(auto-fit, minmax(...))` để tự đổi số cột
- Grid cho bố cục lớn, Flexbox cho phần nhỏ bên trong
? Làm lưới ảnh tự đổi từ 4 cột xuống 1 cột mà không cần media query.
> theory:htmlcss/grid
> https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout MDN: CSS layout

### css-responsive | Trang đẹp trên mọi màn hình | 3
Phần lớn người xem sẽ mở trang của bạn trên điện thoại. Làm cho màn hình nhỏ trước rồi mở rộng dần sẽ nhẹ đầu hơn.
- Thẻ meta viewport
- Media query và cách làm mobile-first
- Ảnh không tràn khung, nút đủ to để ngón tay bấm
? Thu cửa sổ còn 360px, có phần nào phải cuộn ngang không?
> theory:htmlcss/responsive
> https://web.dev/learn/design web.dev: Learn Responsive Design

### css-chuyen-dong | Hiệu ứng và chuyển động | 3
Một chút chuyển động giúp người dùng hiểu điều gì vừa xảy ra. Nhiều quá thì gây rối.
- transition cho thay đổi khi rê chuột, bấm
- animation với keyframes
- Tôn trọng `prefers-reduced-motion` cho người dễ chóng mặt
? Hiệu ứng này giúp người dùng hiểu hơn, hay chỉ để cho vui?

### html-css-luyen | Luyện HTML và CSS | 5
Đọc hiểu là một chuyện, tự dựng được trang từ một tấm ảnh lại là chuyện khác. Hãy làm nhiều trang nhỏ.
- Dựng lại một trang có sẵn để luyện mắt
- Làm bài có chấm tự động để biết mình hổng chỗ nào
? Nhìn một trang bất kỳ, bạn có vẽ ra được các hộp của nó không?
> theory:htmlcss/du-an
> practice:htmlcss
> course:web-basic-01
> playground:web Mở sân chơi HTML, CSS, JS

### js-co-ban | JavaScript: biến, điều kiện, vòng lặp | 5
JavaScript làm cho trang biết phản hồi. Nếu đã học Scratch hoặc Python, phần này chủ yếu là làm quen cách viết mới.
- const là mặc định, let khi cần thay đổi, tránh var
- So sánh bằng === để không bị đổi kiểu ngầm
- if, for, for...of, while
? "5" == 5 và "5" === 5 khác nhau thế nào?
> theory:javascript/lam-quen
> theory:javascript/bien
> theory:javascript/dieu-kien
> theory:javascript/vong-lap

### js-ham | Hàm trong JavaScript | 3
Hàm trong JavaScript còn có thể truyền đi như một giá trị. Cả phần sự kiện và React sau này đều dựa vào ý này.
- Hàm thường và hàm mũi tên
- Tham số mặc định, giá trị trả về
- Truyền hàm vào hàm khác (callback)
? Phân biệt luu và luu() khi gắn vào nút bấm.
> theory:javascript/ham

### js-du-lieu | Mảng, object và chuỗi | 5
Dữ liệu thật thường là một mảng các object: danh sách bài hát, sản phẩm, học sinh. Thành thạo phần này là bạn đã sẵn sàng gọi API.
- map, filter, find, reduce
- Lấy giá trị bằng destructuring, sao chép bằng ...
- Template string với dấu huyền
? Từ danh sách học sinh, lấy ra tên những bạn trên 8 điểm trong một dòng.
> theory:javascript/mang
> theory:javascript/object
> theory:javascript/chuoi
> theory:javascript/ham-mang

### js-dom | DOM và sự kiện | 5
DOM là bản đồ của trang để JavaScript tìm và sửa. Sự kiện cho bạn biết người dùng vừa làm gì.
- `querySelector`, `textContent`, `classList`
- `addEventListener` với click, input, submit
- `preventDefault` để form không tải lại trang
- Dùng `textContent` cho chữ người dùng nhập, tránh `innerHTML`
? Làm nút đếm số lần bấm mà không xem lại bài.
> theory:javascript/dom
> theory:javascript/su-kien
> https://javascript.info/events javascript.info: Events

### js-luu-tru | Lưu dữ liệu trên trình duyệt | 2
`localStorage` giúp trang nhớ được lựa chọn của người dùng sau khi tải lại, chưa cần máy chủ.
- Chỉ lưu được chuỗi, dùng `JSON.stringify` và `JSON.parse`
- Không lưu mật khẩu hay thông tin nhạy cảm
- Dữ liệu chỉ nằm trên đúng trình duyệt đó
? Mở trang trên máy khác thì dữ liệu `localStorage` có theo sang không?
> https://javascript.info/localstorage javascript.info: LocalStorage

### js-luyen | Luyện JavaScript | 6
Làm bài nhỏ đều đặn để cú pháp tự nhiên như gõ chữ, rồi làm một dự án có hướng dẫn.
- Tự giải trước, sau đó xem cách khác gọn hơn
- Sửa lại dự án mẫu theo ý mình
? Giải lại một bài cũ mà không nhìn lời giải.
> theory:javascript/du-an
> practice:javascript
> course:js-core-02

### js-module | Chia code thành module | 2
Khi file dài hàng trăm dòng, hãy tách theo nhiệm vụ. import và export giúp mỗi file chỉ lo một chuyện.
- export có tên và export default
- Trình duyệt cần `type="module"` và chạy qua máy chủ cục bộ
? Phần tính toán của bạn có tách khỏi phần hiển thị chưa?
> https://javascript.info/modules javascript.info: Modules

### js-bat-dong-bo | Bất đồng bộ: Promise, async/await | 5
Chờ dữ liệu từ mạng mất thời gian, trang không thể đứng yên để đợi. Đây là phần nhiều bạn thấy khó, cứ đi chậm.
- Promise là "lời hứa" sẽ có kết quả sau
- async/await giúp code đọc như từng bước bình thường
- Luôn bắt lỗi bằng `try/catch`
? Đoán thứ tự in ra khi có setTimeout 0 giây nằm giữa hai console.log.
> https://javascript.info/async javascript.info: Promises, async/await

### goi-api | Gọi API bằng fetch | 4
Từ đây trang của bạn dùng được dữ liệu thật: thời tiết, phim, bản đồ.
- fetch chỉ báo lỗi khi mất mạng, còn 404 hay 500 phải tự kiểm tra `response.ok`
- Ba trạng thái phải có: đang tải, có dữ liệu, bị lỗi
- Khóa bí mật không được để trong code frontend
? Tắt mạng rồi mở trang, người dùng thấy gì?
> https://javascript.info/fetch javascript.info: Fetch

### npm-vite | npm và Vite | 3
npm cài thư viện, Vite chạy thử và đóng gói dự án. Đây là bộ khởi đầu của phần lớn dự án frontend mới.
- `package.json` ghi thư viện và lệnh chạy
- Không đưa `node_modules` lên Git
- `npm run dev` khi làm, `npm run build` khi xuất bản
? Xóa `node_modules` rồi, làm sao có lại?
> https://vite.dev/guide/ Vite: Getting Started

### tailwind | Tailwind CSS | 3
Viết kiểu ngay trong class thay vì đặt tên và nhảy qua lại giữa các file. Nên học sau khi đã vững CSS gốc.
- Class nhỏ ghép lại: flex, gap-4, rounded-xl
- Tiền tố md:, lg: cho màn hình lớn, dark: cho nền tối
- Lặp lại nhiều thì tách thành component
? Bạn đọc được class đó tương ứng với dòng CSS nào không?
> https://tailwindcss.com/docs/installation Tailwind CSS: Installation

### react-co-ban | React: component và props | 6
React chia giao diện thành các mảnh ghép dùng lại được. Đây là lựa chọn mình gợi ý vì có nhiều tài liệu và việc làm, website này cũng làm bằng React.
- Component là hàm trả về giao diện
- props truyền từ cha xuống con, không sửa trong con
- Hiển thị danh sách bằng map, mỗi phần tử có key ổn định
? Nhìn một trang bất kỳ, bạn sẽ chia nó thành những component nào?
> https://react.dev/learn React: Quick Start
> https://react.dev/learn/describing-the-ui React: Describing the UI
> course:react-tailwind-pro-03

### vue | Vue | 6
Vue có cú pháp gần HTML nên nhiều người thấy dễ vào hơn. Nếu nhóm hoặc trường của bạn dùng Vue thì cứ học Vue, tư duy component giống React.
- Template, dữ liệu phản ứng, chỉ thị v-if, v-for
- Single File Component gộp HTML, JS, CSS của một phần
? Bạn chọn Vue vì lý do gì, và lý do đó có hợp với dự án không?
> https://vuejs.org/guide/introduction.html Vue: Introduction

### svelte | Svelte | 6
Svelte xử lý phần lớn công việc lúc đóng gói, code thường ngắn gọn. Cộng đồng nhỏ hơn React, hợp với người thích thử.
- Biến phản ứng, sự kiện, component
- Có khóa hướng dẫn tương tác ngay trên trang chính thức
? Viết lại nút đếm bằng Svelte và so với bản JavaScript thuần.
> https://svelte.dev/tutorial Svelte: Tutorial

### react-state | State và sự kiện trong React | 6
State là trí nhớ của component. Đổi state, React tự vẽ lại phần cần đổi.
- `useState`, cập nhật bằng giá trị mới chứ không sửa trực tiếp
- Đưa state lên component cha khi hai component cùng cần
- Cái gì tính được từ dữ liệu sẵn có thì đừng cất thành state
? Vì sao push vào mảng state mà giao diện không đổi?
> https://react.dev/learn/state-a-components-memory React: State

### react-effect | Effect và lấy dữ liệu | 4
`useEffect` để đồng bộ với thứ nằm ngoài React như mạng hay bộ đếm giờ. Nhiều lỗi khó chịu đến từ việc dùng effect khi không cần.
- Mảng phụ thuộc quyết định khi nào chạy lại
- Dọn dẹp trong hàm return
- Tính toán từ props và state thì không cần effect
? Effect của bạn chạy mấy lần? Kiểm tra bằng console.log.
> https://react.dev/learn/synchronizing-with-effects React: Synchronizing with Effects

### react-router | Nhiều trang và đường dẫn | 3
Ứng dụng có nhiều màn hình cần đường dẫn riêng để người dùng chia sẻ và bấm nút quay lại.
- Đường dẫn động như /bai-hat/12
- Trang 404 cho địa chỉ không tồn tại
- Tải trang nào khi cần trang đó
? Gửi liên kết trang con cho bạn bè, họ mở có đúng trang không?
> https://reactrouter.com/home React Router

### typescript | TypeScript | 6
TypeScript là JavaScript có thêm kiểu dữ liệu, giúp bắt lỗi ngay lúc gõ. Dự án càng đông người càng thấy đáng.
- Kiểu cho biến, tham số, object
- Để TypeScript tự suy ra kiểu khi có thể
- Tránh lạm dụng any
? Lỗi gần nhất của bạn có phải loại TypeScript bắt được không?
> https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html TypeScript for JavaScript Programmers

### test-frontend | Kiểm thử giao diện | 5
Không cần test mọi thứ. Hãy test phần tính toán quan trọng và vài luồng chính mà hỏng là người dùng không dùng được.
- Test đơn vị cho hàm tính toán
- Test luồng thật bằng trình duyệt tự động
- Test theo cách người dùng thao tác, không theo tên biến bên trong
? Nếu chỉ được viết ba test cho dự án, bạn chọn gì?
> https://vitest.dev/guide/ Vitest: Getting Started
> https://web.dev/learn/testing web.dev: Learn Testing

### web-hieu-nang | Tốc độ tải trang | 3
Trang chậm thì người dùng bỏ đi trước khi kịp xem. Đo trước, sửa sau, đừng đoán.
- Ảnh thường là thủ phạm số một: nén, đúng kích thước, tải khi cần
- Giảm JavaScript tải lần đầu
- Đo bằng Lighthouse trong DevTools
? Trang của bạn nặng bao nhiêu MB, phần nào nặng nhất?
> https://web.dev/learn/performance web.dev: Learn Performance

### web-bao-mat | Bảo mật cho người làm web | 3
Người dùng tin tưởng giao dữ liệu cho bạn. Vài nguyên tắc cơ bản chặn được phần lớn lỗi phổ biến.
- Không tin dữ liệu người dùng nhập, kiểm tra lại ở máy chủ
- XSS: không chèn HTML lạ vào trang
- Khóa bí mật không nằm trong code frontend hay trên GitHub
- Luôn dùng HTTPS
? Dán `<img src=x onerror=alert(1)>` vào ô bình luận của bạn, chuyện gì xảy ra?
> https://owasp.org/Top10/ OWASP Top 10

### web-seo | SEO và chia sẻ liên kết | 2
Để Google hiểu trang và để liên kết gửi lên mạng xã hội có ảnh, có tiêu đề.
- title và meta description riêng cho từng trang
- Thẻ Open Graph cho ảnh xem trước
- Tiêu đề theo thứ bậc, địa chỉ dễ đọc
? Gửi liên kết trang của bạn vào nhóm chat, có hiện ảnh và tiêu đề không?
> https://developers.google.com/search/docs/fundamentals/seo-starter-guide Google: SEO Starter Guide

### firebase | Firebase: có backend mà chưa cần viết server | 5
Đăng nhập, cơ sở dữ liệu, lưu file có sẵn để gọi từ frontend. Hợp cho dự án cá nhân và sản phẩm thử nghiệm.
- Authentication, Firestore, Hosting
- Phân quyền nằm ở Security Rules, viết Rules cẩn thận
- Theo dõi hạn mức miễn phí
? Người lạ có đọc được dữ liệu của người khác trong dự án của bạn không?
> https://firebase.google.com/docs/web/setup Firebase: Web setup

### portfolio | Portfolio và hồ sơ | 6
Nhà tuyển dụng hay thầy cô đều muốn xem bạn làm được gì. Hai ba dự án chỉn chu có giá trị hơn mười dự án dang dở.
- Mỗi dự án: đường dẫn chạy thử, mã nguồn, vấn đề đã giải quyết
- README rõ ràng, có ảnh chụp
- Nói thật phần nào mình làm, phần nào theo hướng dẫn
? Người lạ mở dự án của bạn, 30 giây sau có hiểu nó làm gì không?
> blog:cach-viet-readme-hay
