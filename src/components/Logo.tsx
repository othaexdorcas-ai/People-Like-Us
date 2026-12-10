/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface LogoProps {
  variant?: 'full' | 'mark' | 'inverted';
  size?: 'sm' | 'md' | 'lg';
  showMotto?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'full',
  size = 'md',
  showMotto = false,
  className = ''
}) => {
  const badgeSizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14'
  };

  const titleSizes = {
    sm: 'text-base font-bold tracking-tight',
    md: 'text-lg font-bold tracking-tight',
    lg: 'text-2xl font-bold tracking-tight'
  };

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Official circular brand mark with SVG crisp rendering & image fallback */}
      <div
        className={`${badgeSizes[size]} relative rounded-full overflow-hidden bg-[#000078] flex items-center justify-center shrink-0 border border-white/20 shadow-sm`}
        aria-label="People Like Us Logo"
      >
        <img
          src="/assets/images/plu_logo_badge.png"
          alt="PLU Mark"
          className="w-full h-full object-cover"
          onError={(e) => {
            // Elegant SVG fallback if image is not loaded
            const target = e.currentTarget;
            target.style.display = 'none';
          }}
        />
        {/* Crisp vector fallback underneath */}
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full p-1.5 absolute inset-0 pointer-events-none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* P letter in Teal */}
          <text
            x="20"
            y="65"
            fontFamily="Arial, sans-serif"
            fontWeight="bold"
            fontSize="48"
            fill="#00BFBF"
          >
            P
          </text>
          {/* L letter in White */}
          <text
            x="45"
            y="65"
            fontFamily="Arial, sans-serif"
            fontWeight="bold"
            fontSize="48"
            fill="#FFFFFF"
          >
            L
          </text>
          {/* U letter in Bright Green */}
          <text
            x="66"
            y="65"
            fontFamily="Arial, sans-serif"
            fontWeight="bold"
            fontSize="48"
            fill="#33FF32"
          >
            U
          </text>
          {/* Rising data arrow */}
          <path
            d="M 52 45 L 75 22 M 75 22 L 63 22 M 75 22 L 75 34"
            stroke="#33FF32"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {variant !== 'mark' && (
        <div className="flex flex-col">
          <span
            className={`${titleSizes[size]} ${
              variant === 'inverted' ? 'text-white' : 'text-[#000078]'
            } font-sans leading-tight`}
          >
            People Like Us
          </span>
          {showMotto && (
            <span
              className={`text-xs ${
                variant === 'inverted' ? 'text-slate-300' : 'text-[#000078]/80'
              } font-serif italic`}
            >
              We Think With Data
            </span>
          )}
        </div>
      )}
    </div>
  );
};
