import { ArrowDownRight, ArrowUpRight, Sparkles } from 'lucide-react'
import Footer from './components/Footer'
import EducationSection from './components/EducationSection'
import ExperienceSection from './components/ExperienceSection'
import Navbar from './components/Navbar'
import ShowcaseSection from './components/ShowcaseSection'
import SkillsSection from './components/SkillsSection'
import { useAppContext } from './context/AppContext'
import { translations } from './data/translations'

export default function App() {
  const { playClickSound } = useAppContext()
  const copy = translations
  // Give both hero actions the shared opt-in sound feedback.
  const handleHeroActionClick = () => playClickSound()

  // The root permanently opts into the woodland dark theme and palette tokens.
  return <div className="dark min-h-screen bg-canvas text-ink">
    <Navbar />
    <main>
      {/* Lead with iGaming CRM execution, then support it with practical delivery details. */}
      <section id="about" className="hero-grid relative overflow-hidden">
        <div className="mx-auto grid min-h-[76vh] max-w-7xl items-center gap-10 px-5 py-16 sm:gap-12 sm:px-8 sm:py-20 lg:grid-cols-[1.2fr_.8fr] lg:py-28">
          <div className="relative z-10 max-w-3xl">
            <p className="mb-6 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.24em] text-accent"><Sparkles size={14} />{copy.hero.eyebrow}</p>
            <h1 className="whitespace-pre-line font-display text-5xl font-medium leading-[.98] tracking-tight text-ink sm:text-7xl lg:text-8xl">{copy.hero.title}</h1>
            <p className="mt-5 max-w-2xl font-display text-xl font-medium leading-snug text-accent sm:mt-6 sm:text-2xl">{copy.hero.subheadline}</p>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:mt-5 sm:text-base sm:leading-8">{copy.hero.description}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#showcase" onClick={handleHeroActionClick} className="button-primary">{copy.hero.cta}<ArrowDownRight size={16} /></a>
              <a href="#contact" onClick={handleHeroActionClick} className="button-secondary">{copy.hero.contact}<ArrowUpRight size={15} /></a>
            </div>
            <p className="mt-7 max-w-2xl border-l-2 border-gold/60 pl-4 text-xs leading-6 text-muted sm:mt-8 sm:text-sm">{copy.hero.note}</p>
          </div>
          <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-sm lg:max-w-md">
            <div className="absolute inset-3 rotate-2 rounded-3xl bg-accent/10" />
            <div className="absolute inset-0 flex flex-col overflow-hidden rounded-3xl border border-accent/20 bg-surface p-5 shadow-2xl sm:p-7">
              <div className="flex items-center justify-between border-b border-ink/10 pb-4">
                <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_var(--color-accent)]" /><span className="text-[10px] font-bold uppercase tracking-[.2em] text-muted">CRM / LIFECYCLE</span></div>
                <Sparkles size={15} className="text-gold" />
              </div>
              <div className="mt-5 flex items-end justify-between gap-3">
                <div><p className="text-[10px] font-semibold uppercase tracking-[.18em] text-muted">ACTIVE CONTACTS</p><p className="mt-1 font-display text-5xl font-semibold tracking-tight text-ink sm:text-6xl">20,000<span className="text-accent">+</span></p></div>
                <span className="mb-1 rounded-full border border-accent/25 bg-accent/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-accent">2 BRANDS</span>
              </div>
              <div className="mt-5 flex-1 rounded-2xl border border-ink/10 bg-canvas/80 p-4 sm:p-5">
                <div className="flex items-center justify-between"><p className="text-xs font-semibold text-ink">PLAYER JOURNEY</p><span className="text-[9px] font-bold uppercase tracking-widest text-gold">AUTOMATED</span></div>
                <div className="relative mt-5 grid grid-cols-3 gap-2">
                  <div className="absolute left-[16%] right-[16%] top-3 h-px bg-accent/30" />
                  {['REGISTER', 'ENGAGE', 'CONVERT'].map((step, index) => <div key={step} className="relative flex flex-col items-center gap-2 text-center"><span className={`flex h-6 w-6 items-center justify-center rounded-full border text-[9px] font-bold ${index === 2 ? 'border-gold/50 bg-gold/10 text-gold' : 'border-accent/40 bg-surface text-accent'}`}>{index + 1}</span><span className="text-[8px] font-semibold tracking-wide text-muted sm:text-[9px]">{step}</span></div>)}
                </div>
                <div className="mt-5 grid grid-cols-3 gap-2 border-t border-ink/10 pt-4 text-center">
                  <div><p className="text-[9px] font-bold uppercase tracking-wide text-accent">BREVO</p><p className="mt-1 text-[8px] text-muted">Campaigns</p></div>
                  <div><p className="text-[9px] font-bold uppercase tracking-wide text-accent">SYMPLIFY</p><p className="mt-1 text-[8px] text-muted">Journeys</p></div>
                  <div><p className="text-[9px] font-bold uppercase tracking-wide text-gold">QA / FIGMA</p><p className="mt-1 text-[8px] text-muted">Fast delivery</p></div>
                </div>
              </div>
              <p className="mt-4 text-center text-[9px] font-semibold uppercase tracking-[.22em] text-muted">Curiosity · Care · Clarity</p>
            </div>
          </div>
        </div>
        <a href="#showcase" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-muted md:block" aria-label="Scroll to selected work"><ArrowDownRight size={20} /></a>
      </section>

      <ShowcaseSection />

      <ExperienceSection />
      <EducationSection />

      <SkillsSection />

      <section id="contact" className="px-5 pb-24 sm:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-accent px-6 py-16 text-center text-white sm:px-12 sm:py-20">
          <p className="text-xs font-bold uppercase tracking-[.22em] text-white/75">{copy.contact.label}</p><h2 className="mx-auto mt-5 max-w-3xl font-display text-4xl font-medium leading-tight sm:text-6xl">{copy.contact.title}</h2><p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/80 sm:text-base">{copy.contact.description}</p>
          <a href="mailto:mariam.tchelidze.crm@gmail.com" onClick={playClickSound} className="mt-8 inline-flex items-center gap-2 rounded-full bg-canvas px-6 py-3 text-sm font-bold text-ink transition-transform hover:-translate-y-0.5">{copy.contact.cta}<ArrowUpRight size={16} /></a>
        </div>
      </section>
    </main>
    <Footer />
  </div>
}
