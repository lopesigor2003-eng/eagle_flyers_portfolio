import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { WebsiteProject, WebsiteCategory } from '../types/portfolio';
import {
  filterWebsites,
  countWebsitesByCategory,
  selectActiveRowVideoIds,
  CardViewportRect,
} from '../utils/portfolioCalculators';
import { MonitorPlay } from 'lucide-react';

interface ProjectsSectionProps {
  websites: WebsiteProject[];
  isModalOpen: boolean;
  onSelectWebsite: (website: WebsiteProject) => void;
}

interface WebsiteShowcaseCardProps {
  website: WebsiteProject;
  isActive: boolean;
  registerCardRef: (id: string, node: HTMLButtonElement | null) => void;
  onSelect: (website: WebsiteProject) => void;
}

const MAX_ACTIVE_ROW_VIDEOS = 4;

const WebsiteShowcaseCard: React.FC<WebsiteShowcaseCardProps> = ({
  website,
  isActive,
  registerCardRef,
  onSelect,
}) => {
  const [posterError, setPosterError] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (!isActive) {
      setVideoReady(false);
      setVideoError(false);
      return;
    }

    const videoEl = videoRef.current;
    if (!videoEl) return;

    videoEl.muted = true;
    videoEl.playsInline = true;

    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Ignore browser autoplay interruptions; poster stays cleanly visible
      });
    }

    return () => {
      if (videoEl) {
        videoEl.pause();
      }
    };
  }, [isActive]);

  const setNodeRef = useCallback(
    (node: HTMLButtonElement | null) => {
      registerCardRef(website.id, node);
    },
    [registerCardRef, website.id]
  );

  return (
    <button
      ref={setNodeRef}
      type="button"
      data-website-id={website.id}
      data-playing={isActive ? 'true' : 'false'}
      onClick={() => onSelect(website)}
      aria-label={`Open fullscreen preview of ${website.title} (${website.categoryLabel})`}
      className={`group relative flex flex-col w-full text-left rounded-2xl bg-neutral-950 border overflow-hidden transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 cursor-pointer ${
        isActive
          ? 'border-blue-500/55 shadow-[0_0_26px_rgba(37,99,235,0.22)] hover:border-blue-400 hover:shadow-[0_0_35px_rgba(37,99,235,0.4)]'
          : 'border-neutral-800 hover:border-blue-500 hover:shadow-[0_0_35px_rgba(37,99,235,0.35)]'
      }`}
      title={`${website.title} — Click to view in fullscreen`}
    >
      {/* Exact Original Portrait Format (432 x 936) — Instant Poster Base + Scroll-Tracked Active Video */}
      <div className="relative w-full aspect-[432/936] bg-black overflow-hidden">
        {!posterError ? (
          <img
            src={website.posterUrl}
            alt={`${website.title} website preview`}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setPosterError(true)}
            className="w-full h-full object-contain bg-black block"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-neutral-950">
            <MonitorPlay className="w-8 h-8 text-blue-400 mb-2" />
            <span className="text-xs font-semibold text-white">{website.title}</span>
            <span className="text-[11px] text-neutral-400 mt-1">{website.categoryLabel}</span>
          </div>
        )}

        {/* Active Row Looping Video — Mounted Only While This Row Is In View (Max 4 At Once) */}
        {isActive && !videoError && (
          <video
            ref={videoRef}
            src={website.videoUrl}
            poster={website.posterUrl}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            onLoadedData={() => setVideoReady(true)}
            onPlaying={() => setVideoReady(true)}
            onError={() => setVideoError(true)}
            className={`absolute inset-0 w-full h-full object-contain bg-black block pointer-events-none transition-opacity duration-200 ${
              videoReady ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}
      </div>

      {/* Clean Minimal Caption Strip below the unobstructed website preview */}
      <div className="px-3.5 py-3 bg-neutral-950 border-t border-neutral-800/90 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="text-xs sm:text-sm font-bold text-white group-hover:text-blue-300 truncate transition-colors">
            {website.title}
          </div>
          <div className="text-[11px] text-neutral-400 truncate mt-0.5">
            {website.categoryLabel}
          </div>
        </div>
      </div>
    </button>
  );
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  websites,
  isModalOpen,
  onSelectWebsite,
}) => {
  const [activeCategory, setActiveCategory] = useState<WebsiteCategory>('all');
  const [activeVideoIds, setActiveVideoIds] = useState<string[]>([]);
  const [isPageVisible, setIsPageVisible] = useState<boolean>(() =>
    typeof document === 'undefined' ? true : !document.hidden
  );

  const cardNodesRef = useRef<Map<string, HTMLButtonElement>>(new Map());
  const rafRef = useRef<number | null>(null);

  const counts = useMemo(() => countWebsitesByCategory(websites), [websites]);
  const filtered = useMemo(
    () => filterWebsites(websites, activeCategory),
    [websites, activeCategory]
  );

  const categoryTabs: { id: WebsiteCategory; label: string }[] = [
    { id: 'all', label: `All Websites (${counts.all})` },
    { id: 'food-dining', label: `Food & Dining (${counts['food-dining']})` },
    { id: 'health-beauty', label: `Health & Beauty (${counts['health-beauty']})` },
    { id: 'business-law', label: `Business & Law (${counts['business-law']})` },
    { id: 'fitness-wellness', label: `Fitness & Wellness (${counts['fitness-wellness']})` },
    { id: 'pets-local', label: `Pets & Local (${counts['pets-local']})` },
  ];

  const registerCardRef = useCallback((id: string, node: HTMLButtonElement | null) => {
    if (node) {
      cardNodesRef.current.set(id, node);
    } else {
      cardNodesRef.current.delete(id);
    }
  }, []);

  const updateActiveRow = useCallback(() => {
    if (isModalOpen || !isPageVisible || typeof window === 'undefined') {
      setActiveVideoIds((prev) => (prev.length === 0 ? prev : []));
      return;
    }

    const rects: CardViewportRect[] = [];
    for (const project of filtered) {
      const node = cardNodesRef.current.get(project.id);
      if (!node) continue;
      const box = node.getBoundingClientRect();
      rects.push({
        id: project.id,
        top: box.top,
        bottom: box.bottom,
        height: box.height,
      });
    }

    const nextIds = selectActiveRowVideoIds(
      rects,
      window.innerHeight,
      MAX_ACTIVE_ROW_VIDEOS
    );

    setActiveVideoIds((prev) => {
      if (
        prev.length === nextIds.length &&
        prev.every((id, index) => id === nextIds[index])
      ) {
        return prev;
      }
      return nextIds;
    });
  }, [filtered, isModalOpen, isPageVisible]);

  // Pause grid playback when browser tab is hidden
  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsPageVisible(!document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  // Scroll-following coordinator: rAF-throttled scroll/resize tracking + immediate filter/modal sync
  useEffect(() => {
    const scheduleUpdate = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        updateActiveRow();
      });
    };

    scheduleUpdate();

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [updateActiveRow]);

  const activeIdSet = useMemo(() => new Set(activeVideoIds), [activeVideoIds]);

  return (
    <section
      id="projects"
      className="relative scroll-mt-20 pt-20 pb-16 md:py-24 px-4 md:px-8 border-t border-neutral-800/80 bg-black overflow-hidden"
    >
      {/* Background neon blue lighting */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] glow-spot-neon-blue pointer-events-none -z-10 blur-3xl opacity-35" />

      <div className="max-w-7xl mx-auto w-full">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 border-b border-neutral-800/80 pb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-blue-400 block mb-1">
              Live Scroll Showcase · Tap Any Site for Fullscreen
            </span>
            <h2 className="font-['Big_Shoulders_Display'] text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white">
              WEBSITES <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-600 drop-shadow-[0_0_25px_rgba(37,99,235,0.65)]">I CREATED</span>
            </h2>
            <p className="text-xs sm:text-sm text-neutral-300 mt-2 max-w-2xl">
              Scroll through all {websites.length} custom websites to watch each row play live as you browse — tap any site to open fullscreen.
            </p>
          </div>
        </div>

        {/* Industry Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 no-scrollbar">
          {categoryTabs.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id)}
                className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all whitespace-nowrap shrink-0 border cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 border-blue-500 text-white font-black shadow-[0_0_20px_rgba(37,99,235,0.5)]'
                    : 'bg-neutral-900 border-neutral-800 text-neutral-300 hover:text-blue-300 hover:border-blue-500/50'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Original-Format Portrait Grid — Active Visible Row Loops Automatically (Max 4 Concurrent Videos) */}
        <div
          data-testid="websites-grid"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6"
        >
          {filtered.map((website) => (
            <WebsiteShowcaseCard
              key={website.id}
              website={website}
              isActive={activeIdSet.has(website.id)}
              registerCardRef={registerCardRef}
              onSelect={onSelectWebsite}
            />
          ))}
        </div>

        {/* Bottom CTA Banner */}
        <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-neutral-950 border border-neutral-800 hover:border-blue-500/50 flex flex-col md:flex-row items-center justify-between gap-6 transition-all hover:shadow-[0_0_25px_rgba(37,99,235,0.2)]">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="font-['Big_Shoulders_Display'] text-2xl sm:text-3xl font-extrabold uppercase text-white">
              Want a custom website designed like these for your business?
            </h4>
            <p className="text-xs text-neutral-400">
              Send your goals directly by email and get a tailored proposal with fast turnaround.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              const el = document.getElementById('contact');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-black text-xs uppercase tracking-wider shadow-[0_0_25px_rgba(37,99,235,0.55)] transition-all shrink-0 cursor-pointer whitespace-nowrap"
          >
            Start Your Website
          </button>
        </div>

      </div>
    </section>
  );
};
