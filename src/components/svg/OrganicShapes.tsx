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
  accentLayer = 'var(--color-gold)',
  warmLayer = 'var(--color-eucalyptus)',
  className = '',
}: WaveDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden leading-none ${className}`}
      style={{ backgroundColor: topColor }}
    >
      <svg
        viewBox="0 0 1440 88"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="block h-[42px] w-full md:h-[72px]"
        preserveAspectRatio="none"
      >
        <path
          d="M0 54C360 10 1080 10 1440 54V88H0V54Z"
          fill={accentLayer}
          fillOpacity="0.16"
        />
        <path
          d="M0 68C420 26 1020 26 1440 68V88H0V68Z"
          fill={warmLayer}
          fillOpacity="0.22"
        />
        <path
          d="M0 78C460 40 980 40 1440 78V88H0V78Z"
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
      viewBox="0 0 460 560"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M20 230C20 108 114 14 230 14C346 14 440 108 440 230V534C440 541 434 546 428 546H32C25 546 20 541 20 534V230Z"
        stroke="var(--color-gold)"
        strokeOpacity="0.58"
        strokeWidth="1.25"
      />
      <path
        d="M8 238C8 108 107 4 230 4C353 4 452 108 452 238V542C452 549 446 554 440 554H20C13 554 8 549 8 542V238Z"
        stroke="var(--color-eucalyptus)"
        strokeOpacity="0.48"
        strokeWidth="1"
        strokeDasharray="3 6"
      />
    </svg>
  );
}

export function SubtleBlobAccent({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M114 94C204 26 378 24 472 104C566 184 584 348 510 456C436 564 268 594 152 522C36 450 -16 296 32 184C54 134 78 122 114 94Z"
        fill="var(--color-eucalyptus)"
        fillOpacity="0.16"
      />
    </svg>
  );
}
