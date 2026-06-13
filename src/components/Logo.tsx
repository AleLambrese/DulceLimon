import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | number;
}

export default function Logo({ className = '', size = 'md' }: LogoProps) {
  let dimensions = 'w-12 h-12';
  if (size === 'sm') dimensions = 'w-9 h-9';
  if (size === 'md') dimensions = 'w-12 h-12';
  if (size === 'lg') dimensions = 'w-20 h-20';
  if (size === 'xl') dimensions = 'w-32 h-32';

  const customStyle = typeof size === 'number' ? { width: size, height: size } : {};

  return (
    <div
      className={`relative shrink-0 select-none ${dimensions} ${className}`}
      style={customStyle}
    >
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-sm filter transition-transform hover:scale-105 duration-200"
      >
        {/* Outer Circular Border with Neon Lime Background */}
        <circle
          cx="60"
          cy="60"
          r="55"
          fill="#dfff3d"
          stroke="#ff0063"
          strokeWidth="4.5"
        />

        {/* Elegant Inner Accent Line */}
        <circle
          cx="60"
          cy="60"
          r="49"
          fill="none"
          stroke="#ffffff"
          strokeWidth="1.5"
          strokeOpacity="0.85"
        />

        {/* Text Styled with handwriting "Pacifico" cursiveness */}
        <g transform="rotate(-6 60 60)">
          <text
            x="60"
            y="52"
            textAnchor="middle"
            fill="#ff0063"
            fontSize="25"
            fontWeight="bold"
            fontFamily='"Pacifico", "Yellowtail", "Brush Script MT", cursive'
            className="tracking-tight"
          >
            Dulce
          </text>
          <text
            x="60"
            y="82"
            textAnchor="middle"
            fill="#ff0063"
            fontSize="25"
            fontWeight="bold"
            fontFamily='"Pacifico", "Yellowtail", "Brush Script MT", cursive'
            className="tracking-tight"
          >
            Limón
          </text>
        </g>
      </svg>
    </div>
  );
}
