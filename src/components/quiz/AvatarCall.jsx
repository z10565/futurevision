import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../hooks/useTheme.js';

export default function AvatarCall({ isSpeaking, label, className = '' }) {
  const t = useTheme();

  return (
    <div className={`flex flex-col items-center gap-3 ${className}`}>
      <motion.div
        animate={isSpeaking ? { boxShadow: ['0 0 0px #6B4FFF', '0 0 18px #6B4FFF', '0 0 6px #6B4FFF', '0 0 18px #6B4FFF', '0 0 0px #6B4FFF'] } : { boxShadow: '0 0 0px transparent' }}
        transition={isSpeaking ? { repeat: Infinity, duration: 1.2 } : { duration: 0.3 }}
        className={t.isYouth ? 'comic-border hard-shadow overflow-hidden' : 'border border-[#E0E0E0] overflow-hidden'}
        style={{ borderRadius: '50%', width: 160, height: 160 }}
      >
        <img
          src="/images/AiAvatar.png"
          alt="NOVA"
          className="w-full h-full object-cover"
        />
      </motion.div>
      {label && (
        <div className={t.isYouth ? 'font-label-bold uppercase text-youth-ink' : 'text-[11px] font-[600] font-open-sans uppercase tracking-[0.08em] text-[#8A8A8A]'}>
          {label}
        </div>
      )}
    </div>
  );
}
