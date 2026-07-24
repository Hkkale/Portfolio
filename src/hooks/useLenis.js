import { useContext } from 'react'
import { LenisContext } from '@/context/LenisContext'

/** Access the Lenis instance + a `scrollTo(target, opts)` helper. */
export function useLenis() {
  return useContext(LenisContext)
}
