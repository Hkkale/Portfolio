import { motion } from 'framer-motion'
import { EASE, viewport } from '@/utils/motion'
import { cn } from '@/utils/cn'

/**
 * TextReveal — reveals text word-by-word with a "rise from behind a mask"
 * effect. Accessible: the full string is exposed via aria-label while the
 * animated words are aria-hidden.
 */
export function TextReveal({
  text,
  className,
  wordClassName,
  as = 'span',
  delay = 0,
  stagger = 0.05,
  once = true,
}) {
  const MotionTag = motion[as] ?? motion.span
  const words = String(text).split(' ')

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
  }
  const word = {
    hidden: { y: '115%' },
    visible: { y: 0, transition: { duration: 0.8, ease: EASE } },
  }

  return (
    <MotionTag
      className={cn('inline', className)}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ ...viewport, once }}
      aria-label={text}
    >
      {words.map((w, i) => (
        <span
          key={`${w}-${i}`}
          aria-hidden="true"
          className="inline-flex overflow-hidden align-bottom"
        >
          <motion.span
            variants={word}
            className={cn('inline-block will-change-transform', wordClassName)}
          >
            {w}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  )
}
