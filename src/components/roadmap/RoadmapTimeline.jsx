import React from 'react';
import { useTheme } from '../../hooks/useTheme.js';
import RoadmapPhase from './RoadmapPhase.jsx';

export default function RoadmapTimeline({ roadmap }) {
  const t = useTheme();

  if (!roadmap?.phases?.length) return null;

  const totalSteps = roadmap.phases.reduce((acc, p) => acc + (p.steps?.length || 0), 0);
  const completionPct = 24;

  return (
    <div className="w-full">
      <div className="flex flex-col md:flex-row gap-8">
        <aside className="md:w-56 flex-shrink-0">
          <div className={`sticky top-20 ${t.isYouth ? 'bg-white comic-border hard-shadow p-4' : 'pro-card p-4'}`}>
            <div className={t.isYouth ? 'font-label-bold uppercase text-youth-teal mb-3' : 'text-[10px] font-[600] font-open-sans uppercase tracking-[0.1em] text-[#8A8A8A] mb-3'}>
              Current Trajectory
            </div>
            <div className={t.isYouth ? 'font-headline-md text-youth-ink mb-1' : 'text-[24px] font-[700] font-inter text-[#0A0A0A] mb-1'}>
              {completionPct}%
            </div>
            <div className={t.progressTrack + ' mb-4'}>
              <div className={t.progressFill} style={{ width: `${completionPct}%` }} />
            </div>
            <div className={t.isYouth ? 'font-label-bold uppercase text-youth-shadow text-[10px] mb-3' : 'text-[10px] font-[400] font-open-sans text-[#8A8A8A] mb-3'}>
              Completion
            </div>
            <div className="flex flex-col gap-1">
              {roadmap.phases.map((phase) => (
                <div
                  key={phase.id}
                  className={t.isYouth
                    ? 'font-body-sm text-youth-ink cursor-pointer hover:text-youth-teal transition-colors'
                    : 'text-[13px] font-open-sans text-[#4A4A4A] cursor-pointer hover:text-[#0A0A0A] transition-colors'
                  }
                >
                  {phase.title}
                </div>
              ))}
            </div>
          </div>
        </aside>

        <main className="flex-1 min-w-0">
          {roadmap.phases.map((phase, i) => (
            <RoadmapPhase key={phase.id} phase={phase} index={i} />
          ))}

          <div className={`mt-8 flex justify-center`}>
            <button
              className={t.btnPrimary}
              onClick={() => window.print()}
            >
              Generate PDF Report
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
