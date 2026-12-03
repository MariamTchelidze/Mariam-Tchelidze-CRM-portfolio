import { Moon, Sun, Volume2, VolumeX } from 'lucide-react'
import { useAppContext } from '../context/AppContext'
import { translations } from '../data/translations'

export default function Navbar() {
  const { theme, setTheme, language, setLanguage, soundEnabled, setSoundEnabled, playClickSound } = useAppContext()
  const copy = translations[language]
  const toggleTheme = () => { playClickSound(); setTheme(theme === 'light' ? 'dark' : 'light') }
  const toggleSound = () => { playClickSound(); setSoundEnabled(!soundEnabled) }

  return <header className="sticky top-0 z-50 border-b border-ink/10 bg-canvas/90 backdrop-blur-md">
    <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8" aria-label="Main navigation">
      <a href="#about" className="font-display text-2xl font-semibold tracking-wide text-ink" onClick={playClickSound}>MT<span className="text-accent">.</span></a>
      <div className="hidden items-center gap-6 md:flex">
        {(['about', 'showcase', 'experience', 'skills', 'contact'] as const).map((item) => <a key={item} href={`#${item}`} onClick={playClickSound} className="text-xs font-semibold tracking-wide text-muted transition-colors hover:text-accent">{copy.nav[item]}</a>)}
      </div>
      <div className="flex items-center gap-1 sm:gap-2">
        <div className="flex items-center rounded-full bg-surface p-1 text-xs font-semibold" aria-label="Language">
          <button className={`rounded-full px-2 py-1 ${language === 'en' ? 'bg-canvas text-accent shadow-sm' : 'text-muted'}`} aria-pressed={language === 'en'} onClick={() => { playClickSound(); setLanguage('en') }}>EN</button>
          <button className={`rounded-full px-2 py-1 ${language === 'ka' ? 'bg-canvas text-accent shadow-sm' : 'text-muted'}`} aria-pressed={language === 'ka'} onClick={() => { playClickSound(); setLanguage('ka') }}>ქარ</button>
        </div>
        <button className="icon-button" onClick={toggleTheme} aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}>{theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}</button>
        <button className="icon-button" onClick={toggleSound} aria-label={soundEnabled ? copy.nav.soundOn : copy.nav.soundOff} aria-pressed={soundEnabled}>{soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}</button>
      </div>
    </nav>
    <div className="flex gap-5 overflow-x-auto px-5 pb-3 md:hidden">
      {(['about', 'showcase', 'experience', 'skills', 'contact'] as const).map((item) => <a key={item} href={`#${item}`} onClick={playClickSound} className="shrink-0 text-xs font-semibold text-muted">{copy.nav[item]}</a>)}
    </div>
  </header>
}
