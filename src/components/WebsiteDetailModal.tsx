import React, { useState, useEffect, useCallback, useRef } from 'react';
import { WebsiteProject } from '../types/portfolio';
import { formatProjectCounter } from '../utils/portfolioCalculators';
import { X, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

interface WebsiteDetailModalProps {
  website: WebsiteProject | null;
  websites: WebsiteProject[];
  onClose: () => void;
  onSelectWebsite: (website: WebsiteProject) => void;
}

export const WebsiteDetailModal: React.FC<WebsiteDetailModalProps> = ({
  website,
  websites,
  onClose,
  onSelectWebsite,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const currentIndex = website ? websites.findIndex((item) => item.id === website.id) : -1;

  useEffect(() => {
    setIsPaused(false);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  }, [website?.id]);

  const handlePrev = useCallback(
    (e?: React.MouseEvent) => {
      e?.stopPropagation();
      if (!website || websites.length <= 1) return;
      const prevIndex = (currentIndex - 1 + websites.length) % websites.length;
      onSelectWebsite(websites[prevIndex]);
    },
    [website, websites, currentIndex, onSelectWebsite]
  );

  const handleNext = useCallback(
    (e?: React.MouseEvent) => {
      e?.stopPropagation();
      if (!website || websites.length <= 1) return;
      const nextIndex = (currentIndex + 1) % websites.length;
      onSelectWebsite(websites[nextIndex]);
    },
    [website, websites, currentIndex, onSelectWebsite]
  );

  const handleTogglePlay = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
      setIsPaused(false);
    } else {
      el.pause();
      setIsPaused(true);
    }
  }, []);

  useEffect(() => {
    if (!website) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === ' ') {
        e.preventDefault();
        handleTogglePlay();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [website, onClose, handleNext, handlePrev, handleTogglePlay]);

  if (!website) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Fullscreen website preview: ${website.title}`}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 select-none overflow-hidden"
    >
      {/* Top Floating Header */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="fixed top-4 inset-x-4 sm:inset-x-8 flex items-center justify-between gap-3 z-30"
      >
        <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-neutral-900/90 border border-neutral-800 backdrop-blur-md shadow-lg text-xs min-w-0">
          <span className="font-bold text-white truncate">{website.title}</span>
          <span className="text-neutral-600 hidden sm:inline" aria-hidden="true">·</span>
          <span className="text-blue-400 hidden sm:inline whitespace-nowrap">{website.categoryLabel}</span>
          <span className="text-neutral-600" aria-hidden="true">·</span>
          <span className="font-mono tabular-nums text-neutral-400 whitespace-nowrap">
            {formatProjectCounter(currentIndex, websites.length)}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={isPaused ? 'Resume looping video' : 'Pause looping video'}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-neutral-900/90 hover:bg-neutral-800 border border-neutral-800 hover:border-blue-500 text-neutral-200 hover:text-white text-xs font-medium transition-all shadow-lg cursor-pointer whitespace-nowrap"
          >
            {isPaused ? (
              <>
                <Play className="w-3.5 h-3.5 text-blue-400" />
                <span className="hidden sm:inline">Play</span>
              </>
            ) : (
              <>
                <Pause className="w-3.5 h-3.5 text-blue-400" />
                <span className="hidden sm:inline">Pause</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close fullscreen preview"
            className="p-2 rounded-xl bg-neutral-900/90 hover:bg-neutral-800 border border-neutral-800 hover:border-blue-500 text-neutral-300 hover:text-white transition-all shadow-lg cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Previous Arrow */}
      {websites.length > 1 && (
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous website preview"
          className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-neutral-900/85 hover:bg-neutral-800 border border-neutral-800 hover:border-blue-500 text-neutral-300 hover:text-white transition-all shadow-xl hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] cursor-pointer"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      )}

      {/* Next Arrow */}
      {websites.length > 1 && (
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next website preview"
          className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-neutral-900/85 hover:bg-neutral-800 border border-neutral-800 hover:border-blue-500 text-neutral-300 hover:text-white transition-all shadow-xl hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] cursor-pointer"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      )}

      {/* Original-Aspect-Ratio Portrait Video Viewport */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex flex-col items-center justify-center gap-3 max-h-[84vh]"
      >
        <div
          onClick={handleTogglePlay}
          className="relative h-[74vh] sm:h-[78vh] aspect-[432/936] max-w-[88vw] rounded-2xl overflow-hidden border border-neutral-700/90 bg-black shadow-[0_0_50px_rgba(37,99,235,0.28)] cursor-pointer"
        >
          <video
            ref={videoRef}
            key={website.id}
            src={website.videoUrl}
            poster={website.posterUrl}
            preload="auto"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-contain bg-black block"
          />
        </div>

        <p className="text-xs text-neutral-400 text-center max-w-md px-4">
          {website.summary}
        </p>
      </div>

      {/* Bottom Keyboard Hint */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="fixed bottom-3 inset-x-0 flex justify-center z-30 pointer-events-none"
      >
        <span className="text-[11px] text-neutral-400 bg-neutral-950/90 px-3.5 py-1 rounded-full border border-neutral-800/80 backdrop-blur-sm">
          Click video to pause/play · Use arrows to switch · ESC to close
        </span>
      </div>
    </div>
  );
};
