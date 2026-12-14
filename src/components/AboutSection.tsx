import React from 'react';
import { DesignerProfileData } from '../types/portfolio';
import { Globe } from 'lucide-react';

interface AboutSectionProps {
  profile: DesignerProfileData;
  onNavigate: (sectionId: string) => void;
}

const CORE_INDUSTRIES = [
  { name: 'Food & Dining', detail: 'Burgers, Pizza, Bistro & Coffee' },
  { name: 'Health & Beauty', detail: 'Clinics, Dental, Spa & Salon' },
  { name: 'Business & Law', detail: 'Law Firms, Accounting & Architecture' },
  { name: 'Fitness & Wellness', detail: 'Gyms, Training Clubs & Yoga' },
  { name: 'Pets & Local Retail', detail: 'Pet Boutiques, Vet & Eyewear' },
  { name: 'Custom Landing Pages', detail: 'Bespoke Launch & Lead Funnels' },
];

export const AboutSection: React.FC<AboutSectionProps> = ({ profile }) => {
  return (
    <section id="about" className="relative py-16 md:py-24 px-4 md:px-8 border-t border-neutral-800/80 bg-black overflow-hidden">
      {/* Background neon blue glow */}
      <div className="absolute top-1/2 left-1/4 w-[450px] h-[450px] glow-spot-neon-blue pointer-events-none -z-10 blur-3xl opacity-40" />

      <div className="max-w-7xl mx-auto w-full">

        {/* Section Header */}
        <div className="text-center md:text-left mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-neutral-800/80 pb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-blue-400 block mb-1">
              Professional Profile · Custom Website Design
            </span>
            <h2 className="font-['Big_Shoulders_Display'] text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white">
              ABOUT <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-600 drop-shadow-[0_0_25px_rgba(37,99,235,0.65)]">ME</span>
            </h2>
          </div>
          <div className="text-sm text-neutral-400 max-w-md">
            Focused on designing sharp, high-converting business websites that look effortless on mobile and establish instant authority online.
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

          {/* Left Column: Designer Profile Card */}
          <div className="lg:col-span-5 flex flex-col items-center">

            <div className="relative w-full max-w-[340px] sm:max-w-[380px] rounded-2xl bg-neutral-950 border border-neutral-800 hover:border-blue-500/60 p-5 shadow-2xl overflow-hidden group transition-all duration-300 hover:shadow-[0_0_35px_rgba(37,99,235,0.25)]">

              <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-48 h-48 bg-blue-600/25 rounded-full blur-3xl pointer-events-none" />

              <div className="text-center mb-4">
                <span className="text-xs uppercase tracking-widest text-neutral-400 font-semibold block">
                  HELLO, I AM
                </span>
                <span className="font-['Big_Shoulders_Display'] text-3xl font-extrabold text-white tracking-wide block">
                  IGOR <span className="text-blue-400">WEBSITE DESIGNER</span>
                </span>
              </div>

              <div className="relative h-[320px] rounded-xl overflow-hidden bg-black border border-neutral-800/80">
                <img
                  src={profile.avatarUrl}
                  alt={`${profile.name} — ${profile.role}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-[center_12%] transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-85" />

                <div className="absolute bottom-3 inset-x-3 text-center">
                  <span className="text-[11px] font-mono text-blue-300 tracking-wide">
                    Website Designer · Worldwide Clients
                  </span>
                </div>
              </div>

              <p className="mt-4 text-xs text-neutral-300 text-center leading-relaxed">
                Turning business services into clear, memorable web experiences built to convert real traffic into inquiries and bookings.
              </p>

            </div>

            {/* Web Design Focus Metrics */}
            <div className="w-full max-w-[340px] sm:max-w-[380px] grid grid-cols-2 gap-3 mt-4">
              <div className="p-3.5 rounded-xl bg-neutral-900/60 border border-neutral-800 text-center hover:border-blue-500/40 transition-colors">
                <span className="font-['Big_Shoulders_Display'] text-2xl font-bold text-blue-400 block tabular-nums">32</span>
                <span className="text-[11px] text-neutral-400 font-medium">Websites in portfolio</span>
              </div>
              <div className="p-3.5 rounded-xl bg-neutral-900/60 border border-neutral-800 text-center hover:border-blue-500/40 transition-colors">
                <span className="font-['Big_Shoulders_Display'] text-2xl font-bold text-blue-400 block tabular-nums">100%</span>
                <span className="text-[11px] text-neutral-400 font-medium">Mobile-ready layouts</span>
              </div>
            </div>

          </div>

          {/* Right Column: Bio & Industries */}
          <div className="lg:col-span-7 space-y-6">

            <div className="p-6 rounded-2xl bg-neutral-900/40 border border-neutral-800 hover:border-neutral-700 transition-colors">
              <h3 className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-2">
                MY APPROACH
              </h3>
              <p className="text-base text-neutral-200 leading-relaxed font-normal">
                {profile.bio}
              </p>
            </div>

            {/* Industries Served */}
            <div className="p-6 rounded-2xl bg-neutral-950 border border-neutral-800 hover:border-blue-500/50 transition-all hover:shadow-[0_0_25px_rgba(37,99,235,0.2)]">
              <div className="flex items-center gap-2 mb-3">
                <Globe className="w-5 h-5 text-blue-400" />
                <h3 className="font-['Big_Shoulders_Display'] text-2xl font-extrabold uppercase tracking-wide text-white">
                  INDUSTRIES & CUSTOM WEB SOLUTIONS
                </h3>
              </div>
              <p className="text-xs text-neutral-300 leading-relaxed">
                Every business category has its own visual language and customer decision flow. Each site in my catalog is tailored from scratch—matching brand tone, clear service presentation, and effortless mobile usability.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-4 pt-4 border-t border-neutral-800/80">
                {CORE_INDUSTRIES.map((industry) => (
                  <div
                    key={industry.name}
                    className="p-3 rounded-xl bg-neutral-900 border border-neutral-800 hover:border-blue-500/60 transition-all group"
                  >
                    <span className="font-bold text-xs text-white group-hover:text-blue-300 block">
                      {industry.name}
                    </span>
                    <span className="text-[11px] text-neutral-400 block mt-0.5">
                      {industry.detail}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Process & Quality Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              <div className="p-4 rounded-xl bg-neutral-900/50 border border-neutral-800 hover:border-blue-500/40 transition-colors">
                <h4 className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-2">
                  BUILT FOR CONVERSION
                </h4>
                <div className="space-y-2 text-xs text-neutral-300">
                  <p className="font-semibold text-white">Clarity Beats Clutter</p>
                  <p className="text-neutral-400 leading-relaxed">
                    Every section guides visitors cleanly toward booking, inquiring, or buying—with sharp visual hierarchy and zero wasted space.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-neutral-900/50 border border-neutral-800 hover:border-blue-500/40 transition-colors">
                <h4 className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-2">
                  DIRECT WORKFLOW
                </h4>
                <div className="space-y-2 text-xs text-neutral-300">
                  <p className="font-semibold text-white">Fast Revisions Over Email</p>
                  <p className="text-neutral-400 leading-relaxed">
                    Send your business details by email and receive thoughtful concepts, smooth progress updates, and a polished final website.
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
