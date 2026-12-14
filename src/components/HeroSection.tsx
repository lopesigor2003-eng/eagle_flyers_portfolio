import React from 'react';
import { Play, Layers } from 'lucide-react';
import { DesignerProfileData } from '../types/portfolio';
import { HIGHLIGHT_COMMITMENTS } from '../data/portfolioData';

interface HeroSectionProps {
  profile: DesignerProfileData;
  websiteCount: number;
  onNavigate: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  profile,
  websiteCount,
  onNavigate,
}) => {
  return (
    <section id="hero" className="relative min-h-[90vh] flex flex-col justify-between py-10 md:py-16 px-4 md:px-8 overflow-hidden bg-black">
      {/* Electric royal blue ambient lighting */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] glow-spot-neon-blue pointer-events-none -z-10 blur-3xl opacity-75" />
      <div className="absolute top-1/3 left-10 w-[450px] h-[450px] glow-spot-neon-blue pointer-events-none -z-10 blur-3xl opacity-50" />

      {/* Main Hero Container */}
      <div className="max-w-7xl mx-auto w-full my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

          {/* Left Column: Creator Portrait with Electric Neon Blue Arched Frame */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <div className="relative group">

              <div className="w-[280px] sm:w-[340px] md:w-[380px] h-[360px] sm:h-[420px] md:h-[460px] rounded-t-full rounded-b-3xl bg-gradient-to-b from-neutral-900 via-neutral-950 to-black border border-blue-600/50 group-hover:border-blue-500 p-3 sm:p-4 shadow-2xl group-hover:shadow-[0_0_50px_rgba(37,99,235,0.45)] flex flex-col items-center justify-end overflow-hidden relative transition-all duration-500">

                {/* Ambient royal neon blue glow behind portrait */}
                <div className="absolute top-14 w-52 h-52 bg-blue-600/25 rounded-full blur-2xl pointer-events-none" />

                {/* Designer Portrait */}
                <img
                  src={profile.avatarUrl}
                  alt={`${profile.name} — ${profile.role}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-[90%] object-cover object-[center_12%] rounded-t-full rounded-b-2xl relative z-10 transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    const fb = document.getElementById('avatar-fallback');
                    if (fb) fb.style.display = 'flex';
                  }}
                />

                {/* Fallback container if image not found */}
                <div id="avatar-fallback" className="hidden w-full h-[85%] bg-neutral-900 rounded-t-full flex-col items-center justify-center text-center p-4 z-10 border border-blue-500/40">
                  <span className="font-['Big_Shoulders_Display'] text-4xl font-extrabold text-white">IGOR</span>
                  <span className="text-xs text-blue-400 mt-1">Website Designer</span>
                </div>

                {/* Contrast scrim at bottom */}
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black via-black/80 to-transparent z-20" />

                {/* Clean availability caption */}
                <div className="absolute bottom-4 inset-x-4 z-30 text-center">
                  <span className="text-xs font-medium text-neutral-200 tracking-wide">
                    Available for International Projects
                  </span>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Hero Typography & Primary Actions */}
          <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left space-y-6">

            <div className="space-y-1.5">
              <h1 className="font-['Big_Shoulders_Display'] text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tight text-white leading-none text-balance">
                WEBSITES THAT TURN{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-600 drop-shadow-[0_0_35px_rgba(37,99,235,0.7)]">
                  VISITORS INTO CLIENTS
                </span>
              </h1>
              <p className="font-['Big_Shoulders_Display'] text-2xl sm:text-3xl md:text-4xl uppercase tracking-wider text-neutral-300 font-bold">
                IGOR · <span className="text-blue-400 drop-shadow-[0_0_12px_rgba(37,99,235,0.5)]">WEBSITE DESIGNER</span>
              </p>
            </div>

            <p className="text-base sm:text-lg text-neutral-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              I craft modern, mobile-first websites for businesses that want to look unmistakable online. Clean layouts, fast loading, and conversion-focused design built to earn trust from the first scroll.
            </p>

            {/* Primary Actions */}
            <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3">
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-black text-sm uppercase tracking-wider shadow-[0_0_30px_rgba(37,99,235,0.6)] transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer whitespace-nowrap"
              >
                <Play className="w-4 h-4 fill-white text-white" />
                <span>View Websites ({websiteCount})</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-neutral-900/80 hover:bg-neutral-800 border border-neutral-700 hover:border-blue-500/60 text-neutral-200 hover:text-white font-semibold text-sm uppercase tracking-wider transition-all cursor-pointer shadow-md hover:shadow-[0_0_15px_rgba(37,99,235,0.25)] whitespace-nowrap"
              >
                <Layers className="w-4 h-4 text-blue-400" />
                <span>Request a Quote</span>
              </button>
            </div>

            {/* Clean inline highlights */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs text-neutral-300 border-t border-neutral-800/80">
              <span>Mobile-First Responsive</span>
              <span className="text-neutral-600" aria-hidden="true">·</span>
              <span>Conversion-Focused UX</span>
              <span className="text-neutral-600" aria-hidden="true">·</span>
              <span>Live Scroll-Following Previews</span>
            </div>

          </div>
        </div>
      </div>

      {/* 4-Column Commitment Strip below the hero split */}
      <div className="max-w-7xl mx-auto w-full mt-12 pt-8 border-t border-neutral-800/60">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {HIGHLIGHT_COMMITMENTS.map((item) => {
            const isClickable = Boolean(item.targetSection);
            if (isClickable) {
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => onNavigate(item.targetSection!)}
                  className="text-left p-5 rounded-xl bg-neutral-900/50 border border-neutral-800 hover:border-blue-500/50 backdrop-blur-sm transition-all hover:shadow-[0_0_25px_rgba(37,99,235,0.22)] group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <div className="font-['Big_Shoulders_Display'] text-2xl sm:text-3xl font-black text-white group-hover:text-blue-300 tracking-wide transition-colors">
                    {item.value}
                  </div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-blue-400 mt-1">
                    {item.label}
                  </div>
                  <div className="text-xs text-neutral-400 mt-1.5 leading-relaxed">
                    {item.description}
                  </div>
                </button>
              );
            }

            return (
              <div
                key={item.value}
                className="p-5 rounded-xl bg-neutral-900/50 border border-neutral-800 backdrop-blur-sm"
              >
                <div className="font-['Big_Shoulders_Display'] text-2xl sm:text-3xl font-black text-white tracking-wide">
                  {item.value}
                </div>
                <div className="text-xs font-semibold uppercase tracking-wider text-blue-400 mt-1">
                  {item.label}
                </div>
                <div className="text-xs text-neutral-400 mt-1.5 leading-relaxed">
                  {item.description}
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </section>
  );
};
