import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { LenisContext } from './LenisContext'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

gsap.registerPlugin(ScrollTrigger)

/**
 * SmoothScrollProvider — sets up Lenis smooth scrolling and drives it from
 * GSAP's ticker so ScrollTrigger stays perfectly in sync. Smooth scroll is
 * disabled automatically when the user prefers reduced motion.
 */
export function SmoothScrollProvider({ children }) {
  const [lenis, setLenis] = useState(null)
  const lenisRef = useRef(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced) return undefined

    const instance = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    })
    lenisRef.current = instance
    setLenis(instance)

    instance.on('scroll', ScrollTrigger.update)

    const raf = (time) => instance.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(raf)
      instance.destroy()
      lenisRef.current = null
      setLenis(null)
    }
  }, [reduced])

  // Smooth-scroll to an element / offset, with a native fallback.
  const scrollTo = useCallback((target, opts = {}) => {
    const instance = lenisRef.current
    if (instance) {
      instance.scrollTo(target, { offset: -80, duration: 1.2, ...opts })
      return
    }
    const el =
      typeof target === 'string' ? document.querySelector(target) : target
    if (el?.scrollIntoView) el.scrollIntoView({ behavior: 'smooth' })
    else if (typeof target === 'number') window.scrollTo({ top: target, behavior: 'smooth' })
  }, [])

  const value = useMemo(() => ({ lenis, scrollTo }), [lenis, scrollTo])

  return <LenisContext.Provider value={value}>{children}</LenisContext.Provider>
}
