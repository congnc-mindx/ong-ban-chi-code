import { PYTHON_EXERCISES } from './pythonExercises';

export const LANGUAGES = [
  {
    id: 'javascript',
    name: 'JavaScript',
    shortTag: 'JS',
    badgeColor: 'bg-amber-400/15 text-amber-300 border-amber-400/30',
    glowColor: 'hover:border-amber-400/50',
    level: 'Phổ biến nhất',
    tagline: 'Ngôn ngữ của Web hiện đại — chạy trực tiếp & chấm test thật ngay trên trình duyệt.',
    executionMode: 'Chấm thực thi JS trực tiếp',
    totalExercises: 3,
    estimatedTime: '45 phút',
    exercises: [
      {
        id: 'js-1',
        title: 'Tính tổng đơn hàng có giảm giá',
        difficulty: 'Dễ',
        xp: 50,
        functionName: 'tinhTongDonHang',
        description:
          'Viết hàm tinhTongDonHang(giaGoc, phanTramGiam) trả về số tiền cuối cùng khách cần thanh toán sau khi áp dụng mã giảm giá. Làm tròn kết quả về số nguyên gần nhất bằng Math.round().',
        examples: [
          { input: 'tinhTongDonHang(500000, 20)', output: '400000' },
          { input: 'tinhTongDonHang(100000, 0)', output: '100000' },
        ],
        hints: [
          'Số tiền được giảm = giaGoc * (phanTramGiam / 100).',
          'Tiền cần trả = giaGoc - soTienGiam (hoặc giaGoc * (1 - phanTramGiam / 100)).',
          'Bọc kết quả cuối cùng trong Math.round(...) rồi return.',
        ],
        starterCode: `function tinhTongDonHang(giaGoc, phanTramGiam) {
  // Viết code của bạn tại đây
  
}`,
        solutionCode: `function tinhTongDonHang(giaGoc, phanTramGiam) {
  const thanhTien = giaGoc * (1 - phanTramGiam / 100);
  return Math.round(thanhTien);
}`,
        testCases: [
          { label: 'Giảm 20% trên 500.000đ', args: [500000, 20], expected: 400000 },
          { label: 'Không giảm giá (0%)', args: [100000, 0], expected: 100000 },
          { label: 'Giảm 15% trên 199.000đ (làm tròn)', args: [199000, 15], expected: 169150 },
        ],
      },
      {
        id: 'js-2',
        title: 'Đảo ngược mật mã chuỗi',
        difficulty: 'Dễ',
        xp: 75,
        functionName: 'daoNguocMatMa',
        description:
          'Cho một chuỗi mật mã str. Hãy viết hàm daoNguocMatMa(str) trả về chuỗi đã được đảo ngược thứ tự các ký tự và chuyển toàn bộ thành chữ in hoa.',
        examples: [
          { input: 'daoNguocMatMa("chicode")', output: '"EDOCIHC"' },
          { input: 'daoNguocMatMa("hello")', output: '"OLLEH"' },
        ],
        hints: [
          'Tách chuỗi thành mảng ký tự bằng str.split("").',
          'Đảo ngược mảng bằng .reverse() rồi nối lại bằng .join("").',
          'Gọi thêm .toUpperCase() trước khi return.',
        ],
        starterCode: `function daoNguocMatMa(str) {
  // Viết code của bạn tại đây
  
}`,
        solutionCode: `function daoNguocMatMa(str) {
  return str.split('').reverse().join('').toUpperCase();
}`,
        testCases: [
          { label: 'Chuỗi "chicode"', args: ['chicode'], expected: 'EDOCIHC' },
          { label: 'Chuỗi "hello"', args: ['hello'], expected: 'OLLEH' },
          { label: 'Chuỗi có số "js2026"', args: ['js2026'], expected: '6202SJ' },
        ],
      },
      {
        id: 'js-3',
        title: 'Lọc học viên đạt chứng chỉ',
        difficulty: 'Trung bình',
        xp: 100,
        functionName: 'locHocVienDat',
        description:
          'Cho mảng các điểm số diemList (ví dụ [65, 82, 90, 45, 80]). Viết hàm locHocVienDat(diemList) trả về số lượng học viên có điểm từ 80 trở lên.',
        examples: [
          { input: 'locHocVienDat([65, 82, 90, 45, 80])', output: '3' },
          { input: 'locHocVienDat([50, 70, 79])', output: '0' },
        ],
        hints: [
          'Bạn có thể dùng vòng lặp for hoặc phương thức mảng .filter().',
          'Với filter: diemList.filter(d => d >= 80) sẽ trả về mảng các điểm đạt yêu cầu.',
          'Trả về thuộc tính .length của mảng sau khi lọc.',
        ],
        starterCode: `function locHocVienDat(diemList) {
  // Trả về số lượng điểm >= 80
  
}`,
        solutionCode: `function locHocVienDat(diemList) {
  return diemList.filter((d) => d >= 80).length;
}`,
        testCases: [
          { label: 'Danh sách hỗn hợp 5 học viên', args: [[65, 82, 90, 45, 80]], expected: 3 },
          { label: 'Không có ai đạt >= 80', args: [[50, 70, 79]], expected: 0 },
          { label: 'Tất cả đều xuất sắc', args: [[80, 95, 100]], expected: 3 },
        ],
      },
    ],
  },
  {
    id: 'python',
    name: 'Python',
    shortTag: 'PY',
    badgeColor: 'bg-emerald-400/15 text-emerald-300 border-emerald-400/30',
    glowColor: 'hover:border-emerald-400/50',
    level: 'Dễ tiếp cận & AI',
    tagline: 'Cú pháp ngắn gọn, tối ưu cho người mới bắt đầu, tự động hóa và Trí tuệ nhân tạo.',
    executionMode: 'Trình phân tích & chấm test Python',
    totalExercises: 2,
    estimatedTime: '30 phút',
    exercises: [
      {
        id: 'py-1',
        title: 'Tính tổng các số chẵn trong danh sách',
        difficulty: 'Dễ',
        xp: 60,
        functionName: 'tong_so_chan',
        description:
          'Viết hàm tong_so_chan(nums) nhận vào một list số nguyên và trả về tổng của tất cả các số chẵn có trong danh sách.',
        examples: [
          { input: 'tong_so_chan([1, 2, 3, 4, 6])', output: '12' },
          { input: 'tong_so_chan([1, 3, 5])', output: '0' },
        ],
        hints: [
          'Số chẵn là số chia hết cho 2: n % 2 == 0.',
          'Dùng vòng lặp for n in nums hoặc sum(n for n in nums if n % 2 == 0).',
          'Nhớ return kết quả cuối cùng.',
        ],
        starterCode: `def tong_so_chan(nums):
    # Viết code Python tại đây
    pass`,
        solutionCode: `def tong_so_chan(nums):
    return sum(n for n in nums if n % 2 == 0)`,
        testCases: [
          { label: 'List [1, 2, 3, 4, 6]', args: [[1, 2, 3, 4, 6]], expected: 12 },
          { label: 'List chỉ có số lẻ [1, 3, 5]', args: [[1, 3, 5]], expected: 0 },
          { label: 'List có số âm [-4, -1, 2, 8]', args: [[-4, -1, 2, 8]], expected: 6 },
        ],
      },
      {
        id: 'py-2',
        title: 'Đếm số từ trong câu',
        difficulty: 'Dễ',
        xp: 70,
        functionName: 'dem_so_tu',
        description:
          'Viết hàm dem_so_tu(cau) trả về số lượng từ trong chuỗi đầu vào (bỏ qua khoảng trắng thừa ở đầu, cuối hoặc giữa các từ).',
        examples: [
          { input: 'dem_so_tu("Ông Bạn Chí Code")', output: '4' },
          { input: 'dem_so_tu("  Hoc   Python  vui ")', output: '3' },
        ],
        hints: [
          'Phương thức .split() không truyền tham số trong Python tự động tách theo mọi khoảng trắng thừa.',
          'Dùng hàm len(...) để đếm số phần tử trong danh sách sau khi tách.',
        ],
        starterCode: `def dem_so_tu(cau):
    # Trả về số từ trong câu
    pass`,
        solutionCode: `def dem_so_tu(cau):
    return len(cau.split())`,
        testCases: [
          { label: 'Câu chuẩn 4 từ', args: ['Ông Bạn Chí Code'], expected: 4 },
          { label: 'Câu nhiều khoảng trắng thừa', args: ['  Hoc   Python  vui '], expected: 3 },
          { label: 'Chuỗi rỗng', args: ['   '], expected: 0 },
        ],
      },
    ],
  },
  {
    id: 'htmlcss',
    name: 'HTML & CSS',
    shortTag: 'UI',
    badgeColor: 'bg-sky-400/15 text-sky-300 border-sky-400/30',
    glowColor: 'hover:border-sky-400/50',
    level: 'Nền tảng Web',
    tagline: 'Thiết kế giao diện trực quan — xem kết quả Live Preview ngay bên cạnh khi gõ code.',
    executionMode: 'Live Preview & Kiểm thử DOM thật',
    totalExercises: 2,
    estimatedTime: '30 phút',
    exercises: [
      {
        id: 'html-1',
        title: 'Tạo thẻ nút CTA chuẩn thương hiệu',
        difficulty: 'Dễ',
        xp: 55,
        functionName: 'html_cta_button',
        description:
          'Tạo một nút bấm <button class="btn-cta"> với nội dung chứa chữ "Bắt đầu ngay" và đặt màu nền xanh dương (#0ea5e9 hoặc rgb(14, 165, 233)) cùng chữ màu trắng.',
        examples: [
          { input: '<button class="btn-cta">Bắt đầu ngay</button>', output: 'Hiển thị nút bo tròn màu xanh đại dương' },
        ],
        hints: [
          'Tạo thẻ <button class="btn-cta">Bắt đầu ngay</button>.',
          'Trong thẻ <style>, thêm .btn-cta { background: #0ea5e9; color: white; border-radius: 10px; padding: 12px 24px; border: none; }.',
        ],
        starterCode: `<style>
  .btn-cta {
    /* Thêm màu nền #0ea5e9, màu chữ trắng và padding */
    padding: 12px 24px;
    border-radius: 10px;
    border: none;
    font-weight: 700;
    cursor: pointer;
  }
</style>

<!-- Tạo thẻ button có class="btn-cta" tại đây -->
<button class="btn-cta">Nhấn vào đây</button>`,
        solutionCode: `<style>
  .btn-cta {
    background: #0ea5e9;
    color: #ffffff;
    padding: 12px 24px;
    border-radius: 10px;
    border: none;
    font-weight: 700;
    cursor: pointer;
  }
</style>

<button class="btn-cta">Bắt đầu ngay</button>`,
        testCases: [
          { label: 'Có thẻ <button class="btn-cta">', rule: 'hasButtonCta' },
          { label: 'Nội dung nút chứa "Bắt đầu ngay"', rule: 'hasStartText' },
          { label: 'Có thiết lập màu nền xanh (#0ea5e9)', rule: 'hasBrandBg' },
        ],
      },
      {
        id: 'html-2',
        title: 'Dựng thẻ Profile Card với Flexbox',
        difficulty: 'Trung bình',
        xp: 80,
        functionName: 'html_profile_card',
        description:
          'Tạo một thẻ <div class="card"> sử dụng display: flex để căn ngang tiêu đề <h3> và nhãn trạng thái <span class="badge">Online</span>.',
        examples: [
          { input: '.card { display: flex; align-items: center; }', output: 'Thẻ căn hàng ngang gọn gàng' },
        ],
        hints: [
          'Trong CSS của .card, khai báo display: flex; và align-items: center; justify-content: space-between;.',
          'Đảm bảo bên trong .card có thẻ <h3> và <span class="badge">Online</span>.',
        ],
        starterCode: `<style>
  .card {
    background: #1e293b;
    color: #f8fafc;
    padding: 16px 20px;
    border-radius: 14px;
    /* Bật Flexbox tại đây */
  }
  .badge {
    background: #10b981;
    color: #022c22;
    padding: 4px 10px;
    border-radius: 999px;
    font-size: 12px;
    font-weight: 700;
  }
</style>

<div class="card">
  <h3>Ông Bạn Chí Code</h3>
  <span class="badge">Online</span>
</div>`,
        solutionCode: `<style>
  .card {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #1e293b;
    color: #f8fafc;
    padding: 16px 20px;
    border-radius: 14px;
  }
  .badge {
    background: #10b981;
    color: #022c22;
    padding: 4px 10px;
    border-radius: 999px;
    font-size: 12px;
    font-weight: 700;
  }
</style>

<div class="card">
  <h3>Ông Bạn Chí Code</h3>
  <span class="badge">Online</span>
</div>`,
        testCases: [
          { label: 'Có khung <div class="card">', rule: 'hasCard' },
          { label: 'Áp dụng display: flex cho .card', rule: 'hasFlex' },
          { label: 'Có thẻ <h3> và <span class="badge">Online</span>', rule: 'hasHeadingAndBadge' },
        ],
      },
    ],
  },
  {
    id: 'cpp',
    name: 'C++',
    shortTag: 'C++',
    badgeColor: 'bg-violet-400/15 text-violet-300 border-violet-400/30',
    glowColor: 'hover:border-violet-400/50',
    level: 'Thuật toán & Hiệu năng',
    tagline: 'Luyện tư duy cấu trúc dữ liệu, giải thuật và tốc độ xử lý cao cho thi đấu & phỏng vấn.',
    executionMode: 'Kiểm thử logic C++',
    totalExercises: 1,
    estimatedTime: '20 phút',
    exercises: [
      {
        id: 'cpp-1',
        title: 'Tìm số lớn nhất trong 3 số nguyên',
        difficulty: 'Dễ',
        xp: 65,
        functionName: 'timMaxBaSo',
        description:
          'Hoàn thiện hàm int timMaxBaSo(int a, int b, int c) trả về giá trị lớn nhất trong ba số nguyên a, b, c.',
        examples: [
          { input: 'timMaxBaSo(5, 12, 9)', output: '12' },
          { input: 'timMaxBaSo(-3, -1, -7)', output: '-1' },
        ],
        hints: [
          'Bạn có thể dùng hàm std::max({a, b, c}) hoặc dùng biến tạm res = a rồi so sánh với b và c.',
          'Ví dụ: int m = a; if (b > m) m = b; if (c > m) m = c; return m;',
        ],
        starterCode: `#include <algorithm>
using namespace std;

int timMaxBaSo(int a, int b, int c) {
    // Viết code C++ tại đây
    return 0;
}`,
        solutionCode: `#include <algorithm>
using namespace std;

int timMaxBaSo(int a, int b, int c) {
    int m = a;
    if (b > m) m = b;
    if (c > m) m = c;
    return m;
}`,
        testCases: [
          { label: 'Ba số dương (5, 12, 9)', args: [5, 12, 9], expected: 12 },
          { label: 'Ba số âm (-3, -1, -7)', args: [-3, -1, -7], expected: -1 },
          { label: 'Có số bằng nhau (10, 10, 4)', args: [10, 10, 4], expected: 10 },
        ],
      },
    ],
  },
  {
    id: 'java',
    name: 'Java',
    shortTag: 'JV',
    badgeColor: 'bg-rose-400/15 text-rose-300 border-rose-400/30',
    glowColor: 'hover:border-rose-400/50',
    level: 'OOP & Backend',
    tagline: 'Chắc nền tảng hướng đối tượng (OOP), phát triển hệ thống doanh nghiệp bền vững.',
    executionMode: 'Kiểm thử logic Java',
    totalExercises: 1,
    estimatedTime: '20 phút',
    exercises: [
      {
        id: 'java-1',
        title: 'Kiểm tra năm nhuận',
        difficulty: 'Dễ',
        xp: 65,
        functionName: 'laNamNhuan',
        description:
          'Viết phương thức public static boolean laNamNhuan(int nam) trả về true nếu là năm nhuận (chia hết cho 400, hoặc chia hết cho 4 nhưng không chia hết cho 100), ngược lại trả về false.',
        examples: [
          { input: 'laNamNhuan(2024)', output: 'true' },
          { input: 'laNamNhuan(1900)', output: 'false' },
        ],
        hints: [
          'Điều kiện chuẩn: (nam % 400 == 0) || (nam % 4 == 0 && nam % 100 != 0).',
          'Trả về trực tiếp biểu thức boolean đó.',
        ],
        starterCode: `public class Solution {
    public static boolean laNamNhuan(int nam) {
        // Viết code Java tại đây
        return false;
    }
}`,
        solutionCode: `public class Solution {
    public static boolean laNamNhuan(int nam) {
        return (nam % 400 == 0) || (nam % 4 == 0 && nam % 100 != 0);
    }
}`,
        testCases: [
          { label: 'Năm 2024 (nhuận)', args: [2024], expected: true },
          { label: 'Năm 1900 (không nhuận)', args: [1900], expected: false },
          { label: 'Năm 2000 (nhuận thế kỷ)', args: [2000], expected: true },
        ],
      },
    ],
  },
];

// Bài Python nằm riêng trong pythonExercises.js (3 cấp độ, chấm bằng cách chạy code thật)
const python = LANGUAGES.find((l) => l.id === 'python');
python.exercises = PYTHON_EXERCISES;
python.estimatedTime = '3 giờ';
python.executionMode = 'Chạy Python thật & chấm test';
for (const l of LANGUAGES) l.totalExercises = l.exercises.length;
