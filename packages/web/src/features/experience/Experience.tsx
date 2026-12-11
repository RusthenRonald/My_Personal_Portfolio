import { useRef, useState, type CSSProperties } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import SectionHeader from '../../components/ui/SectionHeader'
import Reveal from '../../components/ui/Reveal'
import TimelineItem from './TimeLineItem'
import YearFilterBar, { type YearFilter } from './YearFilter'
import { coversYear, experienceData } from './data'

export default function Experience() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language as 'pt' | 'en'
  const [activeYear, setActiveYear] = useState<YearFilter>('all')
  const timelineRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()

  // The spotlight travels as the timeline crosses the middle of the screen.
  const { scrollYProgress: spotlight } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 35%'],
  })

  const glowTop = useTransform(spotlight, [0, 1], ['0%', '100%'])

  const filtered = activeYear === 'all'
    ? experienceData
    : experienceData.filter((exp) => coversYear(exp, activeYear))

  return (
    <section id="experience" className="py-24">
      <div className="max-w-[1120px] mx-auto px-7">

        <Reveal>
          <SectionHeader
            eyebrow={t('experience.eyebrow')}
            title={t('experience.title')}
          />
        </Reveal>

        <Reveal delay={160}>
          <YearFilterBar
            active={activeYear}
            onChange={setActiveYear}
            allLabel={t('experience.allYears')}
          />
        </Reveal>

        <div className="relative" ref={timelineRef}>

          <div
            className="hidden md:block absolute left-1/2 top-5 bottom-5 w-[2px] -translate-x-1/2"
            style={{ background: 'var(--color-line)' }}
          />

          {/* The travelling light itself. */}
          {!reduceMotion && (
            <motion.div
              aria-hidden="true"
              className="timeline-glow hidden md:block"
              style={{ '--glow-top': glowTop } as CSSProperties}
            />
          )}

          <div>
            {filtered.map((exp, i) => (
              <Reveal
                key={`${exp.company}-${exp.startYear}`}
                direction={i % 2 === 0 ? 'left' : 'right'}
                delay={i * 130}
              >
                <TimelineItem
                  experience={exp}
                  index={i}
                  lang={lang}
                  spotlight={spotlight}
                  total={filtered.length}
                />
              </Reveal>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}