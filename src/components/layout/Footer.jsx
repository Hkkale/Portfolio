import { FiArrowUp } from 'react-icons/fi'
import { navLinks, profile, socials } from '@/data'
import { useLenis } from '@/hooks/useLenis'
import { Reveal } from '@/components/animations/Reveal'
import { cn } from '@/utils/cn'

export function Footer() {
  const year = new Date().getFullYear()
  const { scrollTo } = useLenis()

  return (
    <footer className="relative overflow-hidden border-t border-border">
      {/* soft glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-primary/15 blur-[120px]"
      />

      <div className="section-padding mx-auto max-w-6xl py-16">
        <Reveal className="flex flex-col gap-12 lg:flex-row lg:justify-between">
          {/* Brand */}
          <div className="max-w-sm">
            <button
              onClick={() => scrollTo(0, { offset: 0 })}
              className="flex items-center gap-2.5"
              aria-label="Back to top"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-border-strong bg-[var(--glass-bg)] font-display text-base font-semibold text-gradient">
                {profile.initials}
              </span>
              <span className="font-display text-lg font-semibold tracking-tight">
                {profile.name}
              </span>
            </button>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {profile.tagline}
            </p>
            <p className="mt-4 text-sm text-subtle">{profile.location}</p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <h4 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-subtle">
                Navigate
              </h4>
              <ul className="flex flex-col gap-2.5">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => scrollTo(`#${link.id}`)}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-subtle">
                Connect
              </h4>
              <ul className="flex flex-col gap-2.5">
                {socials.map((s) => (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      target={s.href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <s.icon className="text-sm transition-transform group-hover:scale-110" />
                      {s.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h4 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-subtle">
                Get in touch
              </h4>
              <a
                href={`mailto:${profile.email}`}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {profile.email}
              </a>
            </div>
          </div>
        </Reveal>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="text-xs text-subtle">
            © {year} {profile.name}. Crafted with React, Tailwind & Framer Motion.
          </p>
          <button
            onClick={() => scrollTo(0, { offset: 0 })}
            className={cn(
              'group inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs text-muted-foreground transition-colors hover:border-primary hover:text-foreground'
            )}
          >
            Back to top
            <FiArrowUp className="transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}
