import { ArrowDownRight, ArrowUpRight, Sparkles } from 'lucide-react'
import { lazy, Suspense, useEffect, useState } from 'react'
import { useAppContext } from '../context/AppContext'
import { translations } from '../data/translations'

// Request the WebGL layer only on capable desktop viewports after the initial render.
const WoodlandAmbient = lazy(() => import('./WoodlandAmbient'))

// Present the English-only positioning, proof points, and primary actions above the fold.
export default function HeroSection() {
  const { playClickSound } = useAppContext()
  const copy = translations.hero
  const [activeHighlight, setActiveHighlight] = useState<string | null>(null)
  const [ambientAllowed, setAmbientAllowed] = useState(false)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const smallViewport = window.matchMedia('(max-width: 767px)')
    const coarsePointer = window.matchMedia('(pointer: coarse)')
    const syncAmbientPreference = () => setAmbientAllowed(
      !reducedMotion.matches && !smallViewport.matches && !coarsePointer.matches && navigator.maxTouchPoints === 0,
    )
    syncAmbientPreference()
    reducedMotion.addEventListener('change', syncAmbientPreference)
    smallViewport.addEventListener('change', syncAmbientPreference)
    coarsePointer.addEventListener('change', syncAmbientPreference)
    return () => {
      reducedMotion.removeEventListener('change', syncAmbientPreference)
      smallViewport.removeEventListener('change', syncAmbientPreference)
      coarsePointer.removeEventListener('change', syncAmbientPreference)
    }
  }, [])

  // Native CTA anchors use the site's smooth-scroll behavior and add opt-in sound feedback.
  const handleCtaClick = () => playClickSound()
  // Let visitors select a proof point and provide the same sound feedback as other controls.
  const handleHighlightClick = (highlight: string) => {
    playClickSound()
    setActiveHighlight((current) => current === highlight ? null : highlight)
  }

  return <section id="hero" className="hero-grid relative overflow-hidden">
    {ambientAllowed && <Suspense fallback={null}><WoodlandAmbient /></Suspense>}
    <div className="relative z-10 mx-auto grid min-h-[76vh] max-w-7xl items-center gap-10 px-5 py-16 sm:gap-12 sm:px-8 sm:py-20 lg:grid-cols-[1.15fr_.85fr] lg:py-24">
      <div className="relative z-10 max-w-3xl">
        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-3 py-2 text-[10px] font-bold uppercase tracking-[.17em] text-accent sm:mb-6 sm:text-[11px] sm:tracking-[.2em]">
          <Sparkles size={14} aria-hidden="true" />{copy.eyebrow}
        </p>
        <h1 className="font-display text-[2.65rem] font-medium leading-[.98] tracking-tight text-ink sm:text-6xl lg:text-7xl">{copy.title}</h1>
        <p className="mt-5 max-w-2xl text-sm leading-7 text-muted sm:mt-6 sm:text-base sm:leading-8">{copy.subheadline}</p>

        {/* Compact highlight chips surface the scale, tools, and practical tech range. */}
        <div className="mt-6 flex flex-wrap gap-2" aria-label="Career highlights">
          {copy.highlights.map((highlight) => <button
            key={highlight}
            type="button"
            aria-pressed={activeHighlight === highlight}
            onClick={() => handleHighlightClick(highlight)}
            className={`rounded-full border px-3 py-2 text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent ${activeHighlight === highlight ? 'border-accent bg-accent/15 text-accent' : 'border-ink/10 bg-surface/80 text-muted hover:border-accent/40 hover:text-ink'}`}
          >{highlight}</button>)}
        </div>

        {/* Keep both actions as real anchors so their # targets remain shareable. */}
        <div className="mt-8 flex flex-wrap gap-3 sm:mt-9">
          <a href="#showcase" onClick={handleCtaClick} className="button-primary">{copy.cta}<ArrowDownRight size={16} aria-hidden="true" /></a>
          <a href="#contact" onClick={handleCtaClick} className="button-secondary">{copy.contact}<ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </div>

      {/* Decorative workflow snapshot reinforces the CRM and lifecycle focus without image assets. */}
      <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-sm lg:max-w-md">
        <div className="absolute inset-3 rotate-2 rounded-3xl bg-accent/10" />
        <div className="absolute inset-0 flex flex-col overflow-hidden rounded-3xl border border-accent/20 bg-surface p-5 shadow-2xl sm:p-7">
          <div className="flex items-center justify-between border-b border-ink/10 pb-4">
            <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_var(--color-accent)]" /><span className="text-[10px] font-bold uppercase tracking-[.2em] text-muted">CRM / LIFECYCLE</span></div>
            <Sparkles size={15} className="text-gold" />
          </div>
          <div className="mt-5 flex items-end justify-between gap-3">
            <div><p className="text-[10px] font-semibold uppercase tracking-[.18em] text-muted">ACTIVE CONTACTS</p><p className="mt-1 font-display text-5xl font-semibold tracking-tight text-ink sm:text-6xl">20,000<span className="text-accent">+</span></p></div>
            <span className="mb-1 rounded-full border border-accent/25 bg-accent/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-accent">MULTI-BRAND</span>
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
  </section>
}
