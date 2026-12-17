import React from 'react';

interface TechsolLogoProps {
  className?: string;
  variant?: 'light' | 'dark';
}

export const TechsolLogo: React.FC<TechsolLogoProps> = ({
  className = 'h-11',
  variant = 'light',
}) => {
  const isDark = variant === 'dark';
  const primaryFill = isDark ? '#FFFFFF' : '#0B0F19';
  const subtextFill = isDark ? '#E2E8F0' : '#1E293B';

  return (
    <div
      className={`inline-flex items-center shrink-0 select-none ${className}`}
      style={{ aspectRatio: '620 / 200' }}
    >
      <svg
        viewBox="0 0 620 200"
        width="620"
        height="200"
        className="h-full w-auto max-w-full shrink-0"
        style={{ aspectRatio: '620 / 200', display: 'block' }}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="TECHSOL – Segurança Inteligente. Futuro Garantido."
      >
        {/* ==================== LEFT EMBLEM: RED SHIELD & EAGLE ==================== */}
        <g transform="translate(15, 10)">
          {/* Top-Right Red Shield Outline */}
          <path
            d="M 80 32 C 96 24, 104 14, 110 8 C 118 16, 140 32, 178 40 C 182 80, 178 120, 162 150"
            stroke="#D31118"
            strokeWidth="8.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          {/* Bottom-Left Red Shield Outline */}
          <path
            d="M 40 58 C 34 106, 52 160, 110 196 C 132 182, 148 168, 158 154"
            stroke="#D31118"
            strokeWidth="8.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />

          {/* Eagle Wing / Brow Sweep */}
          <path
            d="M 20 4 C 46 28, 104 42, 138 66 C 158 80, 164 100, 160 124 C 148 102, 122 84, 86 72 C 52 60, 30 48, 18 26 C 14 16, 16 8, 20 4 Z"
            fill={primaryFill}
          />

          {/* Eagle Lower Head & Hooked Sharp Beak */}
          <path
            d="M 48 66 C 68 76, 96 86, 122 100 C 148 116, 166 140, 164 170 C 162 178, 159 184, 155 188 C 153 174, 144 162, 128 156 C 112 152, 94 151, 80 142 C 58 128, 50 102, 48 66 Z"
            fill={primaryFill}
          />

          {/* Camera Lens Eye: Outer White, Black Ring, Center Pupil #D31118, Specular Light Dot */}
          <circle cx="114" cy="118" r="22" fill={isDark ? '#0B0F19' : '#FFFFFF'} />
          <circle cx="114" cy="118" r="16" fill={primaryFill} />
          <circle cx="114" cy="118" r="11" fill={isDark ? '#0B0F19' : '#FFFFFF'} />
          <circle cx="114" cy="118" r="8.5" fill="#D31118" />
          <circle cx="117" cy="115" r="2.2" fill="#FFFFFF" />
        </g>

        {/* ==================== CENTER WORDMARK: TECHSOL ==================== */}
        <text
          x="215"
          y="118"
          fill={primaryFill}
          fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Impact', 'Arial Black', sans-serif"
          fontWeight="900"
          fontSize="86"
          letterSpacing="0.5px"
        >
          TECHSOL
        </text>

        {/* Slogan: 'Segurança Inteligente.' and 'Futuro Garantido.' */}
        <text
          x="218"
          y="156"
          fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Plus Jakarta Sans', 'Segoe UI', Roboto, Arial, sans-serif"
          fontWeight="700"
          fontSize="16"
          letterSpacing="0.2px"
        >
          <tspan fill={subtextFill}>Segurança Inteligente. </tspan>
          <tspan fill="#D31118">Futuro Garantido.</tspan>
        </text>
      </svg>
    </div>
  );
};
