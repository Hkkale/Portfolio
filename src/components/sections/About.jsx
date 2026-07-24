import { motion } from 'framer-motion'
import { FiServer, FiShare2, FiLayout, FiShield, FiArrowRight } from 'react-icons/fi'
import { about, profile } from '@/data'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SpotlightCard } from '@/components/ui/SpotlightCard'
import { Reveal } from '@/components/animations/Reveal'
import { Button } from '@/components/ui/Button'
import { useLenis } from '@/hooks/useLenis'
import { staggerContainer, fadeUp } from '@/utils/motion'

// Icons paired to the strengths in data/profile.js (same order).
const strengthIcons = [FiServer, FiShare2, FiLayout, FiShield]

export function About() {
  const { scrollTo } = useLenis()

  return (
    <Section id="about">
      <SectionHeading
        align="left"
        eyebrow="About"
        title={
          <>
            Turning ideas into <span className="text-gradient">shipped software</span>
          </>
        }
      />

      <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Narrative */}
        <div>
          <div className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {about.intro.map((para, i) => (
              <Reveal as="p" key={i} delay={i * 0.08}>
                {para}
              </Reveal>
            ))}
          </div>

          {/* Passion pull-quote */}
          <Reveal
            delay={0.15}
            className="relative mt-8 rounded-2xl border-l-2 border-primary bg-[var(--glass-bg)] p-5 pl-6"
          >
            <p className="text-[0.95rem] italic leading-relaxed text-foreground/90">
              “{about.passion}”
            </p>
          </Reveal>

          <Reveal delay={0.2} className="mt-8">
            <p className="text-sm uppercase tracking-[0.2em] text-subtle">
              Career objective
            </p>
            <p className="mt-2 text-base text-muted-foreground">
              {about.objective}
            </p>
          </Reveal>

          <Reveal delay={0.25} className="mt-8 flex flex-wrap gap-3">
            <Button icon={FiArrowRight} onClick={() => scrollTo('#experience')}>
              See my experience
            </Button>
            <Button variant="outline" href={profile.resumeUrl} external>
              Résumé
            </Button>
          </Reveal>
        </div>

        {/* Strength cards */}
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '0px 0px -12% 0px' }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          {about.strengths.map((s, i) => {
            const Icon = strengthIcons[i] ?? FiServer
            return (
              <motion.div key={s.title} variants={fadeUp}>
                <SpotlightCard className="h-full p-6">
                  <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl border border-border bg-[var(--glass-bg)] text-primary">
                    <Icon className="text-xl" />
                  </div>
                  <h3 className="text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {s.description}
                  </p>
                </SpotlightCard>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </Section>
  )
}
