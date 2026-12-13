import React, { useState } from 'react';
import { Copy, Check, Play, Lightbulb, Info, AlertTriangle, Pencil, RotateCcw, Eye, Loader2 } from 'lucide-react';
import { parseInline } from '../../content/markdown';
import { highlight, langKey, LANG_LABEL } from '../../content/highlight';
import { useI18n } from '../../i18n';
import { runPython } from '../../content/pyodide';

const base = import.meta.env.BASE_URL;

export function Inline({ text }) {
  return parseInline(text).map((tok, i) => {
    if (tok.t === 'code')
      return (
        <code key={i} className="rounded-md border border-slate-700/80 bg-slate-900 px-1.5 py-0.5 font-mono text-[0.85em] text-sky-300">
          {tok.v}
        </code>
      );
    if (tok.t === 'strong') return <strong key={i} className="font-bold text-white">{tok.v}</strong>;
    if (tok.t === 'em') return <em key={i} className="italic text-slate-200">{tok.v}</em>;
    if (tok.t === 'link') {
      const external = /^https?:/.test(tok.href);
      return (
        <a
          key={i}
          href={tok.href}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className="font-semibold text-sky-400 underline decoration-sky-500/40 underline-offset-4 hover:text-sky-300 hover:decoration-sky-300"
        >
          {tok.v}
        </a>
      );
    }
    return <React.Fragment key={i}>{tok.v}</React.Fragment>;
  });
}

function formatLogArg(a) {
  if (typeof a === 'string') return a;
  try {
    return JSON.stringify(a);
  } catch {
    return String(a);
  }
}

function runJs(src) {
  const logs = [];
  const fakeConsole = {
    log: (...a) => logs.push({ kind: 'log', text: a.map(formatLogArg).join(' ') }),
    error: (...a) => logs.push({ kind: 'error', text: a.map(formatLogArg).join(' ') }),
    warn: (...a) => logs.push({ kind: 'warn', text: a.map(formatLogArg).join(' ') }),
  };
  fakeConsole.info = fakeConsole.log;
  fakeConsole.table = fakeConsole.log;
  try {
    // eslint-disable-next-line no-new-func
    new Function('console', 'alert', src)(fakeConsole, (m) => logs.push({ kind: 'log', text: `[alert] ${m}` }));
  } catch (err) {
    logs.push({ kind: 'error', text: `${err.name}: ${err.message}` });
  }
  return logs;
}

