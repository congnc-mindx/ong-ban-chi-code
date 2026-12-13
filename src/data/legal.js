// =============================================================
//  THÔNG TIN PHÁP LÝ & CHÍNH SÁCH CỦA WEBSITE
//  Căn cứ: Luật Thương mại điện tử 2025 (122/2025/QH15) và Nghị định 248/2026/NĐ-CP
//  (hiệu lực 01/7/2026); Luật Bảo vệ dữ liệu cá nhân 2025 (91/2025/QH15) và
//  Nghị định 356/2025/NĐ-CP (hiệu lực 01/01/2026); Luật Bảo vệ quyền lợi người
//  tiêu dùng 2023 (19/2023/QH15).
//
//  VIỆC CẦN LÀM:
//  1. Điền đủ các ô "" trong OWNER bên dưới. Ô nào còn trống sẽ hiện chữ
//     "Đang cập nhật" màu vàng trên web để bạn dễ nhận ra.
//  2. Thông tin ở đây phải TRÙNG KHỚP với tờ khai thông báo website nộp trên
//     Cổng Dịch vụ công quốc gia / online.gov.vn.
//  3. Sau khi được xác nhận thông báo, dán đường dẫn xác nhận vào
//     OWNER.moitUrl và đặt ảnh biểu tượng vào public/legal/da-thong-bao.png.
//  4. Đọc lại các con số trong POLICY (thời hạn hoàn tiền, thời gian phản hồi…):
//     đó là mức đề xuất, bạn có thể đổi theo cách mình kinh doanh.
// =============================================================

export const OWNER = {
  brand: 'Ông Bạn Chí Code',
  domain: 'congnc-mindx.github.io/ong-ban-chi-code',

  // Loại chủ thể: 'ca-nhan' | 'ho-kinh-doanh' | 'doanh-nghiep'
  type: 'ca-nhan',

  // Tên chủ sở hữu website: họ tên cá nhân, tên hộ kinh doanh hoặc tên doanh nghiệp
  // đúng như trên giấy tờ đăng ký.
  name: 'Nguyễn Chí Công',
  // Người đại diện theo pháp luật / người chịu trách nhiệm quản lý website.
  representative: '',
  // Mã số thuế (cá nhân: mã số thuế cá nhân).
  taxCode: '',
  // Số Giấy chứng nhận đăng ký hộ kinh doanh / doanh nghiệp (để trống nếu là cá nhân).
  businessRegNo: '',
  businessRegDate: '', // ví dụ '15/08/2026'
  businessRegPlace: '', // ví dụ 'Phòng Tài chính - Kế hoạch UBND phường …'
  // Địa chỉ: cá nhân ghi nơi cư trú; hộ kinh doanh / doanh nghiệp ghi trụ sở đã đăng ký.
  address: 'Gia Lâm, Hà Nội',

  phone: '',
  email: 'ngchicong.dev@gmail.com',
  zalo: '', // số Zalo hoặc đường dẫn

  // Mạng xã hội hiện ở chân trang. KIỂM TRA LẠI đường dẫn TikTok và Facebook
  // cho đúng trang của bạn (để '' nếu chưa có thì nút đó sẽ ẩn).
  youtube: 'https://www.youtube.com/@ongbanchicode',
  tiktok: 'https://www.tiktok.com/@ongbanchicode',
  facebook: 'https://www.facebook.com/ongbanchicode',
  github: 'https://github.com/congnc-mindx',
  supportHours: '8:00 – 21:00, Thứ Hai đến Chủ nhật',

  // Sau khi được xác nhận thông báo website:
  moitUrl: '', // đường dẫn trang xác nhận trên online.gov.vn
  moitBadge: 'legal/da-thong-bao.png', // ảnh biểu tượng, đặt trong thư mục public/
};

