import { useEffect } from 'react'
import { useMotionValue } from 'framer-motion'

/**
 * useMousePosition — tracks the pointer as Framer `MotionValue`s (x, y in px).
 * Uses motion values (not state) so consumers can bind to them without
 * re-rendering on every mouse move. Great for spotlight / glow effects.
 */
export function useMousePosition() {
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  useEffect(() => {
    const handle = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    window.addEventListener('mousemove', handle, { passive: true })
    return () => window.removeEventListener('mousemove', handle)
  }, [x, y])

  return { x, y }
}
