import { useRef } from 'react'
import Footer from './components/Footer'
import ContactSection from './components/ContactSection'
import BeyondWorkSection from './components/BeyondWorkSection'
import EducationSection from './components/EducationSection'
import ExperienceSection from './components/ExperienceSection'
import HeroSection from './components/HeroSection'
import Navbar from './components/Navbar'
import ShowcaseSection from './components/ShowcaseSection'
import SkillsSection from './components/SkillsSection'
import { useGsapEntrances } from './hooks/useGsapEntrances'

export default function App() {
  const appRef = useRef<HTMLDivElement>(null)
  useGsapEntrances(appRef)

  // The root permanently opts into the woodland dark theme and palette tokens.
  return <div ref={appRef} className="dark min-h-screen bg-canvas text-ink">
    <Navbar />
    <main>
      <HeroSection />

      <ShowcaseSection />

      <ExperienceSection />
      <EducationSection />

      <SkillsSection />

      <BeyondWorkSection />

      <ContactSection />
    </main>
    <Footer />
  </div>
}
