import { ChevronDown, Code2, HeartHandshake, Layers, Sparkles, type LucideIcon } from 'lucide-react'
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
      className={`max-w-full break-words rounded-full border px-3 py-1.5 text-left text-xs font-medium leading-relaxed transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent ${selectedSkill === skill ? 'border-accent bg-accent/15 text-accent' : 'border-ink/10 bg-canvas text-ink hover:border-accent/50 hover:text-accent'}`}
    >{skill}</button>)}
  </div>
}

type SkillCardProps = {
  id: string
  title: string
  icon: LucideIcon
  preview: ReactNode
  extraCount: number
  details: ReactNode
  isOpen: boolean
  showMore: string
  showLess: string
  onToggle: (id: string) => void
}

function SkillCard({ id, title, icon: Icon, preview, extraCount, details, isOpen, showMore, showLess, onToggle }: SkillCardProps) {
  const detailsId = `skills-details-${id}`

  return <article className="flex flex-col rounded-2xl border border-ink/10 bg-surface p-5 sm:p-6">
    <header className="mb-5 flex items-center gap-3">
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent"><Icon size={19} aria-hidden="true" /></span>
      <h3 className="font-display text-2xl font-semibold text-ink">{title}</h3>
    </header>
    {preview}
    {/* Animate the extra pills and context note with a collapsible grid row. */}
    <div id={detailsId} aria-hidden={!isOpen} className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
      <div className="min-h-0 overflow-hidden">
        <div className="mt-4 space-y-4 rounded-xl border border-gold/20 bg-canvas p-4">
          {details}
        </div>
      </div>
    </div>
    {/* Keep the show-more control at the card base in both collapsed and expanded states. */}
    <button
      type="button"
      aria-expanded={isOpen}
      aria-controls={detailsId}
      onClick={() => onToggle(id)}
      className="mt-4 flex w-full items-center justify-between gap-3 border-t border-ink/10 pt-3 text-left text-sm font-semibold text-accent transition-colors hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
    >
      <span>{isOpen ? showLess : `${showMore} (+${extraCount})`}</span>
      <ChevronDown size={18} className={`shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
    </button>
  </article>
}

// Show a short bilingual skill preview and keep additional context in each card dropdown.
export default function SkillsSection() {
  const { language, playClickSound } = useAppContext()
  const copy = translations[language].skills
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null)
  // Track dropdowns independently so expanding one card does not stretch its neighbors.
  const [openDetails, setOpenDetails] = useState<Set<string>>(() => new Set())

  // Skill-pill selection and show-more toggles both use the shared opt-in sound.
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
  // Preview only four CRM and five tech skills; the remainder moves into the animated panels.
  const crmPreview = copy.crm.handsOn.slice(0, 4)
  const crmMoreHandsOn = copy.crm.handsOn.slice(4)
  const techPreview = copy.tech.items.slice(0, 5)
  const techRemaining = copy.tech.items.slice(5)
  const softPreview = copy.soft.items.slice(0, 3)
  const softRemaining = copy.soft.items.slice(3)

  return <section id="skills" className="bg-canvas">
    <div className="section-wrap">
      <div className="section-heading">
        <p className="eyebrow">{copy.label}</p>
        <h2>{copy.title}</h2>
        <p>{copy.description}</p>
      </div>
      {/* Start cards at their own compact heights; only the opened card grows. */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-6 lg:grid-cols-3">
        <SkillCard
          id="crm" title={copy.crm.title} icon={Sparkles} extraCount={crmMoreHandsOn.length + copy.crm.upskilling.length}
          details={<>
            <div>
              <h4 className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-muted"><Layers size={13} className="text-gold" aria-hidden="true" />{copy.crm.handsOnTitle}</h4>
              <PillList items={crmMoreHandsOn} {...pillProps} />
            </div>
            <div>
              <h4 className="mb-2 text-[11px] font-bold uppercase tracking-wider text-muted">{copy.crm.upskillingTitle}</h4>
              <PillList items={copy.crm.upskilling} {...pillProps} />
            </div>
            <div className="border-t border-ink/10 pt-3">
              <h4 className="font-display text-base font-semibold text-ink">{copy.crm.details.title}</h4>
              <p className="mt-2 text-xs leading-6 text-muted">{copy.crm.details.body}</p>
            </div>
          </>}
          isOpen={openDetails.has('crm')} showMore={copy.showMore} showLess={copy.showLess} onToggle={handleDetailsToggle}
          preview={<PillList items={crmPreview} {...pillProps} />}
        />

        <SkillCard
          id="tech" title={copy.tech.title} icon={Code2} extraCount={techRemaining.length}
          details={<>
            <PillList items={techRemaining} {...pillProps} />
            <div className="border-t border-ink/10 pt-3">
              <h4 className="font-display text-base font-semibold leading-snug text-ink">{copy.tech.details.title}</h4>
              <p className="mt-2 text-xs leading-6 text-muted">{copy.tech.details.body}</p>
            </div>
          </>}
          isOpen={openDetails.has('tech')} showMore={copy.showMore} showLess={copy.showLess} onToggle={handleDetailsToggle}
          preview={<PillList items={techPreview} {...pillProps} />}
        />

        <SkillCard
          id="soft" title={copy.soft.title} icon={HeartHandshake} extraCount={softRemaining.length}
          details={<>
            <PillList items={softRemaining} {...pillProps} />
            <div className="border-t border-ink/10 pt-3">
              <h4 className="font-display text-base font-semibold leading-snug text-ink">{copy.soft.details.title}</h4>
              <p className="mt-2 text-xs leading-6 text-muted">{copy.soft.details.body}</p>
            </div>
          </>}
          isOpen={openDetails.has('soft')} showMore={copy.showMore} showLess={copy.showLess} onToggle={handleDetailsToggle}
          preview={<PillList items={softPreview} {...pillProps} />}
        />
      </div>
    </div>
  </section>
}
