// =============================================================
//  BẢN TIẾNG ANH CỦA DỮ LIỆU (khóa học, ngôn ngữ, bài tập, huy hiệu)
//  Dữ liệu gốc tiếng Việt giữ nguyên trong src/data/*. File này chỉ ghi đè
//  các trường chữ theo id. Thêm khóa học/bài tập mới mà chưa dịch thì web
//  tự hiện bản tiếng Việt.
// =============================================================

const EN = {
  categories: {
    'Tất cả': 'All',
    'Web Frontend': 'Web Frontend',
    'JavaScript & React': 'JavaScript & React',
    'Python & AI': 'Python & AI',
    'Thuật toán': 'Algorithms',
    'Backend & Firebase': 'Backend & Firebase',
  },
  levels: {
    'Cơ bản': 'Beginner',
    'Cơ bản - Trung cấp': 'Beginner – Intermediate',
    'Trung cấp': 'Intermediate',
    'Trung cấp - Nâng cao': 'Intermediate – Advanced',
    'Nâng cao': 'Advanced',
    'Dễ': 'Easy',
    'Trung bình': 'Medium',
    'Khó': 'Hard',
  },
  tags: { 'Miễn phí': 'Free', 'Bán chạy': 'Bestseller', Pro: 'Pro', 'Mới nhất': 'New' },
  duration: (s) => s.replace('giờ', 'hours').replace('phút', 'min'),

  courses: {
    'web-basic-01': {
      title: 'Hands-on Web Basics: HTML5, CSS3 & Responsive',
      shortDesc: 'Build 5 real layouts from scratch and master Flexbox, Grid and layout thinking.',
      highlights: [
        'Write clean, SEO-friendly semantic HTML',
        'Use CSS Flexbox, Grid and responsive design on any screen',
        'Finish a personal portfolio and publish it on GitHub Pages',
      ],
      syllabus: [
        { module: 'Chapter 1: Getting started with HTML5', items: ['Page structure & DevTools', 'Semantic tags & forms', 'Practice: a personal profile page'] },
        { module: 'Chapter 2: CSS layout & Flexbox', items: ['The box model, finally clear', 'Flexbox for navbars & cards', 'CSS Grid for complex layouts'] },
        { module: 'Chapter 3: Responsive & going live', items: ['Mobile-first media queries', 'Smooth effects with transitions', 'Free deploy to GitHub Pages'] },
      ],
    },
    'js-core-02': {
      title: 'JavaScript: From Fundamentals to Real Projects',
      shortDesc: 'Really understand ES6+, the DOM, async/await and the Fetch API through 45 auto-graded exercises.',
      highlights: [
        'Understand scope, closures and the event loop instead of memorising',
        'Work with arrays and objects using map, filter and reduce',
        'Build an expense tracker and call a real API',
      ],
      syllabus: [
        { module: 'Chapter 1: JS fundamentals & logic', items: ['Variables, data types & conversion', 'Functions, arrow functions & scope', 'Arrays & data methods'] },
        { module: 'Chapter 2: DOM & events', items: ['Querying & updating the DOM', 'Event delegation & validation', 'Saving data with LocalStorage'] },
        { module: 'Chapter 3: Async & final project', items: ['Promises and async/await made simple', 'Calling REST APIs & handling errors', 'Project: a Pro task manager app'] },
      ],
    },
    'react-tailwind-pro-03': {
      title: 'ReactJS + Tailwind CSS + Vite Pro: Build a Real System',
      shortDesc: 'A complete path to fast single-page apps with clean component architecture and Firebase.',
      highlights: [
        'Think in components, custom hooks & state management',
        'Design polished UIs with Tailwind CSS & dark mode',
        'Add authentication, Firestore & ship to production',
      ],
      syllabus: [
        { module: 'Chapter 1: Modern React with Vite', items: ['JSX, props & one-way data flow', 'useEffect without infinite loops', 'Custom hooks for reusable logic'] },
        { module: 'Chapter 2: Professional UI with Tailwind CSS', items: ['Design tokens & smooth dark mode', 'Modals, drawers & toasts without heavy libraries', 'Responsive layouts & render performance'] },
        { module: 'Chapter 3: Fullstack with Firebase', items: ['Google / email sign-in with Auth', 'Realtime CRUD with Firestore', 'SEO-friendly build & deploy'] },
      ],
    },
    'python-ai-04': {
      title: 'Practical Python: Automation & Intro to AI Agents',
      shortDesc: 'Learn Python by doing: files, web data, automation scripts and calling LLM APIs.',
      highlights: [
        'Master lists, dicts, sets & OOP in Python',
        'Write tools for Excel, PDFs and bulk file renaming',
        'Build a personal AI assistant that runs locally',
      ],
      syllabus: [
        { module: 'Chapter 1: Core Python, fast', items: ['Clean PEP 8 syntax', 'List comprehensions & lambdas', 'Exceptions & modules'] },
        { module: 'Chapter 2: Automating everyday work', items: ['Reading & writing CSV, JSON, Excel', 'Calling APIs & collecting web data', 'Scheduling scripts'] },
        { module: 'Chapter 3: Building a basic AI assistant', items: ['Connecting to a language model API', 'Managing context & dynamic prompts', 'Packaging a desktop tool'] },
      ],
    },
    'dsa-cpp-05': {
      title: 'Data Structures & Algorithms in C++ (Interview Prep)',
      shortDesc: 'Untangle algorithmic thinking with visuals and 80+ exercises from Easy to Hard.',
      highlights: [
        'Analyse Big-O complexity with confidence',
        'Master two pointers, sliding window, hash maps, BFS/DFS',
        'Practise real interview questions from tech companies',
      ],
      syllabus: [
        { module: 'Chapter 1: Big-O & the C++ STL', items: ['Vector, unordered_map, set, priority_queue', 'Two pointers & sliding window', 'Sorting & binary search'] },
        { module: 'Chapter 2: Core data structures', items: ['Linked lists, stacks & queues', 'Binary trees & recursion', 'Graphs: BFS, DFS & shortest paths'] },
        { module: 'Chapter 3: Dynamic programming & practice', items: ['Breaking problems down with DP', '15 classic LeetCode problems', 'Live-coding interview strategy'] },
      ],
    },
    'firebase-fullstack-06': {
      title: 'Fullstack Web Apps with Java & Spring / REST APIs',
      shortDesc: 'Design enterprise-grade backends with JWT security, roles and database management.',
      highlights: [
        'Solid object-oriented programming in Java',
        'Design clean, extensible RESTful APIs',
        'Authentication, authorisation & Docker deployment',
      ],
      syllabus: [
        { module: 'Chapter 1: Java OOP & collections', items: ['The 4 OOP principles through real problems', 'Stream API & Optional', 'Exceptions & generics'] },
        { module: 'Chapter 2: Building a real REST API', items: ['Controller – Service – Repository architecture', 'Database access & validation', 'JWT authentication & roles'] },
        { module: 'Chapter 3: Testing & deployment', items: ['Unit testing basics', 'Query optimisation & logging', 'Shipping to the cloud'] },
      ],
    },
  },

  languages: {
    javascript: { level: 'Most popular', tagline: 'The language of the modern web — run and grade real code right in your browser.', executionMode: 'Live JS execution', estimatedTime: '45 min' },
    python: { level: 'Beginner-friendly & AI', tagline: 'Short, readable syntax — great for beginners, automation and AI.', executionMode: 'Real Python execution & tests', estimatedTime: '3 hours' },
    htmlcss: { level: 'Web foundations', tagline: 'Build visual interfaces and see a live preview as you type.', executionMode: 'Live preview & real DOM checks', estimatedTime: '30 min' },
    cpp: { level: 'Algorithms & speed', tagline: 'Train data-structure and algorithm thinking for contests and interviews.', executionMode: 'C++ logic checker', estimatedTime: '20 min' },
    java: { level: 'OOP & backend', tagline: 'Solid object-oriented foundations for durable enterprise systems.', executionMode: 'Java logic checker', estimatedTime: '20 min' },
  },

  exercises: {
    'js-1': {
      title: 'Order total with a discount',
      description: 'Write tinhTongDonHang(giaGoc, phanTramGiam) that returns the final amount after applying the discount percentage. Round the result to the nearest integer with Math.round().',
      hints: ['Discount amount = giaGoc * (phanTramGiam / 100).', 'Amount to pay = giaGoc - discount (or giaGoc * (1 - phanTramGiam / 100)).', 'Wrap the result in Math.round(...) and return it.'],
      tests: ['20% off 500,000', 'No discount (0%)', '15% off 199,000 (rounded)'],
    },
    'js-2': {
      title: 'Reverse the secret code',
      description: 'Given a string str, write daoNguocMatMa(str) that returns the characters in reverse order, converted to upper case.',
      hints: ['Split the string into characters with str.split("").', 'Reverse with .reverse() and join back with .join("").', 'Call .toUpperCase() before returning.'],
      tests: ['String "chicode"', 'String "hello"', 'With digits "js2026"'],
    },
    'js-3': {
      title: 'Count students who passed',
      description: 'Given an array of scores diemList (e.g. [65, 82, 90, 45, 80]), write locHocVienDat(diemList) that returns how many scores are 80 or above.',
      hints: ['Use a for loop or the array method .filter().', 'With filter: diemList.filter(d => d >= 80) returns the passing scores.', 'Return the .length of the filtered array.'],
      tests: ['Mixed list of 5 students', 'Nobody scores >= 80', 'Everyone excels'],
    },
    'py-1': {
      title: 'Sum of even numbers in a list',
      description: 'Write tong_so_chan(nums) that takes a list of integers and returns the sum of all even numbers in it.',
      hints: ['An even number is divisible by 2: n % 2 == 0.', 'Use for n in nums, or sum(n for n in nums if n % 2 == 0).', 'Remember to return the result.'],
      tests: ['List [1, 2, 3, 4, 6]', 'Only odd numbers [1, 3, 5]', 'With negatives [-4, -1, 2, 8]'],
    },
    'py-2': {
      title: 'Count the words in a sentence',
      description: 'Write dem_so_tu(cau) that returns the number of words in the input string, ignoring extra spaces at the start, end or between words.',
      hints: ['Calling .split() with no argument splits on any run of whitespace.', 'Use len(...) to count the items after splitting.'],
      tests: ['A normal 4-word sentence', 'Lots of extra spaces', 'Blank string'],
    },
    'html-1': {
      title: 'A branded call-to-action button',
      description: 'Create a <button class="btn-cta"> whose text contains "Bắt đầu ngay" ("Start now"), with a blue background (#0ea5e9 or rgb(14, 165, 233)) and white text.',
      hints: ['Create <button class="btn-cta">Bắt đầu ngay</button>.', 'In <style>, add .btn-cta { background: #0ea5e9; color: white; border-radius: 10px; padding: 12px 24px; border: none; }.'],
      tests: ['Has <button class="btn-cta">', 'Button text contains "Bắt đầu ngay"', 'Blue background (#0ea5e9) is set'],
      exampleOutput: ['A rounded ocean-blue button'],
    },
    'html-2': {
      title: 'A profile card with Flexbox',
      description: 'Create a <div class="card"> that uses display: flex to line up an <h3> title and a status label <span class="badge">Online</span> horizontally.',
      hints: ['In the .card CSS, add display: flex; align-items: center; justify-content: space-between;.', 'Make sure .card contains an <h3> and <span class="badge">Online</span>.'],
      tests: ['Has a <div class="card">', 'display: flex is applied to .card', 'Has <h3> and <span class="badge">Online</span>'],
      exampleOutput: ['A neat horizontal card'],
    },
    'cpp-1': {
      title: 'Largest of three integers',
      description: 'Complete int timMaxBaSo(int a, int b, int c) so it returns the largest of the three integers a, b, c.',
      hints: ['Use std::max({a, b, c}), or start with m = a and compare with b and c.', 'Example: int m = a; if (b > m) m = b; if (c > m) m = c; return m;'],
      tests: ['Three positives (5, 12, 9)', 'Three negatives (-3, -1, -7)', 'With a tie (10, 10, 4)'],
    },
    'java-1': {
      title: 'Leap year check',
      description: 'Write public static boolean laNamNhuan(int nam) that returns true for a leap year (divisible by 400, or divisible by 4 but not by 100), otherwise false.',
      hints: ['The rule: (nam % 400 == 0) || (nam % 4 == 0 && nam % 100 != 0).', 'Return that boolean expression directly.'],
      tests: ['Year 2024 (leap)', 'Year 1900 (not leap)', 'Year 2000 (century leap year)'],
    },
  },

  badges: {
    'first-blood': { name: 'First Shot', desc: 'Solve your first coding exercise' },
    'streak-7': { name: '7-Day Grit', desc: 'Keep a 7-day learning streak' },
    scholar: { name: 'Code Bookworm', desc: 'Mark 5 theory lessons as understood' },
    polyglot: { name: 'Polyglot', desc: 'Solve at least 3 coding exercises' },
    'pro-learner': { name: 'Pro Warrior', desc: 'Own at least 1 Pro course' },
  },

  days: { T2: 'Mon', T3: 'Tue', T4: 'Wed', T5: 'Thu', T6: 'Fri', T7: 'Sat', CN: 'Sun' },
};

