import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'
import { EASE } from '@/utils/motion'

/**
 * ProgressBar — fills to `value`% when scrolled into view, with a soft
 * shimmer sweeping across the fill.
 */
export function ProgressBar({ value = 0, className, color, delay = 0 }) {
  return (
    <div
      className={cn(
        'relative h-1.5 w-full overflow-hidden rounded-full border border-border bg-[var(--glass-bg)]',
        className
      )}
    >
      <motion.div
        className="absolute inset-y-0 left-0 rounded-full"
        style={{
          background:
            color ?? 'linear-gradient(90deg, var(--primary), var(--secondary))',
        }}
        initial={{ width: 0 }}
        whileInView={{ width: `${value}%` }}
        viewport={{ once: true, margin: '0px 0px -10% 0px' }}
        transition={{ duration: 1.2, ease: EASE, delay }}
      >
        <span className="absolute inset-0 animate-shimmer bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.35),transparent)] bg-[length:200%_100%]" />
      </motion.div>
    </div>
  )
}
