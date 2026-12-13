// Tô màu cú pháp nhẹ cho khối code (cùng bảng màu với khung code ở trang chủ).
// Trả về mảng token { c: lớp màu, v: chữ }.

const KW = {
  js: 'const let var function return if else for while do break continue switch case default new class extends import export from async await try catch finally throw typeof instanceof of in this null undefined true false',
  py: 'def return if elif else for while break continue in not and or is None True False class import from as with try except finally raise pass lambda yield global print len range input int str float list dict set tuple',
  cpp: 'int long short double float char bool void auto const return if else for while do break continue switch case default class struct public private protected new delete using namespace include std true false string vector cout cin endl',
  java: 'public private protected static final void int long double float char boolean String class interface extends implements new return if else for while do break continue switch case default import package this null true false System out println try catch finally throw throws var',
  gml: 'if else for while repeat do until switch case default break continue return var function with exit true false self other noone all global instance_create_layer instance_destroy instance_place place_meeting keyboard_check keyboard_check_pressed mouse_check_button_pressed draw_text draw_self draw_set_color show_message room_restart room_goto_next irandom random choose point_direction',
  css: '',
};
const ALIAS = { gamemaker: 'gml', javascript: 'js', jsx: 'js', ts: 'js', typescript: 'js', node: 'js', python: 'py', 'c++': 'cpp', c: 'cpp', bash: 'sh', shell: 'sh', terminal: 'sh' };

export function langKey(lang) {
  return ALIAS[lang] || lang;
}

function tokenizeGeneric(code, key) {
  const words = new Set((KW[key] || '').split(' ').filter(Boolean));
  const lineComment = key === 'py' || key === 'sh' ? '#' : '//';
  const re = new RegExp(
    [
      key === 'py' || key === 'sh' ? '(#.*)' : '(\\/\\/.*|\\/\\*[\\s\\S]*?\\*\\/)',
      '("(?:\\\\.|[^"\\\\])*"|\'(?:\\\\.|[^\'\\\\])*\'|`(?:\\\\.|[^`\\\\])*`)',
      '(\\b\\d+(?:\\.\\d+)?\\b)',
      '([A-Za-z_$][\\w$]*)',
    ].join('|'),
    'g'
  );
  const out = [];
  let last = 0;
  let m;
  while ((m = re.exec(code))) {
    if (m.index > last) out.push({ c: '', v: code.slice(last, m.index) });
    if (m[1]) out.push({ c: 'text-slate-500', v: m[1] });
    else if (m[2]) out.push({ c: 'text-emerald-300', v: m[2] });
    else if (m[3]) out.push({ c: 'text-violet-300', v: m[3] });
    else if (m[4]) {
      const w = m[4];
      const next = code.slice(re.lastIndex).match(/^\s*\(/);
      if (words.has(w)) out.push({ c: 'text-sky-400', v: w });
      else if (next) out.push({ c: 'text-amber-300', v: w });
      else out.push({ c: '', v: w });
    }
    last = re.lastIndex;
  }
  if (last < code.length) out.push({ c: '', v: code.slice(last) });
  void lineComment;
  return out;
}

function tokenizeCss(code) {
  const re = /(\/\*[\s\S]*?\*\/)|([.#]?[\w-]+)(?=\s*\{)|([\w-]+)(?=\s*:)|(#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|rem|em|%|vh|vw|s|ms)?\b)|("[^"]*"|'[^']*')/g;
  const out = [];
  let last = 0;
  let m;
  while ((m = re.exec(code))) {
    if (m.index > last) out.push({ c: '', v: code.slice(last, m.index) });
    if (m[1]) out.push({ c: 'text-slate-500', v: m[1] });
    else if (m[2]) out.push({ c: 'text-amber-300', v: m[2] });
    else if (m[3]) out.push({ c: 'text-sky-400', v: m[3] });
    else if (m[4]) out.push({ c: 'text-violet-300', v: m[4] });
    else if (m[5]) out.push({ c: 'text-emerald-300', v: m[5] });
    last = re.lastIndex;
  }
  if (last < code.length) out.push({ c: '', v: code.slice(last) });
  return out;
}

function tokenizeHtml(code) {
  const out = [];
  // Tách phần <style>…</style> để tô màu CSS bên trong
  const parts = code.split(/(<style[^>]*>[\s\S]*?<\/style>)/i);
  for (const part of parts) {
    const sm = part.match(/^(<style[^>]*>)([\s\S]*?)(<\/style>)$/i);
    if (sm) {
      out.push(...tokenizeHtml(sm[1]), ...tokenizeCss(sm[2]), ...tokenizeHtml(sm[3]));
      continue;
    }
    const re = /(<!--[\s\S]*?-->)|(<\/?)([\w-]+)|([\w-:]+)(=)("[^"]*"|'[^']*')|(\/?>)/g;
    let last = 0;
    let m;
    while ((m = re.exec(part))) {
      if (m.index > last) out.push({ c: '', v: part.slice(last, m.index) });
      if (m[1]) out.push({ c: 'text-slate-500', v: m[1] });
      else if (m[2]) {
        out.push({ c: 'text-slate-500', v: m[2] });
        out.push({ c: 'text-sky-400', v: m[3] });
      } else if (m[4]) {
        out.push({ c: 'text-amber-300', v: m[4] });
        out.push({ c: 'text-slate-500', v: m[5] });
        out.push({ c: 'text-emerald-300', v: m[6] });
      } else if (m[7]) out.push({ c: 'text-slate-500', v: m[7] });
      last = re.lastIndex;
    }
    if (last < part.length) out.push({ c: '', v: part.slice(last) });
  }
  return out;
}

export function highlight(code, lang) {
  const key = langKey(lang);
  if (key === 'html' || key === 'xml') return tokenizeHtml(code);
  if (key === 'css') return tokenizeCss(code);
  if (KW[key] !== undefined || key === 'sh') return tokenizeGeneric(code, key);
  return [{ c: '', v: code }];
}

export const LANG_LABEL = {
  js: 'JavaScript',
  py: 'Python',
  cpp: 'C++',
  java: 'Java',
  html: 'HTML',
  css: 'CSS',
  sh: 'Terminal',
  gml: 'GameMaker (GML)',
  scratch: 'Scratch',
  text: 'Text',
};
