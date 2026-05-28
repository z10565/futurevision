import React, { useState, useRef } from 'react';
import { useTheme } from '../../hooks/useTheme.js';
import { useVoiceInput } from '../../hooks/useVoiceInput.js';

export default function ChatInput({ onSend, disabled = false, placeholder = 'Type your response...' }) {
  const t = useTheme();
  const [text, setText] = useState('');
  const textareaRef = useRef(null);

  const { isListening, startListening, stopListening, isSupported } = useVoiceInput({
    onFinal: (spoken) => {
      setText((prev) => prev + spoken + ' ');
      textareaRef.current?.focus();
    },
  });

  const handleSend = () => {
    const trimmed = text.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setText('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className={`flex items-end gap-2 p-4 ${t.isYouth ? 'bg-youth-bg border-t-4 border-youth-ink' : 'bg-white border-t border-[#E0E0E0]'}`}>
      {isSupported && (
        <button
          onClick={isListening ? stopListening : startListening}
          disabled={disabled}
          aria-label={isListening ? 'Stop voice' : 'Start voice'}
          className={`
            flex-shrink-0 w-10 h-10 flex items-center justify-center transition-colors
            ${t.isYouth
              ? `comic-border ${isListening ? 'bg-youth-pink' : 'bg-youth-green'} hard-shadow-hover`
              : `border ${isListening ? 'border-[#0A0A0A] bg-[#0A0A0A]' : 'border-[#E0E0E0] bg-white hover:border-[#0A0A0A]'}`
            }
            ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
          `}
        >
          <span className={`material-symbols-outlined text-[20px] ${t.isYouth ? 'text-youth-ink' : isListening ? 'text-white' : 'text-[#0A0A0A]'}`}>
            {isListening ? 'mic' : 'mic_none'}
          </span>
        </button>
      )}

      <textarea
        ref={textareaRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        placeholder={placeholder}
        rows={1}
        className={`
          flex-1 resize-none py-2.5 px-3 outline-none
          ${t.isYouth
            ? 'comic-border font-body-md text-youth-ink bg-white focus:border-youth-teal'
            : 'pro-input text-[15px] text-[#0A0A0A]'
          }
          ${disabled ? 'opacity-50' : ''}
        `}
        style={{ maxHeight: 120, overflowY: 'auto' }}
      />

      <button
        onClick={handleSend}
        disabled={!text.trim() || disabled}
        aria-label="Send message"
        className={`
          flex-shrink-0 w-10 h-10 flex items-center justify-center transition-colors
          ${t.isYouth
            ? `comic-border bg-youth-teal hard-shadow-hover ${!text.trim() || disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`
            : `${!text.trim() || disabled ? 'bg-[#E0E0E0] cursor-not-allowed' : 'bg-[#0A0A0A] hover:bg-[#1A1A1A] cursor-pointer'}`
          }
        `}
      >
        <span className="material-symbols-outlined text-[20px] text-white">send</span>
      </button>
    </div>
  );
}
