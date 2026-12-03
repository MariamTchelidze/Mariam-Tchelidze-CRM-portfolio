import { Award, Calendar, ChevronDown, GraduationCap } from 'lucide-react'
import { useState } from 'react'
import { useAppContext } from '../context/AppContext'
import { translations } from '../data/translations'

// Present academic and practical training in expandable, mobile-friendly cards.
export default function EducationSection() {
  const { playClickSound } = useAppContext()
  const copy = translations.education
  // Start with all education details collapsed until a visitor selects an entry.
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const toggleEducation = (id: string) => {
    // Selecting or collapsing an education entry uses the shared opt-in sound.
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
              <ChevronDown size={19} className={`mt-1 shrink-0 text-accent transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>
            <div id={detailsId} aria-hidden={!isExpanded} className={`grid transition-[grid-template-rows] duration-300 ease-out ${isExpanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
              <div className="min-h-0 overflow-hidden">
                <div className="border-t border-ink/10 px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
                  {/* Separate course coverage from its value in practical CRM work. */}
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">{copy.summaryLabel}</p>
                    <p className="mt-2 text-sm leading-7 text-muted">{item.summary}</p>
                  </div>
                  <div className="mt-4 border-t border-ink/10 pt-4">
                    <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted"><Award size={15} className="text-gold" aria-hidden="true" />{copy.relevanceLabel}</p>
                    <p className="mt-2 text-sm leading-7 text-ink">{item.crmRelevance}</p>
                  </div>
                </div>
              </div>
            </div>
          </article>
        })}
      </div>
    </div>
  </section>
}
