import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTheme } from '../../hooks/useTheme.js';
import XPBars from './XPBars.jsx';

function ScoreRing({ score, isYouth }) {
  const circumference = 2 * Math.PI * 40;
  const offset = circumference - (score / 100) * circumference;

  return (
    <svg width="100" height="100" viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="40" fill="none" stroke={isYouth ? '#f8dcde' : '#E0E0E0'} strokeWidth={isYouth ? 8 : 4} />
      <motion.circle
        cx="50" cy="50" r="40" fill="none"
        stroke={isYouth ? '#3F826D' : '#0A0A0A'}
        strokeWidth={isYouth ? 8 : 4}
        strokeLinecap={isYouth ? 'square' : 'butt'}
        strokeDasharray={circumference}
        strokeDashoffset={circumference}
        animate={{ strokeDashoffset: offset }}
        transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
        style={{ transformOrigin: '50px 50px', transform: 'rotate(-90deg)' }}
      />
      <text x="50" y="55" textAnchor="middle" fontSize={isYouth ? '20' : '18'} fontWeight="700"
        fontFamily={isYouth ? 'Bebas Neue' : 'Inter'} fill={isYouth ? '#271719' : '#0A0A0A'}>
        {score}
      </text>
    </svg>
  );
}

export default function DebriefScreen({ debrief, xp, onRetry, professionLabel }) {
  const t = useTheme();
  if (!debrief) return null;

  const { score = 78, strengths = [], improvements = [], benchmark = '', skillBreakdown } = debrief;

  if (t.isYouth) {
    return (
      <div className="p-6 max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, rotate: -2, scale: 0.95 }}
          animate={{ opacity: 1, rotate: -1, scale: 1 }}
          className="bg-[#271719] comic-border hard-shadow text-white p-6 mb-8 -rotate-1"
        >
          <div className="font-headline-xl uppercase">Mission Complete</div>
          <div className="font-body-md opacity-70 mt-1">{professionLabel} Simulation</div>
        </motion.div>

        <div className="flex items-center gap-6 mb-8">
          <ScoreRing score={score} isYouth />
          <div>
            <div className="font-headline-lg uppercase text-youth-ink">{score}/100</div>
            <div className="font-body-md text-youth-shadow">{benchmark}</div>
          </div>
        </div>

        <div className="mb-6">
          <div className="bg-[#271719] text-white font-headline-md uppercase px-4 py-2 inline-block comic-border mb-4">
            XP Breakdown
          </div>
          <div className="bg-white comic-border hard-shadow p-4">
            <XPBars xp={skillBreakdown || xp} />
          </div>
        </div>

        <div className="mb-6">
          <div className="bg-youth-green comic-border hard-shadow-sm px-4 py-2 inline-block font-headline-md uppercase mb-3">
            Strengths
          </div>
          <div className="flex flex-col gap-3">
            {strengths.map((s, i) => (
              <div key={i} className="bg-youth-green-light comic-border hard-shadow-sm p-4 speech-bubble font-body-sm text-youth-ink">
                {s}
              </div>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <div className="bg-youth-pink comic-border hard-shadow-sm px-4 py-2 inline-block font-headline-md uppercase mb-3 text-white">
            Level Up
          </div>
          <div className="flex flex-col gap-3">
            {improvements.map((s, i) => (
              <div key={i} className="bg-youth-pink-light comic-border hard-shadow-sm p-4 speech-bubble font-body-sm text-youth-ink">
                {s}
              </div>
            ))}
          </div>
        </div>

        {benchmark && (
          <div className="bg-youth-sand comic-border hard-shadow p-5 mb-8">
            <div className="font-label-bold uppercase text-youth-ink mb-1">Benchmark</div>
            <div className="font-body-md text-youth-ink">{benchmark}</div>
          </div>
        )}

        <div className="flex gap-4 flex-wrap">
          <button onClick={onRetry} className={t.btnSecondary}>Retry</button>
          <Link to="/roadmap" className={t.btnPrimary}>View Roadmap</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="mb-8">
        <div className="text-[11px] font-[600] font-open-sans uppercase tracking-[0.1em] text-[#8A8A8A] mb-2">
          {professionLabel} Simulation
        </div>
        <h1 className="text-[40px] font-[800] font-inter text-[#0A0A0A] leading-[44px]">
          Performance Review
        </h1>
      </div>

      <div className="flex items-center gap-6 mb-8 border-b border-[#E0E0E0] pb-8">
        <ScoreRing score={score} isYouth={false} />
        <div>
          <div className="text-[32px] font-[800] font-inter text-[#0A0A0A]">{score}<span className="text-[18px] text-[#8A8A8A] font-[400]"> / 100</span></div>
          <div className="text-[14px] font-open-sans text-[#8A8A8A] mt-1">{benchmark}</div>
        </div>
      </div>

      <div className="mb-6">
        <div className="text-[11px] font-[600] font-open-sans uppercase tracking-[0.1em] text-[#8A8A8A] mb-3 border-b border-[#E0E0E0] pb-3">
          Skill Breakdown
        </div>
        <XPBars xp={skillBreakdown || xp} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <div className="text-[11px] font-[600] font-open-sans uppercase tracking-[0.1em] text-[#8A8A8A] mb-3 border-b-2 border-[#0A0A0A] pb-2">
            Strengths
          </div>
          <div className="flex flex-col gap-2">
            {strengths.map((s, i) => (
              <div key={i} className="pro-card p-4 text-[14px] font-open-sans text-[#0A0A0A] border-t-2 border-t-[#0A0A0A]">
                {s}
              </div>
            ))}
          </div>
        </div>
        <div>
          <div className="text-[11px] font-[600] font-open-sans uppercase tracking-[0.1em] text-[#8A8A8A] mb-3 border-b-2 border-[#0A0A0A] pb-2">
            Areas to Develop
          </div>
          <div className="flex flex-col gap-2">
            {improvements.map((s, i) => (
              <div key={i} className="pro-card p-4 text-[14px] font-open-sans text-[#0A0A0A] border-t-2 border-t-[#0A0A0A]">
                {s}
              </div>
            ))}
          </div>
        </div>
      </div>

      {benchmark && (
        <div className="pro-inverse p-5 mb-8">
          <div className="text-[11px] font-[600] font-open-sans uppercase tracking-[0.1em] text-[#8A8A8A] mb-2">Benchmark</div>
          <div className="text-[15px] font-open-sans text-white">{benchmark}</div>
        </div>
      )}

      <div className="flex gap-3 flex-wrap">
        <button onClick={onRetry} className="pro-btn-secondary py-3 px-6 text-sm">Retry</button>
        <Link to="/roadmap" className="pro-btn-primary py-3 px-6 text-sm">View Roadmap</Link>
      </div>
    </div>
  );
}
