import React, { useEffect, useState, useCallback, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeContext } from '../themes/ThemeContext.jsx';
import { useTheme } from '../hooks/useTheme.js';
import Navbar from '../components/layout/Navbar.jsx';
import SimulatorCanvas from '../components/simulation/SimulatorCanvas.jsx';
import NpcPanel from '../components/simulation/NpcPanel.jsx';
import ChoicePanel from '../components/simulation/ChoicePanel.jsx';
import XPBars from '../components/simulation/XPBars.jsx';
import DebriefScreen from '../components/simulation/DebriefScreen.jsx';
import Loader from '../components/ui/Loader.jsx';
import useSimulatorStore from '../store/useSimulatorStore.js';
import useQuizStore from '../store/useQuizStore.js';
import { generateSimulationDay, generateProfessionVariant, generateDebrief } from '../utils/claudeApi.js';
import { PROFESSION_OBJECTS } from '../data/professionObjects.js';

export default function SimulatorPage() {
  const t = useTheme();
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();
  const {
    professionId, professionVariant, currentDay, xp,
    decisionsMap, scenarioHistory, simulationStatus, debrief,
    initSimulation, setCurrentScenario, advanceDay, recordDecision,
    updateXP, setHighlight, completeSimulation, setStatus, reset,
  } = useSimulatorStore();

  const { archetypeScores, dreamLife, dreamDay } = useQuizStore();

  const [scenario, setScenario] = useState(null);
  const [loadingScenario, setLoadingScenario] = useState(false);
  const [choiceDisabled, setChoiceDisabled] = useState(false);
  const [consequence, setConsequence] = useState('');
  const [consequenceType, setConsequenceType] = useState('neutral'); // 'positive' | 'negative' | 'neutral'
  const [highlightId, setHighlightId] = useState(null);

  useEffect(() => {
    if (!professionId) {
      navigate('/simulator');
      return;
    }
    if (simulationStatus === 'active' && !scenario) {
      loadVariantAndScenario();
    }
  }, []);

  const loadVariantAndScenario = async () => {
    setLoadingScenario(true);
    setStatus('generating');

    let variant = professionVariant;
    if (!variant && professionId) {
      variant = await generateProfessionVariant(professionId, archetypeScores, dreamLife, dreamDay);
      useSimulatorStore.setState({ professionVariant: variant });
    }

    const newScenario = await generateSimulationDay(professionId, variant, currentDay, decisionsMap, xp);
    setScenario(newScenario);
    setCurrentScenario(newScenario);
    setChoiceDisabled(false);
    setConsequence('');
    if (newScenario.objectHighlight) {
      setHighlightId(newScenario.objectHighlight);
      setHighlight(newScenario.objectHighlight);
    }
    setStatus('active');
    setLoadingScenario(false);
  };

  const handleChoice = useCallback(async (index, choice) => {
    if (choiceDisabled) return;
    setChoiceDisabled(true);

    recordDecision(currentDay, index, choice);

    const isNegative = choice.outcome === 'negative';
    if (isNegative && choice.xpLoss) {
      // Apply XP loss as negative gains
      updateXP(Object.fromEntries(Object.entries(choice.xpLoss).map(([k, v]) => [k, -Math.abs(v)])));
    } else {
      if (choice.xpGain) updateXP(choice.xpGain);
      if (scenario?.xpGained) updateXP(scenario.xpGained);
    }

    setConsequenceType(isNegative ? 'negative' : choice.outcome === 'positive' ? 'positive' : 'neutral');
    setConsequence(isNegative ? (scenario?.negativeConsequence || 'That didn\'t go as expected.') : (scenario?.consequence || ''));

    await new Promise((r) => setTimeout(r, 1800));

    if (scenario?.isComplete || currentDay >= 3) {
      setStatus('generating');
      const deb = await generateDebrief(
        professionId,
        { ...decisionsMap, [currentDay]: { choiceIndex: index, label: choice.label } },
        useSimulatorStore.getState().xp,
        scenarioHistory
      );
      completeSimulation(deb);
    } else {
      advanceDay();
      setScenario(null);
      setConsequence('');
      setConsequenceType('neutral');
      setLoadingScenario(true);
      setStatus('generating');
      const next = await generateSimulationDay(
        professionId, professionVariant, currentDay + 1,
        { ...decisionsMap, [currentDay]: { choiceIndex: index } },
        useSimulatorStore.getState().xp
      );
      setScenario(next);
      setCurrentScenario(next);
      setChoiceDisabled(false);
      if (next.objectHighlight) {
        setHighlightId(next.objectHighlight);
        setHighlight(next.objectHighlight);
      }
      setStatus('active');
      setLoadingScenario(false);
    }
  }, [choiceDisabled, currentDay, scenario, professionId, professionVariant, decisionsMap, xp, scenarioHistory]);

  const handleObjectClick = useCallback((obj) => {
    if (obj.task) {
      setConsequence(`Active task: ${obj.task}`);
    }
  }, []);

  const handleRetry = () => {
    reset();
    navigate('/simulator');
  };

  const professionData = PROFESSION_OBJECTS[professionId] || {};
  const professionLabel = professionVariant?.variantName || professionData.label || professionId;

  if (simulationStatus === 'completed' && debrief) {
    return (
      <div className={`${t.pageBg} min-h-screen`}>
        <Navbar />
        <div className="max-w-3xl mx-auto px-4 py-8">
          <DebriefScreen
            debrief={debrief}
            xp={xp}
            onRetry={handleRetry}
            professionLabel={professionLabel}
          />
        </div>
      </div>
    );
  }

  return (
    <div className={`${t.pageBg} min-h-screen flex flex-col`}>
      <Navbar />

      <div className={`${t.isYouth ? 'bg-youth-ink' : 'bg-white border-b border-[#E0E0E0]'} px-4 py-2 flex items-center gap-6 overflow-x-auto`}>
        {Object.entries(xp).map(([dim, val]) => (
          <div key={dim} className="flex-shrink-0 min-w-[120px]">
            <div className={`text-[10px] uppercase mb-1 ${t.isYouth ? 'font-label-bold text-white opacity-70' : 'font-[600] font-open-sans text-[#8A8A8A] tracking-[0.05em]'}`}>
              {dim}
            </div>
            <div className={`h-1.5 ${t.isYouth ? 'bg-[#503D3F]' : 'bg-[#E0E0E0]'}`}>
              <motion.div
                className={`h-full ${t.isYouth ? 'bg-youth-teal' : 'bg-[#0A0A0A]'}`}
                animate={{ width: `${val}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>
        ))}
        <div className={`flex-shrink-0 text-[11px] ${t.isYouth ? 'text-white opacity-60 font-label-bold uppercase' : 'text-[#8A8A8A] font-open-sans font-[600]'}`}>
          Day {currentDay} / 3
        </div>
      </div>

      <div className="flex flex-col lg:flex-row flex-1 overflow-hidden" style={{ minHeight: 0 }}>
        <div className="lg:w-[60%] w-full bg-[#2a2a2a] relative" style={{ minHeight: 320 }}>
          {professionId && (
            <SimulatorCanvas
              professionId={professionId}
              highlightedObjectId={highlightId}
              onObjectClick={handleObjectClick}
              className="w-full h-full"
            />
          )}
          {consequence && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`absolute bottom-4 left-4 right-4 p-3 ${
                t.isYouth
                  ? `comic-border hard-shadow font-body-sm ${consequenceType === 'negative' ? 'bg-youth-pink text-white' : consequenceType === 'positive' ? 'bg-youth-teal text-white' : 'bg-youth-sand text-youth-ink'}`
                  : `border text-[13px] font-open-sans ${consequenceType === 'negative' ? 'bg-red-50 border-red-300 text-red-800' : consequenceType === 'positive' ? 'bg-green-50 border-green-300 text-green-800' : 'bg-white border-[#E0E0E0] text-[#0A0A0A]'}`
              }`}
            >
              <span className="mr-2">{consequenceType === 'negative' ? '✗' : consequenceType === 'positive' ? '✓' : '→'}</span>
              {consequence}
            </motion.div>
          )}
        </div>

        <div className={`lg:w-[40%] w-full flex flex-col overflow-y-auto ${t.isYouth ? 'bg-youth-bg' : 'bg-white'}`}>
          {loadingScenario ? (
            <div className="flex-1 flex items-center justify-center p-8">
              <div className="flex flex-col items-center gap-4">
                <Loader size="md" />
                <div className={t.isYouth ? 'font-headline-sm uppercase text-youth-ink' : 'text-[14px] font-[700] font-inter text-[#0A0A0A]'}>
                  {t.isYouth ? 'GENERATING SCENARIO...' : 'Generating scenario...'}
                </div>
              </div>
            </div>
          ) : scenario ? (
            <div className="p-5 flex flex-col gap-5">
              <div className={`${t.isYouth ? 'bg-youth-ink text-white font-label-bold uppercase px-3 py-1.5 inline-block comic-border' : 'pro-tag'}`}>
                {t.isYouth ? `SIMULATION — DAY ${currentDay}` : `Day ${currentDay} — Simulation`}
              </div>

              <div>
                <div className={`${t.isYouth ? 'font-headline-md uppercase text-youth-ink mb-2' : 'text-[18px] font-[700] font-inter text-[#0A0A0A] mb-2'}`}>
                  {scenario.dayTitle}
                </div>
                <p className={`${t.isYouth ? 'font-body-sm text-youth-shadow' : 'text-[14px] font-open-sans text-[#4A4A4A] leading-[22px]'}`}>
                  {scenario.openingScene}
                </p>
              </div>

              <div className={`overflow-hidden ${t.isYouth ? 'comic-border hard-shadow' : 'border border-[#E0E0E0]'}`} style={{ height: 160 }}>
                <img src="/images/systemcontrol.png" alt="System Overwatch" className="w-full h-full object-cover" />
              </div>

              <NpcPanel
                npcName={professionData.npcs?.[0]?.name || 'Manager'}
                dialogue={scenario.npcOpener}
                emotion={scenario.npcEmotion}
              />

              <div>
                <div className={`${t.isYouth ? 'font-label-bold uppercase text-youth-teal mb-3' : 'text-[10px] font-[600] font-open-sans uppercase tracking-[0.1em] text-[#8A8A8A] mb-3'}`}>
                  Choose Your Response
                </div>
                <ChoicePanel
                  choices={scenario.choices || []}
                  onChoice={handleChoice}
                  disabled={choiceDisabled}
                />
              </div>

              <div className={`${t.isYouth ? 'border-t-2 border-youth-ink pt-4' : 'border-t border-[#E0E0E0] pt-4'}`}>
                <div className={`${t.isYouth ? 'font-label-bold uppercase text-youth-shadow mb-3 text-[10px]' : 'text-[10px] font-[600] font-open-sans uppercase tracking-[0.1em] text-[#8A8A8A] mb-3'}`}>
                  XP Tracker
                </div>
                <XPBars xp={xp} />
              </div>
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center p-8">
              <Loader size="md" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
