import { motion } from 'framer-motion'
import { stats } from '@/data'
import { Counter } from '@/components/ui/Counter'
import { staggerContainer, fadeUp } from '@/utils/motion'
import { cn } from '@/utils/cn'

/** Stats — animated headline metrics band. */
export function Stats() {
  return (
    <section className="section-padding relative mx-auto max-w-6xl">
      <motion.div
        variants={staggerContainer(0.12)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '0px 0px -10% 0px' }}
        className="glass grid grid-cols-2 gap-y-8 rounded-3xl border-border px-6 py-10 sm:px-10 lg:grid-cols-4"
      >
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            variants={fadeUp}
            className={cn(
              'flex flex-col items-center text-center lg:items-start lg:text-left',
              i !== stats.length - 1 && 'lg:border-r lg:border-border'
            )}
          >
            <div className="font-display text-4xl font-semibold text-gradient sm:text-5xl">
              <Counter value={s.value} suffix={s.suffix} />
            </div>
            <div className="mt-2 text-sm font-medium text-foreground">
              {s.label}
            </div>
            <div className="mt-0.5 text-xs text-subtle">{s.hint}</div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
