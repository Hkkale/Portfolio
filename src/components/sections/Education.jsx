import { FiCalendar, FiMapPin } from 'react-icons/fi'
import { FaGraduationCap } from 'react-icons/fa6'
import { education } from '@/data'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SpotlightCard } from '@/components/ui/SpotlightCard'
import { Reveal } from '@/components/animations/Reveal'

export function Education() {
  return (
    <Section id="education">
      <SectionHeading
        eyebrow="Education"
        title={
          <>
            Academic <span className="text-gradient">foundation</span>
          </>
        }
      />

      <div className="mx-auto mt-14 max-w-3xl space-y-5">
        {education.map((edu, i) => (
          <Reveal key={edu.degree} delay={i * 0.08}>
            <SpotlightCard className="flex flex-col gap-5 p-6 sm:flex-row sm:items-start sm:p-8">
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-border bg-[var(--glass-bg)] text-primary">
                <FaGraduationCap className="text-2xl" />
              </div>
              <div className="flex-1">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                  <h3 className="text-lg font-semibold">{edu.degree}</h3>
                  <span className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                    <FiCalendar className="text-[0.7rem]" />
                    {edu.period}
                  </span>
                </div>
                <p className="mt-1 text-primary">{edu.institution}</p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-subtle">
                  <FiMapPin className="text-[0.7rem]" />
                  {edu.location}
                </p>
                {edu.note && (
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {edu.note}
                  </p>
                )}
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
