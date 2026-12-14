import React from 'react';
import { ClientFeedback } from '../types/portfolio';
import { Star } from 'lucide-react';

interface FeedbackSectionProps {
  feedbackList: ClientFeedback[];
}

export const FeedbackSection: React.FC<FeedbackSectionProps> = ({ feedbackList }) => {
  return (
    <section
      id="feedback"
      className="relative py-16 md:py-24 px-4 md:px-8 border-t border-neutral-800/80 bg-black overflow-hidden"
    >
      {/* Subtle electric blue ambient glow */}
      <div className="absolute top-1/3 left-1/4 w-[480px] h-[480px] glow-spot-neon-blue pointer-events-none -z-10 blur-3xl opacity-30" />

      <div className="max-w-7xl mx-auto w-full">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-neutral-800/80 pb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-blue-400 block mb-1">
              Client Reviews · Verified Project Feedback
            </span>
            <h2 className="font-['Big_Shoulders_Display'] text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white">
              CLIENT{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-600 drop-shadow-[0_0_25px_rgba(37,99,235,0.65)]">
                FEEDBACK
              </span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-neutral-400 max-w-md">
            What business owners and studio directors say after launching their custom mobile-first websites.
          </p>
        </div>

        {/* 3-Column Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {feedbackList.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between p-6 rounded-2xl bg-neutral-950 border border-neutral-800 hover:border-blue-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(37,99,235,0.2)]"
            >
              <div>
                {/* Rating & Project Scope (clean unboxed metadata) */}
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div
                    className="flex items-center gap-0.5 text-blue-400"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-3.5 h-3.5 fill-blue-400 text-blue-400"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="text-[11px] font-medium text-neutral-400 truncate">
                    {item.projectType}
                  </span>
                </div>

                {/* Quote */}
                <blockquote className="text-sm text-neutral-200 leading-relaxed">
                  “{item.quote}”
                </blockquote>

                {/* Concrete Outcome */}
                <p className="mt-4 text-xs font-semibold text-blue-400">
                  {item.outcome}
                </p>
              </div>

              {/* Attributable Client Footer */}
              <div className="mt-6 pt-4 border-t border-neutral-800/80">
                <div className="text-sm font-bold text-white">{item.clientName}</div>
                <div className="text-xs text-neutral-400 mt-0.5 flex flex-wrap items-center gap-x-1.5">
                  <span>{item.role}, {item.business}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.location}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};
