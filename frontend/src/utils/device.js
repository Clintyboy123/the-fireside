// Phones and touch-only tablets get a lighter rendering path: the same design, built with effects their
// graphics chips handle comfortably (fewer and smaller blur/blend layers, no per-letter filters, no parallax).
// Measured on 2026-11-30: the full desktop smoke background alone needs ~71 MB of graphics memory at a
// phone's 3x pixel density, and the per-letter smoke headings added 78 animations the phone must repaint.
export const isLite =
  typeof window !== 'undefined' && window.matchMedia('(max-width: 767px), (hover: none) and (pointer: coarse)').matches;
