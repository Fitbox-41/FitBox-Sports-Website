import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Snowfall } from 'falling-snow/react';
import './TemporaryNewYear.css';

/* ============================================================================
   TEMPORARY NEW YEAR 2027 ELEMENTS
   ----------------------------------------------------------------------------
   Everything in this file (+ TemporaryNewYear.css) is temporary seasonal UI:
   1. TemporarySnowfall      -> site-wide falling-snow effect
   2. NewYearCornerSticker   -> subtle dismissible desktop corner sticker
   3. NewYearHeaderSticker   -> compact header badge sticker beside the logo
   Remove imports/usages in App.jsx and Header.jsx when the season ends.
   ============================================================================ */

const SNOW_SIZE = [3, 13];
const SNOW_COLORS = ['#ffffff', '#dbeafe', '#bfdbfe', '#cbd5e1'];
const SNOW_OPACITY = [0.35, 0.85];
const DISMISS_STORAGE_KEY = 'fitbox_ny_2027_sticker_dismissed';

export function NewYearHeaderSticker() {
  return (
    <div
      className="ny-header-sticker"
      aria-label="Happy New Year 2027"
      title="Happy New Year 2027!"
    >
      <svg
        className="ny-header-sticker-icon"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M12 2L14.2 8.2L20.5 10.5L14.2 12.8L12 19L9.8 12.8L3.5 10.5L9.8 8.2L12 2Z"
          fill="#fbbf24"
        />
        <circle cx="19" cy="5" r="1.4" fill="#ff6b35" />
        <circle cx="5.5" cy="18.5" r="1.1" fill="#fde68a" />
      </svg>
      <span className="ny-header-sticker-text">Happy New Year</span>
      <span className="ny-header-sticker-year">2027</span>
    </div>
  );
}

export function NewYearCornerSticker() {
  const { pathname } = useLocation();
  const [dismissed, setDismissed] = useState(() => {
    try {
      return sessionStorage.getItem(DISMISS_STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  });

  if (dismissed || pathname.startsWith('/cod-checkout')) {
    return null;
  }

  const handleDismiss = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem(DISMISS_STORAGE_KEY, '1');
    } catch {
      // Ignore storage failures in restricted browsing modes.
    }
  };

  return (
    <aside className="ny-corner-sticker-wrap" aria-label="New Year 2027 greeting">
      <button
        type="button"
        className="ny-corner-sticker-close"
        onClick={handleDismiss}
        aria-label="Dismiss New Year sticker"
        title="Hide sticker"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" width="11" height="11" aria-hidden="true">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>

      <div className="ny-corner-sticker" title="Happy New Year 2027 from FitBox Sports">
        <svg viewBox="0 0 120 120" className="ny-corner-sticker-svg" aria-hidden="true">
          <defs>
            <linearGradient id="nyBadgeBg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1e1b4b" />
              <stop offset="55%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#2a120a" />
            </linearGradient>
            <linearGradient id="nyGoldText" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#fde68a" />
              <stop offset="50%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#ff8c5a" />
            </linearGradient>
          </defs>

          <circle cx="60" cy="60" r="56" fill="url(#nyBadgeBg)" />
          <circle
            cx="60"
            cy="60"
            r="50"
            fill="none"
            stroke="rgba(251, 191, 36, 0.45)"
            strokeWidth="1.4"
            strokeDasharray="3.5 3.5"
          />

          {/* Top festive firework burst */}
          <g stroke="#fbbf24" strokeWidth="1.6" strokeLinecap="round">
            <line x1="60" y1="16" x2="60" y2="23" />
            <line x1="51" y1="20" x2="54" y2="25" />
            <line x1="69" y1="20" x2="66" y2="25" />
          </g>
          <circle cx="46" cy="26" r="1.4" fill="#ff6b35" />
          <circle cx="74" cy="26" r="1.4" fill="#fde68a" />

          <text
            x="60"
            y="43"
            textAnchor="middle"
            fill="#e2e8f0"
            fontSize="7.6"
            fontWeight="700"
            letterSpacing="1.1"
            fontFamily="'Space Grotesk', 'Plus Jakarta Sans', sans-serif"
          >
            HAPPY NEW YEAR
          </text>

          <text
            x="60"
            y="72"
            textAnchor="middle"
            fill="url(#nyGoldText)"
            fontSize="30"
            fontWeight="800"
            letterSpacing="1"
            fontFamily="'Space Grotesk', 'Plus Jakarta Sans', sans-serif"
          >
            2027
          </text>

          <rect x="30" y="81" width="60" height="14" rx="7" fill="rgba(255, 107, 53, 0.2)" stroke="rgba(255, 107, 53, 0.5)" strokeWidth="0.9" />
          <text
            x="60"
            y="91"
            textAnchor="middle"
            fill="#ff8c5a"
            fontSize="7.2"
            fontWeight="700"
            letterSpacing="1.1"
            fontFamily="'Plus Jakarta Sans', sans-serif"
          >
            FITBOX SPORTS
          </text>
        </svg>
      </div>
    </aside>
  );
}

export default function TemporaryNewYearEffects() {
  const [isCompactScreen, setIsCompactScreen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 768 : false
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 768px)');
    const handleChange = (event) => setIsCompactScreen(event.matches);

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return (
    <>
      <Snowfall
        fullScreen
        flake="mixed"
        count={isCompactScreen ? 36 : 68}
        speed={0.7}
        wind={0.15}
        size={SNOW_SIZE}
        colors={SNOW_COLORS}
        opacity={SNOW_OPACITY}
        depth={0.9}
        zIndex={1100}
        respectReducedMotion
      />
      <NewYearCornerSticker />
    </>
  );
}
