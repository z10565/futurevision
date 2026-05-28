import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../hooks/useTheme.js';

const XP_LABELS = {
  technical: 'Technical',
  communication: 'Communication',
  problemSolving: 'Problem Solving',
  leadership: 'Leadership',
};

const YOUTH_XP_COLORS = {
  technical: 'bg-youth-teal',
  communication: 'bg-youth-pink',
  problemSolving: 'bg-youth-sand',
  leadership: 'bg-youth-green-dark',
};

export default function XPBars({ xp = {} }) {
  const t = useTheme();

  const dims = Object.keys(XP_LABELS);

  if (t.isYouth) {
    return (
      <div className="flex flex-col gap-2">
        {dims.map((dim) => {
          const val = Math.min(100, xp[dim] || 0);
          return (
            <div key={dim}>
              <div className="flex justify-between mb-0.5">
                <span className="font-headline-sm uppercase text-youth-ink text-[14px]">{XP_LABELS[dim]}</span>
                <span className="font-label-bold text-youth-teal">{val}</span>
              </div>
              <div className="h-4 bg-[#f8dcde] comic-border overflow-hidden">
                <motion.div
                  className={`h-full ${YOUTH_XP_COLORS[dim]}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${val}%` }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                />
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {dims.map((dim) => {
        const val = Math.min(100, xp[dim] || 0);
        return (
          <div key={dim}>
            <div className="flex justify-between mb-1">
              <span className="text-[12px] font-[600] font-open-sans uppercase tracking-[0.05em] text-[#4A4A4A]">
                {XP_LABELS[dim]}
              </span>
              <span className="text-[12px] font-[400] font-open-sans text-[#8A8A8A]">{val}</span>
            </div>
            <div className="pro-progress">
              <motion.div
                className="pro-progress-fill"
                initial={{ width: 0 }}
                animate={{ width: `${val}%` }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
