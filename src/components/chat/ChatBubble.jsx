import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../hooks/useTheme.js';

export default function ChatBubble({ role, content, isStreaming = false }) {
  const t = useTheme();
  const isAssistant = role === 'assistant';

  const cleanContent = content
    .replace(/SCORES:\{[^}]+\}/g, '')
    .replace(/\[READY_TO_ADVANCE\]/g, '')
    .trim();

  if (t.isYouth) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className={`flex ${isAssistant ? 'justify-start' : 'justify-end'} mb-4`}
      >
        <div className="max-w-[80%]">
          {isAssistant && (
            <div className="font-label-bold uppercase text-youth-teal mb-1 text-[10px]">NOVA</div>
          )}
          <div
            className={`
              relative p-4 font-body-md
              ${isAssistant
                ? 'bg-youth-green comic-border hard-shadow-sm speech-bubble text-youth-ink'
                : 'bg-youth-pink comic-border hard-shadow-sm text-white'
              }
              ${isStreaming ? 'streaming-cursor' : ''}
            `}
          >
            {cleanContent}
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex ${isAssistant ? 'justify-start' : 'justify-end'} mb-4`}
    >
      <div className="max-w-[80%]">
        {isAssistant && (
          <div className="text-[11px] font-[600] font-open-sans uppercase tracking-[0.08em] text-[#8A8A8A] mb-1">
            Dr. Vance
          </div>
        )}
        <div
          className={`
            p-4 text-[15px] font-open-sans leading-[24px]
            ${isAssistant
              ? 'bg-[#F8F8F8] border border-[#E0E0E0] text-[#0A0A0A]'
              : 'bg-[#0A0A0A] text-white'
            }
            ${isStreaming ? 'streaming-cursor' : ''}
          `}
        >
          {cleanContent}
        </div>
      </div>
    </motion.div>
  );
}
