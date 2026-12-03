import Footer from './components/Footer'
import ContactSection from './components/ContactSection'
import EducationSection from './components/EducationSection'
import ExperienceSection from './components/ExperienceSection'
import HeroSection from './components/HeroSection'
import Navbar from './components/Navbar'
import ShowcaseSection from './components/ShowcaseSection'
import SkillsSection from './components/SkillsSection'

export default function App() {
  // The root permanently opts into the woodland dark theme and palette tokens.
  return <div className="dark min-h-screen bg-canvas text-ink">
    <Navbar />
    <main>
      <HeroSection />

      <ShowcaseSection />

      <ExperienceSection />
      <EducationSection />

      <SkillsSection />

      <ContactSection />
    </main>
    <Footer />
  </div>
}