// Các con số dùng chung trong chính sách (sửa ở đây, nội dung các trang tự cập nhật).
export const POLICY = {
  updatedAt: '08/12/2026',
  refundDays: 7, // số ngày được yêu cầu hoàn tiền kể từ khi mua
  refundMaxProgress: 20, // % nội dung khóa học tối đa đã học để vẫn được hoàn tiền
  refundProcessDays: 7, // số ngày làm việc hoàn tiền sau khi duyệt
  complaintReplyHours: 24, // giờ làm việc phản hồi tiếp nhận khiếu nại
  complaintResolveDays: 7, // ngày làm việc giải quyết khiếu nại
  activationHours: 24, // giờ kích hoạt khóa học tối đa khi thanh toán chuyển khoản
  pricesIncludeTax: true, // giá niêm yết đã gồm thuế theo quy định
};

const P = POLICY;
const contactLine = () =>
  [OWNER.email && `email ${OWNER.email}`, OWNER.phone && `điện thoại/Zalo ${OWNER.phone}`]
    .filter(Boolean)
    .join(', ') || 'các kênh liên hệ ở chân trang';

// =============================================================
//  NỘI DUNG CÁC TRANG CHÍNH SÁCH
//  Mỗi trang: { id, title, short, sections: [{ heading, body: [đoạn văn | { list: [...] }] }] }
// =============================================================
export const LEGAL_DOCS = [
  {
    id: 'gioi-thieu',
    title: 'Giới thiệu & thông tin chủ sở hữu',
    short: 'Giới thiệu',
    sections: [
      {
        heading: 'Về Ông Bạn Chí Code',
        body: [
          `${OWNER.brand} là website học lập trình trực tuyến: luyện code tương tác miễn phí và bán các khóa học trực tuyến (khóa Pro) về lập trình web, JavaScript, React, Python, thuật toán và Firebase.`,
          'Khóa học được cung cấp dưới dạng nội dung số (video, bài đọc, bài tập) học trực tiếp trên website sau khi tài khoản được mở khóa; không có hàng hóa vật lý giao đi.',
        ],
      },
      {
        heading: 'Thông tin chủ sở hữu website',
        body: ['__OWNER_TABLE__'],
      },
    ],
  },
  {
    id: 'dieu-khoan',
    title: 'Điều khoản sử dụng & điều kiện giao dịch chung',
    short: 'Điều khoản sử dụng',
    sections: [
      {
        heading: '1. Phạm vi áp dụng',
        body: [
          `Điều khoản này áp dụng cho mọi người dùng truy cập, đăng ký tài khoản, luyện code và mua khóa học trên website ${OWNER.brand}. Khi tạo tài khoản hoặc thanh toán, bạn xác nhận đã đọc, hiểu và đồng ý với Điều khoản này cùng các chính sách liên quan.`,
          'Người dùng chưa đủ 16 tuổi nên đăng ký và mua khóa học với sự đồng ý, giám sát của cha mẹ hoặc người giám hộ.',
        ],
      },
      {
        heading: '2. Tài khoản người dùng',
        body: [{
          list: [
            'Bạn cung cấp thông tin đăng ký chính xác và tự bảo mật mật khẩu của mình.',
            'Mỗi tài khoản dành cho một người học; không chia sẻ, cho thuê hoặc bán lại tài khoản.',
            'Chúng tôi có quyền tạm khóa tài khoản vi phạm Điều khoản (chia sẻ trái phép, gian lận thanh toán, phát tán nội dung khóa học) sau khi đã thông báo cho bạn.',
          ],
        }],
      },
      {
        heading: '3. Quy trình mua khóa học',
        body: [{
          list: [
            'Bước 1: Chọn khóa học, xem lộ trình, thời lượng, giá và thêm vào giỏ hàng.',
            'Bước 2: Kiểm tra giỏ hàng, nhập mã giảm giá (nếu có) và xem tổng tiền thanh toán.',
            'Bước 3: Đánh dấu đồng ý Điều khoản và Chính sách hoàn tiền, chọn phương thức và thanh toán.',
            'Bước 4: Hệ thống xác nhận đơn và mở khóa khóa học trong mục "Khóa học của tôi" của tài khoản. Hợp đồng mua bán được giao kết khi chúng tôi xác nhận đơn hàng thành công.',
          ],
        }],
      },
      {
        heading: '4. Giá và khuyến mại',
        body: [
          `Giá khóa học niêm yết bằng Việt Nam đồng (VNĐ)${P.pricesIncludeTax ? ', đã bao gồm thuế theo quy định' : ''}, không phát sinh phí giao hàng hay phí ẩn. Mã giảm giá chỉ áp dụng theo điều kiện công bố tại thời điểm sử dụng và không quy đổi thành tiền mặt.`,
        ],
      },
      {
        heading: '5. Quyền và nghĩa vụ của người học',
        body: [{
          list: [
            'Được cung cấp đầy đủ, trung thực thông tin về khóa học trước khi mua; được học đúng nội dung đã công bố.',
            'Được hỗ trợ kỹ thuật, khiếu nại và yêu cầu hoàn tiền theo các chính sách trên website.',
            'Không sao chép, ghi hình, tải về, chia sẻ hoặc bán lại nội dung khóa học dưới mọi hình thức.',
            'Không dùng công cụ luyện code để chạy mã độc, tấn công hoặc làm gián đoạn hệ thống.',
          ],
        }],
      },
      {
        heading: '6. Quyền và nghĩa vụ của chủ sở hữu website',
        body: [{
          list: [
            'Công khai đầy đủ thông tin chủ sở hữu, khóa học, giá và các chính sách giao dịch.',
            'Cung cấp khóa học đúng nội dung, thời lượng đã công bố; báo trước khi thay đổi nội dung đáng kể.',
            'Bảo vệ dữ liệu cá nhân của người học theo Chính sách bảo vệ dữ liệu cá nhân.',
            'Tiếp nhận và giải quyết khiếu nại, hoàn tiền theo đúng cam kết.',
          ],
        }],
      },
      {
        heading: '7. Sở hữu trí tuệ',
        body: [
          `Toàn bộ video, bài giảng, bài tập, mã nguồn mẫu, logo và nhận diện thương hiệu ${OWNER.brand} thuộc quyền sở hữu của chủ sở hữu website hoặc được cấp phép hợp pháp. Mua khóa học là mua quyền truy cập để học cá nhân, không phải mua quyền sở hữu nội dung.`,
        ],
      },
      {
        heading: '8. Giải quyết tranh chấp & luật áp dụng',
        body: [
          'Điều khoản này được điều chỉnh theo pháp luật Việt Nam. Tranh chấp được ưu tiên giải quyết bằng thương lượng, hòa giải theo Chính sách giải quyết khiếu nại; nếu không thành, các bên có quyền yêu cầu cơ quan nhà nước có thẩm quyền hoặc Tòa án giải quyết.',
          `Chúng tôi có thể cập nhật Điều khoản; bản mới có hiệu lực kể từ khi đăng trên website và không áp dụng ngược cho đơn hàng đã thanh toán trước đó. Cập nhật lần cuối: ${P.updatedAt}.`,
        ],
      },
    ],
  },
  {
    id: 'bao-mat',
    title: 'Chính sách bảo vệ dữ liệu cá nhân',
    short: 'Bảo vệ dữ liệu cá nhân',
    sections: [
      {
        heading: '1. Căn cứ',
        body: [
          'Chính sách được xây dựng theo Luật Bảo vệ dữ liệu cá nhân 2025, Nghị định 356/2025/NĐ-CP, Luật Thương mại điện tử 2025 và Luật Bảo vệ quyền lợi người tiêu dùng 2023. Chúng tôi chỉ xử lý dữ liệu cá nhân khi có sự đồng ý của bạn, trừ trường hợp pháp luật quy định khác.',
        ],
      },
      {
        heading: '2. Dữ liệu chúng tôi thu thập',
        body: [{
          list: [
            'Thông tin tài khoản: tên hiển thị, email, mật khẩu (được mã hóa).',
            'Thông tin giao dịch: khóa học đã mua, số tiền, thời gian, mã giao dịch thanh toán. Chúng tôi không lưu số thẻ hay mật khẩu ngân hàng.',
            'Dữ liệu học tập: bài đã giải, điểm XP, chuỗi ngày học (streak), tiến độ khóa học.',
            'Dữ liệu kỹ thuật: loại trình duyệt, thiết bị, dữ liệu lưu trên trình duyệt (localStorage) để ghi nhớ đăng nhập và tiến độ.',
          ],
        }, 'Chúng tôi không thu thập dữ liệu cá nhân nhạy cảm.'],
      },
      {
        heading: '3. Mục đích xử lý',
        body: [{
          list: [
            'Tạo và quản lý tài khoản, mở khóa khóa học đã mua.',
            'Lưu tiến độ học, chấm bài và cấp huy hiệu.',
            'Xác nhận thanh toán, xuất chứng từ, hoàn tiền và giải quyết khiếu nại.',
            'Gửi thông báo cần thiết về tài khoản, khóa học. Thư giới thiệu/quảng cáo chỉ gửi khi bạn đồng ý và bạn có thể hủy nhận bất cứ lúc nào.',
          ],
        }],
      },
      {
        heading: '4. Thời gian lưu trữ',
        body: [
          'Dữ liệu tài khoản và học tập được lưu trong thời gian tài khoản còn hoạt động. Khi bạn yêu cầu xóa tài khoản, dữ liệu được xóa hoặc ẩn danh, trừ chứng từ giao dịch phải lưu theo pháp luật về kế toán, thuế.',
        ],
      },
      {
        heading: '5. Chia sẻ dữ liệu',
        body: [
          'Chúng tôi không mua bán dữ liệu cá nhân. Dữ liệu chỉ được chia sẻ khi cần thiết cho: đơn vị trung gian thanh toán để xử lý giao dịch; nhà cung cấp hạ tầng lưu trữ (máy chủ, cơ sở dữ liệu) có cam kết bảo mật; cơ quan nhà nước có thẩm quyền khi có yêu cầu theo quy định pháp luật.',
        ],
      },
      {
        heading: '6. Quyền của bạn',
        body: [{
          list: [
            'Được biết về việc xử lý dữ liệu cá nhân của mình.',
            'Đồng ý hoặc rút lại sự đồng ý.',
            'Xem, chỉnh sửa hoặc yêu cầu chỉnh sửa dữ liệu.',
            'Yêu cầu xóa dữ liệu, hạn chế hoặc phản đối việc xử lý dữ liệu.',
            'Yêu cầu cung cấp dữ liệu; khiếu nại, tố cáo, khởi kiện và yêu cầu bồi thường theo quy định.',
          ],
        }, `Gửi yêu cầu qua ${contactLine()}. Chúng tôi xác nhận đã nhận yêu cầu và xử lý trong thời hạn pháp luật quy định.`],
      },
      {
        heading: '7. Bảo mật dữ liệu',
        body: [
          'Website dùng kết nối mã hóa HTTPS; mật khẩu được mã hóa một chiều; quyền truy cập dữ liệu được giới hạn cho người có trách nhiệm. Khi xảy ra sự cố lộ lọt dữ liệu, chúng tôi sẽ thông báo cho bạn và cơ quan chức năng theo quy định.',
        ],
      },
      {
        heading: '8. Đơn vị xử lý dữ liệu & liên hệ',
        body: ['__OWNER_SHORT__', `Cập nhật lần cuối: ${P.updatedAt}.`],
      },
    ],
  },
  {
    id: 'thanh-toan',
    title: 'Chính sách thanh toán',
    short: 'Thanh toán',
    sections: [
      {
        heading: '1. Phương thức thanh toán',
        body: [{
          list: [
            'Chuyển khoản ngân hàng / quét mã VietQR (nội dung chuyển khoản theo mã đơn hiển thị khi thanh toán).',
            'Ví điện tử, thẻ nội địa hoặc thẻ quốc tế qua cổng thanh toán (khi được tích hợp).',
          ],
        }, 'Chúng tôi không yêu cầu bạn cung cấp mật khẩu, mã OTP hay thông tin thẻ qua tin nhắn, điện thoại hoặc email.'],
      },
      {
        heading: '2. Xác nhận thanh toán',
        body: [
          `Thanh toán qua cổng được xác nhận ngay. Chuyển khoản được đối soát và kích hoạt khóa học chậm nhất trong ${P.activationHours} giờ. Nếu quá thời hạn mà khóa học chưa mở, vui lòng liên hệ ${contactLine()} kèm ảnh chụp giao dịch.`,
        ],
      },
      {
        heading: '3. Chứng từ',
        body: ['Bạn có thể yêu cầu chứng từ/hóa đơn cho giao dịch theo quy định pháp luật về hóa đơn bằng cách gửi email kèm mã đơn hàng.'],
      },
      {
        heading: '4. Hoàn tiền',
        body: ['Tiền hoàn được trả về đúng tài khoản/phương thức bạn đã thanh toán, theo Chính sách đổi trả & hoàn tiền.'],
      },
    ],
  },
  {
    id: 'kich-hoat',
    title: 'Chính sách giao nhận & kích hoạt khóa học',
    short: 'Giao nhận & kích hoạt',
    sections: [
      {
        heading: '1. Hình thức cung cấp',
        body: [
          'Khóa học là nội dung số, được cung cấp trực tuyến trên website, không giao hàng vật lý và không tính phí vận chuyển. Phạm vi cung cấp: toàn quốc và mọi nơi có kết nối Internet.',
        ],
      },
      {
        heading: '2. Thời gian kích hoạt',
        body: [
          `Khóa học được mở trong mục "Khóa học của tôi" của tài khoản ngay khi thanh toán được xác nhận, chậm nhất ${P.activationHours} giờ với hình thức chuyển khoản.`,
        ],
      },
      {
        heading: '3. Thời hạn truy cập',
        body: [
          'Bạn được truy cập khóa học không giới hạn thời gian kể từ khi kích hoạt, trừ khi trang khóa học ghi rõ thời hạn khác. Trường hợp website ngừng hoạt động, chúng tôi sẽ thông báo trước và có phương án hỗ trợ người học.',
        ],
      },
    ],
  },
  {
    id: 'hoan-tien',
    title: 'Chính sách đổi trả & hoàn tiền',
    short: 'Đổi trả & hoàn tiền',
    sections: [
      {
        heading: '1. Trường hợp được hoàn tiền',
        body: [{
          list: [
            `Yêu cầu trong vòng ${P.refundDays} ngày kể từ khi mua và đã học không quá ${P.refundMaxProgress}% nội dung khóa học: hoàn 100% số tiền đã thanh toán.`,
            'Khóa học không đúng nội dung, thời lượng đã công bố, hoặc lỗi kỹ thuật từ phía chúng tôi khiến bạn không học được mà không khắc phục được: hoàn 100%.',
            'Thanh toán trùng hoặc thanh toán nhầm khóa học (chưa học): hoàn 100% hoặc đổi sang khóa học khác có giá tương đương.',
          ],
        }],
      },
      {
        heading: '2. Trường hợp không áp dụng hoàn tiền',
        body: [{
          list: [
            `Đã quá ${P.refundDays} ngày kể từ khi mua, hoặc đã học quá ${P.refundMaxProgress}% nội dung (trừ trường hợp lỗi từ phía chúng tôi).`,
            'Tài khoản bị khóa do vi phạm Điều khoản sử dụng (chia sẻ tài khoản, phát tán nội dung).',
          ],
        }],
      },
      {
        heading: '3. Đổi khóa học',
        body: ['Trong thời hạn hoàn tiền, bạn có thể đổi sang khóa học khác: thanh toán thêm phần chênh lệch nếu khóa mới đắt hơn, hoặc được hoàn phần chênh lệch nếu rẻ hơn.'],
      },
      {
        heading: '4. Quy trình',
        body: [{
          list: [
            `Gửi yêu cầu qua ${contactLine()}, ghi email tài khoản, mã đơn hàng và lý do.`,
            `Chúng tôi phản hồi trong ${P.complaintReplyHours} giờ làm việc và thông báo kết quả xét duyệt.`,
            `Tiền được hoàn trong ${P.refundProcessDays} ngày làm việc kể từ khi duyệt, về đúng phương thức đã thanh toán; khóa học được thu hồi khỏi tài khoản.`,
            'Chi phí giao dịch hoàn tiền (nếu có) do chúng tôi chịu.',
          ],
        }],
      },
    ],
  },
  {
    id: 'khieu-nai',
    title: 'Chính sách giải quyết khiếu nại',
    short: 'Giải quyết khiếu nại',
    sections: [
      {
        heading: '1. Kênh tiếp nhận',
        body: [`Bạn gửi phản ánh, khiếu nại qua ${contactLine()}${OWNER.supportHours ? ` (hỗ trợ ${OWNER.supportHours})` : ''}. Nội dung nên gồm: họ tên, email tài khoản, mã đơn hàng, mô tả sự việc và hình ảnh minh họa nếu có.`],
      },
      {
        heading: '2. Thời hạn',
        body: [{
          list: [
            `Xác nhận đã tiếp nhận: trong ${P.complaintReplyHours} giờ làm việc.`,
            `Giải quyết và trả lời kết quả: trong ${P.complaintResolveDays} ngày làm việc kể từ khi nhận đủ thông tin. Trường hợp phức tạp, chúng tôi thông báo cho bạn lý do và thời gian dự kiến.`,
          ],
        }],
      },
      {
        heading: '3. Nguyên tắc giải quyết',
        body: [
          'Khiếu nại được giải quyết trên tinh thần thương lượng, hòa giải, tôn trọng quyền lợi hợp pháp của người tiêu dùng. Chúng tôi bảo mật thông tin của người khiếu nại.',
          'Nếu không đồng ý với kết quả, bạn có quyền gửi yêu cầu đến tổ chức hòa giải, Sở Công Thương, Hội Bảo vệ người tiêu dùng nơi cư trú, hoặc khởi kiện tại Tòa án theo quy định của Luật Bảo vệ quyền lợi người tiêu dùng.',
        ],
      },
    ],
  },
];

