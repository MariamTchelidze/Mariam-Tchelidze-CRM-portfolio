import { ArrowUpRight, Check, ChevronRight, Monitor, Smartphone, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { MouseEvent as ReactMouseEvent } from 'react'
import { useAppContext } from '../context/AppContext'
import { translations, type ShowcaseProjectId } from '../data/translations'

function ProjectCover({ projectId }: { projectId: ShowcaseProjectId }) {
  // Build lightweight project-specific cover art from HTML and the woodland palette.
  if (projectId === 'welcome-journey') return <div aria-hidden="true" className="relative flex aspect-[16/8] items-center justify-center overflow-hidden rounded-xl border border-ink/10 bg-canvas p-5">
    <div className="absolute left-[18%] right-[18%] top-1/2 h-px -translate-y-1/2 bg-accent/40" />
    <div className="relative flex w-full max-w-md items-center justify-between">
      {['01', '02', '03', '04'].map((step, index) => <div key={step} className="flex flex-col items-center gap-2">
        <span className={`flex h-10 w-10 items-center justify-center rounded-full border text-[10px] font-bold ${index === 3 ? 'border-gold/60 bg-gold/10 text-gold' : 'border-accent/50 bg-surface text-accent'}`}>{step}</span>
        <span className="h-1.5 w-1.5 rounded-full bg-muted/60" />
      </div>)}
    </div>
    <div className="absolute bottom-3 left-4 text-[9px] font-semibold uppercase tracking-[.2em] text-muted">SIGN UP</div>
    <div className="absolute bottom-3 right-4 text-[9px] font-semibold uppercase tracking-[.2em] text-gold">FIRST DEPOSIT</div>
  </div>

  if (projectId === 'email-system') return <div aria-hidden="true" className="relative flex aspect-[16/8] items-center justify-center gap-3 overflow-hidden rounded-xl border border-ink/10 bg-canvas p-4">
    <div className="w-[62%] rounded-lg border border-ink/10 bg-surface p-2 shadow-lg">
      <div className="flex items-center gap-1 border-b border-ink/10 pb-2"><i className="h-1.5 w-1.5 rounded-full bg-accent/70" /><i className="h-1.5 w-1.5 rounded-full bg-gold/70" /><div className="ml-2 h-1.5 w-1/2 rounded-full bg-ink/10" /></div>
      <div className="p-3"><div className="h-12 rounded-md bg-gradient-to-r from-accent/30 via-accent/10 to-gold/20" /><div className="mx-auto mt-3 h-2 w-2/3 rounded-full bg-ink/20" /><div className="mx-auto mt-2 h-1.5 w-1/2 rounded-full bg-ink/10" /><div className="mx-auto mt-3 h-5 w-1/3 rounded-full bg-accent/80" /></div>
    </div>
    <div className="w-[20%] max-w-20 rounded-xl border border-ink/15 bg-surface p-1.5 shadow-xl">
      <div className="mx-auto mb-2 h-1 w-5 rounded-full bg-ink/20" /><div className="h-12 rounded-md bg-gradient-to-br from-gold/30 to-accent/20" /><div className="mx-auto mt-2 h-1.5 w-4/5 rounded-full bg-ink/20" /><div className="mx-auto mt-1.5 h-1 w-3/5 rounded-full bg-ink/10" /><div className="mx-auto mt-2 h-3 w-1/2 rounded-full bg-accent/80" />
    </div>
    <Monitor size={14} className="absolute bottom-3 left-4 text-muted/70" /><Smartphone size={14} className="absolute bottom-3 left-9 text-muted/70" />
  </div>

  if (projectId === 'promo-pages') return <div aria-hidden="true" className="relative aspect-[16/8] overflow-hidden rounded-xl border border-ink/10 bg-canvas p-4">
    <div className="h-full overflow-hidden rounded-lg border border-ink/10 bg-surface shadow-lg">
      <div className="flex h-6 items-center gap-1.5 border-b border-ink/10 px-2"><i className="h-1.5 w-1.5 rounded-full bg-accent/70" /><i className="h-1.5 w-1.5 rounded-full bg-gold/70" /><div className="ml-2 h-1.5 flex-1 rounded-full bg-ink/10" /></div>
      <div className="flex h-[calc(100%-1.5rem)]">
        <div className="w-[18%] space-y-2 border-r border-ink/10 bg-canvas p-2"><div className="h-2 w-full rounded bg-accent/25" /><div className="h-1.5 w-4/5 rounded bg-ink/10" /><div className="h-1.5 w-full rounded bg-ink/10" /><div className="h-1.5 w-3/5 rounded bg-ink/10" /></div>
        <div className="flex-1 p-3"><div className="h-12 rounded bg-gradient-to-r from-accent/25 to-gold/20" /><div className="mt-2 grid grid-cols-3 gap-2">{[0, 1, 2].map((tile) => <div key={tile} className="rounded border border-ink/10 bg-canvas p-1.5"><div className="h-6 rounded bg-accent/10" /><div className="mt-1.5 h-1 w-4/5 rounded bg-ink/15" /><div className="mt-1 h-1 w-1/2 rounded bg-gold/50" /></div>)}</div></div>
      </div>
    </div>
  </div>

  return <div aria-hidden="true" className="relative flex aspect-[16/8] items-center justify-center overflow-hidden rounded-xl border border-ink/10 bg-canvas p-5">
    <div className="absolute left-[18%] right-[18%] top-1/2 h-px -translate-y-1/2 bg-gold/40" />
    <div className="relative flex w-full max-w-md items-center justify-between">
      {['7d', '14d', '30d'].map((day, index) => <div key={day} className="flex flex-col items-center gap-2">
        <span className={`flex h-12 w-12 items-center justify-center rounded-full border text-[10px] font-bold ${index === 1 ? 'border-gold/60 bg-gold/10 text-gold' : 'border-accent/50 bg-surface text-accent'}`}>{day}</span>
        <span className="h-1.5 w-1.5 rounded-full bg-muted/60" />
      </div>)}
    </div>
    <div className="absolute bottom-3 left-4 text-[9px] font-semibold uppercase tracking-[.2em] text-muted">INACTIVE</div>
    <div className="absolute bottom-3 right-4 text-[9px] font-semibold uppercase tracking-[.2em] text-gold">RECONNECT</div>
  </div>
}

// Show a focused, keyboard-accessible case study and restore focus when it closes.
export default function ShowcaseSection() {
  const { playClickSound } = useAppContext()
  const copy = translations.showcase
  const [selectedProjectId, setSelectedProjectId] = useState<ShowcaseProjectId | null>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const seeMoreRef = useRef<HTMLButtonElement | null>(null)
  const wasOpenRef = useRef(false)
  const selectedProject = copy.projects.find((project) => project.id === selectedProjectId)

  const closeModal = useCallback(() => {
    // Share one sound-enabled close path for the button, backdrop, and Escape key.
    playClickSound()
    setSelectedProjectId(null)
  }, [playClickSound])

  // Save the opener so the modal returns keyboard focus to the correct project card.
  const openProject = (projectId: ShowcaseProjectId, trigger: HTMLButtonElement) => {
    playClickSound()
    seeMoreRef.current = trigger
    setSelectedProjectId(projectId)
  }

  useEffect(() => {
    if (!selectedProjectId) {
      if (wasOpenRef.current) seeMoreRef.current?.focus()
      wasOpenRef.current = false
      return
    }

    wasOpenRef.current = true
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialogRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        // Escape uses the same dismissal handler and sound feedback as the close button.
        closeModal()
        return
      }
      if (event.key !== 'Tab' || !dialogRef.current) return

      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'))
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (!first || !last) {
        event.preventDefault()
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [selectedProjectId, closeModal])

  const handleBackdropClick = (event: ReactMouseEvent<HTMLDivElement>) => {
    // Only dismiss when the click lands on the backdrop itself, not modal content.
    if (event.target === event.currentTarget) closeModal()
  }

  return <>
    <section id="showcase" className="section-wrap">
      <div className="section-heading">
        <p className="eyebrow">{copy.label}</p>
        <h2>{copy.title}</h2>
        <p>{copy.description}</p>
      </div>
      {/* Two desktop columns keep all four equal-height project cards balanced. */}
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-6 md:grid-cols-2">
        {copy.projects.map((project, index) => <article key={project.id} className="flex h-full flex-col overflow-hidden rounded-2xl border border-ink/10 bg-surface p-4 transition-colors hover:border-accent/35 sm:p-5">
          <ProjectCover projectId={project.id} />
          <div className="flex flex-1 flex-col pt-5">
            <p className="text-[10px] font-bold uppercase tracking-[.2em] text-gold">PROJECT 0{index + 1}</p>
            <h3 className="mt-2 font-display text-2xl font-semibold leading-snug text-ink">{project.title}</h3>
            <p className="mt-3 text-sm leading-7 text-muted">{project.summary}</p>
            <button
              type="button"
              onClick={(event) => openProject(project.id, event.currentTarget)}
              className="mt-auto inline-flex items-center gap-2 self-start pt-6 text-sm font-semibold text-accent transition-colors hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
            >{copy.seeMore}<ArrowUpRight size={16} aria-hidden="true" /></button>
          </div>
        </article>)}
      </div>
    </section>

    {selectedProject && <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm" onClick={handleBackdropClick}>
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby={`case-title-${selectedProject.id}`} tabIndex={-1} className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-ink/15 bg-surface p-5 shadow-2xl focus:outline-none sm:p-8" onClick={(event) => event.stopPropagation()}>
        <div className="flex items-start justify-between gap-5">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.2em] text-gold">{copy.caseStudy}</p>
            <h2 id={`case-title-${selectedProject.id}`} className="mt-2 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">{selectedProject.title}</h2>
          </div>
          <button type="button" onClick={closeModal} aria-label={copy.close} className="icon-button shrink-0"><X size={19} /></button>
        </div>
        <p className="mt-5 text-sm leading-7 text-muted">{selectedProject.summary}</p>
        <div className="mt-6"><ProjectCover projectId={selectedProject.id} /></div>
        <div className="mt-6 rounded-xl border border-ink/10 bg-canvas p-5">
          <h3 className="font-display text-xl font-semibold text-ink">{copy.whatIDid}</h3>
          <ul className="mt-3 space-y-3">
            {selectedProject.whatIDid.map((task) => <li key={task} className="flex gap-3 text-sm leading-7 text-muted"><span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" /><span>{task}</span></li>)}
          </ul>
        </div>
        <div className="mt-6">
          <h3 className="mb-3 text-xs font-bold uppercase tracking-[.18em] text-muted">{copy.tools}</h3>
          <ul className="flex flex-wrap gap-2">
            {selectedProject.tools.map((tool) => <li key={tool} className="inline-flex items-center gap-1.5 rounded-full border border-accent/20 bg-accent/10 px-3 py-1.5 text-xs font-semibold text-accent"><Check size={13} aria-hidden="true" />{tool}</li>)}
          </ul>
        </div>
        <div className="mt-7 flex justify-end border-t border-ink/10 pt-5">
          <button type="button" onClick={closeModal} className="rounded-full border border-ink/15 px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent">{copy.close}<ChevronRight size={15} className="ml-1 inline-block" /></button>
        </div>
      </div>
    </div>}
  </>
}
