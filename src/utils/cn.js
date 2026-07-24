import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * cn — merge conditional class names and resolve Tailwind conflicts.
 * @example cn('px-2', condition && 'px-4') // -> 'px-4'
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}
