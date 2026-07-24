import { useRef } from 'react'
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion'
import { cn } from '@/utils/cn'

/**
 * SpotlightCard — glass card with a radial glow that follows the cursor.
 * The glow fades in on hover (via group-hover opacity).
 */
export function SpotlightCard({
  children,
  className,
  spotlightColor = 'rgba(124,108,255,0.16)',
  radius = 340,
  ...rest
}) {
  const mouseX = useMotionValue(-radius)
  const mouseY = useMotionValue(-radius)

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left)
    mouseY.set(e.clientY - rect.top)
  }

  const background = useMotionTemplate`radial-gradient(${radius}px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 72%)`

  return (
    <div
      onMouseMove={handleMouseMove}
      className={cn('group relative overflow-hidden rounded-2xl glass', className)}
      {...rest}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}
