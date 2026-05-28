import React from 'react';
import { useTheme } from '../../hooks/useTheme.js';

export default function Card({ children, variant = 'default', className = '', onClick }) {
  const t = useTheme();

  const cardClass = {
    default: t.card,
    sand:    t.cardSand,
    teal:    t.cardTeal,
    inverse: t.cardInverse,
  }[variant] || t.card;

  return (
    <div
      className={`${cardClass} ${onClick ? 'cursor-pointer' : ''} ${className}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}
    >
      {children}
    </div>
  );
}
