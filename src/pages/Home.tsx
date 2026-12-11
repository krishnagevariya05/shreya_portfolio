import { useEffect } from 'react'
import Hero from '../components/Hero'
import Work from '../components/Work'

export default function Home() {
  // Keep the address bar in step with what is on screen: "/" while the hero shows, "/#work" once Selected work takes over.
  useEffect(() => {
    let raf = 0
    const sync = () => {
      raf = 0
      const w = document.getElementById('work')
      if (!w) return
      const want = w.getBoundingClientRect().top < innerHeight * 0.4 ? '/#work' : '/'
      const now = location.pathname + location.hash
      if (now !== want) history.replaceState(history.state, '', want)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(sync) }
    addEventListener('scroll', onScroll, { passive: true })
    return () => { removeEventListener('scroll', onScroll); if (raf) cancelAnimationFrame(raf) }
  }, [])
  return (<><Hero /><Work /></>)
}
