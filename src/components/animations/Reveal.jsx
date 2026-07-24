import { motion } from 'framer-motion'
import { fadeUp, transition as baseTransition, viewport } from '@/utils/motion'

/**
 * Reveal — scroll-triggered reveal wrapper. Defaults to a fade-up.
 * Pass any variants preset from utils/motion, plus an optional `delay`.
 *
 * @example <Reveal delay={0.1}><Card/></Reveal>
 */
export function Reveal({
  as = 'div',
  children,
  variants = fadeUp,
  delay = 0,
  className,
  once = true,
  ...rest
}) {
  const MotionTag = motion[as] ?? motion.div

  // Merge the delay into the visible transition without losing duration/ease.
  const merged = {
    hidden: variants.hidden,
    visible: {
      ...variants.visible,
      transition: { ...(variants.visible.transition ?? baseTransition), delay },
    },
  }

  return (
    <MotionTag
      className={className}
      variants={merged}
      initial="hidden"
      whileInView="visible"
      viewport={{ ...viewport, once }}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}