export function CodeBlock({ code, lang, title, run, preview }) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);
  const [editing, setEditing] = useState(false);
  const [src, setSrc] = useState(code);
  const [output, setOutput] = useState(null);
  const [showPreview, setShowPreview] = useState(!!preview);
  const [running, setRunning] = useState(false);
  const key = langKey(lang);
  const canRun = run && (key === 'js' || key === 'py');

  const handleRun = async () => {
    if (key === 'js') {
      setOutput(runJs(src));
      return;
    }
    setRunning(true);
    try {
      setOutput(await runPython(src));
    } catch {
      setOutput([{ kind: 'error', text: t('md.pyLoadError') }]);
    } finally {
      setRunning(false);
    }
  };
  const canPreview = preview && key === 'html';

  const copy = () => {
    navigator.clipboard?.writeText(src);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <figure className="not-prose my-6 overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1120] shadow-xl shadow-sky-950/30">
      <div className="flex items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/90 px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          <span className="ml-1.5 truncate font-mono text-xs text-slate-400">{title || LANG_LABEL[key] || lang}</span>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          {(canRun || canPreview) && (
            <button
              onClick={() => setEditing((e) => !e)}
              className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold transition ${
                editing ? 'bg-sky-500/15 text-sky-300' : 'text-slate-400 hover:text-white'
              }`}
              title={t('md.edit')}
            >
              <Pencil className="h-3 w-3" />
              <span className="hidden sm:inline">{t('md.edit')}</span>
            </button>
          )}
          {src !== code && (
            <button
              onClick={() => {
                setSrc(code);
                setOutput(null);
              }}
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold text-slate-400 hover:text-white"
              title={t('md.reset')}
            >
              <RotateCcw className="h-3 w-3" />
            </button>
          )}
          <button
            onClick={copy}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold text-slate-400 transition hover:text-white"
            aria-label={t('md.copy')}
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{copied ? t('md.copied') : t('md.copy')}</span>
          </button>
          {canRun && (
            <button
              onClick={handleRun}
              disabled={running}
              className="inline-flex items-center gap-1 rounded-lg bg-emerald-500 px-2.5 py-1 text-[11px] font-bold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-70"
            >
              {running ? <Loader2 className="h-3 w-3 animate-spin" /> : <Play className="h-3 w-3 fill-current" />}
              {running ? t('md.running') : t('md.run')}
            </button>
          )}
          {canPreview && (
            <button
              onClick={() => setShowPreview((p) => !p)}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                showPreview ? 'bg-sky-500 text-slate-950' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
              }`}
            >
              <Eye className="h-3 w-3" />
              {t('md.preview')}
            </button>
          )}
        </div>
      </div>

      {editing ? (
        <textarea
          value={src}
          onChange={(e) => setSrc(e.target.value)}
          spellCheck={false}
          rows={Math.min(18, src.split('\n').length + 1)}
          className="code-editor block w-full resize-y bg-[#0B1120] p-4 font-mono text-xs leading-6 text-sky-100 focus:outline-none sm:text-[13px]"
        />
      ) : (
        <pre className="overflow-x-auto p-4 font-mono text-xs leading-6 text-slate-200 sm:text-[13px]">
          <code>
            {highlight(src, lang).map((tok, i) =>
              tok.c ? (
                <span key={i} className={tok.c}>
                  {tok.v}
                </span>
              ) : (
                <React.Fragment key={i}>{tok.v}</React.Fragment>
              )
            )}
          </code>
        </pre>
      )}

      {canPreview && showPreview && (
        <div className="border-t border-slate-800 bg-slate-950/40 p-3">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">{t('md.result')}</p>
          <iframe
            title="preview"
            sandbox=""
            srcDoc={`<!doctype html><html><head><meta charset="utf-8"></head><body style="margin:16px;font-family:system-ui,sans-serif;background:#fff;color:#0f172a;">${src}</body></html>`}
            className="h-52 w-full rounded-xl border border-slate-700 bg-white"
          />
        </div>
      )}

      {canRun && running && !output && (
        <div className="border-t border-slate-800 bg-slate-950/50 px-4 py-3 text-xs text-slate-400">{t('md.pyLoading')}</div>
      )}

      {canRun && output && (
        <div className="border-t border-slate-800 bg-slate-950/50 px-4 py-3 font-mono text-xs leading-6">
          <p className="mb-1 font-sans text-[11px] font-semibold uppercase tracking-wider text-slate-500">Console</p>
          {output.length === 0 ? (
            <p className="text-slate-500">{t('md.noOutput')}</p>
          ) : (
            output.map((l, i) => (
              <p
                key={i}
                style={{ whiteSpace: 'pre-wrap' }}
                className={
                  l.kind === 'error' ? 'text-rose-300' : l.kind === 'warn' ? 'text-amber-300' : 'text-emerald-300'
                }
              >
                <span className="select-none text-slate-600">› </span>
                {l.text}
              </p>
            ))
          )}
        </div>
      )}
    </figure>
  );
}

const CALLOUT_STYLE = {
  tip: { icon: Lightbulb, box: 'border-emerald-500/30 bg-emerald-500/10', title: 'text-emerald-300', key: 'md.tip' },
  note: { icon: Info, box: 'border-sky-500/30 bg-sky-500/10', title: 'text-sky-300', key: 'md.note' },
  warn: { icon: AlertTriangle, box: 'border-amber-500/30 bg-amber-500/10', title: 'text-amber-300', key: 'md.warn' },
};

