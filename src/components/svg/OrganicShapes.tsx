import React from 'react';

interface WaveDividerProps {
  topColor?: string;
  bottomColor?: string;
  accentLayer?: string;
  warmLayer?: string;
  className?: string;
}

export function WaveDivider({
  topColor = 'var(--surface-page)',
  bottomColor = 'var(--surface-inverse)',
  accentLayer = 'var(--color-ochre)',
  warmLayer = 'var(--color-sienna)',
  className = '',
}: WaveDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden leading-none ${className}`}
      style={{ backgroundColor: topColor }}
    >
      <svg
        viewBox="0 0 1440 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="block h-[64px] w-full md:h-[108px]"
        preserveAspectRatio="none"
      >
        <path
          d="M0 44C240 6 480 8 760 44C1040 80 1240 66 1440 24V128H0V44Z"
          fill={accentLayer}
          fillOpacity="0.34"
        />
        <path
          d="M0 68C260 28 520 26 810 64C1100 102 1280 84 1440 44V128H0V68Z"
          fill={warmLayer}
          fillOpacity="0.38"
        />
        <path
          d="M0 90C280 56 540 52 820 84C1100 116 1280 100 1440 66V128H0V90Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  );
}

export function HeroOrganicFrame({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 520 580"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M92 54C168 4 304 -10 392 44C480 98 516 232 486 352C456 472 364 562 238 572C112 582 18 502 8 370C-2 238 16 104 92 54Z"
        fill="var(--color-parchment)"
      />
      <path
        d="M148 36C240 8 362 32 430 104C498 176 508 308 456 404C404 500 288 552 184 532C80 512 22 414 28 296C34 178 56 64 148 36Z"
        fill="var(--color-ochre)"
        fillOpacity="0.24"
      />
      <path
        d="M118 96C192 56 312 50 386 102C460 154 476 274 442 372C408 470 322 532 218 528C114 524 42 446 42 330C42 214 44 136 118 96Z"
        stroke="var(--color-sienna)"
        strokeOpacity="0.45"
        strokeWidth="2"
      />
      <circle cx="446" cy="96" r="24" fill="var(--color-olive)" fillOpacity="0.32" />
      <circle cx="54" cy="466" r="18" fill="var(--color-sienna)" fillOpacity="0.28" />
    </svg>
  );
}

export function SubtleBlobAccent({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M78 62C140 16 254 14 318 68C382 122 396 232 346 304C296 376 182 396 104 348C26 300 -10 198 22 122C36 88 52 80 78 62Z"
        fill="var(--color-ochre)"
        fillOpacity="0.18"
      />
    </svg>
  );
}
