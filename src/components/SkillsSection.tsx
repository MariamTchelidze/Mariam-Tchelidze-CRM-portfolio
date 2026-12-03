import { Code2, HeartHandshake, Layers, Sparkles } from 'lucide-react'
import { useState } from 'react'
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

// Group CRM, technical, and interpersonal skills in three dark-palette cards.
export default function SkillsSection() {
  const { language, playClickSound } = useAppContext()
  const copy = translations[language].skills
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null)

  // Skill pills give subtle feedback and use the shared opt-in click sound.
  const handleSkillClick = (skill: string) => {
    playClickSound()
    setSelectedSkill(skill)
  }

  const pillProps = { selectedSkill, onSelect: handleSkillClick }

  return <section id="skills" className="bg-canvas">
    <div className="section-wrap">
      <div className="section-heading">
        <p className="eyebrow">{copy.label}</p>
        <h2>{copy.title}</h2>
        <p>{copy.description}</p>
      </div>
      <div className="mx-auto grid max-w-7xl items-start gap-4 lg:grid-cols-3">
        <article className="rounded-2xl border border-ink/10 bg-surface p-5 sm:p-6">
          <header className="mb-6 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent"><Sparkles size={19} aria-hidden="true" /></span>
            <h3 className="font-display text-2xl font-semibold text-ink">{copy.crm.title}</h3>
          </header>
          <div>
            <h4 className="mb-3 text-xs font-bold uppercase tracking-[.16em] text-muted">{copy.crm.handsOnTitle}</h4>
            <PillList items={copy.crm.handsOn} {...pillProps} />
          </div>
          <div className="mt-6 border-t border-ink/10 pt-5">
            <h4 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-muted"><Layers size={15} className="text-gold" aria-hidden="true" />{copy.crm.upskillingTitle}</h4>
            <PillList items={copy.crm.upskilling} {...pillProps} />
          </div>
        </article>

        <article className="rounded-2xl border border-ink/10 bg-surface p-5 sm:p-6">
          <header className="mb-6 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/10 text-gold"><Code2 size={19} aria-hidden="true" /></span>
            <h3 className="font-display text-2xl font-semibold text-ink">{copy.tech.title}</h3>
          </header>
          <PillList items={copy.tech.items} {...pillProps} />
          <aside className="mt-6 rounded-xl border border-gold/20 bg-canvas p-4 sm:p-5">
            <h4 className="font-display text-xl font-semibold leading-snug text-ink">{copy.tech.workflowBrief.title}</h4>
            <p className="mt-3 text-xs leading-6 text-muted sm:text-sm sm:leading-7">{copy.tech.workflowBrief.body}</p>
          </aside>
        </article>

        <article className="rounded-2xl border border-ink/10 bg-surface p-5 sm:p-6">
          <header className="mb-6 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent"><HeartHandshake size={19} aria-hidden="true" /></span>
            <h3 className="font-display text-2xl font-semibold text-ink">{copy.soft.title}</h3>
          </header>
          <PillList items={copy.soft.items} {...pillProps} />
        </article>
      </div>
    </div>
  </section>
}
