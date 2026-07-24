import { cn } from '@/utils/cn'

/**
 * Badge — small pill label. `dot` adds a pulsing status indicator; pass an
 * `icon` component for a leading glyph.
 */
export function Badge({ children, className, icon: Icon, dot = false }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border border-border bg-[var(--glass-bg)] px-3.5 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur',
        className
      )}
    >
      {dot && (
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
        </span>
      )}
      {Icon && <Icon className="text-sm text-primary" />}
      {children}
    </span>
  )
}
