import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../hooks/useTheme.js';
import Navbar from '../components/layout/Navbar.jsx';
import BottomNav from '../components/layout/BottomNav.jsx';
import ChatBubble from '../components/chat/ChatBubble.jsx';
import ChatInput from '../components/chat/ChatInput.jsx';
import TypingIndicator from '../components/chat/TypingIndicator.jsx';
import ArchetypeBar from '../components/quiz/ArchetypeBar.jsx';
import VoiceOrb from '../components/quiz/VoiceOrb.jsx';
import AvatarCall from '../components/quiz/AvatarCall.jsx';
import DreamLifeInput from '../components/quiz/DreamLifeInput.jsx';
import FieldCard from '../components/quiz/FieldCard.jsx';
import Loader from '../components/ui/Loader.jsx';
import useQuizStore from '../store/useQuizStore.js';
import { useVoiceInput } from '../hooks/useVoiceInput.js';
import { streamArchetypeConversation, generateCareerMatches } from '../utils/claudeApi.js';
import { extractScoresFromResponse, mergeScores, getArchetypeName, getArchetypeDescription, isReadyToAdvance } from '../utils/archetypeEngine.js';
import { buildArchetypeSystemPrompt } from '../utils/promptBuilder.js';
import { FIELDS } from '../data/fieldData.js';

const OPENING_MESSAGE = {
  youth: "Hey! I'm NOVA, your career psychologist. No corporate buzzwords, no boring tests — just a real conversation. Let's figure out what makes you tick. Tell me: what kind of work makes you lose track of time?",
  pro: "Good to meet you. I'm Dr. Vance, and I'm going to ask you some questions that go deeper than the typical career assessment. There are no right or wrong answers — I'm looking for patterns. Let's begin: describe a piece of work you're genuinely proud of.",
};

function Phase1({ t, mode }) {
  const { messages, archetypeScores, addMessage, updateArchetypeScores, setPhase, setArchetypeName } = useQuizStore();
  const [streaming, setStreaming] = useState(false);
  const [streamingText, setStreamingText] = useState('');
  const [avatarSpeaking, setAvatarSpeaking] = useState(false);
  const scrollRef = useRef(null);
  const sendMessageRef = useRef(null);

  const { isListening, startListening, stopListening, isSupported } = useVoiceInput({
    onFinal: (spoken) => {
      if (sendMessageRef.current) sendMessageRef.current(spoken);
    },
  });
  const systemPrompt = buildArchetypeSystemPrompt(t.theme);

  const initialized = useRef(false);

  useEffect(() => {
    if (!initialized.current && useQuizStore.getState().messages.length === 0) {
      initialized.current = true;
      addMessage('assistant', OPENING_MESSAGE[t.theme]);
    }
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, streamingText]);

  const sendMessage = useCallback(async (userText) => {
    stopListening();
    if (streaming) return;
    addMessage('user', userText);
    setStreaming(true);
    setStreamingText('');
    setAvatarSpeaking(true);

    const apiMessages = [
      ...messages.map((m) => ({ role: m.role, content: m.content })),
      { role: 'user', content: userText },
    ];

    let fullText = '';
    for await (const chunk of streamArchetypeConversation(
      apiMessages,
      (scores) => updateArchetypeScores(mergeScores(useQuizStore.getState().archetypeScores, scores)),
      systemPrompt
    )) {
      fullText += chunk;
      setStreamingText(fullText);
    }

    addMessage('assistant', fullText);
    setStreamingText('');
    setStreaming(false);
    setAvatarSpeaking(false);

    const scores = extractScoresFromResponse(fullText);
    if (scores) {
      const merged = mergeScores(useQuizStore.getState().archetypeScores, scores);
      updateArchetypeScores(merged);
      if (isReadyToAdvance(fullText) || scores.confidence >= 0.85) {
        const archName = getArchetypeName(merged);
        setArchetypeName(archName);
        setTimeout(() => setPhase(2), 1200);
      }
    }
  }, [messages, streaming, addMessage, updateArchetypeScores, setPhase, setArchetypeName, systemPrompt, stopListening]);

  useEffect(() => {
    sendMessageRef.current = sendMessage;
  }, [sendMessage]);

  const allMessages = [...messages];
  if (streamingText) allMessages.push({ id: 'streaming', role: 'assistant', content: streamingText });

  return (
    <div className="flex flex-col md:flex-row gap-6 w-full h-full">
      <div className="md:w-64 flex-shrink-0">
        {mode === 'avatar' && (
          <div className="mb-4">
            <AvatarCall isSpeaking={avatarSpeaking} label={t.isYouth ? 'NOVA' : 'Dr. Vance'} />
          </div>
        )}
        <div className={t.isYouth ? 'bg-white comic-border hard-shadow p-4' : 'pro-card p-4'}>
          <div className={t.isYouth ? 'font-label-bold uppercase text-youth-teal mb-3' : 'text-[10px] font-[600] font-open-sans uppercase tracking-[0.1em] text-[#8A8A8A] mb-3'}>
            Profile Analysis
          </div>
          {Object.entries(archetypeScores).map(([dim, val]) => (
            <ArchetypeBar key={dim} dimension={dim} value={val} />
          ))}
        </div>
      </div>

      <div className="flex-1 flex flex-col min-w-0">
        {mode === 'voice' && (
          <div className="flex justify-center mb-4">
            <VoiceOrb
              isListening={isListening}
              disabled={streaming || !isSupported}
              onClick={() => isListening ? stopListening() : startListening()}
            />
          </div>
        )}
        <div
          ref={scrollRef}
          className={`flex-1 overflow-y-auto p-4 min-h-[300px] ${t.isYouth ? 'bg-youth-surf-var' : 'bg-[#F8F8F8]'}`}
          style={{ maxHeight: 400 }}
        >
          {allMessages.map((msg, i) => (
            <ChatBubble
              key={msg.id || i}
              role={msg.role}
              content={msg.content}
              isStreaming={msg.id === 'streaming'}
            />
          ))}
          {streaming && !streamingText && <TypingIndicator />}
        </div>
        <ChatInput onSend={sendMessage} disabled={streaming} />
      </div>
    </div>
  );
}

