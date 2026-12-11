import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { profile } from '../data'

const link = 'rounded-full border border-transparent px-4 py-2 text-[15px] font-medium text-ink transition hover:text-coral hover:border-white/70 hover:bg-white/45 hover:shadow-[0_6px_20px_rgba(10,10,10,.08),inset_0_1px_0_rgba(255,255,255,.9)] hover:backdrop-blur-md'

// Full-width bar: logo left, links centred, pill CTA right. Turns to frosted glass once you scroll.
export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const f = () => setScrolled(scrollY > 12)
    f(); addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [])
  const close = () => setOpen(false)
  const { pathname } = useLocation()
  // On the home page these scroll smoothly in place and keep the address bar in step; elsewhere the router takes over.
  const goHome = (e: React.MouseEvent) => {
    close()
    if (pathname === '/') { e.preventDefault(); history.replaceState(history.state, '', '/') }
    scrollTo({ top: 0, behavior: 'smooth' })
  }
  const goWork = (e: React.MouseEvent) => {
    close()
    const w = document.getElementById('work')
    if (pathname === '/' && w) {
      e.preventDefault()
      history.replaceState(history.state, '', '/#work')
      w.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header className={`sticky top-0 z-40 transition-all duration-300 ${scrolled || open ? 'border-b border-white/70 bg-paper/55 shadow-[0_1px_0_rgba(10,10,10,.05),0_10px_24px_-18px_rgba(10,10,10,.25)] backdrop-blur-[6px]' : 'border-b border-transparent bg-paper'}`}>
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-2">
          <Link to="/" onClick={goHome} aria-label="Home" className="group grid h-10 w-10 place-items-center">
            <span className="block transition-transform duration-500 ease-out group-hover:rotate-180"><svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden>
            {[0, 60, 120, 180, 240, 300].map((r) => <ellipse key={r} cx="24" cy="12.5" rx="7.2" ry="10.5" fill="#1A4AAA" transform={`rotate(${r} 24 24)`} />)}
            <circle cx="24" cy="24" r="5.6" fill="#FFC531" />
          </svg></span>
          </Link>
          <Link to="/" onClick={goHome} aria-label="Shreya — home" className="font-script text-[2.6rem] leading-none text-lilac">
            Shreya
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-1 md:flex">
            <Link to="/#work" onClick={goWork} className={link}>Work</Link>
            <NavLink to="/about" className={link}>About</NavLink>
            <a href={profile.resume} target="_blank" rel="noopener noreferrer" className={link}>My Resume</a>
          </div>
          <button onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Menu"
            className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 bg-white md:hidden">
            <span className="relative block h-3 w-4">
              <span className={`absolute left-0 top-0 h-0.5 w-4 bg-ink transition ${open ? 'translate-y-[5px] rotate-45' : ''}`} />
              <span className={`absolute left-0 top-[10px] h-0.5 w-4 bg-ink transition ${open ? '-translate-y-[5px] -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-ink/10 px-4 pb-4 pt-2 md:hidden">
          {[['/#work', 'Work'], ['/about', 'About']].map(([to, l]) => (
            <Link key={to} to={to} onClick={to === '/#work' ? goWork : close} className="block rounded-xl px-3 py-3 text-lg font-medium hover:bg-white/60 hover:text-coral">{l}</Link>
          ))}
          <a href={profile.resume} target="_blank" rel="noopener noreferrer" onClick={close} className="block rounded-xl px-3 py-3 text-lg font-medium hover:bg-white/60 hover:text-coral">My Resume</a>
        </div>
      )}
    </header>
  )
}
