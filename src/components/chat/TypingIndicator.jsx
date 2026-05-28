import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../hooks/useTheme.js';

export default function TypingIndicator() {
  const t = useTheme();

  const dots = [0, 1, 2];

  return (
    <div className={`flex justify-start mb-4`}>
      <div
        className={`
          px-5 py-3 flex items-center gap-1.5
          ${t.isYouth
            ? 'bg-youth-green comic-border hard-shadow-sm'
            : 'bg-[#F8F8F8] border border-[#E0E0E0]'
          }
        `}
      >
        {dots.map((i) => (
          <motion.div
            key={i}
            className={`w-2 h-2 rounded-full ${t.isYouth ? 'bg-youth-teal' : 'bg-[#8A8A8A]'}`}
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
          />
        ))}
      </div>
    </div>
  );
}
