import React from 'react';
import { useTheme } from '../../hooks/useTheme.js';

export default function Loader({ size = 'md', className = '' }) {
  const t = useTheme();

  const sizeMap = { sm: 24, md: 40, lg: 64 };
  const px = sizeMap[size] || 40;

  if (t.isYouth) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <div
          style={{ width: px, height: px }}
          className="border-4 border-youth-ink border-t-youth-teal rounded-none animate-spin"
        />
      </div>
    );
  }

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div
        style={{ width: px, height: px }}
        className="border-2 border-[#E0E0E0] border-t-[#0A0A0A] rounded-full animate-spin"
      />
    </div>
  );
}
