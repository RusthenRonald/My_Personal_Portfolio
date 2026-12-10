import { useEffect, useRef, useState } from 'react'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Decelerating curve: fast at first, easing into the final value. */
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)

/**
 * Counts from 0 up to `target`, re-running whenever `target` changes or `play`
 * flips back on, so it can replay every time the number scrolls into view.
 * Honours `prefers-reduced-motion` by jumping straight to the value.
 */
export default function useCountUp(
  target: number,
  durationMs = 1200,
  delayMs = 0,
  play = true,
): number {
  const [value, setValue] = useState(() => (prefersReducedMotion() ? target : 0))
  const frame = useRef<number>(0)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => {
    if (prefersReducedMotion() || durationMs <= 0) {
      setValue(target)
      return
    }

    // Parked out of view: rewind so the next pass counts up again.
    setValue(0)
    if (!play) return

    const run = () => {
      const started = performance.now()

      const step = (now: number) => {
        const progress = Math.min((now - started) / durationMs, 1)
        setValue(Math.round(easeOutCubic(progress) * target))
        if (progress < 1) frame.current = requestAnimationFrame(step)
      }

      frame.current = requestAnimationFrame(step)
    }

    if (delayMs > 0) timer.current = setTimeout(run, delayMs)
    else run()

    return () => {
      cancelAnimationFrame(frame.current)
      clearTimeout(timer.current)
    }
  }, [target, durationMs, delayMs, play])

  return value
}
