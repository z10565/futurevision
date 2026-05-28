import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../hooks/useTheme.js';

export default function VoiceOrb({ isListening, onClick, disabled = false }) {
  const t = useTheme();

  if (t.isYouth) {
    return (
      <div className="flex flex-col items-center gap-3">
        <div className="relative flex items-center justify-center" style={{ width: 140, height: 140 }}>
          {isListening && (
            <>
              <div
                className="absolute rounded-none pulse-ring"
                style={{
                  width: 140, height: 140,
                  border: '4px solid #F05A7E',
                  backgroundColor: 'rgba(240,90,126,0.15)',
                }}
              />
              <div
                className="absolute rounded-none pulse-ring"
                style={{
                  width: 140, height: 140,
                  border: '4px solid #F05A7E',
                  backgroundColor: 'transparent',
                  animationDelay: '0.4s',
                }}
              />
            </>
          )}
          <button
            onClick={onClick}
            disabled={disabled}
            style={{ width: 120, height: 120 }}
            className={`
              comic-border flex items-center justify-center relative overflow-hidden
              transition-transform duration-100 cursor-pointer
              ${isListening ? 'bg-youth-pink' : 'bg-youth-green'}
              ${disabled ? 'opacity-50 cursor-not-allowed' : 'hard-shadow-hover'}
            `}
            aria-label={isListening ? 'Stop listening' : 'Start voice input'}
          >
            <div className="halftone-bg absolute inset-0" />
            <span className="material-symbols-outlined text-[36px] text-youth-ink relative z-10">
              {isListening ? 'mic' : 'mic_none'}
            </span>
          </button>
        </div>
        <span className="font-headline-sm text-youth-ink uppercase">
          {isListening ? 'LISTENING...' : 'SPEAK'}
        </span>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <motion.button
        onClick={onClick}
        disabled={disabled}
        animate={isListening ? { scale: [1, 1.06, 1] } : { scale: 1 }}
        transition={isListening ? { repeat: Infinity, duration: 1.2 } : {}}
        style={{ width: 100, height: 100, borderRadius: '50%' }}
        className={`
          border-2 border-[#0A0A0A] bg-white flex items-center justify-center cursor-pointer
          transition-colors duration-150
          ${isListening ? 'bg-[#F0F0F0]' : 'hover:bg-[#F8F8F8]'}
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        `}
        aria-label={isListening ? 'Stop listening' : 'Start voice input'}
      >
        <span className="material-symbols-outlined text-[32px] text-[#0A0A0A]">
          {isListening ? 'mic' : 'mic_none'}
        </span>
      </motion.button>
      <span className="text-[12px] font-[600] font-open-sans uppercase tracking-[0.08em] text-[#0A0A0A]">
        {isListening ? 'Listening...' : 'Speak'}
      </span>
    </div>
  );
}
