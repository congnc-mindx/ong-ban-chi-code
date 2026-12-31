/** @type {import('tailwindcss').Config} */
import plugin from 'tailwindcss/plugin';
import tw from 'tailwindcss/colors';

// =============================================================
//  GIAO DIỆN SÁNG / TỐI
//  Mọi màu (slate, sky, emerald...) đọc từ biến CSS. Chế độ sáng
//  (html.light) chỉ việc đảo bảng màu: nền tối → nền sáng, chữ sáng → chữ tối.
//  Vùng có class "keep-dark" (khung code, IDE) luôn giữ màu tối.
// =============================================================

const PALETTES = ['slate', 'sky', 'emerald', 'amber', 'rose', 'violet', 'indigo', 'teal', 'orange', 'cyan', 'blue', 'fuchsia', 'red', 'yellow', 'green', 'purple', 'pink', 'lime'];
const SHADES = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
// Chế độ sáng: đảo sắc độ (giữ 500, 600 cho nút bấm, nền màu đặc)
const FLIP_SLATE = { 50: 950, 100: 900, 200: 800, 300: 700, 400: 600, 500: 500, 600: 400, 700: 300, 800: 200, 900: 100, 950: 50 };
const FLIP_ACCENT = { 50: 950, 100: 900, 200: 800, 300: 700, 400: 600, 500: 500, 600: 600, 700: 300, 800: 200, 900: 100, 950: 50 };

const rgb = (hex) => {
  const h = hex.replace('#', '');
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)).join(' ');
};

const SURFACES = {
  dark: { canvas: '#0B1120', surface: '#0F172A', panel: '#0D1526', elevated: '#1E293B', navy: '#111C3A', fg: '#FFFFFF' },
  light: { canvas: '#F4F7FB', surface: '#FFFFFF', panel: '#EEF2F7', elevated: '#E2E8F0', navy: '#1E3A8A', fg: '#0F172A' },
};

function vars(mode) {
  const out = {};
  for (const p of PALETTES) {
    for (const s of SHADES) {
      const src = mode === 'light' ? (p === 'slate' ? FLIP_SLATE : FLIP_ACCENT)[s] : s;
      out[`--c-${p}-${s}`] = rgb(tw[p][src]);
    }
  }
  for (const [k, v] of Object.entries(SURFACES[mode])) out[`--c-${k}`] = rgb(v);
  return out;
}

const v = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;
const colors = {};
for (const p of PALETTES) colors[p] = Object.fromEntries(SHADES.map((s) => [s, v(`${p}-${s}`)]));

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}', './src/content/roadmap/paths/*.md'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Be Vietnam Pro"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        ...colors,
        canvas: v('canvas'),
        surface: v('surface'),
        panel: v('panel'),
        elevated: v('elevated'),
        navy: v('navy'),
        brand: { 400: '#38BDF8', 500: '#0EA5E9', 600: '#0284C7' },
      },
      // Chỉ CHỮ trắng đổi theo giao diện; nền trắng (ảnh QR, nút) vẫn trắng
      textColor: { white: v('fg') },
      boxShadow: {
        glow: '0 0 32px -8px rgba(14, 165, 233, 0.45)',
      },
    },
  },
  plugins: [
    plugin(({ addBase }) => {
      const dark = vars('dark');
      // Chữ trên nền màu đặc (nút xanh, nhãn màu) luôn trắng ở cả hai chế độ
      const solid = ['sky', 'emerald', 'rose', 'violet', 'indigo', 'blue', 'teal', 'red', 'orange', 'purple', 'pink', 'fuchsia']
        .flatMap((p) => [500, 600, 700].flatMap((s) => [`html.light [class~="bg-${p}-${s}"]`, `html.light [class~="from-${p}-${s}"]`, `html.light [class~="hover:bg-${p}-${s}"]:hover`]))
        .concat(['html.light [class~="from-sky-400"]', 'html.light [class~="from-amber-400"]', 'html.light [class~="from-emerald-400"]'])
        .join(',');
      addBase({
        ':root': { ...dark, colorScheme: 'dark' },
        'html.light': { ...vars('light'), colorScheme: 'light' },
        'html.light .keep-dark': { ...dark, colorScheme: 'dark' },
        [solid]: { '--c-fg': '255 255 255' },
      });
    }),
  ],
};
