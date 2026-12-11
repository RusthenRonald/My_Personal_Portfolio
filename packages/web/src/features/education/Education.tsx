import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import SectionHeader  from '../../components/ui/SectionHeader'
import Reveal         from '../../components/ui/Reveal'
import EducationCard  from './EducationCard'
import EducationModal from './EducationModal'
import { educationData, type Education as EducationItem } from './data'

export default function Education() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language as 'pt' | 'en'
  const [selected, setSelected] = useState<EducationItem | null>(null)

  return (
    <section id="education" className="py-24">
      <div className="max-w-[1120px] mx-auto px-7">

        <Reveal>
          <SectionHeader
            eyebrow={t('education.eyebrow')}
            title={t('education.title')}
          />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {educationData.map((item, i) => (
            <Reveal
              key={`${item.institution}-${item.degree.en}`}
              delay={i * 140}
              className="h-full"
            >
              <EducationCard
                item={item}
                lang={lang}
                onLearnMore={setSelected}
              />
            </Reveal>
          ))}
        </div>

      </div>

      {selected && (
        <EducationModal
          item={selected}
          lang={lang}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  )
}
