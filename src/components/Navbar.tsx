import React from 'react';
import { Mail } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Websites' },
  { id: 'feedback', label: 'Feedback' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-black/85 border-b border-neutral-800/80 px-4 md:px-8 py-3.5 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 md:gap-8">

        {/* Zone 1: Brand wordmark (single-line) */}
        <button
          type="button"
          onClick={() => onNavigate('hero')}
          className="flex items-center gap-2.5 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg p-1 cursor-pointer whitespace-nowrap shrink-0"
          aria-label="Igor - Website Designer Home"
        >
          <div className="w-9 h-9 rounded-lg bg-neutral-900 border border-blue-500/50 flex items-center justify-center shadow-lg group-hover:border-blue-400 group-hover:shadow-[0_0_15px_rgba(37,99,235,0.5)] transition-all shrink-0">
            <span className="font-['Big_Shoulders_Display'] text-xl font-black tracking-tight text-blue-400">
              IW
            </span>
          </div>
          <span className="font-['Big_Shoulders_Display'] text-xl font-bold tracking-wider uppercase text-white group-hover:text-blue-400 transition-colors whitespace-nowrap">
            Igor <span className="hidden sm:inline text-neutral-400 font-semibold">· Website Designer</span>
          </span>
        </button>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-xs font-semibold uppercase tracking-wider text-neutral-400"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:text-white ${
                  isActive
                    ? 'border-blue-500 text-white'
                    : 'border-transparent hover:text-white hover:border-neutral-700'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary CTA */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-black uppercase tracking-wider text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 rounded-lg shadow-[0_0_20px_rgba(37,99,235,0.5)] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Mail className="w-3.5 h-3.5 text-white" />
            <span>Get a Quote</span>
          </button>
        </div>

      </div>
    </header>
  );
};
