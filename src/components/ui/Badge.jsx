import React from 'react';
import { useTheme } from '../../hooks/useTheme.js';

const YOUTH_STEP_COLORS = {
  SKILL:       'bg-youth-green-light comic-border text-youth-ink',
  UNIVERSITY:  'bg-[#acf1d7] comic-border text-youth-ink',
  RELOCATION:  'bg-youth-sand comic-border text-youth-ink',
  INTERNSHIP:  'bg-youth-pink comic-border text-white',
  JOB:         'bg-[#271719] comic-border text-white',
  REQUIREMENT: 'bg-youth-pink-light comic-border text-youth-ink',
};

export default function Badge({ label, stepType, className = '' }) {
  const t = useTheme();

  if (stepType) {
    const youthClass = YOUTH_STEP_COLORS[stepType] || 'bg-[#E0E0E0] comic-border text-youth-ink';
    const classes = t.isYouth
      ? `${youthClass} font-label-bold uppercase px-3 py-1 text-[11px]`
      : 'pro-tag';
    return <span className={`${classes} ${className}`}>{label || stepType}</span>;
  }

  return (
    <span className={`${t.tag} ${className}`}>{label}</span>
  );
}
