import { ArrowUpRight } from 'lucide-react'
import Footer from './components/Footer'
import EducationSection from './components/EducationSection'
import ExperienceSection from './components/ExperienceSection'
import HeroSection from './components/HeroSection'
import Navbar from './components/Navbar'
import ShowcaseSection from './components/ShowcaseSection'
import SkillsSection from './components/SkillsSection'
import { useAppContext } from './context/AppContext'
import { translations } from './data/translations'

export default function App() {
  const { playClickSound } = useAppContext()
  const copy = translations

  // The root permanently opts into the woodland dark theme and palette tokens.
  return <div className="dark min-h-screen bg-canvas text-ink">
    <Navbar />
    <main>
      <HeroSection />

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
