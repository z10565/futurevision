import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../hooks/useTheme.js';
import { FIELD_COLORS_YOUTH } from '../../data/fieldData.js';

export default function FieldCard({ field, selected, onSelect }) {
  const t = useTheme();

  if (t.isYouth) {
    const bgClass = selected
      ? 'bg-[#271719] text-white'
      : FIELD_COLORS_YOUTH[field.id] || 'bg-white';

    return (
      <motion.button
        onClick={() => onSelect(field.id)}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={`
          ${bgClass} comic-border hard-shadow-hover p-6 text-left w-full cursor-pointer
          transition-colors duration-100 relative
        `}
      >
        {selected && (
          <div className="absolute top-3 right-3 w-7 h-7 bg-youth-teal comic-border flex items-center justify-center">
            <span className="text-white text-sm font-bold">✓</span>
          </div>
        )}
        <div className="text-2xl mb-2">{field.icon}</div>
        <div className={`font-headline-md uppercase mb-2 ${selected ? 'text-white' : 'text-youth-ink'}`}>
          {field.label}
        </div>
        <p className={`font-body-sm ${selected ? 'text-white opacity-80' : 'text-youth-shadow'}`}>
          {field.description}
        </p>
      </motion.button>
    );
  }

  return (
    <motion.button
      onClick={() => onSelect(field.id)}
      whileTap={{ scale: 0.99 }}
      className={`
        p-6 text-left w-full cursor-pointer transition-all duration-150
        border-t-4 border-[#0A0A0A] border-l border-r border-b border-[#E0E0E0]
        ${selected ? 'bg-[#0A0A0A] text-white' : 'bg-white text-[#0A0A0A] hover:border-[#0A0A0A]'}
      `}
    >
      <div className={`text-[11px] font-[600] font-open-sans uppercase tracking-[0.08em] mb-3 ${selected ? 'text-[#8A8A8A]' : 'text-[#8A8A8A]'}`}>
        Field
      </div>
      <div className={`text-[22px] font-[700] font-inter mb-2 ${selected ? 'text-white' : 'text-[#0A0A0A]'}`}>
        {field.label}
      </div>
      <p className={`text-[14px] font-open-sans leading-[22px] ${selected ? 'text-[#E0E0E0]' : 'text-[#4A4A4A]'}`}>
        {field.description}
      </p>
    </motion.button>
  );
}
