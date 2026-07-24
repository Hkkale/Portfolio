import { useEffect, useState } from 'react'

/**
 * useScrollSpy — returns the id of the section currently in view.
 *
 * Position-based (not IntersectionObserver): on each scroll frame it picks the
 * last section whose top has passed an imaginary line `offset` down the
 * viewport. This is deterministic even when several sections are on screen and
 * resolves correctly at the very bottom of the page.
 *
 * @param {string[]} ids     section ids to watch (without '#')
 * @param {number}   offset  fraction of viewport height for the trigger line
 */
export function useScrollSpy(ids, { offset = 0.4 } = {}) {
  const [activeId, setActiveId] = useState(ids[0] ?? '')

  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (els.length === 0) return undefined

    let raf = 0
    const update = () => {
      const line = window.innerHeight * offset
      let current = els[0].id
      for (const el of els) {
        if (el.getBoundingClientRect().top <= line) current = el.id
      }
      // Snap to the final section when scrolled to the bottom.
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2
      if (atBottom) current = els[els.length - 1].id
      setActiveId(current)
    }

    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(update)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    update()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [ids, offset])

  return activeId
}
