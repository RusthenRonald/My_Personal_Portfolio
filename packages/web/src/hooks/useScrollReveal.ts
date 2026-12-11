import { useEffect, useRef, useState } from 'react'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export type ScrollRevealOptions = {
  /** How much of the element must be on screen before it reveals. */
  threshold?: number
  /** Shrinks the viewport so the reveal fires slightly before the edge. */
  rootMargin?: string
  /** Reveal only the first time. Default false: it replays on every pass. */
  once?: boolean
}

/**
 * Reveals an element while it is inside a band in the middle of the viewport,
 * and hides it again once it leaves, so the effect replays on every scroll
 * pass in either direction. Returns a ref to attach and the current state.
 *
 * A zero threshold plus a negative rootMargin is deliberate: a percentage
 * threshold can never be met by an element taller than the viewport, which
 * would leave tall blocks permanently hidden.
 *
 * Elements are visible from the start when the user asks for reduced motion.
 */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>({
  threshold  = 0,
  rootMargin = '-10% 0px -10% 0px',
  once       = false,
}: ScrollRevealOptions = {}) {
  const ref = useRef<T>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // No animation wanted, or no observer support: show it immediately.
    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          if (once) observer.disconnect()
        } else if (!once) {
          setIsVisible(false)
        }
      },
      { threshold, rootMargin },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, rootMargin, once])

  return { ref, isVisible }
}

export default useScrollReveal
