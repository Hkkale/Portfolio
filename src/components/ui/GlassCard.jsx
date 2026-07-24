import { cn } from '@/utils/cn'

/**
 * GlassCard — frosted-glass surface. Set `hover` for a subtle lift + border glow.
 */
export function GlassCard({ as: Comp = 'div', children, className, hover = false, ...rest }) {
  return (
    <Comp
      className={cn(
        'glass rounded-2xl',
        hover &&
          'transition-all duration-300 hover:-translate-y-1 hover:border-border-strong hover:shadow-[0_20px_50px_-24px_var(--glow)]',
        className
      )}
      {...rest}
    >
      {children}
    </Comp>
  )
}
