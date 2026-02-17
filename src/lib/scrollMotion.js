/**
 * Shared scroll-triggered animation config: slower, smoother animations
 * that feel intentional and polished.
 */

// Start animating when this fraction of the element is visible (0–1).
// Lower = triggers earlier, giving more "runway" as user scrolls.
export const viewportConfig = {
  once: true,
  amount: 0.18,
  margin: '-40px',
};

// Slower, smoother transition for scroll-in animations.
export const scrollTransition = {
  duration: 1.05,
  ease: [0.25, 0.46, 0.45, 0.94], // easeOut-style
};

// Slightly larger initial offset so the motion is more noticeable
// and the longer duration feels intentional.
export const slideUpInitial = { opacity: 0, y: 40 };
export const slideUpInView = { opacity: 1, y: 0 };

export const slideLeftInitial = { opacity: 0, x: -36 };
export const slideLeftInView = { opacity: 1, x: 0 };

// For scale-based entrances (e.g. cards)
export const scaleInitial = { opacity: 0, scale: 0.92 };
export const scaleInView = { opacity: 1, scale: 1 };

// Stagger delay per item (seconds)
export const staggerDelay = 0.12;
