import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../hooks/useTheme.js';

export default function NpcPanel({ npcName, dialogue, emotion, isStreaming = false }) {
  const t = useTheme();

  if (t.isYouth) {
    return (
      <div className="mb-4">
        <div className="font-headline-sm uppercase text-youth-pink mb-2">{npcName || 'ARCHETYPE AI'}</div>
        <div className="relative">
          <div className="bg-youth-sand comic-border hard-shadow-sm p-4 speech-bubble">
            <p className={`font-body-md text-youth-ink ${isStreaming ? 'streaming-cursor' : ''}`}>
              {dialogue || '...'}
            </p>
          </div>
        </div>
        {emotion && (
          <div className="font-label-bold uppercase text-youth-shadow text-[10px] mt-3">
            [{emotion}]
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="mb-4">
      <div className="text-[11px] font-[600] font-open-sans uppercase tracking-[0.1em] text-[#8A8A8A] mb-2">
        {npcName || 'Archetype AI'}
      </div>
      <div className="border-t border-[#E0E0E0] pt-3">
        <p className={`text-[15px] font-open-sans text-[#0A0A0A] leading-[24px] ${isStreaming ? 'streaming-cursor' : ''}`}>
          {dialogue || '...'}
        </p>
      </div>
      {emotion && (
        <div className="text-[11px] font-[400] font-open-sans text-[#8A8A8A] mt-2 italic">
          {emotion}
        </div>
      )}
    </div>
  );
}
