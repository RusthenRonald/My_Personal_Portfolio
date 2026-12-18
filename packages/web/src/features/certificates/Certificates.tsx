import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Plus } from 'lucide-react'
import SectionHeader  from '../../components/ui/SectionHeader'
import Reveal         from '../../components/ui/Reveal'
import CertCard       from './CertCard'
import CertModal      from './CertModal'
import CertFilterBar, { type CertFilter } from './CertFilterBar'
import { certificatesData, certFilters, CERTS_PER_PAGE, type Certificate } from './data'

export default function Certificates() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language as 'pt' | 'en'

  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null)
  const [active, setActive]   = useState<CertFilter>('all')
  const [visible, setVisible] = useState(CERTS_PER_PAGE)

  const counts = useMemo(() => {
    const result: Record<string, number> = { all: certificatesData.length }
    for (const { key } of certFilters) {
      if (key === 'all') continue
      result[key] = certificatesData.filter((c) => c.category === key).length
    }
    return result
  }, [])

  const filtered = useMemo(
    () => (active === 'all'
      ? certificatesData
      : certificatesData.filter((c) => c.category === active)),
    [active],
  )

  const shown     = filtered.slice(0, visible)
  const remaining = filtered.length - shown.length

  // Switching filters starts the new list from the top again.
  const changeFilter = (filter: CertFilter) => {
    setActive(filter)
    setVisible(CERTS_PER_PAGE)
  }

  return (
    <section id="certs" className="py-24">
      <div className="max-w-[1120px] mx-auto px-7">

        <Reveal>
          <SectionHeader
            eyebrow={t('certs.eyebrow')}
            title={t('certs.title')}
          />
        </Reveal>

        <Reveal delay={160}>
          <CertFilterBar active={active} onChange={changeFilter} counts={counts} />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {shown.map((cert, i) => (
            <Reveal
              key={`${cert.issuer}-${cert.name.en}`}
              delay={(i % 3) * 140}
              className="h-full"
            >
              <CertCard
                cert={cert}
                lang={lang}
                onLearnMore={setSelectedCert}
                eager={i < 3}
              />
            </Reveal>
          ))}
        </div>

        {remaining > 0 && (
          <Reveal>
            <div className="flex justify-center mt-10">
              <button
                type="button"
                onClick={() => setVisible((n) => n + CERTS_PER_PAGE)}
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-full
                  border border-[var(--color-line)] text-[var(--color-text)]
                  font-semibold text-sm cursor-pointer
                  transition-[color,border-color,background-color,translate,box-shadow]
                  duration-300 ease-out
                  hover:text-[var(--color-accent)]
                  hover:border-[var(--color-accent)]
                  hover:bg-[color-mix(in_srgb,var(--color-accent)_10%,transparent)]
                  hover:-translate-y-0.5
                  focus-visible:outline-2 focus-visible:outline-offset-2
                  focus-visible:outline-[var(--color-accent)]"
              >
                <Plus
                  size={16}
                  className="transition-[rotate] duration-300 ease-out group-hover:rotate-90"
                />
                {t('certs.showMore')}
                <span className="font-mono text-xs opacity-60">{remaining}</span>
              </button>
            </div>
          </Reveal>
        )}

      </div>

      {selectedCert && (
        <CertModal
          cert={selectedCert}
          lang={lang}
          onClose={() => setSelectedCert(null)}
        />
      )}
    </section>
  )
}
