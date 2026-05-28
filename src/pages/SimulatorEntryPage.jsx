import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTheme } from '../hooks/useTheme.js';
import Navbar from '../components/layout/Navbar.jsx';
import BottomNav from '../components/layout/BottomNav.jsx';
import useSimulatorStore from '../store/useSimulatorStore.js';
import { PROFESSION_LIST } from '../data/professionObjects.js';

const CHALLENGE_MODES = [
  {
    id: 'rookie',
    level: 'LEVEL: ROOKIE',
    duration: '5 MIN',
    title: 'Core\nVibration',
    desc: 'A lightning-fast pulse check of your fundamental technical skills and cultural alignment.',
    img: '/images/quantumchip.png',
    cta: 'Start Mission',
    youthBg: 'bg-youth-sand',
    youthBtn: 'bg-youth-teal text-white',
  },
  {
    id: 'pro',
    level: 'LEVEL: PRO',
    duration: '15 MIN',
    title: 'Deep\nSystems',
    desc: 'Architecture, scaling, and high-level decision making under pressure simulation.',
    img: '/images/datacenter.png',
    cta: 'Initiate Hack',
    youthBg: 'bg-youth-teal',
    youthBtn: 'bg-youth-ink text-white',
  },
  {
    id: 'elite',
    level: 'LEVEL: ELITE',
    duration: '30 MIN',
    title: 'Leadership\nChaos',
    desc: 'Managing teams through impossible deadlines and technical debt disasters.',
    img: '/images/meeting.png',
    cta: 'Enter the Chaos',
    youthBg: 'bg-youth-pink',
    youthBtn: 'bg-[#7a6200] text-white',
  },
];

