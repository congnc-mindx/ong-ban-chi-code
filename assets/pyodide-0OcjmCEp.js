import{w as m}from"./index-BM5e2rX8.js";/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x=m("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]),h="0.26.4",c=`https://cdn.jsdelivr.net/pyodide/v${h}/full/`;let d=null;function g(){return d||(d=new Promise((r,t)=>{const s=()=>window.loadPyodide({indexURL:c}).then(async a=>{await a.runPythonAsync(`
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
`),r(a)}).catch(t);if(window.loadPyodide)return s();const n=document.createElement("script");n.src=c+"pyodide.js",n.onload=s,n.onerror=()=>t(new Error("load")),document.head.appendChild(n)}).catch(r=>{throw d=null,r})),d}function _(r){const t=String(r).trimEnd().split(`
`);let s=0;for(t.forEach((a,e)=>{/^\s*File "\/lib\//.test(a)&&(s=e+1)});s<t.length&&/^\s{4}/.test(t[s]);)s++;const n=t.slice(s);return n.length?["Traceback (most recent call last):",...n].join(`
`):r}async function R(r){var a;const t=await g(),s=[];t.setStdout({batched:e=>s.push({kind:"log",text:e})}),t.setStderr({batched:e=>s.push({kind:"error",text:e})});const n=t.toPy({});try{await t.runPythonAsync(r,{globals:n})}catch(e){s.push({kind:"error",text:_(e.message)})}finally{try{t.runPython("import sys; sys.stdout.flush(); sys.stderr.flush()")}catch{}(a=n.destroy)==null||a.call(n)}return s}const b=8e3,w=`
importScripts(${JSON.stringify(c)} + 'pyodide.js');
let pyReady = loadPyodide({ indexURL: ${JSON.stringify(c)} });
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
`;let i=null,k=0;function E(){if(!i){const r=URL.createObjectURL(new Blob([w],{type:"text/javascript"}));i=new Worker(r)}return i}function j(r,t,s,{firstLoad:n=!1}={}){return new Promise(a=>{let e;try{e=E()}catch{a({loadError:!0});return}const l=++k,u=setTimeout(()=>{e.terminate(),i=null,a({timeout:!0})},b+(n?4e4:0)),p=o=>{o.data.id===l&&(clearTimeout(u),e.removeEventListener("message",p),e.removeEventListener("error",y),a(o.data.ok?o.data.data:{error:o.data.error}))},y=()=>{clearTimeout(u),e.terminate(),i=null,a({loadError:!0})};e.addEventListener("message",p),e.addEventListener("error",y),e.postMessage({id:l,code:r,fn:t,cases:s.map(o=>({args:o.args,expected:o.expected}))})})}let f=!1;function P(){return f}function v(){f=!0}export{x as R,j as g,P as i,v as m,R as r};
