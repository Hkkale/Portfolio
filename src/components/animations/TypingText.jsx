import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

/**
 * TypingText — types and deletes an array of strings on a loop.
 * Falls back to static text when the user prefers reduced motion.
 */
export function TypingText({
  words = [],
  typingSpeed = 75,
  deletingSpeed = 38,
  pause = 1700,
  className,
  cursorClassName,
}) {
  const reduced = usePrefersReducedMotion()
  const [index, setIndex] = useState(0)
  const [subIndex, setSubIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduced || words.length === 0) return undefined
    const current = words[index]

    // Finished typing → hold, then start deleting.
    if (!deleting && subIndex === current.length) {
      const t = setTimeout(() => setDeleting(true), pause)
      return () => clearTimeout(t)
    }
    // Finished deleting → advance to next word.
    if (deleting && subIndex === 0) {
      setDeleting(false)
      setIndex((i) => (i + 1) % words.length)
      return undefined
    }
    const t = setTimeout(
      () => setSubIndex((s) => s + (deleting ? -1 : 1)),
      deleting ? deletingSpeed : typingSpeed
    )
    return () => clearTimeout(t)
  }, [subIndex, deleting, index, words, typingSpeed, deletingSpeed, pause, reduced])

  const display = reduced ? (words[0] ?? '') : (words[index] ?? '').slice(0, subIndex)

  return (
    <span className={className} aria-live="polite">
      {display}
      <motion.span
        aria-hidden="true"
        className={cn(
          'ml-0.5 inline-block h-[1em] w-[3px] translate-y-[0.12em] rounded-full bg-primary',
          cursorClassName
        )}
        animate={{ opacity: [1, 1, 0, 0] }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear', times: [0, 0.5, 0.5, 1] }}
      />
    </span>
  )
}
