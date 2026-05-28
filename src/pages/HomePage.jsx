import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTheme } from '../hooks/useTheme.js';
import Navbar from '../components/layout/Navbar.jsx';
import BottomNav from '../components/layout/BottomNav.jsx';
import ToastContainer from '../components/ui/Toast.jsx';

const PATH_CARDS = [
  {
    id: 'quiz',
    to: '/quiz',
    title: 'The Skill Quiz',
    subtitle: 'Uncover your hidden talents with our non-traditional assessment engine.',
    cta: 'Launch Probe →',
    badge: 'NEW GEN',
    img: '/images/question.png',
  },
  {
    id: 'roadmap',
    to: '/roadmap',
    title: 'Career Roadmap',
    subtitle: 'A step-by-step tactical guide from where you are to where you belong.',
    cta: 'View Blueprint →',
    badge: 'STRATEGY',
    img: '/images/map.png',
  },
  {
    id: 'simulator',
    to: '/simulator',
    title: 'Simulator',
    subtitle: 'Live a week in your dream job through our advanced AI narrative engine.',
    cta: 'Enter Matrix →',
    badge: 'DEEP DIVE',
    img: '/images/computer.png',
  },
];

const STATS = [
  { value: '12,400+', label: 'CAREERS HACKED' },
  { value: 'FAST TRACK', label: 'Get hired 3x faster with AI insights.' },
  { value: 'INSTANT', label: 'Zero lag results for real-time pivots.' },
];

