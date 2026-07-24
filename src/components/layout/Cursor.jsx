import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

const INTERACTIVE = 'a, button, input, textarea, select, [data-cursor="hover"]'

/**
 * Cursor — a custom two-part cursor (dot + trailing ring). The ring lags via a
 * spring and expands over interactive elements. Only active on fine pointers
 * with motion enabled; native cursor is hidden via the `.has-custom-cursor`
 * class (added here so no-JS users keep their cursor).
 */
export function Cursor() {
  const fine = useMediaQuery('(pointer: fine)')
  const reduced = usePrefersReducedMotion()
  const enabled = fine && !reduced

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 260, damping: 28, mass: 0.5 })
  const ringY = useSpring(y, { stiffness: 260, damping: 28, mass: 0.5 })

  const [hovering, setHovering] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [hidden, setHidden] = useState(true)

  useEffect(() => {
    if (!enabled) return undefined
    const root = document.documentElement
    root.classList.add('has-custom-cursor')

    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setHidden(false)
      setHovering(Boolean(e.target.closest?.(INTERACTIVE)))
    }
    const down = () => setPressed(true)
    const up = () => setPressed(false)
    const leave = () => setHidden(true)

    window.addEventListener('mousemove', move, { passive: true })
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseup', up)
    document.addEventListener('mouseleave', leave)

    return () => {
      root.classList.remove('has-custom-cursor')
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup', up)
      document.removeEventListener('mouseleave', leave)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999]"
      style={{ opacity: hidden ? 0 : 1, transition: 'opacity 0.3s' }}
    >
      {/* Center dot */}
      <motion.div style={{ x, y }} className="fixed left-0 top-0">
        <motion.div
          animate={{ scale: pressed ? 0.6 : hovering ? 0 : 1 }}
          transition={{ duration: 0.2 }}
          className="-translate-x-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-foreground"
        />
      </motion.div>

      {/* Trailing ring */}
      <motion.div style={{ x: ringX, y: ringY }} className="fixed left-0 top-0">
        <motion.div
          animate={{ scale: pressed ? 0.8 : hovering ? 1.9 : 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 18 }}
          className="-translate-x-1/2 -translate-y-1/2 h-9 w-9 rounded-full border border-primary/70"
        />
      </motion.div>
    </div>
  )
}
