import { Check, Copy, Instagram, Linkedin, Mail } from 'lucide-react'
import { useState } from 'react'
import { useAppContext } from '../context/AppContext'

const email = 'mariam.tchelidze.crm@gmail.com'

export default function Footer() {
  const { playClickSound } = useAppContext()
  const [copied, setCopied] = useState(false)
  const copyEmail = async () => {
    playClickSound()
    try { await navigator.clipboard.writeText(email); setCopied(true); window.setTimeout(() => setCopied(false), 1800) } catch { window.location.href = `mailto:${email}` }
  }

  return <footer className="border-t border-ink/10 bg-surface/50">
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
      <div><p className="font-display text-xl font-semibold text-ink">Mariam Tchelidze</p><p className="mt-1 text-xs">CRM Specialist · Tbilisi, Georgia</p></div>
      <button onClick={copyEmail} className="inline-flex items-center gap-2 self-start transition-colors hover:text-accent sm:self-auto" aria-label="Copy email address"><Mail size={16} /><span>{email}</span>{copied ? <Check size={15} className="text-accent" /> : <Copy size={14} />}</button>
      <div className="flex items-center gap-4">
        <a className="icon-button" href="https://www.linkedin.com/in/mariam-tchelidze/" target="_blank" rel="noreferrer" aria-label="LinkedIn" onClick={playClickSound}><Linkedin size={17} /></a>
        <a className="icon-button" href="https://www.instagram.com/_anorfaer_/" target="_blank" rel="noreferrer" aria-label="Instagram" onClick={playClickSound}><Instagram size={17} /></a>
      </div>
    </div>
  </footer>
}
