import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin, Send } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useAppContext } from '../context/AppContext'
import { translations } from '../data/translations'

const contactEmail = 'mariam.tchelidze.crm@gmail.com'
const linkedinUrl = 'https://www.linkedin.com/in/mariam-tchelidze/'
const githubUrl = 'https://github.com/MariamTchelidze'

// Pair direct contact options with a small mailto-backed message form.
export default function ContactSection() {
  const { playClickSound } = useAppContext()
  const copy = translations.contact
  // The copied state is temporary so the email action returns to its default label.
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'unavailable'>('idle')
  const [submitStatus, setSubmitStatus] = useState<{ kind: 'success' | 'error'; message: string } | null>(null)
  const copyTimer = useRef<number | null>(null)

  useEffect(() => () => {
    if (copyTimer.current !== null) window.clearTimeout(copyTimer.current)
  }, [])

  const copyEmail = async () => {
    playClickSound()
    try {
      await navigator.clipboard.writeText(contactEmail)
      setCopyState('copied')
    } catch {
      setCopyState('unavailable')
    }
    if (copyTimer.current !== null) window.clearTimeout(copyTimer.current)
    copyTimer.current = window.setTimeout(() => setCopyState('idle'), 1800)
  }

  // Validate fields, prepare a populated mail draft, and give honest submission feedback.
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    playClickSound()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') ?? '').trim()
    const senderEmail = String(formData.get('email') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()

    if (!name || !senderEmail || !message) {
      setSubmitStatus({ kind: 'error', message: copy.validationMessage })
      return
    }

    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`)
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${senderEmail}`)
    setSubmitStatus({ kind: 'success', message: copy.submitConfirmation })
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`
  }

  return <section id="contact" className="bg-canvas">
    <div className="section-wrap">
      {/* Keep the availability and direct contact details together beside the form. */}
      <div className="mx-auto grid max-w-6xl items-start gap-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-12">
        <div>
          <p className="eyebrow">{copy.label}</p>
          <h2 className="mt-3 font-display text-4xl font-medium leading-tight text-ink sm:text-5xl">{copy.title}</h2>
          <p className="mt-4 max-w-lg text-sm leading-7 text-muted sm:text-base">{copy.description}</p>

          <div className="mt-7 rounded-2xl border border-accent/20 bg-accent/5 p-4 sm:p-5">
            <p className="flex items-center gap-2 text-sm font-semibold text-ink"><MapPin size={17} className="text-accent" aria-hidden="true" />{copy.availabilityTitle}</p>
            <p className="mt-2 pl-[25px] text-xs leading-6 text-muted sm:text-sm">{copy.availability}</p>
          </div>

          <div className="mt-4 rounded-2xl border border-ink/10 bg-surface p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-semibold uppercase tracking-[.16em] text-muted">{copy.emailLabel}</p>
              <button type="button" onClick={copyEmail} className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-semibold text-accent transition-colors hover:bg-accent/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent" aria-label={`${copy.copy} ${contactEmail}`}>
                {copyState === 'copied' ? <Check size={14} /> : <Copy size={14} />}
                <span aria-live="polite">{copyState === 'copied' ? copy.copied : copyState === 'unavailable' ? copy.copyUnavailable : copy.copy}</span>
              </button>
            </div>
            <a href={`mailto:${contactEmail}`} onClick={playClickSound} className="mt-2 inline-flex max-w-full items-center gap-2 break-all text-sm font-semibold text-ink transition-colors hover:text-accent sm:text-base">
              <Mail size={16} className="shrink-0 text-gold" aria-hidden="true" />{contactEmail}
            </a>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <a href={linkedinUrl} target="_blank" rel="noreferrer" onClick={playClickSound} className="inline-flex items-center justify-between gap-2 rounded-xl border border-ink/10 bg-surface px-4 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent/40 hover:text-accent">
              <span className="inline-flex items-center gap-2"><Linkedin size={17} aria-hidden="true" />{copy.linkedin}</span><ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a href={githubUrl} target="_blank" rel="noreferrer" onClick={playClickSound} className="inline-flex items-center justify-between gap-2 rounded-xl border border-ink/10 bg-surface px-4 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent/40 hover:text-accent">
              <span className="inline-flex items-center gap-2"><Github size={17} aria-hidden="true" />{copy.github}</span><ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="rounded-2xl border border-ink/10 bg-surface p-5 sm:p-7">
          <h3 className="font-display text-2xl font-semibold text-ink">{copy.formTitle}</h3>
          <div className="mt-5 space-y-4">
            <div>
              <label htmlFor="contact-name" className="mb-2 block text-xs font-semibold text-muted">{copy.nameLabel}</label>
              <input id="contact-name" name="name" type="text" autoComplete="name" required minLength={2} maxLength={100} placeholder={copy.namePlaceholder} className="w-full rounded-xl border border-ink/15 bg-canvas px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20" />
            </div>
            <div>
              <label htmlFor="contact-email" className="mb-2 block text-xs font-semibold text-muted">{copy.emailFieldLabel}</label>
              <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder={copy.emailPlaceholder} className="w-full rounded-xl border border-ink/15 bg-canvas px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20" />
            </div>
            <div>
              <label htmlFor="contact-message" className="mb-2 block text-xs font-semibold text-muted">{copy.messageLabel}</label>
              <textarea id="contact-message" name="message" required minLength={10} maxLength={4000} rows={5} placeholder={copy.messagePlaceholder} className="w-full resize-y rounded-xl border border-ink/15 bg-canvas px-4 py-3 text-sm leading-6 text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20" />
            </div>
          </div>
          <button type="submit" className="button-primary mt-5 w-full justify-center">{copy.submit}<Send size={15} aria-hidden="true" /></button>
          {submitStatus && <p role={submitStatus.kind === 'error' ? 'alert' : 'status'} className={`mt-4 text-sm leading-6 ${submitStatus.kind === 'success' ? 'text-accent' : 'text-gold'}`}>{submitStatus.message}</p>}
        </form>
      </div>
    </div>
  </section>
}
