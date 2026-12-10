import { type CSSProperties, type ElementType, type ReactNode } from 'react'
import useScrollReveal from '../../hooks/useScrollReveal'

export type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'none'

interface RevealProps {
  children:   ReactNode
  /** Where the content travels in from. Default 'up' (rises from below). */
  direction?: RevealDirection
  /** Stagger, in milliseconds, for items revealed as a group. */
  delay?:     number
  /** Travel distance in pixels. Default 38. */
  distance?:  number
  className?: string
  /** Element to render. Default 'div'. */
  as?:        ElementType
  /** Animate only the first time instead of on every scroll pass. */
  once?:      boolean
}

const OFFSETS: Record<RevealDirection, (d: number) => CSSProperties> = {
  up:    (d) => ({ '--reveal-y':  `${d}px` } as CSSProperties),
  down:  (d) => ({ '--reveal-y':  `-${d}px` } as CSSProperties),
  left:  (d) => ({ '--reveal-x':  `-${d}px` } as CSSProperties),
  right: (d) => ({ '--reveal-x':  `${d}px` } as CSSProperties),
  none:  ()  => ({}),
}

export default function Reveal({
  children,
  direction = 'up',
  delay     = 0,
  distance  = 38,
  className = '',
  as: Tag   = 'div',
  once      = false,
}: RevealProps) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>({ once })

  return (
    <Tag
      ref={ref}
      className={`reveal ${isVisible ? 'is-visible' : ''} ${className}`.trim()}
      style={{
        ...OFFSETS[direction](distance),
        '--reveal-delay': `${delay}ms`,
      } as CSSProperties}
    >
      {children}
    </Tag>
  )
}
