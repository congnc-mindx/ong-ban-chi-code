import React from 'react';

// Cờ tròn vẽ bằng SVG (emoji cờ không hiện trên Windows)
export default function Flag({ code, className = 'h-6 w-6' }) {
  if (code === 'vi')
    return (
      <svg viewBox="0 0 32 32" className={`${className} shrink-0 rounded-full`} aria-hidden>
        <circle cx="16" cy="16" r="16" fill="#DA251D" />
        <path fill="#FFCD00" d="M16 7.2l2.06 6.34h6.66l-5.39 3.92 2.06 6.34L16 19.88l-5.39 3.92 2.06-6.34-5.39-3.92h6.66z" />
      </svg>
    );
  return (
    <svg viewBox="0 0 32 32" className={`${className} shrink-0 rounded-full`} aria-hidden>
      <defs>
        <clipPath id="flag-uk-c">
          <circle cx="16" cy="16" r="16" />
        </clipPath>
      </defs>
      <g clipPath="url(#flag-uk-c)">
        <rect width="32" height="32" fill="#012169" />
        <path d="M-4 -4 36 36M36 -4 -4 36" stroke="#fff" strokeWidth="6.4" />
        <path d="M-4 -4 36 36M36 -4 -4 36" stroke="#C8102E" strokeWidth="2.6" />
        <path d="M16 -4v40M-4 16h40" stroke="#fff" strokeWidth="10" />
        <path d="M16 -4v40M-4 16h40" stroke="#C8102E" strokeWidth="6" />
      </g>
    </svg>
  );
}
