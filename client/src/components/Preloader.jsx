import { useEffect, useState } from 'react';

export const PRELOADER_STORAGE_KEY = 'portfolio_preloader_seen';
export const PRELOADER_DISPLAY_MS = 2500;
export const PRELOADER_FADE_MS = 300;

function prefersReducedMotion() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function hasSeenPreloader() {
  try {
    return window.sessionStorage.getItem(PRELOADER_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function markPreloaderSeen() {
  try {
    window.sessionStorage.setItem(PRELOADER_STORAGE_KEY, '1');
  } catch {
    // Ignore storage errors in restricted or private browsing contexts.
  }
}

function shouldShowPreloader() {
  if (typeof window === 'undefined') return false;
  if (prefersReducedMotion()) return false;
  return !hasSeenPreloader();
}

/**
 * Minimalist initial page preloader featuring the RC hexagon favicon mark.
 * Plays once per browser session for 2.5s with a looping border trace and a 300ms
 * fade-out, and skips automatically when prefers-reduced-motion is enabled.
 */
function Preloader({
  displayMs = PRELOADER_DISPLAY_MS,
  fadeMs = PRELOADER_FADE_MS,
}) {
  const [isVisible, setIsVisible] = useState(() => shouldShowPreloader());
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    if (!isVisible) return undefined;

    markPreloaderSeen();

    const fadeTimer = window.setTimeout(() => {
      setIsFading(true);
    }, displayMs);

    const unmountTimer = window.setTimeout(() => {
      setIsVisible(false);
    }, displayMs + fadeMs);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(unmountTimer);
    };
  }, [isVisible, displayMs, fadeMs]);

  if (!isVisible) return null;

  return (
    <div
      className={`preloader${isFading ? ' is-fading' : ''}`}
      role="status"
      aria-label="Loading"
      aria-live="polite"
    >
      <svg
        className="preloader-mark"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
      >
        <polygon
          className="preloader-hexagon-bg"
          points="16,2 28,9 28,23 16,30 4,23 4,9"
        />
        <polygon
          className="preloader-hexagon-trace"
          points="16,2 28,9 28,23 16,30 4,23 4,9"
          pathLength="100"
        />
        <text
          className="preloader-text"
          x="16"
          y="19.5"
          textAnchor="middle"
        >
          RC
        </text>
      </svg>
    </div>
  );
}

export default Preloader;
