import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import useCountUp from '../../hooks/useCountUp'
import useScrollReveal from '../../hooks/useScrollReveal'
import { experienceSpan } from './experience'

/** How often the elapsed time is recomputed for a tab left open. */
const REFRESH_MS = 60 * 60 * 1000

export default function ExperienceStat() {
  const { t } = useTranslation()
  const [span, setSpan] = useState(() => experienceSpan())

  // Recompute while the page stays open, so a long-lived tab never goes stale.
  useEffect(() => {
    const tick = () => setSpan(experienceSpan())
    const id = setInterval(tick, REFRESH_MS)
    document.addEventListener('visibilitychange', tick)
    return () => {
      clearInterval(id)
      document.removeEventListener('visibilitychange', tick)
    }
  }, [])

  // Replays on every pass, matching the reveal animations elsewhere.
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>()

  const years  = useCountUp(span.years, 900, 200, isVisible)
  const months = useCountUp(span.months, 1200, 200, isVisible)

  const showYears = span.years > 0
  // Months are hidden on a round anniversary ("2 years", not "2 years and 0 months"),
  // but always shown before the first year so the stat is never empty.
  const showMonths = span.months > 0 || !showYears

  const spoken = [
    showYears  ? t('stats.yearsCount',  { count: span.years  }) : null,
    showMonths ? t('stats.monthsCount', { count: span.months }) : null,
  ].filter(Boolean).join(t('stats.and'))

  return (
    <div ref={ref}>
      <div
        className="font-display font-bold text-[var(--color-accent)] tabular-nums"
        style={{ fontSize: 'clamp(1.5rem, 2.4vw, 1.9rem)' }}
        aria-label={`${spoken} ${t('stats.experience').toLowerCase()}`}
      >
        <span aria-hidden="true">
          {showYears && (
            <>
              {years}
              <span className="text-[0.5em] font-semibold ml-1.5">
                {t('stats.yearUnit', { count: years })}
              </span>
            </>
          )}

          {showYears && showMonths && (
            <span className="text-[0.5em] font-semibold mx-1.5">
              {t('stats.and').trim()}
            </span>
          )}

          {showMonths && (
            <>
              {months}
              <span className="text-[0.5em] font-semibold ml-1.5">
                {t('stats.monthUnit', { count: months })}
              </span>
            </>
          )}
        </span>
      </div>

      <div className="font-mono text-[11px] tracking-[0.1em] uppercase text-[var(--color-muted)] mt-0.5">
        {t('stats.experience')}
      </div>
    </div>
  )
}
