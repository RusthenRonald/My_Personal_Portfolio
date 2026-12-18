import { useTranslation } from 'react-i18next'
import { certFilters, type CertCategory } from './data'

export type CertFilter = CertCategory | 'all'

interface CertFilterBarProps {
  active:   CertFilter
  onChange: (filter: CertFilter) => void
  /** How many certificates each filter would show. */
  counts:   Record<string, number>
}

export default function CertFilterBar({ active, onChange, counts }: CertFilterBarProps) {
  const { t } = useTranslation()

  return (
    <div className="flex flex-wrap gap-2 mb-10">
      {certFilters.map(({ key, labelKey }) => {
        const isOn  = active === key
        const total = counts[key] ?? 0

        // An empty filter would be a dead end, so it is not offered.
        if (total === 0) return null

        return (
          <button
            key={key}
            type="button"
            onClick={() => onChange(key as CertFilter)}
            aria-pressed={isOn}
            className={`font-mono text-xs tracking-wide px-4 py-2 rounded-full
              border transition-all duration-200 cursor-pointer
              focus-visible:outline-2 focus-visible:outline-offset-2
              focus-visible:outline-[var(--color-accent)]
              ${isOn
                ? 'bg-[var(--color-accent)] text-[var(--color-on-accent)] border-[var(--color-accent)]'
                : 'bg-transparent text-[var(--color-muted)] border-[var(--color-line)] hover:text-[var(--color-text)] hover:border-[var(--color-accent)]'
              }`}
          >
            {t(labelKey)}
            <span className={isOn ? 'opacity-70' : 'opacity-50'}> {total}</span>
          </button>
        )
      })}
    </div>
  )
}
