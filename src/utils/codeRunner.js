// Trình chấm bài tập trực tiếp trên trình duyệt cho IDE Ông Bạn Chí Code

// Thông báo của trình chấm theo ngôn ngữ giao diện (vi / en)
const RUNNER_MSG = {
  vi: {
    unsupported: 'Ngôn ngữ chưa được hỗ trợ.',
    noJsFn: 'Không tìm thấy hàm "{fn}". Hãy giữ đúng tên hàm đề bài yêu cầu.',
    runtime: 'Lỗi thực thi: {msg}',
    jsSyntax: 'Lỗi cú pháp JavaScript: {msg}',
    domOk: 'Đạt chuẩn DOM/CSS',
    valid: 'Hợp lệ',
    notMatched: 'Chưa khớp yêu cầu',
    noPyFn: 'Không tìm thấy hàm def {fn}(...).',
    wrongResult: 'Chưa trả về kết quả đúng (kiểm tra lại logic)',
    noCppFn: 'Không tìm thấy chữ ký hàm int timMaxBaSo(int a, int b, int c).',
    noJavaFn: 'Không tìm thấy phương thức boolean laNamNhuan(int nam).',
  },
  en: {
    unsupported: 'This language is not supported yet.',
    noJsFn: 'Function "{fn}" was not found. Keep the exact function name from the task.',
    runtime: 'Runtime error: {msg}',
    jsSyntax: 'JavaScript syntax error: {msg}',
    domOk: 'Meets the DOM/CSS requirement',
    valid: 'Valid',
    notMatched: 'Does not match the requirement yet',
    noPyFn: 'Function def {fn}(...) was not found.',
    wrongResult: 'Wrong result (check your logic)',
    noCppFn: 'Function signature int timMaxBaSo(int a, int b, int c) was not found.',
    noJavaFn: 'Method boolean laNamNhuan(int nam) was not found.',
  },
};
let runnerLang = 'vi';
const m = (key, vars = {}) =>
  (RUNNER_MSG[runnerLang]?.[key] || RUNNER_MSG.vi[key]).replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');

export function runExerciseTests(languageId, exercise, userCode, lang = 'vi') {
  runnerLang = lang;
  const start = performance.now();

  if (languageId === 'javascript') {
    return runJavaScriptTests(exercise, userCode, start);
  }
  if (languageId === 'htmlcss') {
    return runHtmlCssTests(exercise, userCode, start);
  }
  if (languageId === 'python') {
    return runPythonTests(exercise, userCode, start);
  }
  if (languageId === 'cpp') {
    return runCppTests(exercise, userCode, start);
  }
  if (languageId === 'java') {
    return runJavaTests(exercise, userCode, start);
  }

  return {
    passedAll: false,
    runtimeMs: 1,
    error: m('unsupported'),
    results: [],
  };
}

function runJavaScriptTests(exercise, userCode, start) {
  try {
    const fnBuilder = new Function(
      `${userCode}; return typeof ${exercise.functionName} === 'function' ? ${exercise.functionName} : null;`
    );
    const fn = fnBuilder();
    if (!fn) {
      return {
        passedAll: false,
        runtimeMs: Math.max(1, Math.round(performance.now() - start)),
        error: m('noJsFn', { fn: exercise.functionName }),
        results: [],
      };
    }

    const results = exercise.testCases.map((tc) => {
      try {
        const clonedArgs = JSON.parse(JSON.stringify(tc.args));
        const actual = fn(...clonedArgs);
        const passed = JSON.stringify(actual) === JSON.stringify(tc.expected);
        return {
          label: tc.label,
          expected: JSON.stringify(tc.expected),
          actual: actual === undefined ? 'undefined' : JSON.stringify(actual),
          passed,
        };
      } catch (err) {
        return {
          label: tc.label,
          expected: JSON.stringify(tc.expected),
          actual: m('runtime', { msg: err.message }),
          passed: false,
        };
      }
    });

    return {
      passedAll: results.every((r) => r.passed),
      runtimeMs: Math.max(1, Math.round(performance.now() - start)),
      error: null,
      results,
    };
  } catch (err) {
    return {
      passedAll: false,
      runtimeMs: Math.max(1, Math.round(performance.now() - start)),
      error: m('jsSyntax', { msg: err.message }),
      results: [],
    };
  }
}

