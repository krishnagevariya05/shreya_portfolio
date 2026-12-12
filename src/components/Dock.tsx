import { useEffect, useRef, useState } from 'react'
import { profile } from '../data'

const btn = 'group relative grid h-11 w-11 place-items-center rounded-full text-ink transition hover:bg-lilac hover:text-white focus-visible:bg-lilac focus-visible:text-white'
const tip = 'pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-ink px-2.5 py-1 text-[11px] font-medium text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100'

// Floating bottom dock (modelled on toobajatoi.com): email (click = copy), LinkedIn, Behance, "Top".
export default function Dock() {
  const [copied, setCopied] = useState(false)
  const [hit, setHit] = useState(false)
  const timer = useRef<number>(0)
  const navRef = useRef<HTMLElement>(null)

  // Floats at the bottom of the screen; when the footer's slot comes into view it rides up into that row.
  useEffect(() => {
    let raf = 0
    const place = () => {
      raf = 0
      const el = navRef.current
      if (!el) return
      const slot = document.getElementById('dock-slot')
      const floating = innerHeight - el.offsetHeight - 16
      const top = slot ? Math.min(floating, slot.getBoundingClientRect().top + (slot.offsetHeight - el.offsetHeight) / 2) : floating
      el.style.top = `${top}px`
    }
    const queue = () => { if (!raf) raf = requestAnimationFrame(place) }
    place()
    addEventListener('scroll', queue, { passive: true })
    addEventListener('resize', queue)
    const ro = new ResizeObserver(queue)
    ro.observe(document.body)
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', queue); removeEventListener('resize', queue); ro.disconnect() }
  }, [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
    } catch {
      const t = document.createElement('textarea')
      t.value = profile.email
      document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove()
    }
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <nav ref={navRef} aria-label="Quick links" className="fixed left-1/2 top-[calc(100svh-72px)] z-[70] -translate-x-1/2">
      <div className="flex items-center gap-1 rounded-full border border-ink/10 bg-white/70 p-1.5 shadow-[0_10px_30px_rgba(10,10,10,.12)] backdrop-blur-xl">
        <button onClick={copy} aria-label={`Copy email address ${profile.email}`} className={btn}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><rect x="3" y="5" width="18" height="14" rx="3.4" /><path d="M4.6 8 10.8 13a2 2 0 0 0 2.4 0L19.4 8" /></svg>
          <span className={tip}>{copied ? 'Copied!' : profile.email}</span>
        </button>
        <span className="sr-only" role="status">{copied ? 'Email address copied' : ''}</span>

        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={btn}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11.5H3V9.75Zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1v5.85h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75v5.29h-4V9.75Z" /></svg>
          <span className={tip}>LinkedIn</span>
        </a>
        <a href={profile.behance} target="_blank" rel="noopener noreferrer" aria-label="Behance" className={btn}>
          <span className="text-[15px] font-extrabold tracking-tight" aria-hidden>Bē</span>
          <span className={tip}>Behance</span>
        </a>

        <button onClick={() => { scrollTo({ top: 0, behavior: 'smooth' }); setHit(true); setTimeout(() => setHit(false), 900) }} className={`ml-1 flex h-11 items-center gap-1.5 rounded-full px-4 text-sm font-medium transition hover:bg-lilac hover:text-white focus-visible:bg-lilac focus-visible:text-white active:bg-lilac active:text-white ${hit ? 'bg-lilac text-white' : 'bg-ink/5 text-ink'}`}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 20.5V4M5 10.5 12 4l7 6.5" /></svg> Top
        </button>
      </div>
    </nav>
  )
}
