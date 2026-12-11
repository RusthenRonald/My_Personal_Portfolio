import { ArrowUpRight, Eye } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { type Education } from './data'

interface EducationCardProps {
  item: Education
  lang: 'pt' | 'en'
  onLearnMore: (item: Education) => void
}

export default function EducationCard({ item, lang, onLearnMore }: EducationCardProps) {
  const { t } = useTranslation()
  const ongoing = item.status === 'ongoing'

  return (
    <article
      onClick={() => onLearnMore(item)}
      className="group flex flex-col gap-3 p-6 rounded-2xl cursor-pointer h-full
        border border-[var(--color-line)] bg-[var(--color-surface)]
        transition-all duration-300
        hover:-translate-y-1 hover:border-[var(--color-accent)]"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-[var(--color-accent)]">
          {item.period[lang]}
        </span>

        <span
          className={`inline-flex items-center gap-1.5 shrink-0
            font-mono text-[10px] tracking-[0.08em] uppercase px-2.5 py-1 rounded-full border
            ${ongoing
              ? 'border-[var(--color-accent)] text-[var(--color-accent)]'
              : 'border-[var(--color-line)] text-[var(--color-muted)]'
            }`}
        >
          {ongoing && (
            <span className="relative flex w-1.5 h-1.5">
              <span className="absolute inline-flex w-full h-full rounded-full
                bg-[var(--color-accent)] opacity-70 animate-ping" />
              <span className="relative inline-flex w-1.5 h-1.5 rounded-full
                bg-[var(--color-accent)]" />
            </span>
          )}
          {t(ongoing ? 'education.ongoing' : 'education.completed')}
        </span>
      </div>

      <h3
        className="font-display font-semibold text-[var(--color-text)] leading-snug"
        style={{ fontSize: 'clamp(1rem, 1.2vw, 1.1rem)' }}
      >
        {item.degree[lang]}
      </h3>

      <span className="text-sm text-[var(--color-muted)] font-medium">
        {item.institution}
      </span>

      <div className="h-px bg-[var(--color-line)] mt-auto" />

      <div className="flex items-center gap-4">
        {item.image ? (
          <a
            href={item.image}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1.5
              font-semibold text-sm text-[var(--color-accent)]
              transition-all duration-200 hover:gap-2.5"
          >
            <Eye size={15} />
            {t('education.viewDiploma')}
          </a>
        ) : (
          <button
            onClick={(e) => {
              e.stopPropagation()
              onLearnMore(item)
            }}
            className="inline-flex items-center gap-1.5
              font-semibold text-sm text-[var(--color-accent)]
              transition-all duration-200 hover:gap-2.5 cursor-pointer"
          >
            {t('education.learnMore')}
            <ArrowUpRight size={15} />
          </button>
        )}
      </div>
    </article>
  )
}
