import { useCallback, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom'
import { ThemeProvider } from '@/context/ThemeProvider'
import { SmoothScrollProvider } from '@/context/SmoothScrollProvider'
import { Seo } from '@/components/layout/Seo'
import { GradientMesh } from '@/components/animations/GradientMesh'
import { Cursor } from '@/components/layout/Cursor'
import { ScrollProgress } from '@/components/layout/ScrollProgress'
import { CommandPalette } from '@/components/layout/CommandPalette'
import { BackToTop } from '@/components/layout/BackToTop'
import { LoadingScreen } from '@/components/layout/LoadingScreen'
import { Home } from '@/pages/Home'
import { NotFound } from '@/pages/NotFound'

/** Routes wrapped in AnimatePresence for smooth page transitions. */
function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  )
}

function Shell() {
  // Show the intro loader once per browser session.
  const [loading, setLoading] = useState(() => {
    try {
      return !sessionStorage.getItem('hk-loaded')
    } catch {
      return true
    }
  })

  const finish = useCallback(() => {
    setLoading(false)
    try {
      sessionStorage.setItem('hk-loaded', '1')
    } catch {
      /* ignore */
    }
  }, [])

  return (
    <>
      <Seo />
      <GradientMesh />
      <Cursor />
      <ScrollProgress />
      <CommandPalette />
      <BackToTop />

      <AnimatePresence>
        {loading && <LoadingScreen key="loader" onComplete={finish} />}
      </AnimatePresence>

      <AnimatedRoutes />
    </>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <SmoothScrollProvider>
          <Shell />
        </SmoothScrollProvider>
      </BrowserRouter>
    </ThemeProvider>
  )
}
