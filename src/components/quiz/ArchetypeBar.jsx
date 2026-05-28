import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../hooks/useTheme.js';

const DIMENSION_LABELS = {
  autonomy: 'Autonomy',
  alignment: 'Alignment',
  pay: 'Pay',
  stability: 'Stability',
  variety: 'Variety',
};

export default function ArchetypeBar({ dimension, value = 0 }) {
  const t = useTheme();
  const label = DIMENSION_LABELS[dimension] || dimension;
  const pct = Math.min(100, Math.max(0, value));

  if (t.isYouth) {
    return (
      <div className="mb-2">
        <div className="flex justify-between mb-1">
          <span className="font-label-bold uppercase text-[14px] text-youth-ink">{label}</span>
          <span className="font-label-bold text-[14px] text-youth-teal">{Math.round(pct)}%</span>
        </div>
        <div className="h-5 bg-[#f8dcde] comic-border overflow-hidden">
          <motion.div
            className="h-full bg-youth-teal"
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="mb-3">
      <div className="flex justify-between mb-1">
        <span className="text-[12px] font-[600] font-open-sans uppercase tracking-[0.05em] text-[#4A4A4A]">{label}</span>
        <span className="text-[12px] font-[400] font-open-sans text-[#8A8A8A]">{Math.round(pct)}</span>
      </div>
      <div className="pro-progress">
        <motion.div
          className="pro-progress-fill"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
