import { Award, Calendar, ChevronDown, ChevronUp, GraduationCap } from 'lucide-react'
import { useState } from 'react'
import { useAppContext } from '../context/AppContext'
import { translations } from '../data/translations'

// Display education and certifications in expandable cards using the fixed dark palette.
export default function EducationSection() {
  const { language, playClickSound } = useAppContext()
  const copy = translations[language].education
  // Keep the latest program selected initially so its study topics are immediately visible.
  const [expandedId, setExpandedId] = useState<string | null>('10x-academy')

  const toggleEducation = (id: string) => {
    playClickSound()
    setExpandedId((current) => current === id ? null : id)
  }

  return <section id="education" className="bg-canvas">
    <div className="section-wrap">
      <div className="section-heading">
        <p className="eyebrow">{copy.label}</p>
        <h2>{copy.title}</h2>
        <p>{copy.description}</p>
      </div>
      <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2">
        {copy.items.map((item, index) => {
          const isExpanded = expandedId === item.id
          const detailsId = `education-details-${item.id}`

          return <article key={item.id} className={`overflow-hidden rounded-2xl border bg-surface transition-colors ${isExpanded ? 'border-accent/50' : 'border-ink/10 hover:border-accent/30'} ${index === copy.items.length - 1 ? 'md:col-span-2' : ''}`}>
            <button
              type="button"
              className="flex w-full items-start gap-4 p-5 text-left sm:p-6"
              aria-expanded={isExpanded}
              aria-controls={detailsId}
              onClick={() => toggleEducation(item.id)}
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                <GraduationCap size={21} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-lg font-semibold leading-snug text-ink sm:text-xl">{item.qualification}</span>
                <span className="mt-1 block text-sm font-medium text-muted">{item.institution}</span>
                <span className="mt-3 inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-gold"><Calendar size={14} aria-hidden="true" />{item.period}</span>
              </span>
              <span className="mt-1 shrink-0 text-accent" aria-hidden="true">{isExpanded ? <ChevronUp size={19} /> : <ChevronDown size={19} />}</span>
            </button>
            <div id={detailsId} hidden={!isExpanded} className="border-t border-ink/10 px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
              <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted"><Award size={15} className="text-gold" aria-hidden="true" />{language === 'en' ? 'Focus areas' : 'სასწავლო მიმართულებები'}</p>
              <ul className="flex flex-wrap gap-2">
                {item.topics.map((topic) => <li key={topic} className="rounded-full border border-accent/20 bg-canvas px-3 py-1.5 text-xs font-medium text-ink">{topic}</li>)}
              </ul>
            </div>
          </article>
        })}
      </div>
    </div>
  </section>
}
