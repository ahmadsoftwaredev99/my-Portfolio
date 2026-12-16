import { useReducedMotion } from 'framer-motion';

/**
 * Returns true if the user prefers reduced motion.
 */
export function useReducedMotionSafe() {
  return Boolean(useReducedMotion());
}
