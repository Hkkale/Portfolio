import { cn } from '@/utils/cn'

/** Chip — compact tag used for tech-stack lists. */
export function Chip({ children, className, ...rest }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-border bg-[var(--glass-bg)] px-2.5 py-1 text-xs text-muted-foreground transition-colors duration-200 hover:border-primary/50 hover:text-foreground',
        className
      )}
      {...rest}
    >
      {children}
    </span>
  )
}
