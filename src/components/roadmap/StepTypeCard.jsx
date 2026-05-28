import React from 'react';
import { useTheme } from '../../hooks/useTheme.js';
import Badge from '../ui/Badge.jsx';

const YOUTH_STEP_BG = {
  SKILL:       'bg-youth-green-light',
  UNIVERSITY:  'bg-[#acf1d7]',
  RELOCATION:  'bg-youth-sand',
  INTERNSHIP:  'bg-youth-pink-light',
  JOB:         'bg-[#f8dcde]',
  REQUIREMENT: 'bg-white',
};

export default function StepTypeCard({ step, expanded, onToggle }) {
  const t = useTheme();

  if (t.isYouth) {
    const bg = YOUTH_STEP_BG[step.type] || 'bg-white';
    return (
      <div className={`${bg} comic-border hard-shadow-sm mb-3`}>
        <button
          onClick={onToggle}
          className="w-full flex items-center justify-between p-4 text-left cursor-pointer"
        >
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <Badge stepType={step.type} label={step.type} />
            <span className="font-body-md font-semibold text-youth-ink truncate">{step.title}</span>
            {step.id && (
              <span className="font-label-bold text-youth-shadow opacity-60 hidden sm:block">{step.id}</span>
            )}
          </div>
          <span className="font-headline-sm text-youth-ink ml-3 flex-shrink-0">{expanded ? '−' : '+'}</span>
        </button>
        {expanded && (
          <div className="px-4 pb-4 border-t-2 border-youth-ink pt-3">
            <p className="font-body-sm text-youth-shadow mb-3">{step.description}</p>
            <div className="flex flex-wrap gap-4">
              {step.resource && (
                <div>
                  <div className="font-label-bold uppercase text-youth-teal text-[10px] mb-0.5">Resource</div>
                  <div className="font-body-sm text-youth-ink">{step.resource}</div>
                </div>
              )}
              {step.duration && (
                <div>
                  <div className="font-label-bold uppercase text-youth-teal text-[10px] mb-0.5">Duration</div>
                  <div className="font-body-sm text-youth-ink">{step.duration}</div>
                </div>
              )}
              {step.cost && (
                <div>
                  <div className="font-label-bold uppercase text-youth-teal text-[10px] mb-0.5">Cost</div>
                  <div className="font-body-sm text-youth-ink">{step.cost}</div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`pro-card mb-2 ${expanded ? 'border-[#1A1A1A]' : ''}`}>
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-5 text-left cursor-pointer"
      >
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <Badge stepType={step.type} label={step.type} />
          {step.id && (
            <span className="text-[11px] font-[400] font-open-sans text-[#8A8A8A]">{step.id}</span>
          )}
          <span className="text-[15px] font-[600] font-inter text-[#0A0A0A] truncate">{step.title}</span>
        </div>
        <span className="text-[18px] font-[700] font-inter text-[#0A0A0A] ml-3 flex-shrink-0">{expanded ? '−' : '+'}</span>
      </button>
      {expanded && (
        <div className="px-5 pb-5 border-t border-[#E0E0E0] pt-4">
          <p className="text-[14px] font-open-sans text-[#4A4A4A] leading-[22px] mb-4">{step.description}</p>
          <div className="flex flex-wrap gap-6">
            {step.resource && (
              <div>
                <div className="text-[10px] font-[600] font-open-sans uppercase tracking-[0.08em] text-[#8A8A8A] mb-0.5">Resource</div>
                <div className="text-[13px] font-open-sans text-[#0A0A0A]">{step.resource}</div>
              </div>
            )}
            {step.duration && (
              <div>
                <div className="text-[10px] font-[600] font-open-sans uppercase tracking-[0.08em] text-[#8A8A8A] mb-0.5">Duration</div>
                <div className="text-[13px] font-open-sans text-[#0A0A0A]">{step.duration}</div>
              </div>
            )}
            {step.cost && (
              <div>
                <div className="text-[10px] font-[600] font-open-sans uppercase tracking-[0.08em] text-[#8A8A8A] mb-0.5">Cost</div>
                <div className="text-[13px] font-open-sans text-[#0A0A0A]">{step.cost}</div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
