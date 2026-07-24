import { cn } from '@/utils/cn'

/**
 * Section — consistent semantic wrapper: anchor id, vertical rhythm, and a
 * centered max-width container. `scroll-mt` keeps anchored jumps clear of the
 * fixed navbar.
 */
export function Section({
  id,
  children,
  className,
  containerClassName,
  fullBleed = false,
  ...rest
}) {
  return (
    <section
      id={id}
      className={cn('relative scroll-mt-24 py-20 sm:py-28 lg:py-32', className)}
      {...rest}
    >
      {fullBleed ? (
        children
      ) : (
        <div className={cn('section-padding mx-auto w-full max-w-6xl', containerClassName)}>
          {children}
        </div>
      )}
    </section>
  )
}
