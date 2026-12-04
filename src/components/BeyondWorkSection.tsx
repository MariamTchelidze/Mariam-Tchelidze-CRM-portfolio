import { ArrowUpRight, Sparkles } from 'lucide-react'
import { useAppContext } from '../context/AppContext'

// Introduce the personal journey and open its illustrated companion in a new tab.
export default function BeyondWorkSection() {
  const { playClickSound } = useAppContext()

  return <section id="beyond-work" className="bg-canvas">
    <div className="section-wrap">
      <div className="mx-auto grid max-w-6xl items-center gap-8 rounded-3xl border border-accent/15 bg-surface/70 p-6 sm:p-10 lg:grid-cols-[1fr_auto] lg:gap-12 lg:p-12">
        <div>
          <p className="eyebrow">A LITTLE MORE HUMAN</p>
          <h2 className="mt-3 font-display text-4xl font-medium leading-tight text-ink sm:text-5xl">Beyond Work</h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">Curious, energetic, and creative, I find room to recharge and experiment beyond CRM strategy. Come roller-skate through nature with me toward seven magic doors: a storybook trail through favorite hobbies, small joys, and side experiments.</p>
        </div>
        <a href="/beyond-work.html" target="_blank" rel="noopener noreferrer" onClick={playClickSound} className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-2xl border border-accent/30 bg-canvas px-6 py-4 text-sm font-semibold text-ink transition-all hover:-translate-y-1 hover:border-accent hover:bg-accent/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">
          <Sparkles size={18} className="text-gold" aria-hidden="true" />
          <span>Take the seven-door journey</span>
          <ArrowUpRight size={17} className="text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>
}
