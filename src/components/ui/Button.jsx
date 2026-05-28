import React from 'react';
import { useTheme } from '../../hooks/useTheme.js';

export default function Button({ children, variant = 'primary', onClick, disabled, className = '', type = 'button' }) {
  const t = useTheme();
  const base = variant === 'primary' ? t.btnPrimary : t.btnSecondary;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
    >
      {children}
    </button>
  );
}
