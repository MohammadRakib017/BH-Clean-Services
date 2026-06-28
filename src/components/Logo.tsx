import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'dark' | 'light';
  showSubtitle?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = '', variant = 'dark', showSubtitle = true }) => {
  const textColor = variant === 'light' ? 'text-white' : 'text-[#1E3A8A]';
  const subColor = variant === 'light' ? 'text-[#7CCEEB]' : 'text-[#005FAE]';

  return (
    <div className={`flex items-center gap-3 select-none group cursor-pointer ${className}`}>
      {/* Brand Icon Badge */}
      <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-[#1E3A8A] via-[#005FAE] to-[#1EB5E9] shadow-md shadow-blue-500/20 text-white font-extrabold tracking-tight group-hover:scale-105 transition-transform duration-300">
        <span className="text-xl font-black">BH</span>
        <svg
          className="absolute -top-1 -right-1 w-5 h-5 text-[#7CCEEB] animate-pulse drop-shadow"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
        </svg>
      </div>

      {/* Brand Name Typography */}
      <div className="flex flex-col">
        <div className="flex items-baseline gap-1">
          <span className={`text-xl md:text-2xl font-black tracking-tight ${textColor} transition-colors`}>
            BH Clean
          </span>
          <span className="text-xl md:text-2xl font-bold text-[#1EB5E9]">Services</span>
        </div>
        {showSubtitle && (
          <span className={`text-[10px] uppercase font-bold tracking-[0.22em] ${subColor}`}>
            Luxembourg • Est. Junglinster
          </span>
        )}
      </div>
    </div>
  );
};
