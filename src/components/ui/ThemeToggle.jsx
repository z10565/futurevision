import React, { useContext } from 'react';
import { ThemeContext } from '../../themes/ThemeContext.jsx';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const isYouth = theme === 'youth';

  return (
    <button
      onClick={toggleTheme}
      aria-label={`Switch to ${isYouth ? 'professional' : 'youth'} theme`}
      className={`
        relative flex items-center gap-2 px-3 py-1.5 transition-all duration-100
        ${isYouth
          ? 'bg-white comic-border hard-shadow-hover font-label-bold text-youth-ink uppercase'
          : 'border border-[#E0E0E0] bg-white text-[#0A0A0A] text-[12px] font-[600] font-open-sans uppercase tracking-[0.05em] hover:border-[#1A1A1A]'
        }
      `}
    >
      <span className="text-[14px]">{isYouth ? '⬛' : '🟥'}</span>
      <span>{isYouth ? 'SERIOUS' : 'STREET'}</span>
    </button>
  );
}
