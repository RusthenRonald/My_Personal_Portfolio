import { useEffect, useRef, type CSSProperties, type RefObject } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { socialsData, footerConfig } from './footerData'
import { revealStyle } from './revealStyle'

interface FooterProps {
  /** The spacer that opens the scroll window driving the reveal. */
  spacerRef:      RefObject<HTMLDivElement | null>
  /** Reports the footer's measured height so the spacer can match it. */
  onHeightChange: (height: number) => void
}

export default function Footer({ spacerRef, onHeightChange }: FooterProps) {
  const { t } = useTranslation()
  const year = new Date().getFullYear()
  const footerRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()

  // Measure ourselves rather than hardcoding a height: the footer wraps
  // differently on mobile and grows if a social link is added.
  useEffect(() => {
    const el = footerRef.current
    if (!el) return

    const report = () => onHeightChange(el.offsetHeight)
    report()

    const observer = new ResizeObserver(report)
    observer.observe(el)
    window.addEventListener('resize', report)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', report)
    }
  }, [onHeightChange])

  const { scrollYProgress } = useScroll({
    target: spacerRef as RefObject<HTMLElement>,
    offset: ['start end', 'end end'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.85], [0, 1])
  // Settles slightly before the very end: the spacer bottoms out about a
  // pixel short of the viewport, so a [0, 1] range never quite reaches 0.
  const y       = useTransform(scrollYProgress, [0, 0.9], [48, 0])

  return (
    <motion.footer
      ref={footerRef}
      className="fixed inset-x-0 bottom-0 z-0 overflow-hidden
        border-t border-[var(--color-line)] pt-16 pb-10
        bg-[var(--color-surface)]"
      style={reduceMotion ? undefined : (revealStyle(opacity, y) as CSSProperties)}
    >
      <div className="max-w-[1120px] mx-auto px-7">

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">

          <h3
            className="font-display font-bold text-[var(--color-text)] max-w-sm leading-tight
              transition-colors duration-700 ease-out hover:text-[var(--color-accent)]"
            style={{ fontSize: 'clamp(1.6rem, 3vw, 2rem)' }}
          >
            {t('footer.title')}
          </h3>

          <div className="flex flex-wrap gap-3">
            {socialsData.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="group/social inline-flex items-center gap-2 px-4 py-2.5 rounded-full
                  border border-[var(--color-line)] text-[var(--color-muted)]
                  text-sm font-medium
                  transition-[color,border-color,background-color,translate,box-shadow]
                  duration-500 ease-out
                  hover:text-[var(--color-accent)]
                  hover:border-[var(--color-accent)]
                  hover:bg-[color-mix(in_srgb,var(--color-accent)_10%,transparent)]
                  hover:-translate-y-0.5
                  hover:shadow-[0_8px_26px_-14px_var(--color-accent)]"
              >
                <Icon
                  size={16}
                  className="transition-[scale] duration-500 ease-out
                    group-hover/social:scale-110"
                />
                {label}
              </a>
            ))}
          </div>

        </div>

        <div className="h-px bg-[var(--color-line)] mb-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4
          text-sm text-[var(--color-muted)] font-mono"
        >
          <span>
            © {year} {footerConfig.name}. {t('footer.rights')}
          </span>
          <a
            href="#top"
            className="group/top inline-flex items-center gap-1.5
              transition-colors duration-500 ease-out
              hover:text-[var(--color-accent)]"
          >
            {t('footer.top')}
            <span className="inline-block transition-[translate] duration-500 ease-out
              group-hover/top:-translate-y-1">↑</span>
          </a>
        </div>

      </div>
    </motion.footer>
  )
}