export const legalDoc = id => LEGAL_DOCS.find(d => d.id === id) || LEGAL_DOCS[0];

const TYPE_LABEL = { 'ca-nhan': 'Cá nhân', 'ho-kinh-doanh': 'Hộ kinh doanh', 'doanh-nghiep': 'Doanh nghiệp' };

// Danh sách dòng thông tin chủ sở hữu, dùng chung cho chân trang và trang Giới thiệu.
export function ownerRows() {
  const isPerson = OWNER.type === 'ca-nhan';
  const rows = [
    ['Chủ sở hữu website', OWNER.name],
    ['Loại hình', TYPE_LABEL[OWNER.type]],
    [isPerson ? 'Mã số thuế cá nhân' : 'Mã số thuế', OWNER.taxCode],
  ];
  if (!isPerson) {
    rows.push(['Người đại diện', OWNER.representative]);
    rows.push([
      OWNER.type === 'ho-kinh-doanh' ? 'Giấy CN đăng ký hộ kinh doanh' : 'Giấy CN đăng ký doanh nghiệp',
      OWNER.businessRegNo && [OWNER.businessRegNo, OWNER.businessRegDate && `cấp ngày ${OWNER.businessRegDate}`, OWNER.businessRegPlace && `tại ${OWNER.businessRegPlace}`].filter(Boolean).join(', '),
    ]);
  } else if (OWNER.representative) {
    rows.push(['Người chịu trách nhiệm', OWNER.representative]);
  }
  rows.push([isPerson ? 'Địa chỉ cư trú' : 'Địa chỉ trụ sở', OWNER.address]);
  rows.push(['Điện thoại', OWNER.phone]);
  rows.push(['Email', OWNER.email]);
  return rows;
}
