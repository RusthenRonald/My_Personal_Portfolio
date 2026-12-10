import { useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'

interface TypewriterProps {
  text:   string
  /** Typing only runs while true; going false rewinds it. */
  start:  boolean
  /** Milliseconds per character. */
  speed?: number
  className?: string
}

/**
 * Types `text` out one character at a time.
 *
 * The full string stays in an aria-label and the animated copy is hidden from
 * assistive tech, so a screen reader reads the sentence once instead of
 * announcing every keystroke.
 */
export default function Typewriter({ text, start, speed = 45, className }: TypewriterProps) {
  const reduceMotion = useReducedMotion()
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (reduceMotion) {
      setCount(text.length)
      return
    }

    if (!start) {
      setCount(0)
      return
    }

    let typed = 0
    const id = setInterval(() => {
      typed += 1
      setCount(typed)
      if (typed >= text.length) clearInterval(id)
    }, speed)

    return () => clearInterval(id)
  }, [text, start, speed, reduceMotion])

  const done = count >= text.length

  // The full sentence is laid out invisibly underneath so the box keeps its
  // final size from the first frame: without it the footer would jump as the
  // text wraps onto new lines mid-type.
  return (
    <span className={`grid ${className ?? ''}`.trim()} aria-label={text}>
      <span aria-hidden="true" className="col-start-1 row-start-1 invisible">
        {text}
      </span>
      <span aria-hidden="true" className="col-start-1 row-start-1">
        {text.slice(0, count)}
        {!reduceMotion && (
          <span className={`typewriter-caret ${done ? 'is-done' : ''}`} />
        )}
      </span>
    </span>
  )
}
