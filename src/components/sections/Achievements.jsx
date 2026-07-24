import { motion } from 'framer-motion'
import { FiAward, FiStar } from 'react-icons/fi'
import { achievements } from '@/data'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SpotlightCard } from '@/components/ui/SpotlightCard'
import { staggerContainer, fadeUp } from '@/utils/motion'

const certifications = achievements.filter((a) => a.category === 'Certification')
const honors = achievements.filter((a) => a.category === 'Honor')

function GroupLabel({ icon: Icon, children }) {
  return (
    <div className="mb-5 flex items-center gap-2 text-sm font-medium uppercase tracking-[0.15em] text-muted-foreground">
      <Icon className="text-primary" />
      {children}
    </div>
  )
}

export function Achievements() {
  return (
    <Section id="achievements">
      <SectionHeading
        eyebrow="Achievements"
        title={
          <>
            Milestones &amp; <span className="text-gradient">recognition</span>
          </>
        }
        description="Certifications and honors that mark the journey so far."
      />

      {/* Honors — metric-forward cards */}
      <div className="mt-14">
        <GroupLabel icon={FiStar}>Honors &amp; Awards</GroupLabel>
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {honors.map((item) => {
            const Icon = item.icon
            return (
              <motion.div key={item.title} variants={fadeUp}>
                <SpotlightCard className="h-full p-6">
                  <div className="flex items-start justify-between">
                    <div
                      className="grid h-11 w-11 place-items-center rounded-xl border border-border bg-[var(--glass-bg)]"
                      style={{ color: item.accent }}
                    >
                      <Icon className="text-xl" />
                    </div>
                    {item.metric && (
                      <span className="font-display text-2xl font-semibold text-gradient">
                        {item.metric}
                      </span>
                    )}
                  </div>
                  <h4 className="mt-4 font-semibold leading-snug">{item.title}</h4>
                  <p className="mt-1 text-sm text-muted-foreground">{item.issuer}</p>
                </SpotlightCard>
              </motion.div>
            )
          })}
        </motion.div>
      </div>

      {/* Certifications */}
      <div className="mt-12">
        <GroupLabel icon={FiAward}>Certifications</GroupLabel>
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2"
        >
          {certifications.map((item) => {
            const Icon = item.icon
            return (
              <motion.div key={item.title} variants={fadeUp}>
                <SpotlightCard className="flex h-full items-center gap-4 p-5">
                  <div
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-border bg-[var(--glass-bg)]"
                    style={{ color: item.accent }}
                  >
                    <Icon className="text-2xl" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold leading-snug">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.issuer}</p>
                  </div>
                  {item.date && (
                    <span className="shrink-0 font-mono text-xs text-subtle">
                      {item.date}
                    </span>
                  )}
                </SpotlightCard>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </Section>
  )
}
