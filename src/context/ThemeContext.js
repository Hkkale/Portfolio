import { createContext } from 'react'

/** { theme: 'dark' | 'light', toggleTheme: () => void, setTheme: fn } */
export const ThemeContext = createContext(null)
