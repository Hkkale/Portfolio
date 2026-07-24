import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'
import { useMagnetic } from '@/hooks/useMagnetic'

const base =
  'group relative inline-flex items-center justify-center rounded-full font-medium tracking-tight ' +
  'transition-[color,background-position,box-shadow,border-color] duration-300 will-change-transform ' +
  'select-none focus-visible:outline-none disabled:opacity-50 disabled:pointer-events-none'

const variants = {
  primary:
    'text-white bg-[length:200%_auto] bg-left hover:bg-right ' +
    'bg-[linear-gradient(110deg,var(--primary),var(--primary-bright)_45%,var(--secondary))] ' +
    'shadow-[0_10px_30px_-10px_var(--glow)] hover:shadow-[0_16px_44px_-8px_var(--glow)]',
  secondary:
    'glass text-foreground hover:bg-[var(--glass-highlight)] hover:border-border-strong',
  outline:
    'border border-border-strong text-foreground hover:border-primary hover:text-primary',
  ghost: 'text-muted-foreground hover:text-foreground',
}

const sizes = {
  sm: 'h-9 gap-1.5 px-4 text-[0.8rem]',
  md: 'h-11 gap-2 px-6 text-sm',
  lg: 'h-14 gap-2.5 px-8 text-[0.95rem]',
}

/**
 * Button — magnetic, gradient-capable CTA. Renders as <a> when `href` is set,
 * otherwise <button>. Icons optional on either side.
 */
export function Button({
  children,
  href,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'right',
  magnetic = true,
  external,
  className,
  type = 'button',
  ...rest
}) {
  const mag = useMagnetic(0.28)
  const Comp = href ? motion.a : motion.button
  const isExternal = external ?? (href ? /^https?:/i.test(href) : false)

  const magneticProps = magnetic
    ? {
        ref: mag.ref,
        style: { x: mag.x, y: mag.y },
        onMouseMove: mag.onMouseMove,
        onMouseLeave: mag.onMouseLeave,
      }
    : {}

  return (
    <Comp
      href={href}
      type={href ? undefined : type}
      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={cn(base, variants[variant], sizes[size], className)}
      whileTap={{ scale: 0.95 }}
      {...magneticProps}
      {...rest}
    >
      <span className="relative z-10 inline-flex items-center gap-2">
        {Icon && iconPosition === 'left' && (
          <Icon className="text-[1.1em] transition-transform duration-300 group-hover:-translate-x-0.5" />
        )}
        {children}
        {Icon && iconPosition === 'right' && (
          <Icon className="text-[1.1em] transition-transform duration-300 group-hover:translate-x-0.5" />
        )}
      </span>
    </Comp>
  )
}
