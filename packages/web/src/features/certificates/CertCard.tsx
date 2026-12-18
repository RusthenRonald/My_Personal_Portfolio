import { ArrowUpRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { type Certificate } from './data'

interface CertCardProps {
  cert: Certificate
  lang: 'pt' | 'en'
  onLearnMore: (cert: Certificate) => void
  /** Above the fold the preview loads eagerly; the rest waits. */
  eager?: boolean
}

const FALLBACK_GRADIENT = 'linear-gradient(135deg, #1d2a10, #8fbf1a)'

export default function CertCard({ cert, lang, onLearnMore, eager }: CertCardProps) {
  const { t } = useTranslation()

  return (
    <article
      onClick={() => onLearnMore(cert)}
      className="group flex flex-col rounded-2xl cursor-pointer overflow-hidden h-full
        border border-[var(--color-line)] bg-[var(--color-surface)]
        transition-all duration-300
        hover:-translate-y-1 hover:border-[var(--color-accent)]"
    >
      <div
        className="relative aspect-[4/3] flex items-end p-4 overflow-hidden"
        style={{ background: cert.gradient ?? FALLBACK_GRADIENT }}
      >
        {cert.image && (
          <img
            src={cert.image}
            alt={cert.name[lang]}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-top
              transition-transform duration-500 group-hover:scale-[1.03]"
          />
        )}

        <span
          className="relative z-10 font-mono text-[11px] font-bold tracking-[0.08em] uppercase
            px-3 py-1.5 rounded-full"
          style={{ background: 'rgba(255,255,255,0.88)', color: '#0A0A0B' }}
        >
          {cert.year}
        </span>

      </div>

      <div className="flex flex-col gap-3 p-6 flex-1">
        <h3
          className="font-display font-semibold text-[var(--color-text)] leading-snug"
          style={{ fontSize: 'clamp(1rem, 1.2vw, 1.1rem)' }}
        >
          {cert.name[lang]}
        </h3>

        <span className="text-sm text-[var(--color-muted)] font-medium">
          {cert.issuer}
        </span>

        <div className="h-px bg-[var(--color-line)] mt-auto" />

        <div className="flex items-center gap-4">
          {cert.link && cert.link !== '#' ? (
            <a
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5
                font-semibold text-sm text-[var(--color-accent)]
                transition-all duration-200 hover:gap-2.5"
            >
              {t('certs.credential')}
              <ArrowUpRight size={15} />
            </a>
          ) : (
            <button
              onClick={(e) => {
                e.stopPropagation()
                onLearnMore(cert)
              }}
              className="inline-flex items-center gap-1.5
                font-semibold text-sm text-[var(--color-accent)]
                transition-all duration-200 hover:gap-2.5 cursor-pointer"
            >
              {t('certs.viewPhoto')}
              <ArrowUpRight size={15} />
            </button>
          )}
        </div>
      </div>
    </article>
  )
}
