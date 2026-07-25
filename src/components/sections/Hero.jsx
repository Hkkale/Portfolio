import { useState } from 'react'
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'
import { FiArrowDown, FiArrowRight, FiDownload, FiMapPin } from 'react-icons/fi'
import { marqueeTech, profile, socials } from '@/data'
import { Button } from '@/components/ui/Button'
import { Marquee } from '@/components/ui/Marquee'
import { TypingText } from '@/components/animations/TypingText'
import { Particles } from '@/components/animations/Particles'
import { useLenis } from '@/hooks/useLenis'
import { EASE } from '@/utils/motion'
import { cn } from '@/utils/cn'

/* Entrance timing */
const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
}
const item = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
}

/** Profile photo with a graceful initials fallback if the image is missing. */
function HeroPhoto({ style }) {
  const [ok, setOk] = useState(true)
  return (
    <motion.div style={style} className="relative">
      {/* rotating gradient ring */}
      <div className="absolute -inset-4 -z-10 rounded-[2rem] opacity-70 blur-2xl [background:conic-gradient(from_0deg,var(--primary),var(--secondary),var(--tertiary),var(--primary))] animate-spin-slow" />
      <div className="relative overflow-hidden rounded-[1.75rem] border border-border-strong bg-card-2 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)]">
        <div className="aspect-[4/5] w-64 sm:w-72 lg:w-80">
          {ok ? (
            <img
              src={profile.avatar}
              onError={() => setOk(false)}
              alt={`${profile.name} — ${profile.title}`}
              width={320}
              height={400}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_30%,var(--card-2),var(--background))]">
              <span className="font-display text-7xl font-semibold text-gradient">
                {profile.initials}
              </span>
              <span className="mt-2 font-mono text-[0.65rem] uppercase tracking-[0.3em] text-subtle">
                {/* TODO: add /public/profile.jpg */}
                add profile.jpg
              </span>
            </div>
          )}
        </div>
        {/* glass sheen */}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(160deg,rgba(255,255,255,0.12),transparent_40%)]" />
      </div>
    </motion.div>
  )
}

/** A floating glass chip carrying a tech icon, with independent parallax. */
function FloatingChip({ tech, className, x, y, delay }) {
  const Icon = tech.icon
  return (
    <motion.div
      style={{ x, y }}
      className={cn('absolute z-20 hidden md:block', className)}
    >
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay }}
        className="glass flex items-center gap-2 rounded-2xl px-3.5 py-2.5 shadow-[0_16px_40px_-20px_rgba(0,0,0,0.6)]"
      >
        <Icon className="text-xl" style={{ color: tech.color }} />
        <span className="text-xs font-medium text-foreground">{tech.name}</span>
      </motion.div>
    </motion.div>
  )
}

export function Hero() {
  const { scrollTo } = useLenis()

  // Mouse parallax (motion values → no re-renders)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 16 })
  const sy = useSpring(my, { stiffness: 60, damping: 16 })

  const photoX = useTransform(sx, [-0.5, 0.5], [-16, 16])
  const photoY = useTransform(sy, [-0.5, 0.5], [-16, 16])
  const chipA = useTransform(sx, [-0.5, 0.5], [26, -26])
  const chipAy = useTransform(sy, [-0.5, 0.5], [20, -20])
  const chipB = useTransform(sx, [-0.5, 0.5], [-30, 30])
  const chipBy = useTransform(sy, [-0.5, 0.5], [-16, 16])

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <section
      id="home"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative flex min-h-screen flex-col overflow-hidden pt-28 pb-0"
    >
      <Particles className="opacity-70" />

      {/* Content area — grows to fill and vertically centers the hero copy */}
      <div className="relative flex flex-1 items-center">
        <div className="section-padding mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        {/* ---------- Left: copy ---------- */}
        <motion.div variants={container} initial="hidden" animate="visible">
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-border bg-[var(--glass-bg)] px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {profile.availability}
            </span>
          </motion.div>

          <motion.p
            variants={item}
            className="mt-6 font-mono text-sm text-muted-foreground"
          >
            Hi, I&apos;m
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-1 text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl"
          >
            {profile.firstName}{' '}
            <span className="text-gradient-animated">{profile.lastName}</span>
          </motion.h1>

          <motion.div
            variants={item}
            className="mt-4 flex items-center gap-2 text-xl font-medium text-muted-foreground sm:text-2xl"
          >
            <span className="text-foreground">
              <TypingText words={profile.roles} />
            </span>
          </motion.div>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            {profile.summary}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-6 flex items-center gap-2 text-sm text-subtle"
          >
            <FiMapPin className="text-primary" />
            {profile.location}
          </motion.div>

          {/* CTAs */}
          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <Button href={profile.resumeUrl} icon={FiDownload} iconPosition="left" external>
              Download Résumé
            </Button>
            <Button variant="secondary" icon={FiArrowRight} onClick={() => scrollTo('#contact')}>
              Get in touch
            </Button>
          </motion.div>

          {/* Socials */}
          <motion.div variants={item} className="mt-8 flex items-center gap-3">
            {socials.map((s, i) => (
              <motion.a
                key={s.name}
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                aria-label={s.name}
                data-cursor="hover"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + i * 0.08 }}
                whileHover={{ y: -4 }}
                className="grid h-11 w-11 place-items-center rounded-full border border-border bg-[var(--glass-bg)] text-muted-foreground backdrop-blur transition-colors hover:border-primary hover:text-primary"
              >
                <s.icon className="text-lg" />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* ---------- Right: photo + floating chips ---------- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: EASE, delay: 0.3 }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative">
            <HeroPhoto style={{ x: photoX, y: photoY }} />
            <FloatingChip
              tech={marqueeTech[0]}
              x={chipA}
              y={chipAy}
              delay={0}
              className="-left-10 top-10"
            />
            <FloatingChip
              tech={marqueeTech[2]}
              x={chipB}
              y={chipBy}
              delay={1.2}
              className="-right-8 top-1/3"
            />
            <FloatingChip
              tech={marqueeTech[1]}
              x={chipA}
              y={chipBy}
              delay={0.6}
              className="-bottom-6 left-4"
            />
          </div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.button
        onClick={() => scrollTo('#about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        aria-label="Scroll to About"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-subtle lg:flex"
      >
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.3em]">
          Scroll
        </span>
        <span className="flex h-9 w-5 justify-center rounded-full border border-border pt-1.5">
          <span className="h-1.5 w-1 rounded-full bg-primary animate-scroll-hint" />
        </span>
      </motion.button>
      </div>

      {/* Tech marquee — normal flow at the bottom with breathing room above */}
      <div className="mt-10 border-y border-border bg-[var(--glass-bg)] py-4 backdrop-blur sm:mt-16">
        <Marquee duration={38}>
          {marqueeTech.map((t) => (
            <span
              key={t.name}
              className="flex items-center gap-2.5 text-muted-foreground"
            >
              <t.icon className="text-lg" style={{ color: t.color }} />
              <span className="text-sm font-medium">{t.name}</span>
              <span className="ml-4 text-subtle">/</span>
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  )
}
