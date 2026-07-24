import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiCommand, FiMenu, FiX } from 'react-icons/fi'
import { navLinks, profile } from '@/data'
import { useScrollSpy } from '@/hooks/useScrollSpy'
import { useLenis } from '@/hooks/useLenis'
import { ThemeToggle } from './ThemeToggle'
import { Button } from '@/components/ui/Button'
import { cn } from '@/utils/cn'

const ids = navLinks.map((l) => l.id)

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useScrollSpy(ids)
  const { scrollTo } = useLenis()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const go = (id) => {
    setOpen(false)
    scrollTo(`#${id}`)
  }

  const openPalette = () =>
    window.dispatchEvent(new CustomEvent('command-palette:open'))

  return (
    <>
      <motion.header
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
      >
        <nav
          className={cn(
            'flex w-full max-w-6xl items-center justify-between gap-4 rounded-full border px-3 py-2.5 transition-all duration-500 sm:px-4',
            scrolled
              ? 'glass border-border shadow-[0_12px_40px_-24px_rgba(0,0,0,0.7)]'
              : 'border-transparent bg-transparent'
          )}
        >
          {/* Monogram / name */}
          <button
            onClick={() => go('home')}
            className="group flex items-center gap-2.5"
            aria-label="Back to top"
            data-cursor="hover"
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl border border-border-strong bg-[var(--glass-bg)] font-display text-sm font-semibold text-gradient transition-transform duration-300 group-hover:scale-105">
              {profile.initials}
            </span>
            <span className="hidden font-display text-sm font-semibold tracking-tight sm:block">
              {profile.firstName}
              <span className="text-muted-foreground">.dev</span>
            </span>
          </button>

          {/* Desktop links with animated active pill */}
          <ul className="hidden items-center gap-0.5 lg:flex">
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => go(link.id)}
                  className={cn(
                    'relative rounded-full px-4 py-2 text-sm transition-colors duration-200',
                    active === link.id
                      ? 'text-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  {active === link.id && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full border border-border bg-[var(--glass-highlight)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={openPalette}
              className="hidden items-center gap-2 rounded-full border border-border bg-[var(--glass-bg)] px-3 py-2 text-xs text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground md:flex"
              aria-label="Open command palette"
            >
              <FiCommand className="text-sm" />
              <span className="font-mono">⌘K</span>
            </button>
            <ThemeToggle />
            <Button
              size="sm"
              onClick={() => go('contact')}
              className="hidden sm:inline-flex"
            >
              Let&apos;s talk
            </Button>
            <button
              onClick={() => setOpen((o) => !o)}
              className="grid h-10 w-10 place-items-center rounded-full border border-border bg-[var(--glass-bg)] text-foreground lg:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              {open ? <FiX className="text-lg" /> : <FiMenu className="text-lg" />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-background/80 backdrop-blur-xl"
              onClick={() => setOpen(false)}
            />
            <motion.nav
              className="glass absolute inset-x-4 top-24 rounded-3xl p-4"
              initial={{ y: -20, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -20, opacity: 0, scale: 0.98 }}
              transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.4 }}
            >
              <ul className="flex flex-col">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.id}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i + 0.1 }}
                  >
                    <button
                      onClick={() => go(link.id)}
                      className={cn(
                        'flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-left text-lg transition-colors',
                        active === link.id
                          ? 'bg-[var(--glass-highlight)] text-foreground'
                          : 'text-muted-foreground hover:text-foreground'
                      )}
                    >
                      <span>{link.label}</span>
                      <span className="font-mono text-xs text-subtle">
                        0{i + 1}
                      </span>
                    </button>
                  </motion.li>
                ))}
              </ul>
              <Button onClick={() => go('contact')} className="mt-4 w-full">
                Let&apos;s talk
              </Button>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
