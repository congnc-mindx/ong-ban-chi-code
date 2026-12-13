// =============================================================
//  BẢNG SO SÁNH NHANH: cùng một ý tưởng viết bằng nhiều ngôn ngữ.
//  Hiện ở trang Lý thuyết (#/ly-thuyet). Thêm khái niệm mới: thêm một mục
//  vào COMPARE với code cho từng ngôn ngữ.
// =============================================================

export const COMPARE_LANGS = [
  { id: 'python', name: 'Python', lang: 'py' },
  { id: 'javascript', name: 'JavaScript', lang: 'js' },
  { id: 'cpp', name: 'C++', lang: 'cpp' },
  { id: 'java', name: 'Java', lang: 'java' },
];

export const COMPARE = [
  {
    id: 'hello',
    label: { vi: 'In ra màn hình', en: 'Print to screen' },
    note: {
      vi: 'Câu lệnh đầu tiên của mọi người học code. Python ngắn nhất, Java phải nằm trong class.',
      en: 'Everyone’s first line of code. Python is the shortest; Java needs a class around it.',
    },
    code: {
      python: 'print("Xin chào!")',
      javascript: 'console.log("Xin chào!");',
      cpp: '#include <iostream>\n\nint main() {\n    std::cout << "Xin chào!";\n}',
      java: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Xin chào!");\n    }\n}',
    },
  },
  {
    id: 'variables',
    label: { vi: 'Biến', en: 'Variables' },
    note: {
      vi: 'Python và JavaScript tự đoán kiểu dữ liệu. C++ và Java bắt bạn ghi rõ kiểu.',
      en: 'Python and JavaScript figure out the type for you. C++ and Java make you write it.',
    },
    code: {
      python: 'ten = "Chí"\ntuoi = 12\ndiem = 9.5',
      javascript: 'let ten = "Chí";\nlet tuoi = 12;\nconst diem = 9.5;',
      cpp: 'std::string ten = "Chí";\nint tuoi = 12;\ndouble diem = 9.5;',
      java: 'String ten = "Chí";\nint tuoi = 12;\ndouble diem = 9.5;',
    },
  },
  {
    id: 'conditions',
    label: { vi: 'Câu điều kiện', en: 'If / else' },
    note: {
      vi: 'Python dùng thụt lề và dấu hai chấm. Ba ngôn ngữ còn lại dùng ngoặc nhọn { }.',
      en: 'Python uses indentation and a colon. The other three use curly braces { }.',
    },
    code: {
      python: 'if diem >= 8:\n    print("Giỏi")\nelif diem >= 5:\n    print("Đạt")\nelse:\n    print("Cố lên")',
      javascript: 'if (diem >= 8) {\n  console.log("Giỏi");\n} else if (diem >= 5) {\n  console.log("Đạt");\n} else {\n  console.log("Cố lên");\n}',
      cpp: 'if (diem >= 8) {\n    cout << "Giỏi";\n} else if (diem >= 5) {\n    cout << "Đạt";\n} else {\n    cout << "Cố lên";\n}',
      java: 'if (diem >= 8) {\n    System.out.println("Giỏi");\n} else if (diem >= 5) {\n    System.out.println("Đạt");\n} else {\n    System.out.println("Cố lên");\n}',
    },
  },
  {
    id: 'loops',
    label: { vi: 'Vòng lặp', en: 'Loops' },
    note: {
      vi: 'Cùng đếm từ 1 đến 5. Python dùng range(), các ngôn ngữ kia dùng for ba phần.',
      en: 'All count from 1 to 5. Python uses range(); the others use a three-part for.',
    },
    code: {
      python: 'for i in range(1, 6):\n    print(i)',
      javascript: 'for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}',
      cpp: 'for (int i = 1; i <= 5; i++) {\n    cout << i << "\\n";\n}',
      java: 'for (int i = 1; i <= 5; i++) {\n    System.out.println(i);\n}',
    },
  },
  {
    id: 'functions',
    label: { vi: 'Hàm', en: 'Functions' },
    note: {
      vi: 'Hàm tính tổng hai số. C++ và Java ghi kiểu cho cả tham số lẫn kết quả trả về.',
      en: 'A function that adds two numbers. C++ and Java declare types for the parameters and the result.',
    },
    code: {
      python: 'def tong(a, b):\n    return a + b\n\nprint(tong(2, 3))  # 5',
      javascript: 'function tong(a, b) {\n  return a + b;\n}\n\nconsole.log(tong(2, 3)); // 5',
      cpp: 'int tong(int a, int b) {\n    return a + b;\n}\n\ncout << tong(2, 3); // 5',
      java: 'static int tong(int a, int b) {\n    return a + b;\n}\n\nSystem.out.println(tong(2, 3)); // 5',
    },
  },
  {
    id: 'lists',
    label: { vi: 'Danh sách / Mảng', en: 'Lists / Arrays' },
    note: {
      vi: 'Một biến chứa nhiều giá trị. Chỉ số luôn bắt đầu từ 0 ở cả bốn ngôn ngữ.',
      en: 'One variable holding many values. Indexes start at 0 in all four languages.',
    },
    code: {
      python: 'mon = ["Toán", "Văn", "Tin"]\nmon.append("Anh")\nprint(mon[0], len(mon))',
      javascript: 'const mon = ["Toán", "Văn", "Tin"];\nmon.push("Anh");\nconsole.log(mon[0], mon.length);',
      cpp: '#include <vector>\nstd::vector<std::string> mon = {"Toán", "Văn", "Tin"};\nmon.push_back("Anh");\ncout << mon[0] << " " << mon.size();',
      java: 'import java.util.*;\nList<String> mon = new ArrayList<>(List.of("Toán", "Văn", "Tin"));\nmon.add("Anh");\nSystem.out.println(mon.get(0) + " " + mon.size());',
    },
  },
];
