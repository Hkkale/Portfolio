import { cn } from '@/utils/cn'

/**
 * GridBackground — a subtle, edge-faded grid to sit behind a section.
 * Position the parent `relative` and this fills it.
 */
export function GridBackground({ className, variant = 'grid', fade = true }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0',
        variant === 'dots' ? 'bg-dots' : 'bg-grid',
        fade && '[mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_72%)]',
        className
      )}
    />
  )
}
