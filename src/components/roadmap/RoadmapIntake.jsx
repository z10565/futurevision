import React, { useState } from 'react';
import { useTheme } from '../../hooks/useTheme.js';

export default function RoadmapIntake({ onSubmit, isLoading }) {
  const t = useTheme();
  const [career, setCareer] = useState('');
  const [fromLocation, setFromLocation] = useState('');
  const [toLocation, setToLocation] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!career.trim() || !fromLocation.trim() || !toLocation.trim()) return;
    onSubmit({ career: career.trim(), fromLocation: fromLocation.trim(), toLocation: toLocation.trim() });
  };

  if (t.isYouth) {
    return (
      <div className="bg-youth-sand comic-border hard-shadow p-8 max-w-xl mx-auto">
        <div className="font-headline-lg uppercase text-youth-ink mb-2">Build Your Roadmap</div>
        <p className="font-body-md text-youth-shadow mb-6">
          Tell us where you want to go. We'll map the exact path to get you there.
        </p>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="font-label-bold uppercase text-youth-ink block mb-1">Target Career</label>
            <input
              type="text"
              value={career}
              onChange={(e) => setCareer(e.target.value)}
              placeholder="e.g. Machine Learning Engineer"
              className="bg-white comic-border outline-none p-4 font-body-md w-full text-youth-ink focus:border-youth-teal"
            />
          </div>
          <div>
            <label className="font-label-bold uppercase text-youth-ink block mb-1">Current Location</label>
            <input
              type="text"
              value={fromLocation}
              onChange={(e) => setFromLocation(e.target.value)}
              placeholder="e.g. Lagos, Nigeria"
              className="bg-white comic-border outline-none p-4 font-body-md w-full text-youth-ink focus:border-youth-teal"
            />
          </div>
          <div>
            <label className="font-label-bold uppercase text-youth-ink block mb-1">Target Location</label>
            <input
              type="text"
              value={toLocation}
              onChange={(e) => setToLocation(e.target.value)}
              placeholder="e.g. San Francisco, USA"
              className="bg-white comic-border outline-none p-4 font-body-md w-full text-youth-ink focus:border-youth-teal"
            />
          </div>
          <button
            type="submit"
            disabled={isLoading || !career.trim() || !fromLocation.trim() || !toLocation.trim()}
            className={`${t.btnPrimary} w-full justify-center mt-2 ${isLoading ? 'opacity-70 cursor-wait' : ''}`}
          >
            {isLoading ? 'Building Roadmap...' : 'Generate My Roadmap'}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto">
      <h2 className="text-[28px] font-[700] font-inter text-[#0A0A0A] mb-2">Build Your Roadmap</h2>
      <p className="text-[16px] font-open-sans text-[#4A4A4A] mb-8 leading-[26px]">
        Tell us where you want to go. We'll map the exact path to get you there.
      </p>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div>
          <label className="text-[12px] font-[600] font-open-sans uppercase tracking-[0.05em] text-[#4A4A4A] block mb-1.5">
            Target Career
          </label>
          <input
            type="text"
            value={career}
            onChange={(e) => setCareer(e.target.value)}
            placeholder="e.g. Machine Learning Engineer"
            className="pro-input p-4 text-[16px] text-[#0A0A0A]"
          />
        </div>
        <div>
          <label className="text-[12px] font-[600] font-open-sans uppercase tracking-[0.05em] text-[#4A4A4A] block mb-1.5">
            Current Location
          </label>
          <input
            type="text"
            value={fromLocation}
            onChange={(e) => setFromLocation(e.target.value)}
            placeholder="e.g. Lagos, Nigeria"
            className="pro-input p-4 text-[16px] text-[#0A0A0A]"
          />
        </div>
        <div>
          <label className="text-[12px] font-[600] font-open-sans uppercase tracking-[0.05em] text-[#4A4A4A] block mb-1.5">
            Target Location
          </label>
          <input
            type="text"
            value={toLocation}
            onChange={(e) => setToLocation(e.target.value)}
            placeholder="e.g. San Francisco, USA"
            className="pro-input p-4 text-[16px] text-[#0A0A0A]"
          />
        </div>
        <button
          type="submit"
          disabled={isLoading || !career.trim() || !fromLocation.trim() || !toLocation.trim()}
          className={`pro-btn-primary py-4 px-8 text-sm w-full mt-2 ${isLoading ? 'opacity-70 cursor-wait' : ''}`}
        >
          {isLoading ? 'Building Roadmap...' : 'Generate My Roadmap'}
        </button>
      </form>
    </div>
  );
}
