import React from 'react';

interface BrandMarkProps {
  variant?: 'dark' | 'light';
}

export const BrandMark: React.FC<BrandMarkProps> = ({ variant = 'dark' }) => {
  const textColor = variant === 'light' ? 'text-[#FAF6F0]' : 'text-[#1F1814]';
  const subColor = variant === 'light' ? 'text-[#C9A45C]' : 'text-[#4D6B5B]';

  return (
    <span className="inline-flex items-center gap-3 select-none">
      {/* Subtle architectural monogram inspired by Kut & Make's gold crown SM mark */}
      <span
        className={`relative flex h-10 w-10 items-center justify-center rounded-full border ${
          variant === 'light'
            ? 'border-[#C9A45C]/50 bg-[#342821] text-[#C9A45C]'
            : 'border-[#B68D40]/45 bg-[#F2EBE0] text-[#B68D40]'
        }`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 36 36" className="h-6 w-6 fill-none stroke-current" strokeWidth="1.4">
          <path d="M9 12L13 8L18 11.5L23 8L27 12" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="18" cy="21" r="9.5" strokeOpacity="0.45" />
          <text
            x="18"
            y="24.5"
            textAnchor="middle"
            className="fill-current font-serif text-[10px] font-semibold tracking-wider"
            stroke="none"
          >
            KM
          </text>
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-serif text-lg sm:text-2xl font-semibold tracking-tight whitespace-nowrap ${textColor}`}>
          Kut <span className="italic font-normal text-[#B68D40]">n</span> Make
        </span>
        <span className={`mt-1 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.18em] sm:tracking-[0.22em] whitespace-nowrap ${subColor}`}>
          Salon · Byculla East
        </span>
      </span>
    </span>
  );
};
