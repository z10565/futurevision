import React, { useState } from 'react';
import { useTheme } from '../../hooks/useTheme.js';
import VoiceOrb from './VoiceOrb.jsx';
import { useVoiceInput } from '../../hooks/useVoiceInput.js';

export default function DreamLifeInput({ question, placeholder, value, onChange, onConfirm, stepLabel }) {
  const t = useTheme();
  const [voiceActive, setVoiceActive] = useState(false);

  const { isListening, transcript, startListening, stopListening, resetTranscript, isSupported } =
    useVoiceInput({
      onFinal: (text) => onChange((prev) => prev + text + ' '),
    });

  const handleVoiceToggle = () => {
    if (isListening) {
      stopListening();
      setVoiceActive(false);
    } else {
      setVoiceActive(true);
      startListening();
    }
  };

  if (t.isYouth) {
    return (
      <div className="relative">
        <div className="halftone-bg absolute inset-0 pointer-events-none" />
        <div className="relative z-10 p-6">
          {stepLabel && (
            <div className="font-label-bold uppercase text-youth-shadow mb-4">{stepLabel}</div>
          )}
          <h2 className="font-headline-md uppercase text-youth-ink mb-4 max-w-xl">{question}</h2>
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            rows={5}
            className="bg-white comic-border outline-none p-4 font-body-md w-full text-youth-ink resize-none mb-4 focus:border-youth-teal"
          />
          <div className="flex items-center justify-between flex-wrap gap-4">
            {isSupported && (
              <VoiceOrb isListening={isListening} onClick={handleVoiceToggle} />
            )}
            <button
              onClick={onConfirm}
              disabled={!value.trim()}
              className={`${t.btnPrimary} ${!value.trim() ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              Confirm
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      {stepLabel && (
        <div className="text-[11px] font-[600] font-open-sans uppercase tracking-[0.08em] text-[#8A8A8A] mb-4">
          {stepLabel}
        </div>
      )}
      <h2 className="text-[22px] font-[700] font-inter text-[#0A0A0A] mb-5 max-w-lg leading-[28px]">
        {question}
      </h2>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={5}
        className="pro-input p-4 text-[16px] w-full resize-none mb-5 focus:border-2 focus:border-[#0A0A0A]"
      />
      <div className="flex items-center justify-between flex-wrap gap-4">
        {isSupported && (
          <VoiceOrb isListening={isListening} onClick={handleVoiceToggle} />
        )}
        <button
          onClick={onConfirm}
          disabled={!value.trim()}
          className={`${t.btnPrimary} ${!value.trim() ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          Confirm
        </button>
      </div>
    </div>
  );
}
