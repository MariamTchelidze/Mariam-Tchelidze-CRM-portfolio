import { ArrowDownRight, ArrowUpRight, Sparkles } from 'lucide-react'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import { useAppContext } from './context/AppContext'
import { translations } from './data/translations'

export default function App() {
  const { language, playClickSound } = useAppContext()
  const copy = translations[language]

  return <div className="min-h-screen bg-canvas text-ink transition-colors duration-300">
    <Navbar />
    <main>
      <section id="about" className="hero-grid relative overflow-hidden">
        <div className="mx-auto grid min-h-[76vh] max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.2fr_.8fr] lg:py-28">
          <div className="relative z-10 max-w-3xl">
            <p className="mb-6 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.24em] text-accent"><Sparkles size={14} />{copy.hero.eyebrow}</p>
            <h1 className="whitespace-pre-line font-display text-5xl font-medium leading-[.98] tracking-tight text-ink sm:text-7xl lg:text-8xl">{copy.hero.title}</h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-muted sm:text-lg">{copy.hero.description}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#showcase" onClick={playClickSound} className="button-primary">{copy.hero.cta}<ArrowDownRight size={16} /></a>
              <a href="#contact" onClick={playClickSound} className="button-secondary">{copy.hero.contact}<ArrowUpRight size={15} /></a>
            </div>
            <p className="mt-10 text-xs font-medium tracking-wide text-muted">{copy.hero.note}</p>
          </div>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm lg:max-w-md">
            <div className="absolute inset-4 rotate-3 rounded-[48%_48%_8px_8px] bg-accent/15" />
            <div className="absolute inset-0 overflow-hidden rounded-[48%_48%_8px_8px] border border-accent/20 bg-gradient-to-br from-surface via-canvas to-gold/20">
              <div className="absolute inset-x-8 bottom-0 h-[72%] rounded-t-[48%] bg-gradient-to-b from-accent/25 to-accent/5" />
              <div className="absolute left-1/2 top-[22%] h-28 w-28 -translate-x-1/2 rounded-full bg-gold/45 blur-[1px]" />
              <div className="absolute inset-x-0 bottom-[18%] text-center font-display text-6xl text-accent/80">M.</div>
              <div className="absolute bottom-8 left-0 right-0 text-center text-[10px] font-semibold uppercase tracking-[.25em] text-muted">{language === 'en' ? 'Curiosity · Care · Clarity' : 'ცნობისმოყვარეობა · ზრუნვა · სიცხადე'}</div>
            </div>
            <div className="absolute -right-3 top-12 rounded-full border border-ink/10 bg-canvas/90 px-4 py-2 text-xs text-muted shadow-sm">01 / 05</div>
          </div>
        </div>
        <a href="#showcase" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-muted md:block" aria-label="Scroll to selected work"><ArrowDownRight size={20} /></a>
      </section>

      <section id="showcase" className="section-wrap">
        <div className="section-heading"><p className="eyebrow">{copy.showcase.label}</p><h2>{copy.showcase.title}</h2><p>{copy.showcase.description}</p></div>
        <div className="grid gap-4 md:grid-cols-3">
          {copy.showcase.items.map((item, index) => <article key={item.number} className={`feature-card ${index === 1 ? 'md:translate-y-8' : ''}`}><span className="font-display text-4xl text-accent/70">{item.number}</span><div className="mt-14"><h3>{item.title}</h3><p>{item.text}</p></div><div className="mt-7 h-px w-full bg-ink/10"><div className="h-px w-1/3 bg-accent" /></div></article>)}
        </div>
      </section>

      <section id="experience" className="bg-surface/60">
        <div className="section-wrap">
          <div className="section-heading"><p className="eyebrow">{copy.experience.label}</p><h2>{copy.experience.title}</h2><p>{copy.experience.description}</p></div>
          <div className="mx-auto max-w-3xl">
            {copy.experience.items.map((item) => <article key={item.role} className="timeline-item"><div className="timeline-dot" /><div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between"><div><h3>{item.role}</h3><p className="mt-1 text-sm font-medium text-accent">{item.company}</p></div><span className="mt-1 text-xs font-semibold uppercase tracking-widest text-muted">{item.period}</span></div><p className="mt-4 max-w-2xl text-sm leading-7 text-muted">{item.text}</p></article>)}
          </div>
        </div>
      </section>

      <section id="skills" className="section-wrap">
        <div className="section-heading"><p className="eyebrow">{copy.skills.label}</p><h2>{copy.skills.title}</h2></div>
        <div className="mx-auto flex max-w-4xl flex-wrap justify-center gap-3">{copy.skills.items.map((skill) => <span key={skill} className="skill-pill">{skill}</span>)}</div>
      </section>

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
