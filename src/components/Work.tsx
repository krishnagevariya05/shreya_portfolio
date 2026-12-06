import { useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { projects, type Project } from '../data'
import Reveal from './Reveal'
import ScrollFade from './ScrollFade'

function Row({ p, i }: { p: Project; i: number }) {
  const [over, setOver] = useState(false)
  const x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 380, damping: 32 }), sy = useSpring(y, { stiffness: 380, damping: 32 })
  const move = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    x.set(e.clientX - r.left); y.set(e.clientY - r.top)
  }
  return (
    <ScrollFade>
      <article className="grid grid-cols-[minmax(0,1fr)] gap-8 border-t border-ink py-14 sm:py-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-stretch lg:gap-12">
        <div className="flex flex-col">
          <p className="text-sm font-medium tracking-wide text-ink">/ {p.id}</p>
          <h3 className="mt-8 font-grotesk text-[clamp(1.6rem,2.6vw,2.8rem)] font-medium leading-[1.15] tracking-tight text-ink sm:mt-10">{p.title}</h3>
          <p className="font-dm mt-5 max-w-xl text-base min-[1500px]:max-w-2xl min-[1500px]:text-lg leading-relaxed text-ink">{p.blurb}</p>
          <a href={p.url} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-coral transition hover:gap-3 hover:text-lilac">
            View case study <span aria-hidden>→</span>
          </a>
          <div className="mt-auto pt-10">
            <div className="flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span key={t} className="rounded-md bg-sky/70 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-ink">{t}</span>
              ))}
            </div>
            <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-ink">/ {p.kind}</p>
          </div>
        </div>

        <a
          data-no-trail href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${p.title} on Behance`}
          onPointerEnter={() => { setOver(true); document.documentElement.dataset.noTrail = '1' }} onPointerLeave={() => { setOver(false); delete document.documentElement.dataset.noTrail }} onPointerMove={move}
          className="relative block aspect-[3/2] min-h-[18rem] w-full lg:aspect-auto lg:cursor-none lg:[&_*]:cursor-none"
        >
          <span className="absolute inset-0 overflow-hidden rounded-3xl" style={{ background: p.bg }}>
            <motion.img src={p.image} alt={`${p.title} — cover`} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-center" animate={{ scale: over ? 1.04 : 1 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} />
          </span>
          <motion.span aria-hidden style={{ x: sx, y: sy }} animate={{ opacity: over ? 1 : 0, scale: over ? 1 : 0.4 }} className="pointer-events-none absolute left-0 top-0 z-10 hidden lg:block">
            <span className="absolute -left-7 -top-7 grid h-14 w-14 place-items-center rounded-full bg-ink text-2xl text-paper">→</span>
          </motion.span>
        </a>
      </article>
    </ScrollFade>
  )
}

export default function Work() {
  return (
    <section id="work" className="mx-auto max-w-[1400px] scroll-mt-24 px-5 pb-12 pt-20 sm:px-6 sm:pb-16 sm:pt-28">
      <Reveal>
        <h2 className="font-grotesk text-4xl font-medium tracking-tight sm:text-5xl"><span aria-hidden className="mr-4 text-[0.75em]">📌</span>Selected work</h2>
      </Reveal>
      <div className="mt-6 sm:mt-8">
        {projects.map((p, i) => <Row key={p.id} p={p} i={i} />)}
      </div>
    </section>
  )
}
