import { experienceYears } from './data'

export type YearFilter = number | 'all'

interface YearFilterBarProps {
  active:   YearFilter
  onChange: (year: YearFilter) => void
  allLabel: string
}

export default function YearFilterBar({ active, onChange, allLabel }: YearFilterBarProps) {
  const options: { key: YearFilter; label: string }[] = [
    { key: 'all', label: allLabel },
    ...experienceYears.map((year) => ({ key: year as YearFilter, label: String(year) })),
  ]

  return (
    <div className="flex flex-wrap gap-2 mb-10" role="group" aria-label={allLabel}>
      {options.map(({ key, label }) => {
        const isOn = active === key
        return (
          <button
            key={String(key)}
            type="button"
            onClick={() => onChange(key)}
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
            {label}
          </button>
        )
      })}
    </div>
  )
}
