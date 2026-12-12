import { useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { projects, type Project } from '../data'
import Reveal from './Reveal'
import { k } from '../scroll'
import ScrollFade from './ScrollFade'

function Row({ p, i }: { p: Project; i: number }) {
  const [over, setOver] = useState(false)
  const x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 380, damping: 32 }), sy = useSpring(y, { stiffness: 380, damping: 32 })
  const move = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left) / k); y.set((e.clientY - r.top) / k)
  }
  return (
    <ScrollFade className="h-full">
      <article className="relative h-full overflow-hidden rounded-[28px] bg-white shadow-[0_0_0_1px_rgba(10,10,10,0.08),0_24px_60px_-34px_rgba(10,10,10,0.22)]">
        <span aria-hidden className="absolute inset-0 bg-[#F8F8FB]" />

        <div className="relative grid grid-cols-[minmax(0,1fr)] items-start gap-[clamp(1.5rem,calc(3*var(--vw)),2.5rem)] p-[clamp(20px,calc(5*var(--vw)),64px)] lg:grid-cols-[minmax(0,40fr)_minmax(0,56fr)]">
          <div className="order-2 flex flex-col lg:order-1">
            <p className="flex items-start gap-[0.7em] font-grotesk fs-cap font-semibold uppercase leading-[1.7] tracking-[0.16em] text-ink"><span className="shrink-0">{p.id} ·</span><span>{p.kind}</span></p>
            <h3 className="mt-5 font-grotesk fs-h3 font-light leading-[1.2] tracking-tight text-ink">{p.title}</h3>
            <p className="font-dm fs-body mt-6 max-w-xl leading-[1.9] text-ink">{p.blurb}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span key={t} className="rounded-full bg-[#F6DDEF] px-3.5 py-1.5 font-dm fs-cap font-medium text-ink">{t}</span>
              ))}
            </div>
          </div>

          <a
            data-no-trail href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`View case study: ${p.title}`}
            onPointerEnter={() => { setOver(true); document.documentElement.dataset.noTrail = '1' }} onPointerLeave={() => { setOver(false); delete document.documentElement.dataset.noTrail }} onPointerMove={move}
            className="relative order-1 block aspect-[1600/1052] w-full lg:order-2 lg:cursor-none lg:[&_*]:cursor-none"
          >
            <span className="absolute inset-0 overflow-hidden rounded-[22px]" style={{ background: p.bg }}>
              <motion.img src={p.image} alt={`${p.title} — cover`} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-center" animate={{ scale: over ? 1.04 : 1 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} />
            </span>
            <motion.span aria-hidden style={{ x: sx, y: sy }} animate={{ opacity: over ? 1 : 0, scale: over ? 1 : 0.6 }} transition={{ duration: 0.18 }} className="pointer-events-none absolute left-0 top-0 z-10 hidden origin-top-left lg:block">
              <span className="absolute top-4 inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-coral py-2 pl-4 pr-3.5 font-dm text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(120,30,15,0.3)]" style={{ left: 0, transform: 'translateX(-50%)' }}>
                View case study
                <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M3.5 12h16.5M13.5 5.5 20 12l-6.5 6.5" /></svg>
              </span>
            </motion.span>
          </a>
        </div>
      </article>
    </ScrollFade>
  )
}

export default function Work() {
  return (
    <section id="work" className="wrap scroll-mt-0 pb-[var(--section-y)] pt-[calc(var(--nav-h)+2rem)]">
      <Reveal>
        <h2 className="flex items-center gap-3 font-grotesk fs-h2 font-medium leading-none tracking-tight"><span aria-hidden className="grid h-[1.1em] w-[1.1em] place-items-center text-[0.8em] leading-none">📌</span>Selected work</h2>
      </Reveal>
      <div className="mt-6 grid auto-rows-fr gap-[clamp(1.5rem,calc(3*var(--vw)),2.5rem)] sm:mt-8">
        {projects.map((p, i) => <Row key={p.id} p={p} i={i} />)}
      </div>
    </section>
  )
}
