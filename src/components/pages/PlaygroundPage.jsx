import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Play, RotateCcw, Share2, Download, Loader2, Check, Trash2, SquareTerminal, Keyboard } from 'lucide-react';
import { useI18n } from '../../i18n';
import { navigate } from '../../router';
import { runJs } from '../content/Markdown';
import { runPython } from '../../content/pyodide';
import { highlight } from '../../content/highlight';

// =============================================================
//  SÂN CHƠI CODE  #/san-choi/{js|python|web}/{code chia sẻ}
//  Gõ và chạy thử tự do. Code tự lưu trong máy; nút Chia sẻ tạo link
//  chứa sẵn code để gửi bạn bè.
// =============================================================

const LANGS = {
  js: {
    name: 'JavaScript',
    file: 'main.js',
    hl: 'js',
    starter: `// Bấm "Chạy" hoặc Ctrl + Enter
const ten = "Ông Bạn";
console.log(\`Xin chào, \${ten}!\`);

const diem = [8, 9.5, 7, 10];
const tb = diem.reduce((a, b) => a + b, 0) / diem.length;
console.log("Điểm trung bình:", tb);
`,
  },
  python: {
    name: 'Python',
    file: 'main.py',
    hl: 'python',
    starter: `# Bấm "Chạy" hoặc Ctrl + Enter
ten = "Ông Bạn"
print(f"Xin chào, {ten}!")

diem = [8, 9.5, 7, 10]
print("Điểm trung bình:", sum(diem) / len(diem))

for i in range(1, 4):
    print("⭐" * i)
`,
  },
  web: {
    name: 'HTML · CSS · JS',
    file: 'index.html',
    hl: 'html',
    starter: `<!-- Kết quả tự cập nhật khi bạn gõ -->
<style>
  body { font-family: system-ui; display: grid; place-items: center; height: 90vh; margin: 0;
         background: linear-gradient(135deg, #0ea5e9, #6366f1); color: white; }
  button { font-size: 18px; padding: 10px 20px; border: 0; border-radius: 12px; cursor: pointer; }
</style>

<div style="text-align:center">
  <h1>Sân chơi của tôi 🎉</h1>
  <button id="nut">Bấm tôi</button>
  <p id="kq"></p>
</div>

<script>
  let dem = 0;
  document.querySelector("#nut").onclick = () => {
    dem++;
    document.querySelector("#kq").textContent = "Đã bấm " + dem + " lần";
  };
</script>
`,
  },
};

const TXT = {
  vi: {
    title: 'Sân chơi code',
    sub: 'Gõ và chạy thử code ngay trên trình duyệt — không cần cài đặt, không cần đăng nhập.',
    run: 'Chạy',
    reset: 'Về mẫu',
    share: 'Chia sẻ',
    copied: 'Đã chép link!',
    download: 'Tải về',
    output: 'Kết quả',
    preview: 'Xem trước',
    clear: 'Xóa',
    empty: 'Bấm “Chạy” để xem kết quả ở đây.',
    noOutput: '(chương trình chạy xong, không in gì ra)',
    loadingPy: 'Đang tải Python lần đầu (khoảng 5–10 giây)…',
    resetAsk: 'Xóa code hiện tại và quay về code mẫu?',
    shortcut: 'Ctrl + Enter để chạy · Tab để thụt dòng',
    shared: 'Bạn đang xem code được chia sẻ. Sửa thoải mái — code của bạn không bị ảnh hưởng.',
  },
  en: {
    title: 'Code playground',
    sub: 'Write and run code right in your browser — no install, no login.',
    run: 'Run',
    reset: 'Reset',
    share: 'Share',
    copied: 'Link copied!',
    download: 'Download',
    output: 'Output',
    preview: 'Preview',
    clear: 'Clear',
    empty: 'Click “Run” to see the output here.',
    noOutput: '(finished without printing anything)',
    loadingPy: 'Loading Python for the first time (about 5–10 seconds)…',
    resetAsk: 'Discard your code and restore the starter?',
    shortcut: 'Ctrl + Enter to run · Tab to indent',
    shared: 'You are viewing shared code. Edit freely — your own code is safe.',
  },
};

