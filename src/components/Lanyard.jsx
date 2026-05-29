import { useState } from 'react';
import { profile } from '../data/profile.js';

/**
 * Lanyard-style profile card.
 * - SVG cord at the top (split into two strands meeting at a clip)
 * - Metallic clip + ring connecting cord to card
 * - Photo card hanging below, gently swaying
 *
 * The whole "hanging" group rotates around the clip pivot for natural motion.
 */
export default function Lanyard() {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative mx-auto flex w-full max-w-[340px] flex-col items-center pt-2 sm:max-w-[360px] md:max-w-[380px]">
      {/* Top anchor pin (where cord attaches to "ceiling") */}
      <div
        aria-hidden="true"
        className="relative z-20 h-2 w-12 rounded-full bg-gradient-to-b from-slate-400 to-slate-500 shadow-[0_2px_4px_rgba(0,0,0,0.15)]"
      />

      {/* Cord — two strands from anchor down to clip */}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 130"
        preserveAspectRatio="none"
        className="relative z-10 -mt-1 h-[110px] w-44 sm:w-48"
      >
        <defs>
          <linearGradient id="cordGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#5B21B6" />
          </linearGradient>
          <linearGradient id="cordHighlight" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255,255,255,0)" />
            <stop offset="50%" stopColor="rgba(255,255,255,0.35)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
        </defs>

        {/* Left strand */}
        <path
          d="M 88 0 Q 70 50 100 122"
          fill="none"
          stroke="url(#cordGradient)"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M 88 0 Q 70 50 100 122"
          fill="none"
          stroke="url(#cordHighlight)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Right strand */}
        <path
          d="M 112 0 Q 130 50 100 122"
          fill="none"
          stroke="url(#cordGradient)"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M 112 0 Q 130 50 100 122"
          fill="none"
          stroke="url(#cordHighlight)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>

      {/* Hanging assembly: clip + card. Pivot at top center for sway */}
      <div
        className="relative z-0 -mt-3 flex w-full flex-col items-center origin-top animate-sway"
        style={{ transformOrigin: '50% 0%' }}
      >
        {/* Metal clip */}
        <div className="relative z-10 flex flex-col items-center">
          {/* Top clamp */}
          <div className="relative h-3 w-10 rounded-t-md bg-gradient-to-b from-slate-200 via-slate-300 to-slate-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_1px_2px_rgba(0,0,0,0.2)]">
            <div className="absolute inset-x-1.5 top-1 h-px rounded-full bg-slate-500/40" />
          </div>
          {/* Bottom clamp + ring */}
          <div className="relative -mt-px flex h-5 w-12 items-center justify-center rounded-b-md bg-gradient-to-b from-slate-300 via-slate-400 to-slate-500 shadow-[0_2px_4px_rgba(0,0,0,0.18)]">
            <div className="h-2.5 w-2.5 rounded-full border-[2px] border-slate-200 bg-slate-600 shadow-inner" />
          </div>
        </div>

        {/* Connector to card */}
        <div className="relative -mt-0.5 h-3 w-1 rounded-b-sm bg-slate-400/80" />

        {/* Photo card */}
        <div className="relative w-full overflow-hidden rounded-2xl border border-hairline bg-white shadow-lift">
          {/* Card top accent strip */}
          <div className="h-1.5 w-full bg-gradient-to-r from-accent via-purple-500 to-accent" />

          {!imgError ? (
            <div
              className="w-full overflow-hidden bg-accent-soft"
              style={{ aspectRatio: '4 / 5' }}
            >
              <img
                src="/profile.png"
                alt={`${profile.name} headshot`}
                className="h-full w-full select-none object-cover object-top"
                onError={() => setImgError(true)}
                draggable={false}
                loading="eager"
              />
            </div>
          ) : (
            <div
              className="flex w-full items-center justify-center bg-gradient-to-br from-accent-soft to-white"
              style={{ aspectRatio: '4 / 5' }}
            >
              <span className="text-7xl font-bold text-accent">
                {profile.shortName.charAt(0)}
              </span>
            </div>
          )}

          {/* Card bottom name strip — like an ID badge */}
          <div className="flex items-center justify-between gap-2 border-t border-hairline bg-white px-4 py-3">
            <div className="min-w-0">
              <div className="truncate text-sm font-bold tracking-tightish text-ink">
                {profile.name}
                <span className="text-accent">.</span>
              </div>
              <div className="truncate text-[11px] font-medium text-slateGray">
                {profile.role}
              </div>
            </div>
            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-accent/10 text-[10px] font-bold text-accent">
              ID
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
