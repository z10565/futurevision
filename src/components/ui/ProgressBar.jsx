import React from 'react';
import { useTheme } from '../../hooks/useTheme.js';

export default function ProgressBar({ value = 0, max = 100, label, showValue = false, className = '' }) {
  const t = useTheme();
  const pct = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div className={className}>
      {(label || showValue) && (
        <div className="flex justify-between items-center mb-1">
          {label && <span className={t.label}>{label}</span>}
          {showValue && <span className={t.muted}>{Math.round(pct)}%</span>}
        </div>
      )}
      <div className={t.progressTrack}>
        <div
          className={t.progressFill}
          style={{ width: `${pct}%`, transition: 'width 0.6s ease' }}
        />
      </div>
    </div>
  );
}