function Phase2({ t }) {
  const { dreamLife, dreamDay, setDreamLife, setDreamDay, setPhase } = useQuizStore();
  const [subPhase, setSubPhase] = useState(1);
  const [localDL, setLocalDL] = useState(dreamLife);
  const [localDD, setLocalDD] = useState(dreamDay);

  const confirmDreamLife = () => {
    setDreamLife(localDL);
    setSubPhase(2);
  };
  const confirmDreamDay = () => {
    setDreamDay(localDD);
    setPhase(3);
  };

  return (
    <div className="max-w-2xl mx-auto w-full">
      <div className={`${t.isYouth ? 'font-label-bold uppercase text-youth-shadow' : 'text-[11px] font-[600] font-open-sans uppercase tracking-[0.08em] text-[#8A8A8A]'} mb-2`}>
        Phase 02 / Vision
      </div>
      <div className={`${t.isYouth ? 'font-headline-lg uppercase text-youth-ink' : 'text-[28px] font-[700] font-inter text-[#0A0A0A]'} mb-6`}>
        Dream Life & Dream Day.
      </div>

      {subPhase === 1 ? (
        <DreamLifeInput
          question="Describe your ideal career environment if money and geography were no longer constraints."
          placeholder="Imagine your daily surroundings, the complexity of your work, and the scale of your impact..."
          value={localDL}
          onChange={setLocalDL}
          onConfirm={confirmDreamLife}
          stepLabel="Question 1 of 2"
        />
      ) : (
        <DreamLifeInput
          question="Walk through your 'Dream Day' from the moment you wake up. What are the specific sensory details?"
          placeholder="What is the first thing you see? What does your workspace feel like? How does your day end?"
          value={localDD}
          onChange={setLocalDD}
          onConfirm={confirmDreamDay}
          stepLabel="Question 2 of 2"
        />
      )}

      {t.isYouth ? (
        <div className="mt-6 bg-white comic-border hard-shadow-sm p-4">
          <div className="font-label-bold uppercase text-youth-teal mb-1">Aesthetic Calibration</div>
          <p className="font-body-sm text-youth-shadow">Your responses are being used to generate a unique career roadmap visualisation.</p>
        </div>
      ) : (
        <div className="mt-6 pro-card p-4">
          <div className="text-[10px] font-[600] font-open-sans uppercase tracking-[0.1em] text-[#8A8A8A] mb-1">Aesthetic Calibration</div>
          <p className="text-[13px] font-open-sans text-[#4A4A4A]">Your responses are being used to generate a unique career roadmap visualisation.</p>
        </div>
      )}
    </div>
  );
}

