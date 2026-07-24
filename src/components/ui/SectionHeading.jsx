import { cn } from '@/utils/cn'
import { Reveal } from '@/components/animations/Reveal'

/**
 * SectionHeading — consistent eyebrow + title + description for every section.
 * `title` accepts a node so you can highlight words with <span className="text-gradient">.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  className,
}) {
  const centered = align === 'center'
  return (
    <div
      className={cn(
        'flex flex-col gap-5',
        centered ? 'items-center text-center' : 'items-start text-left',
        className
      )}
    >
      {eyebrow && (
        <Reveal>
          <span className="inline-flex items-center gap-2.5 rounded-full border border-border bg-[var(--glass-bg)] px-4 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-muted-foreground backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-[linear-gradient(90deg,var(--primary),var(--secondary))]" />
            {eyebrow}
          </span>
        </Reveal>
      )}
      <Reveal as="h2" delay={0.05} className="max-w-3xl text-4xl leading-[1.05] sm:text-5xl md:text-[3.4rem]">
        {title}
      </Reveal>
      {description && (
        <Reveal
          as="p"
          delay={0.1}
          className={cn(
            'text-base leading-relaxed text-muted-foreground sm:text-lg',
            centered ? 'max-w-2xl' : 'max-w-xl'
          )}
        >
          {description}
        </Reveal>
      )}
    </div>
  )
}
