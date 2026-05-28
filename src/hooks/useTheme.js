import { useContext } from 'react';
import { ThemeContext } from '../themes/ThemeContext.jsx';

export function useTheme() {
  const { theme } = useContext(ThemeContext);
  const y = theme === 'youth';

  return {
    isYouth: y,
    isPro: !y,
    theme,

    pageBg:       y ? 'bg-youth-bg'            : 'bg-white',
    sectionGreen: y ? 'bg-youth-green'         : 'pro-inverse',
    sectionAlt:   y ? 'bg-[#f8dcde]'           : 'bg-[#F8F8F8]',
    card:         y ? 'bg-white comic-border hard-shadow' : 'pro-card',
    cardSand:     y ? 'bg-youth-sand comic-border hard-shadow' : 'pro-card',
    cardTeal:     y ? 'bg-youth-teal comic-border hard-shadow text-white' : 'pro-card',
    cardInverse:  y ? 'bg-[#271719] text-white comic-border' : 'pro-inverse',

    btnPrimary:   y
      ? 'bg-youth-pink comic-border hard-shadow-hover text-white font-headline-md uppercase py-4 px-8 cursor-pointer'
      : 'pro-btn-primary py-4 px-8 text-sm',
    btnSecondary: y
      ? 'bg-white comic-border hard-shadow-hover text-youth-ink font-headline-md uppercase py-3 px-6 cursor-pointer'
      : 'pro-btn-secondary py-3 px-6 text-sm',

    displayText:  y ? 'font-headline-xl uppercase text-youth-ink' : 'text-[48px] font-[800] leading-[52px] tracking-[-0.02em] font-inter text-[#0A0A0A]',
    headingLg:    y ? 'font-headline-lg uppercase text-youth-ink' : 'text-[32px] font-[700] leading-[36px] font-inter text-[#0A0A0A]',
    headingMd:    y ? 'font-headline-md uppercase text-youth-ink' : 'text-[24px] font-[600] leading-[28px] font-inter text-[#0A0A0A]',
    bodyLg:       y ? 'font-body-lg text-youth-ink'               : 'text-[18px] leading-[30px] font-open-sans text-[#0A0A0A]',
    bodyMd:       y ? 'font-body-md text-youth-ink'               : 'text-[16px] leading-[26px] font-open-sans text-[#0A0A0A]',
    label:        y ? 'font-label-bold uppercase text-youth-ink'  : 'text-[14px] font-[600] leading-[20px] font-open-sans uppercase tracking-[0.05em] text-[#0A0A0A]',
    muted:        y ? 'text-[#503D3F] opacity-70'                 : 'text-[#8A8A8A]',

    input:        y
      ? 'bg-white comic-border outline-none p-4 font-body-md w-full text-youth-ink'
      : 'pro-input p-4 text-[16px] text-[#0A0A0A]',

    tag:          y
      ? 'bg-youth-pink-light comic-border text-youth-ink font-label-bold uppercase px-3 py-1'
      : 'pro-tag',
    tagSuccess:   y
      ? 'bg-youth-green-light comic-border text-youth-ink font-label-bold uppercase px-3 py-1'
      : 'pro-tag',

    progressTrack: y ? 'h-4 bg-[#f8dcde] comic-border overflow-hidden' : 'pro-progress',
    progressFill:  y ? 'h-full bg-youth-teal'                          : 'pro-progress-fill',

    sectionHeader: y
      ? 'bg-[#271719] text-white font-headline-md uppercase px-4 py-2 inline-block comic-border -rotate-1'
      : 'text-[#0A0A0A] font-[700] text-[11px] uppercase tracking-[0.12em] font-open-sans border-b border-[#E0E0E0] pb-3 mb-6',
  };
}
