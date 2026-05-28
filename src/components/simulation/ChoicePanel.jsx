import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../hooks/useTheme.js';

const YOUTH_CHOICE_COLORS = ['bg-youth-sand', 'bg-youth-teal text-white', 'bg-youth-pink text-white'];
const RISK_LABELS = { SAFE: 'Safe', BOLD: 'Bold', CREATIVE: 'Creative' };

export default function ChoicePanel({ choices = [], onChoice, disabled = false }) {
  const t = useTheme();
  const [selected, setSelected] = useState(null);

  const handleSelect = (index, choice) => {
    if (disabled || selected !== null) return;
    setSelected(index);
    setTimeout(() => onChoice(index, choice), 400);
  };

  if (t.isYouth) {
    return (
      <div className="flex flex-col gap-3">
        {choices.map((choice, i) => {
          const isSelected = selected === i;
          const colorClass = isSelected ? 'bg-[#271719] text-white' : YOUTH_CHOICE_COLORS[i % YOUTH_CHOICE_COLORS.length];
          return (
            <motion.button
              key={i}
              onClick={() => handleSelect(i, choice)}
              disabled={disabled || selected !== null}
              whileHover={!disabled && selected === null ? { scale: 1.01 } : {}}
              whileTap={!disabled && selected === null ? { scale: 0.99 } : {}}
              className={`
                ${colorClass} comic-border hard-shadow-sm p-4 text-left cursor-pointer
                ${disabled || (selected !== null && !isSelected) ? 'opacity-50 cursor-not-allowed' : ''}
                transition-colors duration-100
              `}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="font-body-sm font-semibold flex-1">{choice.label}</span>
                {choice.risk && (
                  <span className="font-label-bold uppercase text-[10px] bg-white bg-opacity-30 px-2 py-0.5 flex-shrink-0">
                    {RISK_LABELS[choice.risk] || choice.risk}
                  </span>
                )}
              </div>
            </motion.button>
          );
        })}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      {choices.map((choice, i) => {
        const isSelected = selected === i;
        return (
          <motion.button
            key={i}
            onClick={() => handleSelect(i, choice)}
            disabled={disabled || selected !== null}
            whileTap={!disabled && selected === null ? { scale: 0.99 } : {}}
            className={`
              p-4 text-left cursor-pointer transition-all duration-150
              ${isSelected ? 'pro-inverse' : 'pro-card hover:border-[#1A1A1A]'}
              ${disabled || (selected !== null && !isSelected) ? 'opacity-50 cursor-not-allowed' : ''}
            `}
          >
            <div className="flex items-start justify-between gap-2">
              <span className={`text-[14px] font-open-sans flex-1 ${isSelected ? 'text-white' : 'text-[#0A0A0A]'}`}>
                {choice.label}
              </span>
              {choice.risk && (
                <span className={`pro-tag flex-shrink-0 ${isSelected ? 'bg-white text-[#0A0A0A]' : ''}`}>
                  {RISK_LABELS[choice.risk] || choice.risk}
                </span>
              )}
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
