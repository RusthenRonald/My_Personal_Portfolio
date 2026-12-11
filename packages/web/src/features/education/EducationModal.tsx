import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { X, Eye, GraduationCap } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { type Education } from './data'

interface EducationModalProps {
  item:    Education
  lang:    'pt' | 'en'
  onClose: () => void
}

const FALLBACK_GRADIENT = 'linear-gradient(135deg, #1d2a10, #8fbf1a)'

export default function EducationModal({ item, lang, onClose }: EducationModalProps) {
  const { t } = useTranslation()
  const ongoing = item.status === 'ongoing'

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const statusBadge = (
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
  )

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        aria-hidden="true"
      />

      <div
        className="relative w-full max-w-lg rounded-2xl border border-[var(--color-line)]
          bg-[var(--color-surface)] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {item.image ? (
          /* Diploma preview, with the full image one click away. */
          <div
            className="relative h-[250px] flex items-end justify-between gap-3 p-4 overflow-hidden"
            style={{ background: FALLBACK_GRADIENT }}
          >
            <img
              src={item.image}
              alt={item.degree[lang]}
              className="absolute inset-0 w-full h-full object-cover object-top"
            />

            <span
              className="relative z-10 font-mono text-[11px] font-bold tracking-[0.08em] uppercase
                px-3 py-1.5 rounded-full"
              style={{ background: 'rgba(255,255,255,0.88)', color: '#0A0A0B' }}
            >
              {item.period[lang]}
            </span>

            <a
              href={item.image}
              target="_blank"
              rel="noopener noreferrer"
              title={t('education.viewDiploma')}
              className="relative z-10 inline-flex items-center gap-1.5 shrink-0
                font-semibold text-[11px] px-3 py-1.5 rounded-full
                transition-transform duration-200 hover:scale-105
                focus-visible:outline-2 focus-visible:outline-offset-2
                focus-visible:outline-white"
              style={{ background: 'rgba(255,255,255,0.92)', color: '#0A0A0B' }}
            >
              <Eye size={14} />
              {t('education.viewDiploma')}
            </a>

            <button
              onClick={onClose}
              aria-label={t('education.close')}
              className="absolute z-10 top-4 right-4 w-9 h-9 rounded-full
                flex items-center justify-center
                bg-white/90 text-[#0A0A0B] cursor-pointer
                transition-transform duration-200 hover:scale-105"
            >
              <X size={16} />
            </button>
          </div>
        ) : (
          <div className="flex items-start justify-between gap-4 p-6 pb-0">
            <span
              className="inline-flex items-center justify-center w-11 h-11 rounded-xl shrink-0
                border border-[var(--color-line)] text-[var(--color-accent)]"
            >
              <GraduationCap size={21} />
            </span>

            <button
              onClick={onClose}
              aria-label={t('education.close')}
              className="w-9 h-9 rounded-full shrink-0
                flex items-center justify-center
                border border-[var(--color-line)] text-[var(--color-muted)] cursor-pointer
                transition-all duration-200 hover:text-[var(--color-text)]
                hover:border-[var(--color-accent)]"
            >
              <X size={16} />
            </button>
          </div>
        )}

        <div className="p-6">
          <div className="flex items-center gap-3 flex-wrap mb-3">
            {!item.image && (
              <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-[var(--color-accent)]">
                {item.period[lang]}
              </span>
            )}
            {statusBadge}
          </div>

          <h3 className="font-display font-semibold text-[var(--color-text)] text-xl mb-2">
            {item.degree[lang]}
          </h3>

          <div className="flex items-center gap-2 flex-wrap
            text-sm text-[var(--color-muted)] font-medium">
            <span>{item.institution}</span>
            <span className="w-1 h-1 rounded-full bg-[var(--color-line)]" />
            <span>{item.location}</span>
          </div>

          {item.description && (
            <div className="max-h-[45vh] overflow-y-auto pr-1 mt-4">
              <p className="text-sm text-[var(--color-muted)] leading-relaxed">
                {item.description[lang]}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  )
}
