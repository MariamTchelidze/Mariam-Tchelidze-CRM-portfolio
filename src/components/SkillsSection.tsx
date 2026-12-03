import { Code2, HeartHandshake, Layers, Sparkles, ChevronDown, type LucideIcon } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { useAppContext } from '../context/AppContext'
import { translations } from '../data/translations'

type PillListProps = { items: string[]; selectedSkill: string | null; onSelect: (skill: string) => void }

function PillList({ items, selectedSkill, onSelect }: PillListProps) {
  return <div className="flex flex-wrap gap-2">
    {items.map((skill) => <button
      key={skill}
      type="button"
      aria-pressed={selectedSkill === skill}
      onClick={() => onSelect(skill)}
      className={`max-w-full break-words rounded-full border px-3 py-2 text-left text-xs font-medium leading-relaxed transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent sm:text-[13px] ${selectedSkill === skill ? 'border-accent bg-accent/15 text-accent' : 'border-ink/10 bg-canvas text-ink hover:border-accent/50 hover:text-accent'}`}
    >{skill}</button>)}
  </div>
}

type SkillCardProps = {
  id: string
  title: string
  icon: LucideIcon
  children: ReactNode
  details: { title: string; body: string }
  isOpen: boolean
  toggleOpen: string
  toggleClose: string
  onToggle: (id: string) => void
}

function SkillCard({ id, title, icon: Icon, children, details, isOpen, toggleOpen, toggleClose, onToggle }: SkillCardProps) {
  const detailsId = `skills-details-${id}`

  return <article className="flex h-full flex-col rounded-2xl border border-ink/10 bg-surface p-5 sm:p-6">
    <header className="mb-6 flex items-center gap-3">
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent"><Icon size={19} aria-hidden="true" /></span>
      <h3 className="font-display text-2xl font-semibold text-ink">{title}</h3>
    </header>
    <div className="flex flex-1 flex-col">{children}</div>
    {/* Grid row interpolation expands details without abrupt height changes. */}
    <div id={detailsId} aria-hidden={!isOpen} className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
      <div className="min-h-0 overflow-hidden">
        <aside className="mt-4 rounded-xl border border-gold/20 bg-canvas p-4 sm:p-5">
          <h4 className="font-display text-lg font-semibold leading-snug text-ink">{details.title}</h4>
          <p className="mt-2 text-xs leading-6 text-muted sm:text-sm sm:leading-7">{details.body}</p>
        </aside>
      </div>
    </div>
    {/* Push the clearly labeled detail control to the bottom of each equal-height card. */}
    <button
      type="button"
      aria-expanded={isOpen}
      aria-controls={detailsId}
      onClick={() => onToggle(id)}
      className="mt-auto flex w-full items-center justify-between gap-3 border-t border-ink/10 pt-5 text-left text-sm font-semibold text-accent transition-colors hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
    >
      <span>{isOpen ? toggleClose : toggleOpen}</span>
      <ChevronDown size={18} className={`shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
    </button>
  </article>
}

// Group CRM, technical, and interpersonal skills in equal-height responsive cards.
export default function SkillsSection() {
  const { language, playClickSound } = useAppContext()
  const copy = translations[language].skills
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null)
  // Track each dropdown independently so visitors can compare category details.
  const [openDetails, setOpenDetails] = useState<Set<string>>(() => new Set())

  // Skill pill selection and dropdown toggles both respect the shared opt-in sound setting.
  const handleSkillClick = (skill: string) => {
    playClickSound()
    setSelectedSkill(skill)
  }
  const handleDetailsToggle = (id: string) => {
    playClickSound()
    setOpenDetails((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const pillProps = { selectedSkill, onSelect: handleSkillClick }
  const cardProps = { toggleOpen: copy.toggleOpen, toggleClose: copy.toggleClose, onToggle: handleDetailsToggle }

  return <section id="skills" className="bg-canvas">
    <div className="section-wrap">
      <div className="section-heading">
        <p className="eyebrow">{copy.label}</p>
        <h2>{copy.title}</h2>
        <p>{copy.description}</p>
      </div>
      {/* Stretch grid items into one shared desktop row; each card fills its track. */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
        <SkillCard id="crm" title={copy.crm.title} icon={Sparkles} details={copy.crm.details} isOpen={openDetails.has('crm')} {...cardProps}>
          <div>
            <h4 className="mb-3 text-xs font-bold uppercase tracking-[.16em] text-muted">{copy.crm.handsOnTitle}</h4>
            <PillList items={copy.crm.handsOn} {...pillProps} />
          </div>
          <div className="mt-6 border-t border-ink/10 pt-5">
            <h4 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-muted"><Layers size={15} className="text-gold" aria-hidden="true" />{copy.crm.upskillingTitle}</h4>
            <PillList items={copy.crm.upskilling} {...pillProps} />
          </div>
        </SkillCard>

        <SkillCard id="tech" title={copy.tech.title} icon={Code2} details={copy.tech.details} isOpen={openDetails.has('tech')} {...cardProps}>
          <PillList items={copy.tech.items} {...pillProps} />
        </SkillCard>

        <SkillCard id="soft" title={copy.soft.title} icon={HeartHandshake} details={copy.soft.details} isOpen={openDetails.has('soft')} {...cardProps}>
          <PillList items={copy.soft.items} {...pillProps} />
        </SkillCard>
      </div>
    </div>
  </section>
}
