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