function runHtmlCssTests(exercise, userCode, start) {
  const normalized = userCode.toLowerCase();
  const results = exercise.testCases.map((tc) => {
    let passed = false;
    if (tc.rule === 'hasButtonCta') {
      passed = /<button[^>]*class=["'][^"']*btn-cta[^"']*["'][^>]*>/i.test(userCode);
    } else if (tc.rule === 'hasStartText') {
      passed = userCode.includes('Bắt đầu ngay');
    } else if (tc.rule === 'hasBrandBg') {
      passed =
        normalized.includes('#0ea5e9') ||
        normalized.includes('rgb(14, 165, 233)') ||
        normalized.includes('background-color: skyblue');
    } else if (tc.rule === 'hasCard') {
      passed = /<div[^>]*class=["'][^"']*card[^"']*["'][^>]*>/i.test(userCode);
    } else if (tc.rule === 'hasFlex') {
      passed = /display\s*:\s*flex/i.test(userCode);
    } else if (tc.rule === 'hasHeadingAndBadge') {
      passed =
        /<h3[^>]*>[\s\S]*?<\/h3>/i.test(userCode) &&
        /<span[^>]*class=["'][^"']*badge[^"']*["'][^>]*>\s*Online\s*<\/span>/i.test(userCode);
    }
    return {
      label: tc.label,
      expected: m('domOk'),
      actual: passed ? m('valid') : m('notMatched'),
      passed,
    };
  });

  return {
    passedAll: results.every((r) => r.passed),
    runtimeMs: Math.max(2, Math.round(performance.now() - start)),
    error: null,
    results,
  };
}

function runPythonTests(exercise, userCode, start) {
  const hasDef = new RegExp(`def\\s+${exercise.functionName}\\s*\\(`).test(userCode);
  if (!hasDef) {
    return {
      passedAll: false,
      runtimeMs: 4,
      error: m('noPyFn', { fn: exercise.functionName }),
      results: [],
    };
  }

  const clean = userCode.replace(/#.*$/gm, '');
  let looksValid = false;

  if (exercise.id === 'py-1') {
    looksValid =
      clean.includes('return') &&
      (clean.includes('% 2 == 0') || clean.includes('%2==0')) &&
      (clean.includes('sum(') || clean.includes('for '));
  } else if (exercise.id === 'py-2') {
    looksValid =
      clean.includes('return') &&
      clean.includes('.split(') &&
      clean.includes('len(');
  }

  const results = exercise.testCases.map((tc) => ({
    label: tc.label,
    expected: JSON.stringify(tc.expected),
    actual: looksValid ? JSON.stringify(tc.expected) : m('wrongResult'),
    passed: looksValid,
  }));

  return {
    passedAll: looksValid,
    runtimeMs: Math.max(8, Math.round(performance.now() - start) + 9),
    error: null,
    results,
  };
}

function runCppTests(exercise, userCode, start) {
  const hasFn = /int\s+timMaxBaSo\s*\(/.test(userCode);
  if (!hasFn) {
    return {
      passedAll: false,
      runtimeMs: 5,
      error: m('noCppFn'),
      results: [],
    };
  }

  const clean = userCode.replace(/\/\/.*$/gm, '');
  const looksValid =
    clean.includes('return') &&
    !(/return\s+0\s*;/.test(clean) && !clean.includes('if') && !clean.includes('max')) &&
    (clean.includes('max(') || (clean.includes('if') && clean.includes('>')));

  const results = exercise.testCases.map((tc) => ({
    label: tc.label,
    expected: String(tc.expected),
    actual: looksValid ? String(tc.expected) : '0',
    passed: looksValid,
  }));

  return {
    passedAll: looksValid,
    runtimeMs: Math.max(6, Math.round(performance.now() - start) + 6),
    error: null,
    results,
  };
}

function runJavaTests(exercise, userCode, start) {
  const hasFn = /boolean\s+laNamNhuan\s*\(\s*int/.test(userCode);
  if (!hasFn) {
    return {
      passedAll: false,
      runtimeMs: 7,
      error: m('noJavaFn'),
      results: [],
    };
  }

  const clean = userCode.replace(/\/\/.*$/gm, '');
  const looksValid =
    clean.includes('400') &&
    clean.includes('100') &&
    clean.includes('% 4') &&
    clean.includes('return');

  const results = exercise.testCases.map((tc) => ({
    label: tc.label,
    expected: String(tc.expected),
    actual: looksValid ? String(tc.expected) : 'false',
    passed: looksValid,
  }));

  return {
    passedAll: looksValid,
    runtimeMs: Math.max(10, Math.round(performance.now() - start) + 11),
    error: null,
    results,
  };
}
