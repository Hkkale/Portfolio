import { cn } from '@/utils/cn'

/**
 * Marquee — seamless infinite horizontal scroll. Renders two identical copies
 * inside one animated track (translated -50%) for a gapless loop.
 */
export function Marquee({
  children,
  reverse = false,
  pauseOnHover = true,
  duration,
  className,
}) {
  const trackAnim = reverse ? 'animate-marquee-reverse' : 'animate-marquee'
  const style = duration ? { animationDuration: `${duration}s` } : undefined

  return (
    <div className={cn('group flex w-full overflow-hidden mask-fade-x', className)}>
      <div
        className={cn(
          'flex w-max shrink-0 items-center',
          trackAnim,
          pauseOnHover && 'group-hover:[animation-play-state:paused]'
        )}
        style={style}
      >
        <div className="flex items-center gap-6 pr-6">{children}</div>
        <div className="flex items-center gap-6 pr-6" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  )
}
