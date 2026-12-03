import { Briefcase, Calendar, ChevronDown, MapPin } from 'lucide-react'
import { useState } from 'react'
import { useAppContext } from '../context/AppContext'
import { translations } from '../data/translations'

// Present the English-only CRM, CMS/email, and front-end roles as a responsive timeline.
export default function ExperienceSection() {
  const { playClickSound } = useAppContext()
  const copy = translations.experience
  // Start with every role collapsed; visitors open details explicitly.
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const toggleExperience = (id: string) => {
    // Expanding or collapsing a role uses the shared opt-in click sound.
    playClickSound()
    setExpandedId((current) => current === id ? null : id)
  }

  return <section id="experience" className="bg-surface/60">
    <div className="section-wrap">
      <div className="section-heading">
        <p className="eyebrow">{copy.label}</p>
        <h2>{copy.title}</h2>
        <p>{copy.description}</p>
      </div>
      <div className="mx-auto max-w-4xl space-y-5">
        {copy.items.map((item) => {
          const isExpanded = expandedId === item.id
          const detailsId = `experience-details-${item.id}`

          return <article key={item.id} className="overflow-hidden rounded-2xl border border-ink/10 bg-canvas shadow-sm transition-colors hover:border-accent/35">
            <button
              type="button"
              className="flex w-full items-start gap-4 p-5 text-left sm:gap-5 sm:p-7"
              aria-expanded={isExpanded}
              aria-controls={detailsId}
              onClick={() => toggleExperience(item.id)}
            >
              <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                <Briefcase size={19} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-xl font-semibold leading-tight text-ink sm:text-2xl">{item.role}</span>
                <span className="mt-1 block text-sm font-bold tracking-wide text-accent">{item.company}</span>
                <span className="mt-3 flex flex-col gap-x-5 gap-y-2 text-xs font-medium text-muted sm:flex-row sm:flex-wrap sm:text-sm">
                  <span className="inline-flex items-center gap-2"><Calendar size={14} className="shrink-0 text-gold" aria-hidden="true" />{item.period}</span>
                  <span className="inline-flex items-center gap-2"><MapPin size={14} className="shrink-0 text-gold" aria-hidden="true" />{item.location}</span>
                </span>
              </span>
              <ChevronDown size={20} className={`mt-1 shrink-0 text-accent transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>
            <div id={detailsId} aria-hidden={!isExpanded} className={`grid transition-[grid-template-rows] duration-300 ease-out ${isExpanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
              <div className="min-h-0 overflow-hidden">
                <div className="border-t border-ink/10 px-5 pb-6 pt-5 sm:px-7 sm:pb-7">
                  <ul className="space-y-3 pl-1">
                    {item.bullets.map((bullet) => <li key={bullet} className="flex gap-3 text-sm leading-7 text-muted sm:text-base">
                      <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>)}
                  </ul>
                </div>
              </div>
            </div>
          </article>
        })}
      </div>
    </div>
  </section>
}
