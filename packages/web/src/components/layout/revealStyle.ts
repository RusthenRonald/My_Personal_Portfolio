import type { MotionValue } from 'motion/react'

/**
 * Builds the style object for a scroll-linked reveal.
 *
 * Why opacity goes through a custom property: motion 12.42 writes MotionValue
 * updates for `transform` and `filter` to the DOM, but not for `opacity` — it
 * renders the initial value once and never updates it, leaving the element
 * stuck at zero. Custom properties are written correctly, so the live value
 * rides in `--reveal-o` and plain CSS reads it back out.
 */
export function revealStyle(opacity: MotionValue<number>, y?: MotionValue<number>) {
  return {
    '--reveal-o': opacity,
    opacity: 'var(--reveal-o)',
    ...(y ? { y } : {}),
  }
}
