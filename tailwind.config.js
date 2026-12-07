/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Be Vietnam Pro"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        canvas: '#0B1120',
        surface: '#0F172A',
        elevated: '#1E293B',
        brand: {
          400: '#38BDF8',
          500: '#0EA5E9',
          600: '#0284C7',
        },
      },
      boxShadow: {
        glow: '0 0 32px -8px rgba(14, 165, 233, 0.45)',
      },
    },
  },
  plugins: [],
};
