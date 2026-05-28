import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../../hooks/useTheme.js';
import ThemeToggle from '../ui/ThemeToggle.jsx';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/quiz', label: 'Quiz' },
  { to: '/roadmap', label: 'Roadmap' },
  { to: '/simulator', label: 'Simulator' },
];

export default function Navbar() {
  const t = useTheme();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav
      className={`
        w-full flex items-center justify-between px-6 h-14 z-40 relative
        ${t.isYouth
          ? 'bg-youth-bg border-b-4 border-youth-ink'
          : 'bg-white border-b border-[#E0E0E0]'
        }
      `}
    >
      <Link
        to="/"
        className={t.isYouth
          ? 'font-headline-md text-youth-ink uppercase tracking-wide'
          : 'text-[18px] font-[800] tracking-[-0.02em] font-inter text-[#0A0A0A]'
        }
      >
        FutureVision
      </Link>

      <div className="hidden md:flex items-center gap-8">
        {LINKS.map((link) => {
          const active = pathname === link.to || (link.to !== '/' && pathname.startsWith(link.to));
          return (
            <Link
              key={link.to}
              to={link.to}
              className={
                t.isYouth
                  ? `font-body-md uppercase font-semibold transition-colors ${
                      active ? 'text-youth-teal' : 'text-youth-ink hover:text-youth-teal'
                    }`
                  : `text-[14px] font-[600] font-inter transition-colors ${
                      active
                        ? 'text-[#0A0A0A] border-b-2 border-[#0A0A0A] pb-0.5'
                        : 'text-[#4A4A4A] hover:text-[#0A0A0A]'
                    }`
              }
            >
              {link.label}
            </Link>
          );
        })}
      </div>

      <div className="flex items-center gap-3">
        <ThemeToggle />
        <button
          className={`md:hidden p-1 ${t.isYouth ? 'text-youth-ink' : 'text-[#0A0A0A]'}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span className="material-symbols-outlined text-[24px]">
            {menuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {menuOpen && (
        <div
          className={`
            absolute top-full left-0 w-full flex flex-col py-4 z-50
            ${t.isYouth
              ? 'bg-youth-bg border-b-4 border-youth-ink'
              : 'bg-white border-b border-[#E0E0E0]'
            }
          `}
        >
          {LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={
                t.isYouth
                  ? 'px-6 py-3 font-body-md uppercase font-semibold text-youth-ink hover:bg-youth-green transition-colors'
                  : 'px-6 py-3 text-[14px] font-[600] font-inter text-[#0A0A0A] hover:bg-[#F8F8F8] transition-colors'
              }
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
