import React from 'react';
import { useTheme } from '../../hooks/useTheme.js';

export default function SectionHeader({ label, className = '' }) {
  const t = useTheme();
  return <div className={`${t.sectionHeader} ${className}`}>{label}</div>;
}
