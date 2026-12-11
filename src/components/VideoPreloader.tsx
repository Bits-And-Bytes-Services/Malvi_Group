import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

const SESSION_KEY = 'malavi_preloader_seen';
const VIDEO_SRC = encodeURI(
  '/video/Architectural_transformation_ani\u2026_10611db0_1080p.mp4'
);

export default function VideoPreloader() {
  const [shouldShow, setShouldShow] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return false;
    try {
      return sessionStorage.getItem(SESSION_KEY) !== 'true';
    } catch {
      return false;
    }
  });

  const [isFadingOut, setIsFadingOut] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const dismissedRef = useRef(false);

  const dismissPreloader = () => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    try {
      sessionStorage.setItem(SESSION_KEY, 'true');
    } catch {
      // Ignore storage errors in restricted contexts
    }
    setIsFadingOut(true);
    window.setTimeout(() => {
      setShouldShow(false);
    }, 700);
  };

  useEffect(() => {
    if (!shouldShow) return;

    // Mark as seen for this session as soon as it starts
    try {
      sessionStorage.setItem(SESSION_KEY, 'true');
    } catch {
      // Ignore storage errors
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Ensure autoplay starts cleanly; if blocked, dismiss gracefully
    const videoEl = videoRef.current;
    if (videoEl) {
      const playPromise = videoEl.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          dismissPreloader();
        });
      }
    }

    // Safety fallback in case video stalls or never fires onEnded
    const safetyTimer = window.setTimeout(() => {
      dismissPreloader();
    }, 15000);

    return () => {
      window.clearTimeout(safetyTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [shouldShow]);

  const handleTimeUpdate = () => {
    const videoEl = videoRef.current;
    if (!videoEl || !Number.isFinite(videoEl.duration) || videoEl.duration <= 1) return;
    if (videoEl.currentTime >= videoEl.duration - 1.5) {
      dismissPreloader();
    }
  };

  if (!shouldShow) return null;

  return (
    <div
      role="dialog"
      aria-label="Malavi Group intro animation"
      className={`fixed inset-0 z-[100] bg-ivory flex items-center justify-center transition-opacity duration-700 ease-out ${
        isFadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <video
        ref={videoRef}
        src={VIDEO_SRC}
        autoPlay
        muted
        playsInline
        preload="auto"
        onTimeUpdate={handleTimeUpdate}
        onEnded={dismissPreloader}
        onError={dismissPreloader}
        className="w-full h-full object-cover"
      />

      {/* Subtle Brand Wordmark Overlay */}
      <div className="absolute top-6 left-6 md:top-8 md:left-12 px-4 py-2 rounded-full bg-ivory/85 border border-sand shadow-sm pointer-events-none">
        <span className="font-serif text-[20px] md:text-[22px] font-semibold tracking-[0.08em] text-forest uppercase">
          Malavi Group
        </span>
      </div>

      {/* Skip Intro Control */}
      <button
        type="button"
        onClick={dismissPreloader}
        className="absolute bottom-6 right-6 md:bottom-10 md:right-12 inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-ivory/90 text-forest border border-sand hover:bg-forest hover:text-ivory transition-colors text-[16px] font-medium shadow-md cursor-pointer"
      >
        <span>Skip Intro</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}
