import React from 'react';

export default function Logo({ compact = false, light = false }) {
  return (
    <a
      href="#home"
      className="inline-flex items-center gap-3 group focus:outline-none"
      aria-label="Citizen Opticals Home"
    >
      <div
        className={`relative flex items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105 ${
          compact ? 'w-10 h-10' : 'w-11 h-11'
        } ${
          light
            ? 'bg-white/15 border border-white/25'
            : 'bg-gradient-to-br from-rosebrand-50 to-rosebrand-100 border border-rosebrand-200 shadow-sm'
        }`}
      >
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className="w-7 h-7"
          aria-hidden="true"
        >
          <circle
            cx="15.5"
            cy="25"
            r="7.5"
            stroke={light ? '#FFFFFF' : '#C42962'}
            strokeWidth="2.4"
            fill={light ? 'rgba(255,255,255,0.08)' : '#FFFFFF'}
          />
          <circle
            cx="32.5"
            cy="25"
            r="7.5"
            stroke={light ? '#FFFFFF' : '#C42962'}
            strokeWidth="2.4"
            fill={light ? 'rgba(255,255,255,0.08)' : '#FFFFFF'}
          />
          <path
            d="M23 24.2C23.6 22.8 24.4 22.8 25 24.2"
            stroke={light ? '#FFD1E1' : '#E1467C'}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M6.5 22.5L8.5 23.5M39.5 23.5L41.5 22.5"
            stroke={light ? '#FFD1E1' : '#F472A0'}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-xl sm:text-2xl font-bold tracking-tight ${
            light ? 'text-white' : 'text-ink-900'
          }`}
        >
          Citizen{' '}
          <span className={light ? 'text-rosebrand-200' : 'text-rosebrand-600'}>
            Opticals
          </span>
        </span>
        <span
          className={`text-[10px] uppercase tracking-[0.22em] font-semibold mt-0.5 ${
            light ? 'text-rosebrand-100/80' : 'text-ink-500'
          }`}
        >
          Coimbatore · Vision &amp; Style
        </span>
      </div>
    </a>
  );
}
