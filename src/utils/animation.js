// Shared animation tokens — use these across all components for consistency.

// Standard easing curve (ease-out expo feel)
export const EASE = [0.22, 1, 0.36, 1];

// Duration scale
export const DUR = {
  fast: 0.3,   // micro interactions, tooltips, exit
  base: 0.6,   // standard block entrance
  slow: 0.7,   // headings, hero elements
};

// Pre-built transition presets
export const t = {
  base:  { duration: DUR.base, ease: EASE },
  slow:  { duration: DUR.slow, ease: EASE },
  fast:  { duration: DUR.fast, ease: EASE },
  label: { duration: DUR.base, ease: EASE },           // section labels
  stagger: (i, base = 0) => ({
    duration: DUR.base,
    ease: EASE,
    delay: base + i * 0.06,
  }),
};
