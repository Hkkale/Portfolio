import { useEffect, useState } from 'react'
import { animate, motion } from 'framer-motion'
import { profile } from '@/data'

/**
 * LoadingScreen — a brief, elegant intro overlay. Counts to 100 then calls
 * `onComplete`; the parent removes it via AnimatePresence so the exit
 * (slide-up reveal) plays. Duration is short to avoid hurting perceived perf.
 */
export function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const controls = animate(0, 100, {
      duration: 1.5,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setProgress(Math.round(v)),
      onComplete: () => onComplete?.(),
    })
    return () => controls.stop()
  }, [onComplete])

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
      exit={{ y: '-100%' }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      {/* Monogram */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative mb-8"
      >
        <div className="grid h-20 w-20 place-items-center rounded-2xl border border-border-strong bg-[var(--glass-bg)] backdrop-blur">
          <span className="font-display text-3xl font-semibold text-gradient">
            {profile.initials}
          </span>
        </div>
        <div className="absolute inset-0 -z-10 rounded-2xl bg-primary/30 blur-2xl" />
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mb-6 font-mono text-xs uppercase tracking-[0.35em] text-muted-foreground"
      >
        {profile.name}
      </motion.p>

      {/* Progress */}
      <div className="relative h-[2px] w-56 overflow-hidden rounded-full bg-border">
        <motion.div
          className="absolute inset-y-0 left-0 bg-[linear-gradient(90deg,var(--primary),var(--secondary))]"
          style={{ width: `${progress}%` }}
        />
      </div>
      <span className="mt-3 font-mono text-xs text-subtle tabular-nums">
        {progress}%
      </span>
    </motion.div>
  )
}
