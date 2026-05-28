import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../../hooks/useTheme.js';

const LINKS = [
  { to: '/', label: 'Home', icon: 'home' },
  { to: '/quiz', label: 'Quiz', icon: 'quiz' },
  { to: '/roadmap', label: 'Roadmap', icon: 'map' },
  { to: '/simulator', label: 'Simulator', icon: 'videogame_asset' },
];

export default function BottomNav() {
  const t = useTheme();
  const { pathname } = useLocation();

  return (
    <nav
      className={`
        md:hidden fixed bottom-0 left-0 right-0 z-40 flex
        ${t.isYouth
          ? 'bg-youth-bg border-t-4 border-youth-ink'
          : 'bg-white border-t border-[#E0E0E0]'
        }
      `}
    >
      {LINKS.map((link) => {
        const active = pathname === link.to || (link.to !== '/' && pathname.startsWith(link.to));
        return (
          <Link
            key={link.to}
            to={link.to}
            className={`
              flex-1 flex flex-col items-center justify-center py-2 gap-0.5 transition-colors
              ${t.isYouth
                ? active ? 'text-youth-teal' : 'text-youth-shadow'
                : active ? 'text-[#0A0A0A]' : 'text-[#8A8A8A] hover:text-[#0A0A0A]'
              }
            `}
          >
            <span className="material-symbols-outlined text-[22px]">{link.icon}</span>
            <span className={t.isYouth ? 'font-label-bold text-[10px] uppercase' : 'text-[10px] font-[600] font-open-sans uppercase tracking-[0.05em]'}>
              {link.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
