import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '../../hooks/useTheme.js';
import RoadmapStep from './RoadmapStep.jsx';

const PHASE_COLORS_YOUTH = [
  'bg-youth-green text-youth-ink',
  'bg-youth-teal text-white',
  'bg-youth-sand text-youth-ink',
  'bg-youth-pink text-white',
  'bg-[#271719] text-white',
  'bg-youth-green-light text-youth-ink',
];

export default function RoadmapPhase({ phase, index }) {
  const t = useTheme();
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  if (t.isYouth) {
    const colorClass = PHASE_COLORS_YOUTH[index % PHASE_COLORS_YOUTH.length];
    return (
      <div
        ref={ref}
        className={`reveal ${visible ? 'visible' : ''} mb-10`}
        style={{ transitionDelay: `${index * 0.1}s` }}
      >
        <div className={`${colorClass} comic-border hard-shadow-sm px-5 py-3 mb-4 inline-block`}>
          <div className="font-headline-md uppercase">{phase.title}</div>
          {phase.subtitle && (
            <div className="font-label-bold uppercase opacity-70 text-[10px] mt-0.5">{phase.subtitle}</div>
          )}
        </div>
        <div className="pl-2">
          {(phase.steps || []).map((step) => (
            <RoadmapStep key={step.id} step={step} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'visible' : ''} mb-10`}
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      <div className="border-l-[3px] border-[#0A0A0A] pl-4 mb-5">
        <div className="text-[11px] font-[600] font-open-sans uppercase tracking-[0.1em] text-[#8A8A8A] mb-1">
          {phase.subtitle || `Phase ${String(index + 1).padStart(2, '0')}`}
        </div>
        <div className="text-[22px] font-[700] font-inter text-[#0A0A0A]">{phase.title}</div>
      </div>
      <div>
        {(phase.steps || []).map((step) => (
          <RoadmapStep key={step.id} step={step} />
        ))}
      </div>
    </div>
  );
}
