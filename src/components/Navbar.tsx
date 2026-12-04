import { Volume2, VolumeX } from 'lucide-react'
import { useAppContext } from '../context/AppContext'
import { translations } from '../data/translations'

export default function Navbar() {
  const { soundEnabled, setSoundEnabled, playClickSound } = useAppContext()
  const copy = translations
  const toggleSound = () => { playClickSound(); setSoundEnabled(!soundEnabled) }

  // Hash navigation stays user-driven through these anchors; nothing scrolls on mount.
  return <header className="sticky top-0 z-50 border-b border-ink/10 bg-canvas/90 backdrop-blur-md">
    <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8" aria-label="Main navigation">
      <a href="#hero" className="font-display text-2xl font-semibold tracking-wide text-ink" onClick={playClickSound}>MT<span className="text-accent">.</span></a>
      <div className="hidden items-center gap-6 md:flex">
        {(['hero', 'showcase', 'experience', 'education', 'skills', 'beyond-work', 'contact'] as const).map((item) => <a key={item} href={`#${item}`} onClick={playClickSound} className="text-xs font-semibold tracking-wide text-muted transition-colors hover:text-accent">{item === 'beyond-work' ? copy.nav.beyondWork : copy.nav[item]}</a>)}
      </div>
      <div className="flex items-center gap-1 sm:gap-2">
        <button className="icon-button" onClick={toggleSound} aria-label={soundEnabled ? copy.nav.soundOn : copy.nav.soundOff} aria-pressed={soundEnabled}>{soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}</button>
      </div>
    </nav>
    <div className="flex gap-5 overflow-x-auto px-5 pb-3 md:hidden">
      {(['hero', 'showcase', 'experience', 'education', 'skills', 'beyond-work', 'contact'] as const).map((item) => <a key={item} href={`#${item}`} onClick={playClickSound} className="shrink-0 text-xs font-semibold text-muted">{item === 'beyond-work' ? copy.nav.beyondWork : copy.nav[item]}</a>)}
    </div>
  </header>
}
