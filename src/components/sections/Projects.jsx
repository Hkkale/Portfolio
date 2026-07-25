import { useState } from 'react'
import {
  FiArrowUpRight,
  FiCheck,
  FiExternalLink,
  FiGithub,
  FiLock,
  FiStar,
} from 'react-icons/fi'
import { projects, socials } from '@/data'

const githubUrl = socials.find((s) => s.name === 'GitHub')?.href ?? 'https://github.com/Hkkale'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SpotlightCard } from '@/components/ui/SpotlightCard'
import { TiltCard } from '@/components/ui/TiltCard'
import { Reveal } from '@/components/animations/Reveal'
import { Chip } from '@/components/ui/Chip'
import { cn } from '@/utils/cn'

/* Browser-chrome mock that shows the screenshot, or an elegant fallback. */
function ProjectImage({ project, className }) {
  const [ok, setOk] = useState(Boolean(project.image))
  return (
    <div className={cn('overflow-hidden rounded-xl border border-border bg-card-2', className)}>
      <div className="flex items-center gap-1.5 border-b border-border px-3 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
        <span className="ml-3 truncate rounded-md bg-[var(--glass-bg)] px-2 py-0.5 font-mono text-[0.65rem] text-subtle">
          {project.title.toLowerCase().replace(/\s+/g, '')}.app
        </span>
      </div>
      <div className="relative aspect-[16/10] w-full">
        {ok ? (
          <img
            src={project.image}
            onError={() => setOk(false)}
            alt={`${project.title} preview`}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <div
            className="flex h-full w-full flex-col items-center justify-center gap-2"
            style={{
              background:
                'radial-gradient(circle at 30% 20%, color-mix(in oklch, var(--primary) 22%, transparent), transparent 60%), radial-gradient(circle at 80% 85%, color-mix(in oklch, var(--secondary) 18%, transparent), transparent 60%)',
            }}
          >
            <span className="font-display text-3xl font-semibold text-gradient">
              {project.title}
            </span>
            <span className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-subtle">
              {project.isPlaceholder ? 'add screenshot' : 'preview'}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}

/* A link button that degrades gracefully when the URL isn't set yet. */
function LinkButton({ href, icon: Icon, label, pending }) {
  if (!href) {
    return (
      <span className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-full border border-border px-3.5 py-1.5 text-xs text-subtle">
        <FiLock className="text-[0.8rem]" />
        {pending}
      </span>
    )
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="hover"
      className="inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-1.5 text-xs text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
    >
      <Icon className="text-[0.85rem]" />
      {label}
    </a>
  )
}

function PlaceholderBadge() {
  return (
    <span className="absolute right-4 top-4 z-20 rounded-full border border-dashed border-amber-400/50 bg-amber-400/10 px-2.5 py-1 text-[0.6rem] font-medium uppercase tracking-wider text-amber-400 backdrop-blur">
      Placeholder
    </span>
  )
}

export function Projects() {
  const featured = projects.find((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)

  return (
    <Section id="projects">
      <SectionHeading
        eyebrow="Projects"
        title={
          <>
            Things I&apos;ve <span className="text-gradient">built</span>
          </>
        }
        description="A selection of work. Each project pairs a thoughtful backend with a polished, responsive interface."
      />

      {/* Featured */}
      {featured && (
        <Reveal className="mt-14">
          <div className="glass relative grid gap-8 rounded-3xl p-6 lg:grid-cols-2 lg:p-8">
            {featured.isPlaceholder && <PlaceholderBadge />}
            <div className="order-2 flex flex-col justify-center lg:order-1">
              <div className="flex items-center gap-2 text-xs font-medium text-primary">
                <FiStar className="fill-primary" />
                Featured Project
                <span className="text-subtle">· {featured.category}</span>
              </div>
              <h3 className="mt-3 text-2xl font-semibold sm:text-3xl">
                {featured.title}
                <span className="ml-2 text-lg font-normal text-muted-foreground">
                  {featured.subtitle}
                </span>
              </h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                {featured.description}
              </p>
              <ul className="mt-5 space-y-2">
                {featured.features.map((f) => (
                  <li key={f} className="flex gap-2.5 text-sm text-muted-foreground">
                    <FiCheck className="mt-0.5 shrink-0 text-primary" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                {featured.stack.map((t) => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </div>
              <div className="mt-6 flex gap-3">
                <LinkButton href={featured.links.github} icon={FiGithub} label="View Code" pending="Repo soon" />
                <LinkButton href={featured.links.demo} icon={FiExternalLink} label="Live Demo" pending="Demo soon" />
              </div>
            </div>
            <div className="order-1 lg:order-2 lg:self-center">
              <ProjectImage project={featured} />
            </div>
          </div>
        </Reveal>
      )}

      {/* Grid */}
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {rest.map((project, i) => (
          <Reveal key={project.id} delay={i * 0.08}>
            <TiltCard className="group h-full" intensity={6}>
              <SpotlightCard className="relative flex h-full flex-col p-5">
                {project.isPlaceholder && <PlaceholderBadge />}
                <ProjectImage project={project} />
                <div className="mt-5 flex flex-1 flex-col">
                  <div className="flex items-baseline gap-2">
                    <h3 className="text-xl font-semibold">{project.title}</h3>
                    <span className="text-sm text-subtle">{project.subtitle}</span>
                  </div>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.stack.map((t) => (
                      <Chip key={t}>{t}</Chip>
                    ))}
                  </div>
                  <div className="mt-5 flex gap-3">
                    <LinkButton href={project.links.github} icon={FiGithub} label="Code" pending="Soon" />
                    <LinkButton href={project.links.demo} icon={FiExternalLink} label="Demo" pending="Soon" />
                  </div>
                </div>
              </SpotlightCard>
            </TiltCard>
          </Reveal>
        ))}

        {/* "More on GitHub" CTA — keeps the grid balanced and points to real work */}
        <Reveal delay={rest.length * 0.08}>
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="hover"
            className="group flex h-full min-h-[240px] flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-border-strong bg-[var(--glass-bg)] p-8 text-center transition-colors duration-300 hover:border-primary"
          >
            <span className="grid h-14 w-14 place-items-center rounded-2xl border border-border bg-background text-2xl text-foreground transition-transform duration-300 group-hover:scale-110 group-hover:text-primary">
              <FiGithub />
            </span>
            <div>
              <h3 className="text-lg font-semibold">More on GitHub</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Explore my other repositories &amp; experiments
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-sm text-primary">
              Visit profile
              <FiArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </a>
        </Reveal>
      </div>
    </Section>
  )
}
