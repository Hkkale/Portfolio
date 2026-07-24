import { useMediaQuery } from './useMediaQuery'

/** True when the user has requested reduced motion at the OS level. */
export function usePrefersReducedMotion() {
  return useMediaQuery('(prefers-reduced-motion: reduce)')
}