function Phase3({ t }) {
  const { selectedField, setField, setPhase } = useQuizStore();

  return (
    <div className="max-w-5xl mx-auto w-full">
      <div className="grid md:grid-cols-2 gap-8 items-start">
        <div>
          <div className={`${t.isYouth ? 'font-headline-lg uppercase text-youth-ink' : 'text-[28px] font-[700] font-inter text-[#0A0A0A]'} mb-2`}>
            Choose Your Domain
          </div>
          <div className={`${t.isYouth ? 'bg-youth-ink text-white font-label-bold uppercase px-3 py-1 inline-block comic-border mb-4' : 'pro-tag mb-4'}`}>
            Phase 01: Initial Field Alignment
          </div>
          <p className={`${t.isYouth ? 'font-body-md text-youth-shadow' : 'text-[15px] font-open-sans text-[#4A4A4A]'} mb-6`}>
            Select the field that resonates most with your digital survival instincts. Your choice dictates the trajectory of your professional evolution.
          </p>

          <div className="grid grid-cols-2 gap-4 mb-6">
            {FIELDS.map((field) => (
              <FieldCard
                key={field.id}
                field={field}
                selected={selectedField === field.id}
                onSelect={setField}
              />
            ))}
          </div>

          <div className={`${t.isYouth ? 'bg-white comic-border hard-shadow p-4 flex items-center gap-4' : 'pro-card p-4 flex items-center gap-4'}`}>
            <div className={`${t.isYouth ? 'w-12 h-12 bg-youth-sand comic-border flex items-center justify-center' : 'w-10 h-10 bg-[#F0F0F0] flex items-center justify-center'}`}>
              <img src="/images/question.png" alt="Quiz" className="w-full h-full object-cover" />
            </div>
            <div className="flex-1">
              <div className={t.isYouth ? 'font-headline-sm uppercase text-youth-ink' : 'text-[14px] font-[700] font-inter text-[#0A0A0A]'}>
                Quiz Progression
              </div>
              <div className={t.isYouth ? 'font-body-sm text-youth-shadow' : 'text-[12px] font-open-sans text-[#8A8A8A]'}>
                Identifying core affinity before deep-dive simulation.
              </div>
            </div>
            <button
              onClick={() => selectedField && setPhase(4)}
              disabled={!selectedField}
              className={`${t.btnPrimary} ${!selectedField ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              Confirm & Proceed
            </button>
          </div>
        </div>

        <div className={`hidden md:block ${t.isYouth ? 'comic-border hard-shadow' : 'border border-[#E0E0E0]'} overflow-hidden`}>
          <img src="/images/quantumchip.png" alt="Quantum Core" className="w-full h-auto object-cover block" />
        </div>
      </div>
    </div>
  );
}

const ARCHETYPE_TRAITS = {
  'The Autonomous Creator': ['CREATIVE', 'INDEPENDENT', 'VISIONARY'],
  'The Aligned Servant': ['EMPATHETIC', 'PURPOSE-DRIVEN', 'MISSION-LED'],
  'The Strategic Builder': ['ANALYTICAL', 'DECISIVE', 'RESILIENT'],
  'The Stable Guardian': ['RELIABLE', 'PRECISE', 'METHODICAL'],
  'The Dynamic Catalyst': ['ADAPTABLE', 'ENERGETIC', 'INNOVATIVE'],
  'The Principled Expert': ['ETHICAL', 'DISCIPLINED', 'TRUSTED'],
  'The Entrepreneurial Risk-Taker': ['BOLD', 'AMBITIOUS', 'STRATEGIC'],
  'The Collaborative Connector': ['EMPATHETIC', 'NETWORKED', 'CULTURAL'],
};

const ARCHETYPE_QUOTES = {
  'The Autonomous Creator': '"Ownership is not a title — it\'s the only mode I know."',
  'The Aligned Servant': '"Purpose is the only performance metric that matters."',
  'The Strategic Builder': '"Precision is the only luxury in career building."',
  'The Stable Guardian': '"Mastery compounds. Shortcuts don\'t."',
  'The Dynamic Catalyst': '"Static is the only failure state."',
  'The Principled Expert': '"Trust is earned through consistency, not credentials."',
  'The Entrepreneurial Risk-Taker': '"The ceiling is a myth. Risk is just a tax on ambition."',
  'The Collaborative Connector': '"Every network is a multiplier of what you bring to it."',
};

const CAREER_IMAGES = ['/images/datacenter.png', '/images/quantumchip.png', '/images/systemcontrol.png'];

const SKILL_LABELS = {
  youth: {
    autonomy: 'Creative Independence',
    alignment: 'Purpose Alignment',
    pay: 'Value Strategy',
    stability: 'Deep Focus',
    variety: 'Adaptive Thinking',
  },
  pro: {
    autonomy: 'Autonomous Execution',
    alignment: 'Mission Alignment',
    pay: 'Value Capture',
    stability: 'Systematic Precision',
    variety: 'Dynamic Adaptation',
  },
};

function Phase4({ t }) {
  const { archetypeScores, archetypeConfidence, selectedField, dreamLife, dreamDay, archetypeName, careerMatches, messages, setCareerMatches } = useQuizStore();
  const [loading, setLoading] = useState(!careerMatches);
  const navigate = useNavigate();

  useEffect(() => {
    if (!careerMatches) {
      generateCareerMatches(archetypeScores, selectedField, dreamLife, dreamDay)
        .then((data) => {
          setCareerMatches(data);
          setLoading(false);
        });
    }
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Loader size="lg" />
        <div className={`mt-6 ${t.isYouth ? 'font-headline-md uppercase text-youth-ink' : 'text-[18px] font-[700] font-inter text-[#0A0A0A]'}`}>
          {t.isYouth ? 'MAPPING YOUR ARCHETYPE...' : 'Mapping your archetype...'}
        </div>
      </div>
    );
  }

  if (!careerMatches) return null;

  const displayName = careerMatches.archetypeName || archetypeName || 'The Strategic Builder';
  const shortName = displayName.replace(/^The /, '');
  const description = careerMatches.archetypeDescription || '';
  const traits = ARCHETYPE_TRAITS[displayName] || ['ANALYTICAL', 'DECISIVE', 'RESILIENT'];
  const quote = ARCHETYPE_QUOTES[displayName] || ARCHETYPE_QUOTES['The Strategic Builder'];
  const year = new Date().getFullYear();
  const exchangeCount = Math.floor(messages.length / 2);
  const confidencePct = Math.round((archetypeConfidence || 0.82) * 100);
  const skillMap = t.isYouth ? SKILL_LABELS.youth : SKILL_LABELS.pro;
  const skills = Object.entries(archetypeScores)
    .map(([key, val]) => ({ label: skillMap[key], value: val || Math.floor(Math.random() * 30) + 60 }))
    .sort((a, b) => b.value - a.value);

  const SKILL_COLORS_YOUTH = ['#6B4FFF', '#4AAEE8', '#FFD166', '#EF476F', '#06D6A0'];

  if (t.isYouth) {
    return (
      <div className="max-w-3xl mx-auto w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-block bg-[#6B4FFF] comic-border hard-shadow p-5 mb-4 -rotate-1">
            <h1 className="font-headline-xl uppercase text-white leading-none">YOUR CAREER<br />WRAPPED</h1>
          </div>
          <p className="font-label-bold uppercase text-youth-shadow tracking-widest">
            {shortName} — {year} EDITION
          </p>
        </div>

        {/* Archetype Reveal */}
        <div className="grid md:grid-cols-[5fr_8fr] comic-border hard-shadow overflow-hidden mb-6">
          <div className="relative min-h-[220px] bg-[#0A0A0A]">
            <img
              src="/images/user.png"
              alt="Archetype"
              className="w-full h-full object-cover object-top absolute inset-0 opacity-70"
              style={{ filter: 'grayscale(100%)' }}
            />
            <div className="absolute bottom-3 left-3">
              <span className="font-label-bold uppercase text-white text-[9px] bg-black/60 px-2 py-1">VERIFIED ARCHETYPE</span>
            </div>
          </div>
          <div className="bg-[#EDE8FF] p-6">
            <div className="font-label-bold uppercase text-[#6B4FFF] text-[10px] mb-2 tracking-widest">ARCHETYPE REVEALED:</div>
            <h2 className="font-headline-xl uppercase text-youth-ink leading-none mb-3">{shortName}</h2>
            <p className="font-body-sm text-youth-shadow mb-5 leading-relaxed">{description}</p>
            <div className="flex flex-wrap gap-2">
              {traits.map((trait) => (
                <span key={trait} className="border border-youth-shadow/40 px-3 py-1 font-label-bold uppercase text-[9px] text-youth-shadow tracking-widest">
                  {trait}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Skills + Stats */}
        <div className="grid md:grid-cols-[3fr_2fr] gap-4 mb-6">
          <div className="bg-[#0A0A0A] comic-border hard-shadow p-6">
            <div className="font-label-bold uppercase text-white mb-4 tracking-widest text-[11px]">MY TOP SKILLS</div>
            {skills.map((skill, i) => (
              <div key={skill.label} className="mb-4">
                <div className="flex justify-between items-center mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="font-label-bold uppercase text-white text-[10px]">{i + 1}</span>
                    <span className="font-label-bold uppercase text-white text-[11px]">{skill.label}</span>
                  </div>
                </div>
                <div className="h-1.5 bg-[#1A1A1A] w-full overflow-hidden">
                  <div
                    className="h-full transition-all duration-700"
                    style={{ width: `${skill.value}%`, backgroundColor: SKILL_COLORS_YOUTH[i] }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <div className="bg-youth-sand comic-border hard-shadow p-5 flex-1">
              <div className="font-label-bold uppercase text-youth-shadow text-[10px] mb-2 tracking-widest">EXCHANGES ANALYZED</div>
              <div className="font-headline-lg text-youth-ink leading-none mb-1">{exchangeCount}</div>
              <div className="font-body-sm text-youth-shadow text-[11px]">THAT'S DEEP CAREER INTELLIGENCE.</div>
            </div>
            <div className="bg-youth-pink comic-border hard-shadow p-5 flex-1">
              <div className="font-label-bold uppercase text-white text-[10px] mb-2 tracking-widest">ARCHETYPE CONFIDENCE</div>
              <div className="font-headline-lg text-white leading-none mb-1">{confidencePct}%</div>
              <div className="font-body-sm text-white opacity-80 text-[11px]">TOP 2% OF FUTUREVISION EXPLORERS.</div>
            </div>
          </div>
        </div>

        {/* Industry Alignments */}
        <div className="border-t-2 border-youth-shadow/20 pt-6 mb-6">
          <h2 className="font-headline-md uppercase text-youth-ink mb-5 text-center">TOP INDUSTRY ALIGNMENTS</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {careerMatches.topCareers.map((career, i) => (
              <div key={i} className="comic-border hard-shadow overflow-hidden">
                <div className="relative h-36 bg-[#0A0A0A]">
                  <img
                    src={CAREER_IMAGES[i % CAREER_IMAGES.length]}
                    alt={career.title}
                    className="w-full h-full object-cover opacity-60"
                    style={{ filter: 'grayscale(100%)' }}
                  />
                  <div className="absolute top-2 right-2 bg-youth-teal px-2 py-0.5">
                    <span className="font-label-bold uppercase text-white text-[10px]">{career.matchScore}% MATCH</span>
                  </div>
                </div>
                <div className="p-4 bg-white">
                  <h3 className="font-headline-sm uppercase text-youth-ink mb-1">{career.title}</h3>
                  <p className="font-body-sm text-youth-shadow text-[11px] mb-3">{career.whyItFits}</p>
                  <Link to="/roadmap" className="bg-youth-ink text-white font-label-bold uppercase px-4 py-2 text-[10px] comic-border block text-center hard-shadow-hover">
                    VIEW PATH
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTAs */}
        <div className="flex gap-4 flex-wrap justify-center pb-4">
          <Link to="/simulator" className="bg-youth-pink text-white font-label-bold uppercase px-8 py-3 comic-border hard-shadow-hover">
            LAUNCH SIMULATOR
          </Link>
          <Link to="/roadmap" className="bg-white text-youth-ink font-label-bold uppercase px-8 py-3 comic-border hard-shadow-hover border-2 border-youth-ink">
            FULL ROADMAP
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto w-full">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-[64px] font-[800] font-inter text-[#0A0A0A] leading-[64px] tracking-[-0.03em] uppercase mb-3">
          YOUR CAREER<br />WRAPPED
        </h1>
        <div className="w-16 h-[3px] bg-[#0A0A0A] mb-4" />
        <p className="text-[11px] font-[600] font-open-sans uppercase tracking-[0.15em] text-[#8A8A8A]">
          ANNUAL PROFESSIONAL TRAJECTORY REPORT // {year}
        </p>
      </div>

      {/* Dark Reveal Card */}
      <div className="bg-[#0A0A0A] p-8 mb-6 grid md:grid-cols-[3fr_2fr] gap-8 items-center">
        <div>
          <div className="text-[10px] font-[600] font-open-sans uppercase tracking-[0.2em] text-[#8A8A8A] mb-3">THE REVEAL</div>
          <h2 className="text-[40px] font-[800] font-inter text-white uppercase leading-tight mb-4">{shortName}</h2>
          <p className="text-[14px] font-open-sans text-[#8A8A8A] leading-[24px]">{description}</p>
        </div>
        <div className="bg-[#1A1A1A] flex items-center justify-center p-8 min-h-[180px]">
          <img src="/images/QuizIcon.svg" alt="Archetype" className="w-20 h-20 opacity-40" />
        </div>
      </div>

      {/* Stats + Skills */}
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <div className="border border-[#E0E0E0] p-6">
          <div className="text-[10px] font-[600] font-open-sans uppercase tracking-[0.15em] text-[#8A8A8A] mb-6">SIMULATION STATS</div>
          {[
            { label: 'EXCHANGES ANALYZED', value: exchangeCount },
            { label: 'ARCHETYPE CONFIDENCE', value: `${confidencePct}%` },
            { label: 'DATA POINTS SCORED', value: exchangeCount * 14 },
            { label: 'FIELD SELECTED', value: (selectedField || 'STEM').toUpperCase() },
          ].map(({ label, value }) => (
            <div key={label} className="flex justify-between items-baseline py-3 border-b border-[#F0F0F0] last:border-0">
              <span className="text-[11px] font-[400] font-open-sans text-[#8A8A8A] uppercase tracking-[0.05em]">{label}</span>
              <span className="text-[22px] font-[800] font-inter text-[#0A0A0A]">{value}</span>
            </div>
          ))}
        </div>

        <div className="border border-[#E0E0E0] p-6">
          <div className="text-[10px] font-[600] font-open-sans uppercase tracking-[0.15em] text-[#8A8A8A] mb-6">TOP SKILLS</div>
          {skills.map((skill) => (
            <div key={skill.label} className="mb-4">
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-[11px] font-[600] font-open-sans uppercase tracking-[0.05em] text-[#0A0A0A]">{skill.label}</span>
                <span className="text-[11px] font-[600] font-open-sans text-[#8A8A8A]">{skill.value}%</span>
              </div>
              <div className="h-[3px] bg-[#F0F0F0] w-full overflow-hidden">
                <div className="h-full bg-[#0A0A0A] transition-all duration-700" style={{ width: `${skill.value}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Priority Career Matches */}
      <div className="mb-8">
        <div className="text-[10px] font-[600] font-open-sans uppercase tracking-[0.15em] text-[#0A0A0A] mb-5">PRIORITY CAREER MATCHES</div>
        <div className="grid md:grid-cols-3 gap-px bg-[#E0E0E0]">
          {careerMatches.topCareers.map((career, i) => (
            <div key={i} className="bg-white p-6">
              <div className="text-[10px] font-[400] font-open-sans text-[#8A8A8A] mb-1">MATCH: {career.matchScore}%</div>
              <h3 className="text-[16px] font-[700] font-inter text-[#0A0A0A] uppercase mb-2 leading-tight">{career.title}</h3>
              <div className="text-[10px] font-[600] font-open-sans uppercase tracking-[0.05em] text-[#8A8A8A] mb-4">{career.salaryRange}</div>
              <Link to="/roadmap" className="flex items-center gap-1 text-[11px] font-[600] font-open-sans uppercase tracking-[0.05em] text-[#0A0A0A] hover:text-[#8A8A8A] transition-colors">
                VIEW PATH <span>→</span>
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Quote */}
      <div className="py-10 border-t border-b border-[#E0E0E0] mb-8 text-center">
        <blockquote className="text-[26px] font-[800] font-inter text-[#0A0A0A] italic leading-tight uppercase">
          {quote}
        </blockquote>
      </div>

      {/* CTAs */}
      <div className="flex justify-center gap-4 flex-wrap pb-4">
        <Link to="/simulator" className="pro-btn-secondary py-3 px-8 text-[12px]">LAUNCH SIMULATOR</Link>
        <Link to="/roadmap" className="pro-btn-primary py-3 px-8 text-[12px]">VIEW FULL ROADMAP</Link>
      </div>
    </div>
  );
}

export default function QuizPage() {
  const t = useTheme();
  const { phase, mode } = useQuizStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!mode) navigate('/quiz');
  }, [mode, navigate]);

  const PHASE_LABELS = ['Work Archetype', 'Dream Life', 'Field Selection', 'Career Match'];

  return (
    <div className={`${t.pageBg} min-h-screen pb-24 md:pb-0`}>
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 md:px-6 py-8">
        <div className="flex items-center gap-3 mb-6 overflow-x-auto">
          {PHASE_LABELS.map((label, i) => {
            const num = i + 1;
            const active = phase === num;
            const done = phase > num;
            return (
              <div key={num} className="flex items-center gap-2 flex-shrink-0">
                <div
                  className={`
                    w-6 h-6 flex items-center justify-center text-[11px] font-[700]
                    ${t.isYouth
                      ? `comic-border ${active ? 'bg-youth-teal text-white' : done ? 'bg-youth-green text-youth-ink' : 'bg-white text-youth-shadow'}`
                      : `border ${active ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]' : done ? 'bg-[#F0F0F0] border-[#E0E0E0] text-[#8A8A8A]' : 'bg-white border-[#E0E0E0] text-[#8A8A8A]'}`
                    }
                  `}
                >
                  {done ? '✓' : num}
                </div>
                <span className={`text-[11px] font-[600] ${t.isYouth ? 'font-label-bold uppercase text-youth-shadow' : 'font-open-sans text-[#8A8A8A] uppercase tracking-[0.05em]'} hidden sm:block`}>
                  {label}
                </span>
                {i < 3 && <div className={`w-8 h-px ${t.isYouth ? 'bg-youth-shadow opacity-30' : 'bg-[#E0E0E0]'}`} />}
              </div>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={phase}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
          >
            {phase === 1 && <Phase1 t={t} mode={mode} />}
            {phase === 2 && <Phase2 t={t} />}
            {phase === 3 && <Phase3 t={t} />}
            {phase === 4 && <Phase4 t={t} />}
          </motion.div>
        </AnimatePresence>
      </div>
      <BottomNav />
    </div>
  );
}