const KEY = (l) => `obcc_playground_${l}`;
const enc = (s) => btoa(unescape(encodeURIComponent(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const dec = (s) => {
  try {
    return decodeURIComponent(escape(atob(s.replace(/-/g, '+').replace(/_/g, '/'))));
  } catch {
    return null;
  }
};
const load = (l) => {
  try {
    return localStorage.getItem(KEY(l)) ?? LANGS[l].starter;
  } catch {
    return LANGS[l].starter;
  }
};

export default function PlaygroundPage({ params = [], embedded = false }) {
  const { lang } = useI18n();
  const T = (k) => (TXT[lang] || TXT.vi)[k];
  const [embLang, setEmbLang] = useState('js');
  const langId = embedded ? embLang : LANGS[params[0]] ? params[0] : 'js';
  const sharedCode = !embedded && params[1] ? dec(params[1]) : null;
  const [code, setCode] = useState(() => sharedCode ?? load(langId));
  const [isShared, setIsShared] = useState(!!sharedCode);
  const [output, setOutput] = useState(null);
  const [running, setRunning] = useState(false);
  const [copied, setCopied] = useState(false);
  const [webDoc, setWebDoc] = useState('');
  const area = useRef(null);
  const pre = useRef(null);
  const gutter = useRef(null);

  // Đổi ngôn ngữ / mở link chia sẻ
  useEffect(() => {
    setCode(sharedCode ?? load(langId));
    setIsShared(!!sharedCode);
    setOutput(null);
  }, [langId, params[1]]); // eslint-disable-line react-hooks/exhaustive-deps

  // Lưu code của chính mình (không ghi đè khi đang xem code được chia sẻ)
  useEffect(() => {
    if (isShared) return;
    try {
      localStorage.setItem(KEY(langId), code);
    } catch {
      /* bị chặn */
    }
  }, [code, langId, isShared]);

  // HTML: xem trước tự cập nhật
  useEffect(() => {
    if (langId !== 'web') return undefined;
    const t = setTimeout(() => setWebDoc(code), 500);
    return () => clearTimeout(t);
  }, [code, langId]);

  const run = useCallback(async () => {
    if (langId === 'web') {
      setWebDoc(code + `\n<!-- ${Date.now()} -->`);
      return;
    }
    setRunning(true);
    setOutput(null);
    await new Promise((r) => setTimeout(r, 30));
    const logs = langId === 'python' ? await runPython(code) : runJs(code);
    setOutput(logs);
    setRunning(false);
  }, [code, langId]);

  const onKey = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      run();
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const el = e.currentTarget;
      const { selectionStart: s, selectionEnd: en } = el;
      const next = code.slice(0, s) + (langId === 'python' ? '    ' : '  ') + code.slice(en);
      setCode(next);
      requestAnimationFrame(() => (el.selectionStart = el.selectionEnd = s + (langId === 'python' ? 4 : 2)));
    }
  };

  const share = async () => {
    const url = `${window.location.origin}${window.location.pathname}#/san-choi/${langId}/${enc(code)}`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      window.prompt('Link', url);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const download = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([code], { type: 'text/plain;charset=utf-8' }));
    a.download = LANGS[langId].file;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const tokens = useMemo(() => highlight(code + '\n', LANGS[langId].hl), [code, langId]);
  const lines = code.split('\n').length;
  const syncScroll = (e) => {
    if (pre.current) {
      pre.current.scrollTop = e.target.scrollTop;
      pre.current.scrollLeft = e.target.scrollLeft;
    }
    if (gutter.current) gutter.current.scrollTop = e.target.scrollTop;
  };

  const btn = 'inline-flex items-center gap-1.5 rounded-xl border border-slate-700 px-3 py-2 text-xs font-bold text-slate-300 transition hover:border-slate-500 hover:text-white';

  return (
    <div className={embedded ? 'flex h-full flex-col p-3' : 'mx-auto max-w-[1600px] px-3 py-6 sm:px-6 lg:px-8'}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className={embedded ? 'hidden' : ''}>
          <h1 className="flex items-center gap-2 text-2xl font-extrabold text-white sm:text-3xl">
            <SquareTerminal className="h-7 w-7 text-cyan-400" /> {T('title')}
          </h1>
          <p className="mt-1 text-sm text-slate-400">{T('sub')}</p>
        </div>
        <div className="flex rounded-2xl border border-slate-800 bg-surface p-1">
          {Object.entries(LANGS).map(([id, l]) => (
            <button
              key={id}
              onClick={() => (embedded ? setEmbLang(id) : navigate('playground', id))}
              className={`rounded-xl px-3 py-2 text-xs font-bold transition sm:px-4 ${langId === id ? 'bg-sky-500 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              {l.name}
            </button>
          ))}
        </div>
      </div>

      {isShared && <p className="mt-4 rounded-xl border border-sky-500/30 bg-sky-500/10 px-4 py-2.5 text-xs text-sky-200">{T('shared')}</p>}

      <div className={`keep-dark grid grid-cols-1 gap-3 ${embedded ? 'mt-3 min-h-0 flex-1 grid-rows-[minmax(0,1.4fr)_minmax(0,1fr)]' : 'mt-5 gap-4 lg:grid-cols-2'}`}>
        {/* Trình soạn code */}
        <section className={`flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-canvas ${embedded ? 'min-h-0' : 'min-h-[420px] lg:h-[calc(100dvh-15rem)]'}`}>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-surface px-3 py-2">
            <span className="font-mono text-xs text-slate-400">{LANGS[langId].file}</span>
            <div className="flex flex-wrap gap-1.5">
              <button onClick={() => window.confirm(T('resetAsk')) && setCode(LANGS[langId].starter)} className={btn} title={T('reset')}>
                <RotateCcw className="h-3.5 w-3.5" /> <span className="hidden sm:inline">{T('reset')}</span>
              </button>
              <button onClick={download} className={btn} title={T('download')}>
                <Download className="h-3.5 w-3.5" /> <span className="hidden sm:inline">{T('download')}</span>
              </button>
              <button onClick={share} className={btn}>
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Share2 className="h-3.5 w-3.5" />} {copied ? T('copied') : T('share')}
              </button>
              <button onClick={run} disabled={running} className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-white transition hover:bg-emerald-600 disabled:opacity-60">
                {running ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Play className="h-3.5 w-3.5 fill-current" />} {T('run')}
              </button>
            </div>
          </div>
          <div className="relative flex min-h-0 flex-1 font-mono text-[13px] leading-6">
            <div ref={gutter} aria-hidden className="w-11 shrink-0 select-none overflow-hidden border-r border-slate-800 py-3 pr-2 text-right text-slate-600">
              {Array.from({ length: lines }, (_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>
            <div className="relative min-w-0 flex-1">
              <pre ref={pre} aria-hidden className="pointer-events-none absolute inset-0 m-0 overflow-hidden whitespace-pre p-3 text-slate-200">
                {tokens.map((tok, i) => (tok.c ? <span key={i} className={tok.c}>{tok.v}</span> : <React.Fragment key={i}>{tok.v}</React.Fragment>))}
              </pre>
              <textarea
                ref={area}
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  if (isShared) setIsShared(false);
                }}
                onKeyDown={onKey}
                onScroll={syncScroll}
                spellCheck={false}
                autoCapitalize="off"
                autoCorrect="off"
                aria-label={LANGS[langId].file}
                className="absolute inset-0 h-full w-full resize-none overflow-auto whitespace-pre bg-transparent p-3 text-transparent caret-sky-300 outline-none selection:bg-sky-500/30"
              />
            </div>
          </div>
          <p className="flex items-center gap-1.5 border-t border-slate-800 px-3 py-1.5 text-[11px] text-slate-500">
            <Keyboard className="h-3.5 w-3.5" /> {T('shortcut')}
          </p>
        </section>

        {/* Kết quả */}
        <section className={`flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-canvas ${embedded ? 'min-h-0' : 'min-h-[320px] lg:h-[calc(100dvh-15rem)]'}`}>
          <div className="flex items-center justify-between border-b border-slate-800 bg-surface px-3 py-2.5">
            <span className="text-xs font-bold text-slate-300">{langId === 'web' ? T('preview') : T('output')}</span>
            {langId !== 'web' && output && (
              <button onClick={() => setOutput(null)} className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 hover:text-white">
                <Trash2 className="h-3.5 w-3.5" /> {T('clear')}
              </button>
            )}
          </div>
          {langId === 'web' ? (
            <iframe title={T('preview')} sandbox="allow-scripts allow-modals" srcDoc={webDoc} className="min-h-0 flex-1 bg-white" />
          ) : (
            <div className="min-h-0 flex-1 overflow-auto p-4 font-mono text-[13px] leading-6">
              {running && langId === 'python' && !output && <p className="text-slate-500">{T('loadingPy')}</p>}
              {!running && !output && <p className="text-slate-500">{T('empty')}</p>}
              {output && output.length === 0 && <p className="text-slate-500">{T('noOutput')}</p>}
              {output?.map((l, i) => (
                <pre key={i} className={`m-0 whitespace-pre-wrap break-words ${l.kind === 'error' ? 'text-rose-300' : l.kind === 'warn' ? 'text-amber-300' : 'text-emerald-300'}`}>
                  {l.text}
                </pre>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
