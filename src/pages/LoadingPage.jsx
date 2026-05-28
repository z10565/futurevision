import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../hooks/useTheme.js';

const MESSAGES_YOUTH = [
  'SCANNING YOUR PROFILE...',
  'MAPPING YOUR ARCHETYPE...',
  'RUNNING 500+ CAREER PATHS...',
  'BUILDING YOUR ROADMAP...',
  'ALMOST READY...',
];

const MESSAGES_PRO = [
  'Scanning your profile...',
  'Mapping your archetype...',
  'Running 500+ career paths...',
  'Building your roadmap...',
  'Almost ready...',
];

export default function LoadingPage() {
  const t = useTheme();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect') || '/';
  const [msgIndex, setMsgIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  const messages = t.isYouth ? MESSAGES_YOUTH : MESSAGES_PRO;

  useEffect(() => {
    const msgInterval = setInterval(() => {
      setMsgIndex((i) => {
        if (i >= messages.length - 1) {
          clearInterval(msgInterval);
          return i;
        }
        return i + 1;
      });
    }, 2000);
    return () => clearInterval(msgInterval);
  }, [messages.length]);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(progressInterval);
          setTimeout(() => navigate(redirect), 300);
          return 100;
        }
        return p + 2;
      });
    }, 100);
    return () => clearInterval(progressInterval);
  }, [navigate, redirect]);

  if (t.isYouth) {
    return (
      <div className="bg-youth-green min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
        <div className="halftone-bg absolute inset-0" />
        <div className="relative z-10 flex flex-col items-center gap-8 px-6 max-w-lg text-center w-full">
          <div className="font-headline-lg uppercase text-youth-ink">FutureVision</div>

          <AnimatePresence mode="wait">
            <motion.div
              key={msgIndex}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3 }}
              className="font-headline-xl uppercase text-youth-ink leading-none"
              style={{ fontSize: 48 }}
            >
              {messages[msgIndex]}
            </motion.div>
          </AnimatePresence>

          <div className="w-full max-w-sm h-6 bg-[#fff8f7] comic-border overflow-hidden">
            <motion.div
              className="h-full bg-youth-pink"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.1, ease: 'linear' }}
            />
          </div>

          <div className="font-label-bold uppercase text-youth-ink opacity-60">
            {progress}% Complete
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen flex flex-col items-center justify-center relative">
      <div className="flex flex-col items-center gap-6 px-6 max-w-md text-center w-full">
        <div className="text-[18px] font-[800] font-inter text-[#0A0A0A]">FutureVision</div>

        <AnimatePresence mode="wait">
          <motion.div
            key={msgIndex}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="text-[24px] font-[700] font-inter text-[#0A0A0A] leading-[30px]"
          >
            {messages[msgIndex]}
          </motion.div>
        </AnimatePresence>

        <div className="text-[13px] font-open-sans text-[#8A8A8A]">{progress}%</div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#E0E0E0]">
        <motion.div
          className="h-full bg-[#0A0A0A]"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.1, ease: 'linear' }}
        />
      </div>
    </div>
  );
}
