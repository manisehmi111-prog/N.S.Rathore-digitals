import type { FC } from 'react';

interface BrandLogoProps {
  className?: string;
  showSubtext?: boolean;
}

export const BrandLogo: FC<BrandLogoProps> = ({ className = '', showSubtext = false }) => {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/45 bg-[#121212] shadow-[0_0_18px_rgba(212,175,55,0.18)]">
        <svg
          viewBox="0 0 40 40"
          className="h-7 w-7"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="rdGold" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F5D76E" />
              <stop offset="55%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#A9821E" />
            </linearGradient>
          </defs>
          <path
            d="M20 3L35 11.5V28.5L20 37L5 28.5V11.5L20 3Z"
            stroke="url(#rdGold)"
            strokeWidth="1.75"
          />
          <path
            d="M14 27V13H21.2C23.9 13 25.6 14.4 25.6 16.9C25.6 19.1 24.1 20.5 21.8 20.8L26.2 27H23.1L19.1 21.1H16.6V27H14ZM16.6 19H20.9C22.3 19 23.1 18.2 23.1 17C23.1 15.8 22.3 15.1 20.9 15.1H16.6V19Z"
            fill="url(#rdGold)"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-base sm:text-lg font-bold tracking-[0.12em] text-white uppercase">
          N.S.RATHORE <span className="text-gold-gradient">DIGITALS</span>
        </span>
        {showSubtext && (
          <span className="mt-1 text-[10px] font-medium tracking-[0.22em] text-[#B8B8B8] uppercase">
            AI Digital Growth Studio
          </span>
        )}
      </span>
    </span>
  );
};
