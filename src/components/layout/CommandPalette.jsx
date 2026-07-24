import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  FiCornerDownLeft,
  FiDownload,
  FiMail,
  FiMoon,
  FiSearch,
  FiSun,
} from 'react-icons/fi'
import { navLinks, profile, socials } from '@/data'
import { useLenis } from '@/hooks/useLenis'
import { useTheme } from '@/hooks/useTheme'
import { cn } from '@/utils/cn'

/**
 * CommandPalette — ⌘K / Ctrl+K launcher for quick navigation & actions.
 * Opens on the keyboard shortcut or a `command-palette:open` window event
 * (dispatched by the navbar button).
 */
export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [cursor, setCursor] = useState(0)
  const inputRef = useRef(null)
  const { scrollTo } = useLenis()
  const { theme, toggleTheme } = useTheme()

  const close = useCallback(() => {
    setOpen(false)
    setQuery('')
    setCursor(0)
  }, [])

  // Build the command list.
  const commands = useMemo(() => {
    const nav = navLinks.map((link) => ({
      id: `nav-${link.id}`,
      label: `Go to ${link.label}`,
      group: 'Navigation',
      keywords: link.label,
      icon: FiCornerDownLeft,
      perform: () => scrollTo(`#${link.id}`),
    }))

    const actions = [
      {
        id: 'resume',
        label: 'Download Résumé',
        group: 'Actions',
        keywords: 'resume cv pdf download',
        icon: FiDownload,
        perform: () => window.open(profile.resumeUrl, '_blank'),
      },
      {
        id: 'copy-email',
        label: 'Copy Email Address',
        group: 'Actions',
        keywords: 'email copy contact mail',
        icon: FiMail,
        perform: () => navigator.clipboard?.writeText(profile.email),
      },
      {
        id: 'theme',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Theme`,
        group: 'Actions',
        keywords: 'theme dark light mode toggle',
        icon: theme === 'dark' ? FiSun : FiMoon,
        perform: () => toggleTheme(),
      },
    ]

    const links = socials
      .filter((s) => s.name !== 'Email')
      .map((s) => ({
        id: `social-${s.name}`,
        label: `Open ${s.name}`,
        group: 'Links',
        keywords: s.name,
        icon: s.icon,
        perform: () => window.open(s.href, '_blank', 'noopener,noreferrer'),
      }))

    return [...nav, ...actions, ...links]
  }, [scrollTo, theme, toggleTheme])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return commands
    return commands.filter((c) =>
      `${c.label} ${c.keywords}`.toLowerCase().includes(q)
    )
  }, [commands, query])

  // Global open shortcut + custom event.
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((o) => !o)
      }
      if (e.key === 'Escape') close()
    }
    const onOpen = () => setOpen(true)
    window.addEventListener('keydown', onKey)
    window.addEventListener('command-palette:open', onOpen)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('command-palette:open', onOpen)
    }
  }, [close])

  // Focus the input & lock scroll when open.
  useEffect(() => {
    if (!open) return undefined
    const t = setTimeout(() => inputRef.current?.focus(), 50)
    document.body.style.overflow = 'hidden'
    return () => {
      clearTimeout(t)
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => setCursor(0), [query])

  const run = useCallback(
    (cmd) => {
      if (!cmd) return
      close()
      // let the overlay unmount before scrolling/opening
      setTimeout(() => cmd.perform(), 80)
    },
    [close]
  )

  const onListKey = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setCursor((c) => (c + 1) % Math.max(filtered.length, 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setCursor((c) => (c - 1 + filtered.length) % Math.max(filtered.length, 1))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      run(filtered[cursor])
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-start justify-center px-4 pt-[15vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-background/70 backdrop-blur-md"
            onClick={close}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="glass relative w-full max-w-xl overflow-hidden rounded-2xl border-border-strong shadow-2xl"
            onKeyDown={onListKey}
          >
            {/* Search input */}
            <div className="flex items-center gap-3 border-b border-border px-4">
              <FiSearch className="shrink-0 text-muted-foreground" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sections & actions…"
                className="w-full bg-transparent py-4 text-sm text-foreground outline-none placeholder:text-subtle"
              />
              <kbd className="hidden rounded border border-border px-1.5 py-0.5 font-mono text-[0.65rem] text-subtle sm:block">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <ul className="max-h-[46vh] overflow-y-auto p-2">
              {filtered.length === 0 && (
                <li className="px-3 py-8 text-center text-sm text-muted-foreground">
                  No results for “{query}”.
                </li>
              )}
              {filtered.map((cmd, i) => {
                const Icon = cmd.icon
                return (
                  <li key={cmd.id}>
                    <button
                      onClick={() => run(cmd)}
                      onMouseEnter={() => setCursor(i)}
                      className={cn(
                        'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors',
                        i === cursor
                          ? 'bg-[var(--glass-highlight)] text-foreground'
                          : 'text-muted-foreground'
                      )}
                    >
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-border bg-[var(--glass-bg)]">
                        {Icon && <Icon className="text-[0.95rem]" />}
                      </span>
                      <span className="flex-1">{cmd.label}</span>
                      <span className="font-mono text-[0.65rem] uppercase tracking-wider text-subtle">
                        {cmd.group}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
