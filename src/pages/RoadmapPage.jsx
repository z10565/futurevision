import React, { useState } from 'react';
import { useTheme } from '../hooks/useTheme.js';
import Navbar from '../components/layout/Navbar.jsx';
import BottomNav from '../components/layout/BottomNav.jsx';
import RoadmapIntake from '../components/roadmap/RoadmapIntake.jsx';
import RoadmapTimeline from '../components/roadmap/RoadmapTimeline.jsx';
import Loader from '../components/ui/Loader.jsx';
import { generateRoadmap } from '../utils/claudeApi.js';
import useQuizStore from '../store/useQuizStore.js';
import ToastContainer from '../components/ui/Toast.jsx';
import useAppStore from '../store/useAppStore.js';

export default function RoadmapPage() {
  const t = useTheme();
  const { archetypeScores, archetypeName, dreamLife, dreamDay } = useQuizStore();
  const { addToast } = useAppStore();
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(false);
  const [intakeData, setIntakeData] = useState(null);

  const handleIntakeSubmit = async ({ career, fromLocation, toLocation }) => {
    setLoading(true);
    setIntakeData({ career, fromLocation, toLocation });
    try {
      const data = await generateRoadmap(career, fromLocation, toLocation, {
        archetypeScores,
        archetypeName,
        dreamLife,
        dreamDay,
      });
      setRoadmap(data);
    } catch {
      addToast('Failed to generate roadmap. Please try again.', 'error');
    }
    setLoading(false);
  };

  const handleReset = () => {
    setRoadmap(null);
    setIntakeData(null);
  };

  if (t.isYouth) {
    return (
      <div className="bg-youth-bg min-h-screen pb-20 md:pb-0">
        <Navbar />
        <div className="max-w-5xl mx-auto px-4 md:px-6 py-10">
          {!roadmap && !loading && (
            <>
              <div className="mb-8">
                <div className="bg-[#271719] text-white font-label-bold uppercase px-3 py-1 inline-block comic-border -rotate-1 mb-3">
                  Strategic Roadmap
                </div>
                <h1 className="font-headline-xl uppercase text-youth-ink leading-none mb-3">
                  Your Blueprint
                </h1>
                <p className="font-body-lg text-youth-shadow max-w-lg">
                  A mathematical progression toward your target career. Powered by real-world data, personalised to your archetype.
                </p>
              </div>
              <RoadmapIntake onSubmit={handleIntakeSubmit} isLoading={loading} />
            </>
          )}

          {loading && (
            <div className="flex flex-col items-center justify-center py-24">
              <Loader size="lg" />
              <div className="font-headline-md uppercase text-youth-ink mt-6">BUILDING YOUR ROADMAP...</div>
              <p className="font-body-sm text-youth-shadow mt-2">Researching real opportunities and institutions...</p>
            </div>
          )}

          {roadmap && !loading && (
            <>
              <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
                <div>
                  <h1 className="font-headline-lg uppercase text-youth-ink">Strategic Roadmap</h1>
                  <p className="font-body-md text-youth-shadow">
                    {intakeData?.career} · {intakeData?.fromLocation} → {intakeData?.toLocation}
                  </p>
                </div>
                <button onClick={handleReset} className={t.btnSecondary}>
                  New Roadmap
                </button>
              </div>
              <RoadmapTimeline roadmap={roadmap} />
            </>
          )}
        </div>
        <BottomNav />
        <ToastContainer />
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen pb-20 md:pb-0">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 md:px-6 py-10">
        {!roadmap && !loading && (
          <>
            <div className="mb-10">
              <div className="text-[11px] font-[600] font-open-sans uppercase tracking-[0.1em] text-[#8A8A8A] mb-3">
                Strategic Roadmap
              </div>
              <h1 className="text-[40px] font-[800] font-inter text-[#0A0A0A] leading-[44px] mb-3">
                Your Roadmap
              </h1>
              <p className="text-[16px] font-open-sans text-[#4A4A4A] leading-[26px] max-w-xl">
                A mathematical progression toward senior executive roles. Follow this structured timeline to optimise skill acquisition and academic milestones.
              </p>
            </div>
            <RoadmapIntake onSubmit={handleIntakeSubmit} isLoading={loading} />
          </>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center py-24">
            <Loader size="lg" />
            <div className="text-[20px] font-[700] font-inter text-[#0A0A0A] mt-6">Building your roadmap...</div>
            <p className="text-[14px] font-open-sans text-[#8A8A8A] mt-2">Researching real opportunities and institutions...</p>
          </div>
        )}

        {roadmap && !loading && (
          <>
            <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
              <div>
                <h1 className="text-[32px] font-[700] font-inter text-[#0A0A0A]">Strategic Roadmap</h1>
                <p className="text-[14px] font-open-sans text-[#4A4A4A] mt-1">
                  {intakeData?.career} · {intakeData?.fromLocation} → {intakeData?.toLocation}
                </p>
              </div>
              <button onClick={handleReset} className="pro-btn-secondary py-2.5 px-5 text-[12px]">
                New Roadmap
              </button>
            </div>
            <RoadmapTimeline roadmap={roadmap} />
          </>
        )}
      </div>
      <BottomNav />
      <ToastContainer />
    </div>
  );
}
