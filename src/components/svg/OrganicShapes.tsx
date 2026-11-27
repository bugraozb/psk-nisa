import React from 'react';

interface WaveDividerProps {
  topColor?: string;
  bottomColor?: string;
  className?: string;
}

export function WaveDivider({
  topColor = 'var(--surface-page)',
  bottomColor = 'var(--surface-inverse)',
  className = '',
}: WaveDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden leading-none ${className}`}
      style={{ backgroundColor: topColor }}
    >
      <svg
        viewBox="0 0 1440 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="block h-[56px] w-full md:h-[92px]"
        preserveAspectRatio="none"
      >
        <path
          d="M0 64C210 18 420 12 690 48C960 84 1210 78 1440 34V110H0V64Z"
          fill="var(--color-parchment)"
          fillOpacity="0.45"
        />
        <path
          d="M0 82C260 44 510 38 780 68C1050 98 1260 88 1440 52V110H0V82Z"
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
      viewBox="0 0 480 540"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M84 52C154 6 282 -6 364 42C446 90 478 214 452 326C426 438 342 522 224 532C106 542 18 468 8 346C-2 224 14 98 84 52Z"
        fill="var(--color-parchment)"
        fillOpacity="0.68"
      />
      <path
        d="M116 94C186 58 294 52 362 98C430 144 446 254 416 346C386 438 308 498 212 496C116 494 46 424 44 316C42 208 46 130 116 94Z"
        stroke="var(--color-olive)"
        strokeOpacity="0.34"
        strokeWidth="1.5"
      />
    </svg>
  );
}
