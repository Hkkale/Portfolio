import { FiBriefcase, FiCheck, FiMapPin } from 'react-icons/fi'
import { experience } from '@/data'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SpotlightCard } from '@/components/ui/SpotlightCard'
import { Reveal } from '@/components/animations/Reveal'
import { Chip } from '@/components/ui/Chip'
import { cn } from '@/utils/cn'

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeading
        eyebrow="Experience"
        title={
          <>
            Professional <span className="text-gradient">journey</span>
          </>
        }
        description="Building production software across the stack — from Spring Boot services to responsive React front-ends."
      />

      <div className="relative mx-auto mt-14 max-w-3xl">
        {/* Vertical line */}
        <span
          aria-hidden="true"
          className="absolute left-[9px] top-2 h-[calc(100%-2.5rem)] w-px bg-gradient-to-b from-primary/60 via-border to-transparent md:left-[11px]"
        />

        <div className="space-y-8">
          {experience.map((job, i) => (
            <Reveal key={`${job.company}-${i}`} delay={i * 0.08} className="relative pl-10 md:pl-14">
              {/* Node */}
              <span
                className={cn(
                  'absolute left-0 top-1.5 grid h-5 w-5 place-items-center rounded-full border bg-background md:h-6 md:w-6',
                  job.current ? 'border-emerald-400' : 'border-border-strong'
                )}
              >
                {job.current ? (
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                ) : (
                  <span className="h-2 w-2 rounded-full bg-primary" />
                )}
              </span>

              <SpotlightCard className="p-6">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold">{job.role}</h3>
                    <p className="mt-0.5 flex items-center gap-2 text-sm text-primary">
                      <FiBriefcase className="text-xs" />
                      {job.company}
                    </p>
                  </div>
                  <div className="flex flex-col gap-1 sm:items-end">
                    <span className="font-mono text-xs text-muted-foreground">
                      {job.period}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-subtle">
                      <FiMapPin className="text-[0.7rem]" />
                      {job.location}
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-sm text-muted-foreground">{job.summary}</p>

                <ul className="mt-4 space-y-2">
                  {job.highlights.map((h) => (
                    <li key={h} className="flex gap-2.5 text-sm text-muted-foreground">
                      <FiCheck className="mt-0.5 shrink-0 text-primary" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {job.stack.map((tech) => (
                    <Chip key={tech}>{tech}</Chip>
                  ))}
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
