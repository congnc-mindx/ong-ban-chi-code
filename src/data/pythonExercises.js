// =============================================================
//  BÀI LUYỆN CODE PYTHON — 3 cấp: basic (Cơ bản), intermediate (Trung bình),
//  advanced (Nâng cao). Chấm bằng cách CHẠY THẬT hàm của người học với
//  từng testCase: fn(*args) phải bằng expected (số thực cho phép sai số nhỏ).
//
//  Thêm bài mới: thêm một object vào mảng, id không trùng (py-22, py-23...).
//  Trường `en` là bản tiếng Anh (có thể bỏ, khi đó hiện tiếng Việt).
// =============================================================

const ex = (o) => ({ ...o, difficulty: { basic: 'Dễ', intermediate: 'Trung bình', advanced: 'Khó' }[o.level] });

export const PYTHON_EXERCISES = [
  // ───────────────────────── CƠ BẢN ─────────────────────────
  ex({
    id: 'py-1',
    level: 'basic',
    title: 'Tính tổng các số chẵn trong danh sách',
    xp: 60,
    functionName: 'tong_so_chan',
    description: 'Viết hàm tong_so_chan(nums) nhận vào một list số nguyên và trả về tổng của tất cả các số chẵn có trong danh sách.',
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
      { label: 'List rỗng', args: [[]], expected: 0 },
    ],
  }),
  ex({
    id: 'py-2',
    level: 'basic',
    title: 'Đếm số từ trong câu',
    xp: 70,
    functionName: 'dem_so_tu',
    description: 'Viết hàm dem_so_tu(cau) trả về số lượng từ trong chuỗi đầu vào (bỏ qua khoảng trắng thừa ở đầu, cuối hoặc giữa các từ).',
    examples: [
      { input: 'dem_so_tu("Ông Bạn Chí Code")', output: '4' },
      { input: 'dem_so_tu("  Hoc   Python  vui ")', output: '3' },
    ],
    hints: [
      'Phương thức .split() không truyền tham số tự động tách theo mọi khoảng trắng thừa.',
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
  }),
  ex({
    id: 'py-3',
    level: 'basic',
    title: 'Đổi độ C sang độ F',
    xp: 50,
    functionName: 'doi_sang_f',
    description: 'Viết hàm doi_sang_f(c) đổi nhiệt độ từ độ C sang độ F theo công thức F = C × 9 / 5 + 32.',
    examples: [
      { input: 'doi_sang_f(100)', output: '212.0' },
      { input: 'doi_sang_f(37)', output: '98.6' },
    ],
    hints: ['Phép nhân trong Python là *, phép chia là /.', 'return c * 9 / 5 + 32'],
    starterCode: `def doi_sang_f(c):
    # Đổi độ C sang độ F
    pass`,
    solutionCode: `def doi_sang_f(c):
    return c * 9 / 5 + 32`,
    testCases: [
      { label: '0°C', args: [0], expected: 32 },
      { label: '100°C', args: [100], expected: 212 },
      { label: '37°C (thân nhiệt)', args: [37], expected: 98.6 },
      { label: '-40°C', args: [-40], expected: -40 },
    ],
    en: {
      title: 'Celsius to Fahrenheit',
      description: 'Write doi_sang_f(c) that converts a Celsius temperature to Fahrenheit using F = C × 9 / 5 + 32.',
      hints: ['Multiply with *, divide with /.', 'return c * 9 / 5 + 32'],
      tests: ['0°C', '100°C', '37°C (body temperature)', '-40°C'],
    },
  }),
  ex({
    id: 'py-4',
    level: 'basic',
    title: 'Xếp loại học lực',
    xp: 60,
    functionName: 'xep_loai',
    description:
      'Viết hàm xep_loai(diem) trả về "Giỏi" nếu điểm từ 8 trở lên, "Khá" nếu từ 6.5, "Trung bình" nếu từ 5, còn lại là "Yếu".',
    examples: [
      { input: 'xep_loai(8.5)', output: '"Giỏi"' },
      { input: 'xep_loai(4)', output: '"Yếu"' },
    ],
    hints: [
      'Dùng if / elif / else, kiểm tra từ điểm cao xuống thấp.',
      'Nhớ dùng >= để điểm đúng bằng 8 vẫn được "Giỏi".',
    ],
    starterCode: `def xep_loai(diem):
    # Trả về "Giỏi", "Khá", "Trung bình" hoặc "Yếu"
    pass`,
    solutionCode: `def xep_loai(diem):
    if diem >= 8:
        return "Giỏi"
    elif diem >= 6.5:
        return "Khá"
    elif diem >= 5:
        return "Trung bình"
    return "Yếu"`,
    testCases: [
      { label: 'Điểm 9', args: [9], expected: 'Giỏi' },
      { label: 'Điểm đúng 8', args: [8], expected: 'Giỏi' },
      { label: 'Điểm 7', args: [7], expected: 'Khá' },
      { label: 'Điểm 5', args: [5], expected: 'Trung bình' },
      { label: 'Điểm 3.5', args: [3.5], expected: 'Yếu' },
    ],
    en: {
      title: 'Grade the score',
      description:
        'Write xep_loai(diem) that returns "Giỏi" (excellent) for 8 and above, "Khá" (good) from 6.5, "Trung bình" (average) from 5, otherwise "Yếu" (weak).',
      hints: ['Use if / elif / else, checking from the highest score down.', 'Use >= so a score of exactly 8 is still "Giỏi".'],
      tests: ['Score 9', 'Score exactly 8', 'Score 7', 'Score 5', 'Score 3.5'],
    },
  }),
  ex({
    id: 'py-5',
    level: 'basic',
    title: 'Đảo ngược chuỗi',
    xp: 50,
    functionName: 'dao_nguoc',
    description: 'Viết hàm dao_nguoc(s) trả về chuỗi s viết theo thứ tự ngược lại.',
    examples: [
      { input: 'dao_nguoc("python")', output: '"nohtyp"' },
      { input: 'dao_nguoc("abc")', output: '"cba"' },
    ],
    hints: ['Cắt chuỗi với bước -1: s[::-1].', 'Hoặc dùng "".join(reversed(s)).'],
    starterCode: `def dao_nguoc(s):
    pass`,
    solutionCode: `def dao_nguoc(s):
    return s[::-1]`,
    testCases: [
      { label: '"python"', args: ['python'], expected: 'nohtyp' },
      { label: '"Chí Code"', args: ['Chí Code'], expected: 'edoC íhC' },
      { label: 'Chuỗi rỗng', args: [''], expected: '' },
    ],
    en: {
      title: 'Reverse a string',
      description: 'Write dao_nguoc(s) that returns the string s in reverse order.',
      hints: ['Slice with step -1: s[::-1].', 'Or use "".join(reversed(s)).'],
      tests: ['"python"', '"Chí Code"', 'Empty string'],
    },
  }),
  ex({
    id: 'py-6',
    level: 'basic',
    title: 'Tính giai thừa',
    xp: 60,
    functionName: 'giai_thua',
    description: 'Viết hàm giai_thua(n) trả về n! = 1 × 2 × … × n. Quy ước 0! = 1.',
    examples: [
      { input: 'giai_thua(5)', output: '120' },
      { input: 'giai_thua(0)', output: '1' },
    ],
    hints: ['Bắt đầu với ket_qua = 1.', 'Dùng for i in range(2, n + 1): ket_qua *= i'],
    starterCode: `def giai_thua(n):
    pass`,
    solutionCode: `def giai_thua(n):
    ket_qua = 1
    for i in range(2, n + 1):
        ket_qua *= i
    return ket_qua`,
    testCases: [
      { label: '5!', args: [5], expected: 120 },
      { label: '0!', args: [0], expected: 1 },
      { label: '1!', args: [1], expected: 1 },
      { label: '10!', args: [10], expected: 3628800 },
    ],
    en: {
      title: 'Factorial',
      description: 'Write giai_thua(n) that returns n! = 1 × 2 × … × n. By definition 0! = 1.',
      hints: ['Start with result = 1.', 'Use for i in range(2, n + 1): result *= i'],
      tests: ['5!', '0!', '1!', '10!'],
    },
  }),
  ex({
    id: 'py-7',
    level: 'basic',
    title: 'Tìm số lớn nhất (không dùng max)',
    xp: 70,
    functionName: 'tim_lon_nhat',
    description:
      'Viết hàm tim_lon_nhat(ds) trả về số lớn nhất trong danh sách (danh sách luôn có ít nhất 1 phần tử). Hãy thử tự viết bằng vòng lặp thay vì dùng max().',
    examples: [
      { input: 'tim_lon_nhat([3, 9, 2])', output: '9' },
      { input: 'tim_lon_nhat([-5, -2, -8])', output: '-2' },
    ],
    hints: [
      'Giả sử phần tử đầu tiên là lớn nhất: lon_nhat = ds[0].',
      'Duyệt từng số, gặp số lớn hơn thì cập nhật lon_nhat.',
    ],
    starterCode: `def tim_lon_nhat(ds):
    pass`,
    solutionCode: `def tim_lon_nhat(ds):
    lon_nhat = ds[0]
    for x in ds:
        if x > lon_nhat:
            lon_nhat = x
    return lon_nhat`,
    testCases: [
      { label: '[3, 9, 2]', args: [[3, 9, 2]], expected: 9 },
      { label: 'Toàn số âm', args: [[-5, -2, -8]], expected: -2 },
      { label: 'Một phần tử', args: [[42]], expected: 42 },
      { label: 'Số lớn nhất ở cuối', args: [[1, 2, 3, 100]], expected: 100 },
    ],
    en: {
      title: 'Find the largest (without max)',
      description:
        'Write tim_lon_nhat(ds) that returns the largest number in the list (it always has at least 1 item). Try writing it with a loop instead of max().',
      hints: ['Assume the first item is the largest: largest = ds[0].', 'Loop through; whenever a number is bigger, update largest.'],
      tests: ['[3, 9, 2]', 'All negative', 'Single item', 'Largest at the end'],
    },
  }),

  // ───────────────────────── TRUNG BÌNH ─────────────────────────
  ex({
    id: 'py-8',
    level: 'intermediate',
    title: 'Đếm nguyên âm',
    xp: 80,
    functionName: 'dem_nguyen_am',
    description: 'Viết hàm dem_nguyen_am(s) đếm số nguyên âm a, e, i, o, u (không phân biệt hoa thường) trong chuỗi tiếng Anh s.',
    examples: [
      { input: 'dem_nguyen_am("Hello World")', output: '3' },
      { input: 'dem_nguyen_am("PYTHON")', output: '1' },
    ],
    hints: ['Đổi chuỗi về chữ thường bằng s.lower().', 'Đếm: sum(1 for c in s.lower() if c in "aeiou").'],
    starterCode: `def dem_nguyen_am(s):
    pass`,
    solutionCode: `def dem_nguyen_am(s):
    return sum(1 for c in s.lower() if c in "aeiou")`,
    testCases: [
      { label: '"Hello World"', args: ['Hello World'], expected: 3 },
      { label: '"PYTHON" (chữ hoa)', args: ['PYTHON'], expected: 1 },
      { label: 'Không có nguyên âm', args: ['rhythm'], expected: 0 },
      { label: '"Education"', args: ['Education'], expected: 5 },
    ],
    en: {
      title: 'Count the vowels',
      description: 'Write dem_nguyen_am(s) that counts the vowels a, e, i, o, u (case-insensitive) in the English string s.',
      hints: ['Lower-case the string with s.lower().', 'Count: sum(1 for c in s.lower() if c in "aeiou").'],
      tests: ['"Hello World"', '"PYTHON" (upper case)', 'No vowels', '"Education"'],
    },
  }),
  ex({
    id: 'py-9',
    level: 'intermediate',
    title: 'Kiểm tra chuỗi đối xứng (palindrome)',
    xp: 90,
    functionName: 'la_doi_xung',
    description:
      'Viết hàm la_doi_xung(s) trả về True nếu s đọc xuôi và ngược giống nhau, bỏ qua khoảng trắng và không phân biệt hoa thường. Ví dụ "Never odd or even".',
    examples: [
      { input: 'la_doi_xung("racecar")', output: 'True' },
      { input: 'la_doi_xung("Never odd or even")', output: 'True' },
    ],
    hints: [
      'Làm sạch chuỗi: s.replace(" ", "").lower().',
      'So sánh chuỗi đã làm sạch với chính nó đảo ngược [::-1].',
    ],
    starterCode: `def la_doi_xung(s):
    pass`,
    solutionCode: `def la_doi_xung(s):
    sach = s.replace(" ", "").lower()
    return sach == sach[::-1]`,
    testCases: [
      { label: '"racecar"', args: ['racecar'], expected: true },
      { label: '"Never odd or even"', args: ['Never odd or even'], expected: true },
      { label: '"python"', args: ['python'], expected: false },
      { label: 'Một ký tự', args: ['a'], expected: true },
    ],
    en: {
      title: 'Palindrome check',
      description:
        'Write la_doi_xung(s) that returns True if s reads the same backwards, ignoring spaces and case. Example: "Never odd or even".',
      hints: ['Clean it: s.replace(" ", "").lower().', 'Compare the cleaned string with its reverse [::-1].'],
      tests: ['"racecar"', '"Never odd or even"', '"python"', 'Single character'],
    },
  }),
  ex({
    id: 'py-10',
    level: 'intermediate',
    title: 'FizzBuzz',
    xp: 90,
    functionName: 'fizzbuzz',
    description:
      'Viết hàm fizzbuzz(n) trả về list chuỗi cho các số từ 1 đến n: chia hết cho 3 và 5 → "FizzBuzz", chỉ chia hết cho 3 → "Fizz", chỉ chia hết cho 5 → "Buzz", còn lại là chính số đó dạng chuỗi.',
    examples: [{ input: 'fizzbuzz(5)', output: '["1", "2", "Fizz", "4", "Buzz"]' }],
    hints: [
      'Kiểm tra trường hợp chia hết cho cả 3 và 5 (tức chia hết cho 15) TRƯỚC.',
      'Đổi số thành chuỗi bằng str(i), thêm vào list bằng append.',
    ],
    starterCode: `def fizzbuzz(n):
    ket_qua = []
    # for i in range(1, n + 1): ...
    return ket_qua`,
    solutionCode: `def fizzbuzz(n):
    ket_qua = []
    for i in range(1, n + 1):
        if i % 15 == 0:
            ket_qua.append("FizzBuzz")
        elif i % 3 == 0:
            ket_qua.append("Fizz")
        elif i % 5 == 0:
            ket_qua.append("Buzz")
        else:
            ket_qua.append(str(i))
    return ket_qua`,
    testCases: [
      { label: 'n = 5', args: [5], expected: ['1', '2', 'Fizz', '4', 'Buzz'] },
      {
        label: 'n = 15',
        args: [15],
        expected: ['1', '2', 'Fizz', '4', 'Buzz', 'Fizz', '7', '8', 'Fizz', 'Buzz', '11', 'Fizz', '13', '14', 'FizzBuzz'],
      },
      { label: 'n = 1', args: [1], expected: ['1'] },
    ],
    en: {
      title: 'FizzBuzz',
      description:
        'Write fizzbuzz(n) that returns a list of strings for 1 to n: divisible by 3 and 5 → "FizzBuzz", only by 3 → "Fizz", only by 5 → "Buzz", otherwise the number itself as a string.',
      hints: ['Check divisibility by both 3 and 5 (i.e. by 15) FIRST.', 'Turn a number into text with str(i) and append it.'],
      tests: ['n = 5', 'n = 15', 'n = 1'],
    },
  }),
  ex({
    id: 'py-11',
    level: 'intermediate',
    title: 'Đếm tần suất xuất hiện',
    xp: 100,
    functionName: 'dem_tan_suat',
    description: 'Viết hàm dem_tan_suat(ds) nhận một list chuỗi và trả về dict cho biết mỗi phần tử xuất hiện bao nhiêu lần.',
    examples: [{ input: 'dem_tan_suat(["a", "b", "a"])', output: '{"a": 2, "b": 1}' }],
    hints: ['Tạo dict rỗng: dem = {}.', 'Với mỗi x: dem[x] = dem.get(x, 0) + 1.'],
    starterCode: `def dem_tan_suat(ds):
    dem = {}
    return dem`,
    solutionCode: `def dem_tan_suat(ds):
    dem = {}
    for x in ds:
        dem[x] = dem.get(x, 0) + 1
    return dem`,
    testCases: [
      { label: '["a", "b", "a"]', args: [['a', 'b', 'a']], expected: { a: 2, b: 1 } },
      {
        label: 'Danh sách môn học',
        args: [['Toán', 'Tin', 'Toán', 'Văn', 'Tin', 'Toán']],
        expected: { 'Toán': 3, Tin: 2, 'Văn': 1 },
      },
      { label: 'List rỗng', args: [[]], expected: {} },
    ],
    en: {
      title: 'Count occurrences',
      description: 'Write dem_tan_suat(ds) that takes a list of strings and returns a dict saying how many times each item appears.',
      hints: ['Start with an empty dict: counts = {}.', 'For each x: counts[x] = counts.get(x, 0) + 1.'],
      tests: ['["a", "b", "a"]', 'Subject list', 'Empty list'],
    },
  }),
  ex({
    id: 'py-12',
    level: 'intermediate',
    title: 'Bình phương các số chẵn (list comprehension)',
    xp: 80,
    functionName: 'binh_phuong_so_chan',
    description: 'Viết hàm binh_phuong_so_chan(ds) trả về list bình phương của các số chẵn trong ds, giữ nguyên thứ tự. Thử viết trong 1 dòng!',
    examples: [{ input: 'binh_phuong_so_chan([1, 2, 3, 4])', output: '[4, 16]' }],
    hints: ['Cấu trúc: [biểu_thức for x in ds if điều_kiện].', 'return [x * x for x in ds if x % 2 == 0]'],
    starterCode: `def binh_phuong_so_chan(ds):
    pass`,
    solutionCode: `def binh_phuong_so_chan(ds):
    return [x * x for x in ds if x % 2 == 0]`,
    testCases: [
      { label: '[1, 2, 3, 4]', args: [[1, 2, 3, 4]], expected: [4, 16] },
      { label: 'Có số âm', args: [[-2, -1, 0, 5, 6]], expected: [4, 0, 36] },
      { label: 'Không có số chẵn', args: [[1, 3, 7]], expected: [] },
    ],
    en: {
      title: 'Square the even numbers (list comprehension)',
      description: 'Write binh_phuong_so_chan(ds) that returns the squares of the even numbers in ds, in order. Try doing it in one line!',
      hints: ['Shape: [expression for x in ds if condition].', 'return [x * x for x in ds if x % 2 == 0]'],
      tests: ['[1, 2, 3, 4]', 'With negatives', 'No even numbers'],
    },
  }),
  ex({
    id: 'py-13',
    level: 'intermediate',
    title: 'Tổng các chữ số',
    xp: 80,
    functionName: 'tong_chu_so',
    description: 'Viết hàm tong_chu_so(n) trả về tổng các chữ số của số nguyên không âm n. Ví dụ 2026 → 2 + 0 + 2 + 6 = 10.',
    examples: [{ input: 'tong_chu_so(2026)', output: '10' }],
    hints: [
      'Cách 1: đổi sang chuỗi rồi cộng từng ký tự: sum(int(c) for c in str(n)).',
      'Cách 2: dùng vòng while với n % 10 (lấy chữ số cuối) và n //= 10 (bỏ chữ số cuối).',
    ],
    starterCode: `def tong_chu_so(n):
    pass`,
    solutionCode: `def tong_chu_so(n):
    tong = 0
    while n > 0:
        tong += n % 10
        n //= 10
    return tong`,
    testCases: [
      { label: '2026', args: [2026], expected: 10 },
      { label: '9999', args: [9999], expected: 36 },
      { label: '0', args: [0], expected: 0 },
      { label: '7', args: [7], expected: 7 },
    ],
    en: {
      title: 'Sum of digits',
      description: 'Write tong_chu_so(n) that returns the sum of the digits of the non-negative integer n. Example: 2026 → 2 + 0 + 2 + 6 = 10.',
      hints: [
        'Option 1: turn it into a string and add each character: sum(int(c) for c in str(n)).',
        'Option 2: a while loop with n % 10 (last digit) and n //= 10 (drop the last digit).',
      ],
      tests: ['2026', '9999', '0', '7'],
    },
  }),
  ex({
    id: 'py-14',
    level: 'intermediate',
    title: 'Điểm trung bình của lớp',
    xp: 100,
    functionName: 'diem_trung_binh',
    description:
      'Cho list các dict dạng {"ten": ..., "diem": ...}. Viết hàm diem_trung_binh(lop) trả về điểm trung bình, làm tròn 2 chữ số thập phân bằng round(). Lớp rỗng thì trả về 0.',
    examples: [
      { input: 'diem_trung_binh([{"ten": "Minh", "diem": 8}, {"ten": "Hạnh", "diem": 9}])', output: '8.5' },
    ],
    hints: [
      'Lấy điểm của mỗi bạn: hs["diem"].',
      'Kiểm tra lớp rỗng trước để tránh chia cho 0.',
      'round(tong / len(lop), 2)',
    ],
    starterCode: `def diem_trung_binh(lop):
    pass`,
    solutionCode: `def diem_trung_binh(lop):
    if not lop:
        return 0
    tong = sum(hs["diem"] for hs in lop)
    return round(tong / len(lop), 2)`,
    testCases: [
      {
        label: '2 học sinh',
        args: [[{ ten: 'Minh', diem: 8 }, { ten: 'Hạnh', diem: 9 }]],
        expected: 8.5,
      },
      {
        label: '3 học sinh (làm tròn)',
        args: [[{ ten: 'A', diem: 7 }, { ten: 'B', diem: 8 }, { ten: 'C', diem: 8 }]],
        expected: 7.67,
      },
      { label: 'Lớp rỗng', args: [[]], expected: 0 },
    ],
    en: {
      title: 'Class average',
      description:
        'Given a list of dicts like {"ten": ..., "diem": ...} (name, score), write diem_trung_binh(lop) that returns the average score rounded to 2 decimals with round(). Return 0 for an empty class.',
      hints: ['Each student’s score is hs["diem"].', 'Check for an empty class first to avoid dividing by 0.', 'round(total / len(lop), 2)'],
      tests: ['2 students', '3 students (rounded)', 'Empty class'],
    },
  }),

  // ───────────────────────── NÂNG CAO ─────────────────────────
  ex({
    id: 'py-15',
    level: 'advanced',
    title: 'Dãy Fibonacci',
    xp: 110,
    functionName: 'fibonacci',
    description:
      'Viết hàm fibonacci(n) trả về list n số Fibonacci đầu tiên: 0, 1, 1, 2, 3, 5, … (mỗi số bằng tổng hai số liền trước). n = 0 thì trả về list rỗng.',
    examples: [{ input: 'fibonacci(7)', output: '[0, 1, 1, 2, 3, 5, 8]' }],
    hints: [
      'Dùng hai biến a, b = 0, 1 và lặp n lần.',
      'Mỗi vòng: thêm a vào list, rồi a, b = b, a + b.',
    ],
    starterCode: `def fibonacci(n):
    pass`,
    solutionCode: `def fibonacci(n):
    ket_qua = []
    a, b = 0, 1
    for _ in range(n):
        ket_qua.append(a)
        a, b = b, a + b
    return ket_qua`,
    testCases: [
      { label: 'n = 7', args: [7], expected: [0, 1, 1, 2, 3, 5, 8] },
      { label: 'n = 1', args: [1], expected: [0] },
      { label: 'n = 0', args: [0], expected: [] },
      { label: 'n = 12', args: [12], expected: [0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89] },
    ],
    en: {
      title: 'Fibonacci sequence',
      description:
        'Write fibonacci(n) that returns the first n Fibonacci numbers: 0, 1, 1, 2, 3, 5, … (each is the sum of the two before). For n = 0 return an empty list.',
      hints: ['Use two variables a, b = 0, 1 and loop n times.', 'Each round: append a, then a, b = b, a + b.'],
      tests: ['n = 7', 'n = 1', 'n = 0', 'n = 12'],
    },
  }),
  ex({
    id: 'py-16',
    level: 'advanced',
    title: 'Kiểm tra số nguyên tố (nhanh)',
    xp: 120,
    functionName: 'la_nguyen_to',
    description:
      'Viết hàm la_nguyen_to(n) trả về True nếu n là số nguyên tố. Bộ test có số rất lớn, nên chỉ thử chia đến căn bậc hai của n để chạy kịp thời gian.',
    examples: [
      { input: 'la_nguyen_to(13)', output: 'True' },
      { input: 'la_nguyen_to(1)', output: 'False' },
    ],
    hints: [
      'Số nhỏ hơn 2 không phải số nguyên tố.',
      'Chỉ cần thử i từ 2 trong khi i * i <= n.',
      'Gặp n % i == 0 thì return False ngay.',
    ],
    starterCode: `def la_nguyen_to(n):
    pass`,
    solutionCode: `def la_nguyen_to(n):
    if n < 2:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i += 1
    return True`,
    testCases: [
      { label: '13', args: [13], expected: true },
      { label: '1 (không phải)', args: [1], expected: false },
      { label: '91 = 7 × 13', args: [91], expected: false },
      { label: '2 (nguyên tố chẵn duy nhất)', args: [2], expected: true },
      { label: 'Số lớn 1 000 000 007', args: [1000000007], expected: true },
    ],
    en: {
      title: 'Fast prime check',
      description:
        'Write la_nguyen_to(n) that returns True if n is prime. The tests include a very large number, so only try divisors up to the square root of n to finish in time.',
      hints: ['Numbers below 2 are not prime.', 'Only try i from 2 while i * i <= n.', 'As soon as n % i == 0, return False.'],
      tests: ['13', '1 (not prime)', '91 = 7 × 13', '2 (the only even prime)', 'Big number 1,000,000,007'],
    },
  }),
  ex({
    id: 'py-17',
    level: 'advanced',
    title: 'Nén chuỗi (run-length)',
    xp: 120,
    functionName: 'nen_chuoi',
    description:
      'Viết hàm nen_chuoi(s) nén các ký tự lặp liên tiếp thành "ký tự + số lần". Ví dụ "aaabccdddd" → "a3b1c2d4". Chuỗi rỗng trả về chuỗi rỗng.',
    examples: [{ input: 'nen_chuoi("aaabccdddd")', output: '"a3b1c2d4"' }],
    hints: [
      'Duyệt chuỗi, giữ ký tự đang đếm và số lần lặp.',
      'Khi gặp ký tự khác, ghi lại ký tự cũ + số đếm rồi bắt đầu đếm mới.',
      'Đừng quên ghi nhóm cuối cùng sau vòng lặp.',
    ],
    starterCode: `def nen_chuoi(s):
    pass`,
    solutionCode: `def nen_chuoi(s):
    if not s:
        return ""
    ket_qua = []
    dang_dem, so_lan = s[0], 1
    for c in s[1:]:
        if c == dang_dem:
            so_lan += 1
        else:
            ket_qua.append(f"{dang_dem}{so_lan}")
            dang_dem, so_lan = c, 1
    ket_qua.append(f"{dang_dem}{so_lan}")
    return "".join(ket_qua)`,
    testCases: [
      { label: '"aaabccdddd"', args: ['aaabccdddd'], expected: 'a3b1c2d4' },
      { label: '"abc" (không lặp)', args: ['abc'], expected: 'a1b1c1' },
      { label: '"zzzzzz"', args: ['zzzzzz'], expected: 'z6' },
      { label: 'Chuỗi rỗng', args: [''], expected: '' },
    ],
    en: {
      title: 'Run-length encoding',
      description:
        'Write nen_chuoi(s) that compresses runs of repeated characters into "character + count". Example: "aaabccdddd" → "a3b1c2d4". An empty string returns an empty string.',
      hints: [
        'Walk through the string, tracking the current character and its count.',
        'When the character changes, write the old one + count and start a new count.',
        'Don’t forget to write the last group after the loop.',
      ],
      tests: ['"aaabccdddd"', '"abc" (no repeats)', '"zzzzzz"', 'Empty string'],
    },
  }),
  ex({
    id: 'py-18',
    level: 'advanced',
    title: 'Kiểm tra dấu ngoặc hợp lệ',
    xp: 130,
    functionName: 'ngoac_hop_le',
    description:
      'Viết hàm ngoac_hop_le(s) trả về True nếu mọi dấu ngoặc (), [], {} trong s được mở và đóng đúng thứ tự. Ví dụ "{[()]}" hợp lệ, "([)]" không hợp lệ.',
    examples: [
      { input: 'ngoac_hop_le("{[()]}")', output: 'True' },
      { input: 'ngoac_hop_le("([)]")', output: 'False' },
    ],
    hints: [
      'Dùng list làm "ngăn xếp" (stack): gặp ngoặc mở thì append.',
      'Gặp ngoặc đóng: stack phải khác rỗng và phần tử cuối phải là ngoặc mở tương ứng, rồi pop().',
      'Cuối cùng stack phải rỗng.',
    ],
    starterCode: `def ngoac_hop_le(s):
    cap = {")": "(", "]": "[", "}": "{"}
    stack = []
    # Viết tiếp tại đây
    pass`,
    solutionCode: `def ngoac_hop_le(s):
    cap = {")": "(", "]": "[", "}": "{"}
    stack = []
    for c in s:
        if c in "([{":
            stack.append(c)
        elif c in cap:
            if not stack or stack.pop() != cap[c]:
                return False
    return not stack`,
    testCases: [
      { label: '"{[()]}"', args: ['{[()]}'], expected: true },
      { label: '"([)]" sai thứ tự', args: ['([)]'], expected: false },
      { label: '"((" thiếu ngoặc đóng', args: ['(('], expected: false },
      { label: 'Có chữ xen kẽ', args: ['print(ds[0] + {"a": 1}["a"])'], expected: true },
      { label: '")(" đóng trước mở', args: [')('], expected: false },
    ],
    en: {
      title: 'Valid brackets',
      description:
        'Write ngoac_hop_le(s) that returns True if every bracket (), [], {} in s is opened and closed in the right order. "{[()]}" is valid, "([)]" is not.',
      hints: [
        'Use a list as a stack: push opening brackets with append.',
        'On a closing bracket: the stack must not be empty and its last item must be the matching opener, then pop().',
        'At the end the stack must be empty.',
      ],
      tests: ['"{[()]}"', '"([)]" wrong order', '"((" never closed', 'With text in between', '")(" closes before opening'],
    },
  }),
  ex({
    id: 'py-19',
    level: 'advanced',
    title: 'Tìm hai số có tổng bằng k',
    xp: 130,
    functionName: 'hai_so_tong',
    description:
      'Viết hàm hai_so_tong(ds, k) trả về list [i, j] (i < j) là vị trí của hai số trong ds có tổng bằng k. Luôn có đúng một đáp án. Thử làm trong một vòng lặp bằng dict!',
    examples: [{ input: 'hai_so_tong([2, 7, 11, 15], 9)', output: '[0, 1]' }],
    hints: [
      'Dùng dict da_gap để nhớ {giá_trị: vị_trí} của các số đã đi qua.',
      'Với mỗi số x ở vị trí j, kiểm tra k - x đã có trong da_gap chưa.',
      'Nếu có: return [da_gap[k - x], j].',
    ],
    starterCode: `def hai_so_tong(ds, k):
    pass`,
    solutionCode: `def hai_so_tong(ds, k):
    da_gap = {}
    for j, x in enumerate(ds):
        if k - x in da_gap:
            return [da_gap[k - x], j]
        da_gap[x] = j
    return []`,
    testCases: [
      { label: '[2, 7, 11, 15], k = 9', args: [[2, 7, 11, 15], 9], expected: [0, 1] },
      { label: '[3, 2, 4], k = 6', args: [[3, 2, 4], 6], expected: [1, 2] },
      { label: 'Có số âm', args: [[-3, 4, 3, 90], 0], expected: [0, 2] },
      { label: 'Hai số giống nhau', args: [[5, 1, 5], 10], expected: [0, 2] },
    ],
    en: {
      title: 'Two numbers that add up to k',
      description:
        'Write hai_so_tong(ds, k) that returns [i, j] (i < j), the positions of the two numbers in ds that add up to k. There is always exactly one answer. Try a single loop with a dict!',
      hints: [
        'Keep a dict seen = {value: position} of numbers already visited.',
        'For each number x at position j, check whether k - x is in seen.',
        'If so: return [seen[k - x], j].',
      ],
      tests: ['[2, 7, 11, 15], k = 9', '[3, 2, 4], k = 6', 'With negatives', 'Two equal numbers'],
    },
  }),
  ex({
    id: 'py-20',
    level: 'advanced',
    title: 'Tìm kiếm nhị phân',
    xp: 130,
    functionName: 'tim_nhi_phan',
    description:
      'Cho list ds đã sắp xếp tăng dần. Viết hàm tim_nhi_phan(ds, x) trả về vị trí của x, không có thì trả về -1. Mỗi bước hãy chia đôi vùng tìm kiếm thay vì duyệt từng phần tử.',
    examples: [
      { input: 'tim_nhi_phan([1, 3, 5, 7, 9], 7)', output: '3' },
      { input: 'tim_nhi_phan([1, 3, 5], 4)', output: '-1' },
    ],
    hints: [
      'Giữ hai đầu trai = 0, phai = len(ds) - 1.',
      'Trong khi trai <= phai: giua = (trai + phai) // 2.',
      'ds[giua] < x thì trai = giua + 1, lớn hơn thì phai = giua - 1, bằng thì return giua.',
    ],
    starterCode: `def tim_nhi_phan(ds, x):
    pass`,
    solutionCode: `def tim_nhi_phan(ds, x):
    trai, phai = 0, len(ds) - 1
    while trai <= phai:
        giua = (trai + phai) // 2
        if ds[giua] == x:
            return giua
        if ds[giua] < x:
            trai = giua + 1
        else:
            phai = giua - 1
    return -1`,
    testCases: [
      { label: 'Tìm thấy 7', args: [[1, 3, 5, 7, 9], 7], expected: 3 },
      { label: 'Không có 4', args: [[1, 3, 5], 4], expected: -1 },
      { label: 'Phần tử đầu', args: [[2, 4, 6, 8], 2], expected: 0 },
      { label: 'List rỗng', args: [[], 1], expected: -1 },
    ],
    en: {
      title: 'Binary search',
      description:
        'Given a list ds sorted in ascending order, write tim_nhi_phan(ds, x) that returns the position of x, or -1 if it is missing. Halve the search range each step instead of checking every item.',
      hints: [
        'Keep two ends: left = 0, right = len(ds) - 1.',
        'While left <= right: mid = (left + right) // 2.',
        'If ds[mid] < x move left = mid + 1; if bigger, right = mid - 1; if equal return mid.',
      ],
      tests: ['Find 7', '4 is missing', 'First item', 'Empty list'],
    },
  }),
  ex({
    id: 'py-21',
    level: 'advanced',
    title: 'Xếp hạng học sinh',
    xp: 130,
    functionName: 'xep_hang',
    description:
      'Cho list các dict {"ten": ..., "diem": ...}. Viết hàm xep_hang(lop) trả về list tên học sinh sắp theo điểm GIẢM dần; nếu bằng điểm thì xếp theo tên tăng dần (A → Z).',
    examples: [
      {
        input: 'xep_hang([{"ten": "Minh", "diem": 8}, {"ten": "An", "diem": 9}, {"ten": "Bình", "diem": 8}])',
        output: '["An", "Bình", "Minh"]',
      },
    ],
    hints: [
      'sorted(lop, key=...) sắp xếp theo khóa bạn chọn.',
      'Khóa là một tuple: (-hs["diem"], hs["ten"]). Dấu trừ giúp điểm cao lên trước.',
      'Cuối cùng lấy tên: [hs["ten"] for hs in da_sap_xep].',
    ],
    starterCode: `def xep_hang(lop):
    pass`,
    solutionCode: `def xep_hang(lop):
    da_sap_xep = sorted(lop, key=lambda hs: (-hs["diem"], hs["ten"]))
    return [hs["ten"] for hs in da_sap_xep]`,
    testCases: [
      {
        label: 'Có bạn bằng điểm',
        args: [[{ ten: 'Minh', diem: 8 }, { ten: 'An', diem: 9 }, { ten: 'Binh', diem: 8 }]],
        expected: ['An', 'Binh', 'Minh'],
      },
      {
        label: 'Điểm khác nhau',
        args: [[{ ten: 'C', diem: 5 }, { ten: 'B', diem: 7 }, { ten: 'A', diem: 6 }]],
        expected: ['B', 'A', 'C'],
      },
      { label: 'Lớp rỗng', args: [[]], expected: [] },
    ],
    en: {
      title: 'Rank the students',
      description:
        'Given a list of dicts {"ten": ..., "diem": ...} (name, score), write xep_hang(lop) that returns the student names sorted by score DESCENDING; ties are sorted by name A → Z.',
      hints: [
        'sorted(lop, key=...) sorts by the key you choose.',
        'Use a tuple key: (-hs["diem"], hs["ten"]). The minus puts high scores first.',
        'Finally take the names: [hs["ten"] for hs in ranked].',
      ],
      tests: ['With a tie', 'Different scores', 'Empty class'],
    },
  }),
];

export const PRACTICE_LEVELS = ['basic', 'intermediate', 'advanced'];