function YouthHome() {
  const t = useTheme();

  return (
    <div className="bg-youth-bg min-h-screen pb-20 md:pb-0">
      <Navbar />

      <section className="relative bg-youth-green overflow-hidden min-h-[60vh] flex items-center">
        <div className="halftone-bg absolute inset-0" />
        <div className="relative z-10 max-w-5xl mx-auto px-6 py-16 w-full">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <div className="bg-youth-ink text-white font-label-bold uppercase px-3 py-1 inline-block comic-border mb-4 -rotate-1">
                Next-Gen Career AI
              </div>
              <h1 className="font-headline-xl text-youth-ink mb-2 uppercase leading-none">
                BUILD THE<br />
                <span className="text-youth-teal">FUTURE</span><br />
                YOU WANT.
              </h1>
              <p className="font-body-lg text-youth-ink mb-6 max-w-md">
                Ditch the boring personality tests. Use our street-smart AI to simulate your career, build a roadmap, and hack the job market.
              </p>
              <div className="bg-white comic-border hard-shadow p-5 inline-block">
                <div className="font-headline-md uppercase text-youth-ink mb-3">READY TO PIVOT?</div>
                <Link to="/quiz" className={`${t.btnPrimary} block text-center`}>Find My Career</Link>
              </div>
            </div>
            <div className="relative">
              <div className="comic-border hard-shadow overflow-hidden" style={{ maxWidth: 480 }}>
                <img src="/images/user.png" alt="FutureVision AI" className="w-full h-auto object-cover block" />
              </div>
              <div className="absolute -top-4 -right-4 bg-youth-sand comic-border hard-shadow px-3 py-1 rotate-3">
                <span className="font-label-bold uppercase text-youth-ink text-[11px]">VERIFIED 100%</span>
              </div>
              <div className="absolute -bottom-4 left-6 bg-youth-pink comic-border hard-shadow px-4 py-2">
                <span className="font-label-bold uppercase text-white">SHIFT YOUR REALITY</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <div className="flex-1 h-px bg-youth-shadow opacity-20" />
            <h2 className="font-headline-md uppercase text-youth-ink">PICK YOUR PATH</h2>
            <div className="flex-1 h-px bg-youth-shadow opacity-20" />
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {PATH_CARDS.map((card, i) => {
              const bgClasses = ['bg-youth-sand', 'bg-youth-green', 'bg-youth-pink'];
              const textClasses = ['text-youth-ink', 'text-youth-ink', 'text-white'];
              return (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className={`${bgClasses[i]} comic-border hard-shadow p-6`}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-14 h-14 comic-border bg-white overflow-hidden flex items-center justify-center">
                      <img src={card.img} alt={card.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="bg-youth-ink text-white font-label-bold uppercase px-2 py-0.5 text-[10px]">
                      {card.badge}
                    </div>
                  </div>
                  <h3 className={`font-headline-md uppercase ${textClasses[i]} mb-2`}>{card.title}</h3>
                  <p className={`font-body-sm ${textClasses[i]} opacity-80 mb-4`}>{card.subtitle}</p>
                  <Link to={card.to} className={`font-label-bold uppercase ${textClasses[i]} hover:opacity-70 transition-opacity`}>
                    {card.cta}
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-8 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-4">
          <div className="bg-white comic-border hard-shadow p-6">
            <div className="font-headline-lg uppercase text-youth-ink mb-1">12,400+</div>
            <div className="font-label-bold uppercase text-youth-teal">Careers Hacked</div>
          </div>
          <div className="bg-youth-teal comic-border hard-shadow p-6">
            <div className="font-headline-sm uppercase text-white mb-1"> Fast Track</div>
            <div className="font-body-sm text-white opacity-80">Get hired 3x faster with AI insights.</div>
          </div>
          <div className="bg-white comic-border hard-shadow p-6">
            <div className="font-headline-sm uppercase text-youth-ink mb-1"> Instant</div>
            <div className="font-body-sm text-youth-shadow">Zero lag results for real-time pivots.</div>
          </div>
        </div>
      </section>

      <BottomNav />
      <ToastContainer />
    </div>
  );
}

function ProHome() {
  const t = useTheme();

  return (
    <div className="bg-white min-h-screen pb-20 md:pb-0">
      <Navbar />

      <section className="py-24 px-6 text-center max-w-4xl mx-auto">
        <div className="text-[12px] font-[600] font-open-sans uppercase tracking-[0.15em] text-[#8A8A8A] mb-6">
          The Next Phase of Your Career
        </div>
        <h1 className="text-[64px] font-[800] font-inter text-[#0A0A0A] leading-[68px] tracking-[-0.02em] mb-6">
          Discover Who You're Meant to Become
        </h1>
        <p className="text-[18px] font-open-sans text-[#4A4A4A] leading-[30px] mb-10 max-w-xl mx-auto">
          Advanced algorithmic career trajectory mapping via three primary modules.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <Link to="/quiz" className="pro-btn-primary py-4 px-8 text-sm">Start Exploration</Link>
          <Link to="/roadmap" className="pro-btn-secondary py-4 px-8 text-sm">View Ecosystem</Link>
        </div>
      </section>

      <section className="bg-[#0A0A0A] py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start mb-10">
            <div>
              <h2 className="text-[28px] font-[800] font-inter text-white uppercase">Core Infrastructure</h2>
              <p className="text-[13px] font-open-sans text-[#8A8A8A] mt-1 max-w-xs">
                Advanced algorithmic career trajectory mapping via three primary modules.
              </p>
            </div>
            {/* <div className="text-[11px] font-[400] font-open-sans text-[#4A4A4A] mt-4 md:mt-0">
              VER. 4.82 // CORE_READY
            </div> */}
          </div>
          <div className="grid md:grid-cols-3 gap-px bg-[#E6E0E9]">
            {[
              { num: '01', title: 'Psychometric Quiz', desc: 'Deep cognitive mapping to identify core aptitudes and latent career interests through data-driven analysis.', cta: 'Initialize →', to: '/quiz', img: '/images/QuizIcon.svg' },
              { num: '02', title: 'Precision Roadmap', desc: 'A mathematical sequence of skills, certifications, and milestones required to achieve your target role.', cta: 'View Path →', to: '/roadmap', img: '/images/MapIcon.svg' },
              { num: '03', title: 'Workforce Simulator', desc: 'Experience a virtual workday in your future career using high-fidelity AI-driven scenarios.', cta: 'Enter Sim →', to: '/simulator', img: '/images/simulatorIcon.svg' },
            ].map((item) => (
              <div key={item.num} className="bg-[#E6E0E9] p-8">
                <div className="flex justify-between items-start mb-6">
                  <div className="text-[32px] font-[800] font-inter text-[#C4BCC8]">{item.num}</div>
                  <img src={item.img} alt={item.title} className="w-10 h-10 object-cover opacity-80" />
                </div>
                <h3 className="text-[16px] font-[700] font-inter text-[#0A0A0A] uppercase mb-3">{item.title}</h3>
                <p className="text-[13px] font-open-sans text-[#4A4A4A] leading-[22px] mb-6">{item.desc}</p>
                <Link to={item.to} className="text-[12px] font-[600] font-open-sans uppercase tracking-[0.05em] text-[#0A0A0A] border-b border-[#0A0A0A] pb-0.5 hover:opacity-60 transition-opacity">
                  {item.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-[3fr_2fr] gap-0">
          <div className="relative overflow-hidden min-h-[400px]">
            <img
              src="/images/aiModel.webp"
              alt="AI Mentor Network"
              className="w-full h-full object-cover object-top absolute inset-0"
              style={{ filter: 'grayscale(100%)' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 p-8">
              <div className="text-[22px] font-[800] font-inter text-white uppercase leading-tight mb-1">
                AI Mentor Network
              </div>
              <div className="text-[11px] font-[600] font-open-sans uppercase tracking-[0.15em] text-[#C0C0C0]">
                Global Executive Guidance, Synchronized 24/7.
              </div>
            </div>
          </div>

          <div className="bg-[#0A0A0A] p-8 flex flex-col justify-center">
            <div className="text-[10px] font-[600] font-open-sans uppercase tracking-[0.15em] text-[#8B5CF6] mb-6">
              Executive Analytics
            </div>
            <h3 className="text-[24px] font-[800] font-inter text-white uppercase leading-tight mb-8">
              Your Career Is a Mathematical Problem.
            </h3>
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-[48px] font-[800] font-inter text-white leading-none">98.4%</span>
              <span className="text-[10px] font-[600] font-open-sans uppercase tracking-[0.1em] text-[#8A8A8A]">
                Accuracy Rate
              </span>
            </div>
            <p className="text-[12px] font-open-sans text-[#8A8A8A] leading-[22px] uppercase tracking-[0.05em]">
              We provide the variables. You provide the intent. Results are inevitable.
            </p>
          </div>
        </div>
      </section>

      <section className="py-4 pb-16 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-4">
          {[
            { title: 'Live Labor Data', desc: 'Real-time synchronisation with global job markets to ensure roadmap relevance.', img: '/images/syncIcon.svg' },
            { title: 'Skill Synthesis', desc: 'AI-curated learning paths that prioritise high-impact certification modules.', img: '/images/synthesisIcon.svg' },
            { title: 'Verified Credentials', desc: 'Blockchain-secured portfolio of your simulated work achievements.', img: '/images/verifiedIcon.svg' },
          ].map((item) => (
            <div key={item.title} className="pro-card p-6">
              <img src={item.img} alt={item.title} className="w-6 h-6 mb-4 opacity-60" />
              <div className="text-[15px] font-[700] font-inter text-[#0A0A0A] uppercase mb-2">{item.title}</div>
              <p className="text-[13px] font-open-sans text-[#4A4A4A] leading-[22px]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 px-6 border-t border-[#E0E0E0]">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-[28px] font-[700] font-inter text-[#0A0A0A] uppercase mb-3">Join the Vanguard</h2>
          <p className="text-[14px] font-open-sans text-[#4A4A4A] mb-8">
            Receive weekly intelligence reports on emerging career clusters.
          </p>
          <div className="flex gap-0">
            <input
              type="email"
              placeholder="Enter work email"
              className="pro-input p-4 text-[15px] flex-1"
            />
            <button className="pro-btn-primary px-6 text-sm">Subscribe</button>
          </div>
        </div>
      </section>

      <footer className="bg-white border-t border-[#E0E0E0] py-12 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <div className="text-[16px] font-[800] font-inter text-[#0A0A0A] mb-2">FutureVision</div>
            <p className="text-[12px] font-open-sans text-[#8A8A8A] leading-[20px]">
              The predictive career architecture for the professional elite.
            </p>
          </div>
          {[
            { title: 'Platform', items: ['Methodology', 'Enterprise', 'Security'] },
            { title: 'Resources', items: ['Lab Notes', 'Case Studies', 'Support'] },
            { title: 'Legal', items: ['Privacy', 'Terms', 'Ethics'] },
          ].map((col) => (
            <div key={col.title}>
              <div className="text-[10px] font-[600] font-open-sans uppercase tracking-[0.1em] text-[#0A0A0A] mb-3">{col.title}</div>
              {col.items.map((item) => (
                <div key={item} className="text-[12px] font-open-sans text-[#8A8A8A] mb-1.5 cursor-pointer hover:text-[#0A0A0A] transition-colors">{item}</div>
              ))}
            </div>
          ))}
        </div>
        <div className="max-w-5xl mx-auto mt-10 pt-6 border-t border-[#E0E0E0] flex justify-between items-center">
          <div className="text-[11px] font-open-sans text-[#8A8A8A]">© 2026 FutureVision Industrial Complex</div>
        </div>
      </footer>

      <ToastContainer />
    </div>
  );
}

export default function HomePage() {
  const { isYouth } = useTheme();
  return isYouth ? <YouthHome /> : <ProHome />;
}
