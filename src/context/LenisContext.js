import { createContext } from 'react'

/** { lenis: Lenis | null, scrollTo: (target, opts?) => void } */
export const LenisContext = createContext({ lenis: null, scrollTo: () => {} })
