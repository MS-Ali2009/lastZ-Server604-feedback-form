/**
 * Reusable Framer Motion animation variants / presets.
 */

export const fadeInUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.8 },
});

export const fadeInScale = (delay = 0) => ({
  initial: { scale: 0.9, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
  transition: { delay, duration: 0.6 },
});

export const slideInFromTop = (delay = 0) => ({
  initial: { y: -100, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { duration: 0.8, delay },
});
