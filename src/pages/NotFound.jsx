import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiArrowLeft } from 'react-icons/fi'
import { profile } from '@/data'

export function NotFound() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex min-h-screen flex-col items-center justify-center px-6 text-center"
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <h1 className="font-display text-[7rem] font-bold leading-none text-gradient-animated sm:text-[10rem]">
          404
        </h1>
      </motion.div>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="mt-4 max-w-md text-lg text-muted-foreground"
      >
        This page wandered off. Let&apos;s get you back to {profile.firstName}&apos;s
        portfolio.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="mt-8"
      >
        <Link
          to="/"
          className="group inline-flex items-center gap-2 rounded-full bg-[linear-gradient(110deg,var(--primary),var(--primary-bright)_45%,var(--secondary))] bg-[length:200%_auto] bg-left px-6 py-3 text-sm font-medium text-white shadow-[0_10px_30px_-10px_var(--glow)] transition-[background-position] duration-300 hover:bg-right"
        >
          <FiArrowLeft className="transition-transform group-hover:-translate-x-0.5" />
          Back home
        </Link>
      </motion.div>
    </motion.main>
  )
}
