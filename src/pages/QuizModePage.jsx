import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTheme } from '../hooks/useTheme.js';
import Navbar from '../components/layout/Navbar.jsx';
import BottomNav from '../components/layout/BottomNav.jsx';
import useQuizStore from '../store/useQuizStore.js';

const MODES = [
  {
    id: 'voice',
    num: '01',
    title: 'Voice Chat',
    desc: 'Speak naturally. Our AI listens, analyses, and scores your work archetype through conversation.',
    badge: 'FASTEST',
    icon: 'mic',
    youthBg: 'bg-youth-sand',
  },
  {
    id: 'avatar',
    num: '02',
    title: 'Avatar Call',
    desc: 'A visual AI interview experience. Watch your archetype profile build in real-time as you speak.',
    badge: 'IMMERSIVE',
    icon: 'face',
    youthBg: 'bg-youth-teal',
  },
  {
    id: 'text',
    num: '03',
    title: 'Text Mode',
    desc: 'Prefer to type? Chat with NOVA and receive the same deep career analysis at your own pace.',
    badge: 'CLASSIC',
    icon: 'chat',
    youthBg: 'bg-youth-pink',
  },
];

export default function QuizModePage() {
  const t = useTheme();
  const navigate = useNavigate();
  const { setMode } = useQuizStore();

  const handleSelect = (mode) => {
    setMode(mode);
    navigate('/quiz/start');
  };

  if (t.isYouth) {
    return (
      <div className="bg-youth-bg min-h-screen pb-20 md:pb-0">
        <Navbar />
        <div className="max-w-4xl mx-auto px-6 py-12">
          <div className="mb-8">
            <div className="bg-[#271719] text-white font-label-bold uppercase px-3 py-1 inline-block comic-border -rotate-1 mb-4">
              Assessment Framework
            </div>
            <h1 className="font-headline-xl uppercase text-youth-ink leading-none mb-3">
              Choose Your Mode
            </h1>
            <p className="font-body-lg text-youth-shadow max-w-lg">
              Select how you want NOVA to discover your work archetype. Each mode uses the same AI engine — just different vibes.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {MODES.map((mode, i) => (
              <motion.button
                key={mode.id}
                onClick={() => handleSelect(mode.id)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`${mode.youthBg} comic-border hard-shadow-hover p-6 text-left cursor-pointer w-full`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 bg-youth-ink flex items-center justify-center">
                    <span className="material-symbols-outlined text-white text-[24px]">{mode.icon}</span>
                  </div>
                  <div className="bg-youth-ink text-white font-label-bold uppercase px-2 py-0.5 text-[10px]">
                    {mode.badge}
                  </div>
                </div>
                <div className="font-label-bold uppercase text-youth-shadow text-[10px] mb-1">{mode.num}</div>
                <h3 className="font-headline-md uppercase text-youth-ink mb-2">{mode.title}</h3>
                <p className="font-body-sm text-youth-shadow">{mode.desc}</p>
              </motion.button>
            ))}
          </div>

          <div className="mt-8 bg-youth-green-light comic-border hard-shadow p-5">
            <div className="font-label-bold uppercase text-youth-teal mb-1">How it works</div>
            <p className="font-body-sm text-youth-ink">
              NOVA will have a natural conversation with you — no multiple-choice boxes. After 6-8 exchanges, your work archetype emerges automatically. Then we match you with career paths.
            </p>
          </div>
        </div>
        <BottomNav />
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen pb-20 md:pb-0">
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-10">
          <div className="text-[11px] font-[600] font-open-sans uppercase tracking-[0.1em] text-[#8A8A8A] mb-3">
            Assessment Framework
          </div>
          <h1 className="text-[40px] font-[800] font-inter text-[#0A0A0A] leading-[44px] mb-3">
            Assessment Framework
          </h1>
          <p className="text-[16px] font-open-sans text-[#4A4A4A] leading-[26px] max-w-lg">
            Select an evaluation methodology to calibrate your professional trajectory. Each module uses advanced data modelling to isolate specific career competencies.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-[#E0E0E0]">
          {MODES.map((mode) => (
            <motion.button
              key={mode.id}
              onClick={() => handleSelect(mode.id)}
              whileTap={{ scale: 0.99 }}
              className="bg-white p-8 text-left cursor-pointer hover:bg-[#F8F8F8] transition-colors group"
            >
              <div className="text-[32px] font-[800] font-inter text-[#E0E0E0] mb-5 group-hover:text-[#D0D0D0] transition-colors">
                {mode.num}
              </div>
              <h3 className="text-[18px] font-[700] font-inter text-[#0A0A0A] uppercase mb-3">{mode.title}</h3>
              <p className="text-[14px] font-open-sans text-[#4A4A4A] leading-[22px] mb-6">{mode.desc}</p>
              <div className="pro-btn-primary py-3 px-5 text-[12px] w-full text-center">
                Initialize Session
              </div>
            </motion.button>
          ))}
        </div>

        <div className="mt-10 grid md:grid-cols-2 gap-8 pt-8 border-t border-[#E0E0E0]">
          <div>
            <div className="text-[11px] font-[600] font-open-sans uppercase tracking-[0.08em] text-[#8A8A8A] mb-3">
              Protocol Overview
            </div>
            <blockquote className="text-[16px] font-open-sans text-[#0A0A0A] leading-[26px] italic mb-4">
              "The algorithm doesn't just measure what you know, it measures how you think. In the PRO environment, precision is the only currency that matters."
            </blockquote>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#0A0A0A] rounded-full" />
              <span className="text-[11px] font-[600] font-open-sans uppercase tracking-[0.08em] text-[#8A8A8A]">
                System Calibrated: 99.98% Accuracy
              </span>
            </div>
          </div>
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