const isEn = (lang) => lang === 'en';

export const locCategory = (cat, lang) => (isEn(lang) ? EN.categories[cat] || cat : cat);
export const locLevel = (lvl, lang) => (isEn(lang) ? EN.levels[lvl] || lvl : lvl);
export const locDay = (d, lang) => (isEn(lang) ? EN.days[d] || d : d);

export function locCourse(course, lang) {
  if (!course || !isEn(lang)) return course;
  const o = course.en || EN.courses[course.id] || {};
  return {
    ...course,
    ...o,
    category: locCategory(course.category, lang),
    level: locLevel(course.level, lang),
    tag: EN.tags[course.tag] || course.tag,
    duration: EN.duration(course.duration),
  };
}

export function locLanguage(language, lang) {
  if (!language || !isEn(lang)) return language;
  return { ...language, ...(EN.languages[language.id] || {}) };
}

export function locExercise(ex, lang) {
  if (!ex || !isEn(lang)) return ex;
  const o = EN.exercises[ex.id] || ex.en;
  if (!o) return ex;
  return {
    ...ex,
    title: o.title,
    description: o.description,
    hints: o.hints,
    difficulty: locLevel(ex.difficulty, lang),
    examples: ex.examples.map((e, i) => (o.exampleOutput?.[i] ? { ...e, output: o.exampleOutput[i] } : e)),
    testCases: ex.testCases.map((tc, i) => ({ ...tc, label: o.tests?.[i] || tc.label })),
  };
}

export function locBadge(badge, lang) {
  if (!isEn(lang)) return badge;
  return { ...badge, ...(EN.badges[badge.id] || {}) };
}