function Callout({ variant, blocks }) {
  const { t } = useI18n();
  const st = CALLOUT_STYLE[variant] || CALLOUT_STYLE.note;
  const Icon = st.icon;
  return (
    <aside className={`my-6 rounded-2xl border px-5 py-4 ${st.box}`}>
      <p className={`mb-1.5 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider ${st.title}`}>
        <Icon className="h-4 w-4" />
        {t(st.key)}
      </p>
      <div className="space-y-2 text-[15px] leading-relaxed text-slate-200 [&_p]:my-0">
        <Blocks blocks={blocks} />
      </div>
    </aside>
  );
}

function Block({ b }) {
  switch (b.type) {
    case 'heading': {
      const cls = {
        1: 'mt-10 text-3xl font-extrabold text-white',
        2: 'mt-12 scroll-mt-24 text-2xl font-extrabold tracking-tight text-white',
        3: 'mt-8 scroll-mt-24 text-lg font-bold text-white',
        4: 'mt-6 text-base font-bold text-sky-300',
      }[b.level];
      const Tag = `h${b.level}`;
      return (
        <Tag id={b.id} className={`group ${cls}`}>
          <Inline text={b.text} />
          {b.level <= 3 && (
            <a href={`#${b.id}`} onClick={(e) => { e.preventDefault(); document.getElementById(b.id)?.scrollIntoView({ behavior: 'smooth' }); }} className="ml-2 text-sky-500/0 transition group-hover:text-sky-500/70" aria-hidden>
              #
            </a>
          )}
        </Tag>
      );
    }
    case 'p':
      return (
        <p className="my-4 text-[15px] leading-[1.8] text-slate-300 sm:text-base">
          <Inline text={b.text} />
        </p>
      );
    case 'ul':
      return (
        <ul className="my-4 space-y-2 pl-1 text-[15px] leading-relaxed text-slate-300 sm:text-base">
          {b.items.map((it, i) => (
            <li key={i} className="flex gap-3">
              <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
              <span>
                <Inline text={it} />
              </span>
            </li>
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol className="my-4 space-y-2.5 text-[15px] leading-relaxed text-slate-300 sm:text-base">
          {b.items.map((it, i) => (
            <li key={i} className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-sky-500/15 font-mono text-xs font-bold text-sky-300">
                {i + 1}
              </span>
              <span className="pt-0.5">
                <Inline text={it} />
              </span>
            </li>
          ))}
        </ol>
      );
    case 'code':
      return <CodeBlock {...b} />;
    case 'callout':
      return <Callout variant={b.variant} blocks={b.blocks} />;
    case 'quote':
      return (
        <blockquote className="my-6 border-l-4 border-sky-500/60 pl-5 text-slate-300 [&_p]:italic">
          <Blocks blocks={b.blocks} />
        </blockquote>
      );
    case 'hr':
      return <hr className="my-10 border-slate-800" />;
    case 'image':
      return (
        <figure className="my-8">
          <img
            src={/^https?:/.test(b.src) ? b.src : base + b.src.replace(/^\//, '')}
            alt={b.alt}
            loading="lazy"
            className="w-full rounded-2xl border border-slate-800"
          />
          {b.caption && <figcaption className="mt-2 text-center text-xs text-slate-500">{b.caption}</figcaption>}
        </figure>
      );
    case 'table':
      return (
        <div className="my-6 overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full min-w-[480px] border-collapse text-left text-sm">
            <thead className="bg-slate-900/90">
              <tr>
                {b.head.map((h, i) => (
                  <th key={i} className="border-b border-slate-800 px-4 py-3 text-xs font-bold uppercase tracking-wider text-sky-300">
                    <Inline text={h} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r, i) => (
                <tr key={i} className="odd:bg-[#0B1120] even:bg-[#0F172A]">
                  {r.map((c, j) => (
                    <td key={j} className="border-b border-slate-800/70 px-4 py-3 align-top text-slate-300">
                      <Inline text={c} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      return null;
  }
}

export function Blocks({ blocks }) {
  return blocks.map((b, i) => <Block key={i} b={b} />);
}

export default function Markdown({ blocks }) {
  return (
    <div className="markdown-body">
      <Blocks blocks={blocks} />
    </div>
  );
}
