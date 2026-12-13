// =============================================================
//  BỘ ĐỌC MARKDOWN GỌN NHẸ cho blog & lý thuyết (không cần thư viện ngoài)
//
//  Hỗ trợ:
//   ---  frontmatter  ---          (đầu file: title, date, tags: [a, b] ...)
//   # / ## / ###                   tiêu đề
//   - mục, 1. mục                  danh sách
//   ```js title="vi-du.js" run     khối code (run: nút Chạy thử cho JS,
//   ```html preview                 preview: xem trước cho HTML)
//   > [!TIP] / [!NOTE] / [!WARN]   hộp ghi chú màu
//   > trích dẫn                    trích dẫn thường
//   | a | b |                      bảng
//   ---                            đường kẻ
//   ![mô tả](duong-dan.png)        ảnh (ảnh để trong public/blog/...)
//   **đậm**, *nghiêng*, `code`, [link](url)
// =============================================================

export function parseFrontmatter(raw) {
  const text = raw.replace(/\r\n/g, '\n');
  const m = text.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) return { data: {}, body: text };
  const data = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^([\w-]+)\s*:\s*(.*)$/);
    if (!kv) continue;
    let v = kv[2].trim();
    if (v.startsWith('[') && v.endsWith(']')) {
      v = v
        .slice(1, -1)
        .split(',')
        .map((x) => x.trim().replace(/^["']|["']$/g, ''))
        .filter(Boolean);
    } else {
      v = v.replace(/^["']|["']$/g, '');
      if (/^\d+$/.test(v)) v = Number(v);
    }
    data[kv[1]] = v;
  }
  return { data, body: text.slice(m[0].length) };
}

export function slugify(str) {
  return String(str)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const CALLOUTS = { TIP: 'tip', NOTE: 'note', WARN: 'warn', WARNING: 'warn', INFO: 'note' };

// Trả về danh sách khối: { type, ... }
export function parseBlocks(body) {
  const lines = body.replace(/\r\n/g, '\n').split('\n');
  const blocks = [];
  let i = 0;
  const isBlank = (l) => !l || !l.trim();

  while (i < lines.length) {
    const line = lines[i];

    if (isBlank(line)) {
      i++;
      continue;
    }

    // Code fence
    const fence = line.match(/^```\s*([\w+#-]*)\s*(.*)$/);
    if (fence) {
      const lang = (fence[1] || 'text').toLowerCase();
      const meta = fence[2] || '';
      const title = (meta.match(/title="([^"]*)"/) || [])[1] || '';
      const run = /\brun\b/.test(meta);
      const preview = /\bpreview\b/.test(meta);
      const code = [];
      i++;
      while (i < lines.length && !/^```\s*$/.test(lines[i])) code.push(lines[i++]);
      i++; // closing fence
      blocks.push({ type: 'code', lang, title, run, preview, code: code.join('\n') });
      continue;
    }

    // Heading
    const h = line.match(/^(#{1,4})\s+(.*)$/);
    if (h) {
      const text = h[2].trim();
      blocks.push({ type: 'heading', level: h[1].length, text, id: slugify(text) });
      i++;
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,})\s*$/.test(line)) {
      blocks.push({ type: 'hr' });
      i++;
      continue;
    }

    // Image on its own line
    const img = line.match(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)\s*$/);
    if (img) {
      blocks.push({ type: 'image', alt: img[1], src: img[2], caption: img[3] || img[1] });
      i++;
      continue;
    }

    // Blockquote / callout
    if (/^>\s?/.test(line)) {
      const quote = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) quote.push(lines[i++].replace(/^>\s?/, ''));
      const first = quote[0].match(/^\[!(\w+)\]\s*(.*)$/);
      if (first && CALLOUTS[first[1].toUpperCase()]) {
        const rest = [first[2], ...quote.slice(1)].filter((x) => x !== undefined);
        blocks.push({ type: 'callout', variant: CALLOUTS[first[1].toUpperCase()], blocks: parseBlocks(rest.join('\n')) });
      } else {
        blocks.push({ type: 'quote', blocks: parseBlocks(quote.join('\n')) });
      }
      continue;
    }

    // Table
    if (/^\|.*\|\s*$/.test(line) && i + 1 < lines.length && /^\|[\s:|-]+\|\s*$/.test(lines[i + 1])) {
      const splitRow = (l) =>
        l
          .trim()
          .replace(/^\||\|$/g, '')
          .split(/(?<!\\)\|/)
          .map((c) => c.trim().replace(/\\\|/g, '|'));
      const head = splitRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && /^\|.*\|\s*$/.test(lines[i])) rows.push(splitRow(lines[i++]));
      blocks.push({ type: 'table', head, rows });
      continue;
    }

    // Lists
    const ul = line.match(/^\s*[-*]\s+(.*)$/);
    const ol = line.match(/^\s*\d+[.)]\s+(.*)$/);
    if (ul || ol) {
      const ordered = !!ol;
      const items = [];
      const re = ordered ? /^\s*\d+[.)]\s+(.*)$/ : /^\s*[-*]\s+(.*)$/;
      while (i < lines.length) {
        const mm = lines[i].match(re);
        if (mm) {
          items.push(mm[1]);
          i++;
        } else if (!isBlank(lines[i]) && /^\s{2,}\S/.test(lines[i]) && items.length) {
          items[items.length - 1] += ' ' + lines[i].trim();
          i++;
        } else break;
      }
      blocks.push({ type: ordered ? 'ol' : 'ul', items });
      continue;
    }

    // Paragraph
    const para = [];
    while (
      i < lines.length &&
      !isBlank(lines[i]) &&
      !/^(```|#{1,4}\s|>\s?|\s*[-*]\s+|\s*\d+[.)]\s+|\|.*\|\s*$|(-{3,})\s*$)/.test(lines[i])
    ) {
      para.push(lines[i++].trim());
    }
    if (para.length) blocks.push({ type: 'p', text: para.join(' ') });
    else i++;
  }
  return blocks;
}

// Tách inline: **đậm**, *nghiêng*, `code`, [link](url)
export function parseInline(text) {
  const out = [];
  const re = /(`[^`]+`)|(\*\*[^*]+\*\*)|(\*[^*\s][^*]*\*)|(\[[^\]]+\]\([^)\s]+\))/g;
  let last = 0;
  let m;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push({ t: 'text', v: text.slice(last, m.index) });
    const tok = m[0];
    if (m[1]) out.push({ t: 'code', v: tok.slice(1, -1) });
    else if (m[2]) out.push({ t: 'strong', v: tok.slice(2, -2) });
    else if (m[3]) out.push({ t: 'em', v: tok.slice(1, -1) });
    else if (m[4]) {
      const lm = tok.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
      out.push({ t: 'link', v: lm[1], href: lm[2] });
    }
    last = m.index + tok.length;
  }
  if (last < text.length) out.push({ t: 'text', v: text.slice(last) });
  return out;
}

export function readingMinutes(body) {
  const words = body.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function headingsOf(blocks) {
  return blocks.filter((b) => b.type === 'heading' && b.level >= 2 && b.level <= 3);
}
