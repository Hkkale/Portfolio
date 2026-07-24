import { motion } from 'framer-motion'
import { skillCategories } from '@/data'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SpotlightCard } from '@/components/ui/SpotlightCard'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { staggerContainer, fadeUp } from '@/utils/motion'

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        eyebrow="Skills"
        title={
          <>
            My technical <span className="text-gradient">toolbox</span>
          </>
        }
        description="A full-stack skill set spanning the Java/Spring backend, modern React front-ends, and the databases & tooling that tie them together."
      />

      <motion.div
        variants={staggerContainer(0.08)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '0px 0px -10% 0px' }}
        className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
      >
        {skillCategories.map((cat) => {
          const CatIcon = cat.icon
          return (
            <motion.div key={cat.name} variants={fadeUp}>
              <SpotlightCard className="h-full p-6">
                <div className="mb-6 flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-xl border border-border bg-[var(--glass-bg)] text-primary">
                    <CatIcon className="text-xl" />
                  </div>
                  <div>
                    <h3 className="font-semibold leading-tight">{cat.name}</h3>
                    <p className="text-xs text-subtle">{cat.blurb}</p>
                  </div>
                </div>

                <ul className="space-y-4">
                  {cat.skills.map((skill, i) => {
                    const Icon = skill.icon
                    return (
                      <li key={skill.name}>
                        <div className="mb-1.5 flex items-center justify-between">
                          <span className="flex items-center gap-2 text-sm text-foreground">
                            <Icon
                              className="text-base"
                              style={{ color: skill.color }}
                            />
                            {skill.name}
                          </span>
                          <span className="font-mono text-xs text-subtle">
                            {skill.level}%
                          </span>
                        </div>
                        <ProgressBar
                          value={skill.level}
                          delay={i * 0.05}
                          color={`linear-gradient(90deg, ${skill.color}, var(--primary))`}
                        />
                      </li>
                    )
                  })}
                </ul>
              </SpotlightCard>
            </motion.div>
          )
        })}
      </motion.div>
    </Section>
  )
}
