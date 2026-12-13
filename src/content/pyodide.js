// =============================================================
//  CHẠY PYTHON NGAY TRÊN TRÌNH DUYỆT (Pyodide)
//  Chỉ tải khi người học bấm "Chạy thử" lần đầu (~10 MB, sau đó trình
//  duyệt tự lưu cache). input() hiện hộp thoại để người học gõ vào.
// =============================================================

const VERSION = '0.26.4';
const BASE = `https://cdn.jsdelivr.net/pyodide/v${VERSION}/full/`;

let loading = null;

export function loadPython() {
  if (!loading) {
    loading = new Promise((resolve, reject) => {
      const done = () =>
        window
          .loadPyodide({ indexURL: BASE })
          .then(async (py) => {
            await py.runPythonAsync(`
import builtins, js
def _web_input(prompt=""):
    print(prompt, end="")
    v = js.prompt(str(prompt) or "input()")
    if v is None:
        print()
        raise EOFError("Đã hủy nhập / input cancelled")
    print(v)
    return v
builtins.input = _web_input
`);
            resolve(py);
          })
          .catch(reject);
      if (window.loadPyodide) return done();
      const s = document.createElement('script');
      s.src = BASE + 'pyodide.js';
      s.onload = done;
      s.onerror = () => reject(new Error('load'));
      document.head.appendChild(s);
    }).catch((err) => {
      loading = null; // cho phép thử lại
      throw err;
    });
  }
  return loading;
}

// Bỏ các dòng nội bộ của Pyodide, chỉ giữ phần traceback thuộc code người học
function cleanTraceback(msg) {
  const lines = String(msg).trimEnd().split('\n');
  let start = 0;
  lines.forEach((l, i) => {
    if (/^\s*File "\/lib\//.test(l)) start = i + 1;
  });
  while (start < lines.length && /^\s{4}/.test(lines[start])) start++;
  const rest = lines.slice(start);
  return rest.length ? ['Traceback (most recent call last):', ...rest].join('\n') : msg;
}

export async function runPython(code) {
  const py = await loadPython();
  const logs = [];
  py.setStdout({ batched: (s) => logs.push({ kind: 'log', text: s }) });
  py.setStderr({ batched: (s) => logs.push({ kind: 'error', text: s }) });
  const ns = py.toPy({});
  try {
    await py.runPythonAsync(code, { globals: ns });
  } catch (err) {
    logs.push({ kind: 'error', text: cleanTraceback(err.message) });
  } finally {
    try {
      py.runPython('import sys; sys.stdout.flush(); sys.stderr.flush()');
    } catch {
      // ignore
    }
    ns.destroy?.();
  }
  return logs;
}

// =============================================================
//  CHẤM BÀI PYTHON: chạy code thật trong một Web Worker riêng.
//  - Không làm treo trang; code lặp vô tận sẽ bị dừng sau TIMEOUT_MS.
//  - So sánh kết quả kiểu Python (số thực cho phép sai số nhỏ,
//    tuple coi như list).
// =============================================================

const TIMEOUT_MS = 8000;

const WORKER_SRC = `
importScripts(${JSON.stringify(BASE)} + 'pyodide.js');
let pyReady = loadPyodide({ indexURL: ${JSON.stringify(BASE)} });
const HARNESS = \`
import json, math, sys, io

def _eq(a, b):
    if isinstance(a, bool) or isinstance(b, bool):
        return type(a) == type(b) and a == b
    if isinstance(a, (int, float)) and isinstance(b, (int, float)):
        return math.isclose(a, b, rel_tol=1e-9, abs_tol=1e-6)
    if isinstance(a, (list, tuple)) and isinstance(b, (list, tuple)):
        return len(a) == len(b) and all(_eq(x, y) for x, y in zip(a, b))
    if isinstance(a, dict) and isinstance(b, dict):
        return set(map(str, a)) == set(map(str, b)) and all(_eq(a[k], b.get(k, b.get(str(k)))) for k in a)
    return a == b

def _show(v):
    return repr(v)

def _grade(code, fn_name, cases_json):
    ns = {}
    out = io.StringIO()
    old = sys.stdout
    sys.stdout = out
    try:
        exec(code, ns)
    except Exception as e:
        sys.stdout = old
        return json.dumps({"error": f"{type(e).__name__}: {e}"})
    sys.stdout = old
    fn = ns.get(fn_name)
    if not callable(fn):
        return json.dumps({"missing": True})
    results = []
    for case in json.loads(cases_json):
        sys.stdout = io.StringIO()
        try:
            got = fn(*case["args"])
            ok = _eq(got, case["expected"])
            results.append({"passed": ok, "actual": _show(got)})
        except Exception as e:
            results.append({"passed": False, "actual": f"{type(e).__name__}: {e}"})
        finally:
            sys.stdout = old
    return json.dumps({"results": results})
\`;
let harnessReady = pyReady.then((py) => py.runPythonAsync(HARNESS).then(() => py));
self.onmessage = async (e) => {
  const { id, code, fn, cases } = e.data;
  try {
    const py = await harnessReady;
    py.globals.set('_c', code);
    py.globals.set('_f', fn);
    py.globals.set('_k', JSON.stringify(cases));
    const res = py.runPython('_grade(_c, _f, _k)');
    self.postMessage({ id, ok: true, data: JSON.parse(res) });
  } catch (err) {
    self.postMessage({ id, ok: false, error: String(err && err.message || err) });
  }
};
`;

let worker = null;
let seq = 0;

function getWorker() {
  if (!worker) {
    const url = URL.createObjectURL(new Blob([WORKER_SRC], { type: 'text/javascript' }));
    worker = new Worker(url);
  }
  return worker;
}

// Trả về { results: [{passed, actual}] } | { missing: true } | { error } | { timeout: true } | { loadError: true }
export function gradePython(code, functionName, testCases, { firstLoad = false } = {}) {
  return new Promise((resolve) => {
    let w;
    try {
      w = getWorker();
    } catch {
      resolve({ loadError: true });
      return;
    }
    const id = ++seq;
    // Lần đầu cần thêm thời gian tải Pyodide
    const timer = setTimeout(() => {
      w.terminate();
      worker = null;
      resolve({ timeout: true });
    }, TIMEOUT_MS + (firstLoad ? 40000 : 0));
    const onMsg = (e) => {
      if (e.data.id !== id) return;
      clearTimeout(timer);
      w.removeEventListener('message', onMsg);
      w.removeEventListener('error', onErr);
      resolve(e.data.ok ? e.data.data : { error: e.data.error });
    };
    const onErr = () => {
      clearTimeout(timer);
      w.terminate();
      worker = null;
      resolve({ loadError: true });
    };
    w.addEventListener('message', onMsg);
    w.addEventListener('error', onErr);
    w.postMessage({ id, code, fn: functionName, cases: testCases.map((tc) => ({ args: tc.args, expected: tc.expected })) });
  });
}

let graderWarm = false;
export function isGraderWarm() {
  return graderWarm;
}
export function markGraderWarm() {
  graderWarm = true;
}