export default function SimulatorEntryPage() {
  const t = useTheme();
  const navigate = useNavigate();
  const { initSimulation } = useSimulatorStore();
  const [selectedProfession, setSelectedProfession] = useState('software-engineer');

  const handleStart = (tier) => {
    if (tier.paid) return;
    initSimulation(selectedProfession, null);
    navigate('/simulator/play');
  };

  if (t.isYouth) {
    return (
      <div className="bg-youth-bg min-h-screen pb-20 md:pb-0">
        <Navbar />
        <div className="max-w-5xl mx-auto px-4 md:px-6 py-12">
          <div className="mb-8">
            <h1 className="font-headline-xl uppercase text-youth-ink leading-none mb-3">
              Pick Your <span className="text-youth-teal">Destiny</span>
            </h1>
            <div className="bg-youth-sand comic-border hard-shadow-sm px-4 py-3 inline-block max-w-lg">
              <p className="font-body-md text-youth-ink font-semibold">
                Select a challenge mode to recalibrate your career trajectory. High energy required.
              </p>
            </div>
          </div>

          <div className="mb-6">
            <div className="font-label-bold uppercase text-youth-teal mb-3">Select Profession</div>
            <div className="flex flex-wrap gap-2">
              {PROFESSION_LIST.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedProfession(p.id)}
                  className={`
                    font-label-bold uppercase px-3 py-1.5 text-[11px] comic-border transition-colors cursor-pointer
                    ${selectedProfession === p.id ? 'bg-youth-teal text-white' : 'bg-white text-youth-ink hard-shadow-hover'}
                  `}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-5 mb-8">
            {CHALLENGE_MODES.map((mode, i) => (
              <motion.div
                key={mode.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`${mode.youthBg} comic-border hard-shadow flex flex-col`}
              >
                <div className="flex justify-between items-center px-4 pt-4 pb-2">
                  <div className="bg-youth-ink text-white font-label-bold uppercase px-2 py-0.5 text-[10px]">
                    {mode.level}
                  </div>
                  <div className="bg-white comic-border px-2 py-0.5 text-[11px] font-semibold text-youth-ink flex items-center gap-1">
                    ⏱ {mode.duration}
                  </div>
                </div>
                <div className="px-4 pb-2">
                  <h2 className="font-headline-lg uppercase text-youth-ink leading-none whitespace-pre-line">{mode.title}</h2>
                  <p className="font-body-sm text-youth-ink opacity-80 mt-2">{mode.desc}</p>
                </div>
                <div className="px-4 overflow-hidden" style={{ height: 160 }}>
                  <img src={mode.img} alt={mode.title} className="w-full h-full object-cover comic-border" />
                </div>
                <div className="p-4 mt-auto">
                  <button
                    onClick={() => { initSimulation(selectedProfession, null); navigate('/simulator/play'); }}
                    className={`w-full py-3 font-headline-sm uppercase comic-border hard-shadow-hover cursor-pointer ${mode.youthBtn}`}
                  >
                    {mode.cta}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white comic-border hard-shadow p-5">
              <div className="font-headline-sm uppercase text-youth-ink mb-1">Current Streak: 12 Days</div>
              <div className="h-3 bg-[#e0e0e0] comic-border overflow-hidden mt-2 mb-1">
                <div className="h-full bg-youth-teal" style={{ width: '80%' }} />
              </div>
              <div className="font-label-bold uppercase text-youth-shadow text-[10px]">80% to next career unlock</div>
            </div>
            <div className="bg-[#271719] comic-border hard-shadow p-5">
              <div className="font-headline-sm uppercase text-white mb-1">Global Rank: #442</div>
              <p className="font-body-sm text-white opacity-70">You are in the top 5% of all Futurists this week. Keep the momentum high.</p>
            </div>
          </div>
        </div>
        <BottomNav />
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen pb-20 md:pb-0">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 md:px-6 py-12">
        <div className="mb-10">
          <div className="text-[11px] font-[600] font-open-sans uppercase tracking-[0.1em] text-[#8A8A8A] mb-3">
            Workforce Simulator
          </div>
          <h1 className="text-[40px] font-[800] font-inter text-[#0A0A0A] leading-[44px] mb-3">
            Enter the Simulator
          </h1>
          <p className="text-[16px] font-open-sans text-[#4A4A4A] leading-[26px] max-w-lg">
            Experience a virtual workweek in your chosen career. AI-generated scenarios test your decision-making under realistic conditions.
          </p>
        </div>

        <div className="mb-8">
          <div className="text-[12px] font-[600] font-open-sans uppercase tracking-[0.05em] text-[#4A4A4A] mb-3">
            Select Profession
          </div>
          <div className="flex flex-wrap gap-2">
            {PROFESSION_LIST.map((p) => (
              <button
                key={p.id}
                onClick={() => setSelectedProfession(p.id)}
                className={`
                  text-[11px] font-[600] font-open-sans uppercase tracking-[0.05em] px-3 py-1.5 transition-all cursor-pointer
                  ${selectedProfession === p.id
                    ? 'bg-[#0A0A0A] text-white'
                    : 'border border-[#E0E0E0] text-[#4A4A4A] hover:border-[#0A0A0A]'
                  }
                `}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-[#E0E0E0]">
          {CHALLENGE_MODES.map((mode) => (
            <div key={mode.id} className="bg-white flex flex-col">
              <div className="overflow-hidden" style={{ height: 180 }}>
                <img src={mode.img} alt={mode.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-4">
                  <div className="border border-[#0A0A0A] inline-block px-2 py-0.5 text-[10px] font-[600] font-open-sans uppercase tracking-[0.08em]">
                    {mode.level}
                  </div>
                  <div className="text-[11px] font-[600] font-open-sans text-[#8A8A8A]">⏱ {mode.duration}</div>
                </div>
                <h2 className="text-[20px] font-[700] font-inter uppercase text-[#0A0A0A] mb-2 leading-tight whitespace-pre-line">
                  {mode.title}
                </h2>
                <p className="text-[13px] font-open-sans text-[#4A4A4A] leading-[21px] mb-5">{mode.desc}</p>
                <button
                  onClick={() => { initSimulation(selectedProfession, null); navigate('/simulator/play'); }}
                  className="pro-btn-primary w-full py-3 text-[12px] mt-auto"
                >
                  {mode.cta}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
