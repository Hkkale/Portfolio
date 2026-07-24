import { cn } from '@/utils/cn'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

/**
 * GradientMesh — the global page backdrop: morphing brand-colored aurora
 * blobs, a masked grid, and a vignette. Fixed and non-interactive.
 */
export function GradientMesh({ className }) {
  const reduced = usePrefersReducedMotion()

  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none fixed inset-0 -z-10 overflow-hidden', className)}
    >
      <div className="absolute inset-0 bg-background" />

      {/* Aurora blobs */}
      <div
        className={cn(
          'absolute -left-40 -top-48 h-[42rem] w-[42rem] rounded-full opacity-40 blur-[130px]',
          !reduced && 'animate-aurora'
        )}
        style={{ background: 'radial-gradient(circle, var(--primary), transparent 62%)' }}
      />
      <div
        className={cn(
          'absolute -right-48 top-1/4 h-[38rem] w-[38rem] rounded-full opacity-30 blur-[130px]',
          !reduced && 'animate-aurora'
        )}
        style={{
          background: 'radial-gradient(circle, var(--secondary), transparent 62%)',
          animationDelay: '-8s',
        }}
      />
      <div
        className={cn(
          'absolute bottom-[-10rem] left-1/4 h-[34rem] w-[34rem] rounded-full opacity-25 blur-[130px]',
          !reduced && 'animate-blob'
        )}
        style={{
          background: 'radial-gradient(circle, var(--tertiary), transparent 62%)',
          animationDelay: '-4s',
        }}
      />

      {/* Masked grid */}
      <div className="absolute inset-0 bg-grid opacity-70 [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]" />

      {/* Vignette that fades into the base background at the edges */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,var(--background)_95%)]" />
    </div>
  )
}
