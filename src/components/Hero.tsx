import { useRef } from 'react'
import { motion } from 'framer-motion'
import { profile } from '../data'
import Sticker from './Sticker'
import PixelScape from './PixelScape'

// Letters jump when hovered.
function Letters({ text }: { text: string }) {
  const words = text.split(' ')
  return (
    <span aria-hidden>
      {words.map((w, wi) => (
        <span key={wi} className="inline-block whitespace-nowrap">
          {[...w].map((ch, i) => (
            <motion.span key={i} className="inline-block" whileHover={{ y: -14, rotate: i % 2 ? 7 : -7, scale: 1.12 }} transition={{ type: 'spring', stiffness: 320, damping: 14 }}>
              {ch}
            </motion.span>
          ))}
          {wi < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </span>
  )
}

export default function Hero() {
  const bounds = useRef<HTMLElement>(null)
  const rise = (delay: number) => ({ initial: { opacity: 0, y: 36 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const } })

  return (
    <section ref={bounds} className="relative flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden">
      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-center px-5 pb-6 pt-6 text-center sm:px-6">
        <h1 aria-label="A Product Designer crafting clean, delightful user experiences that feel human and effortless." className="relative mx-auto max-w-[46rem] min-[1500px]:max-w-[60rem] text-[clamp(2.2rem,5.2vw,4.7rem)] font-grotesk font-medium leading-[1.1] tracking-tight">
          <motion.span className="block font-grotesk" {...rise(0)}>
            <Letters text="A Product Designer crafting clean, delightful user experiences that feel" />
          </motion.span>
          <motion.span className="relative mt-1 inline-block font-serif italic text-lilac" {...rise(0.15)}>
            <Letters text="human and effortless." />
            <svg viewBox="0 0 400 20" preserveAspectRatio="none" className="absolute -bottom-3 left-0 h-3 w-full" fill="none" aria-hidden>
              <motion.path d="M4 12 C 80 2, 140 18, 200 9 S 340 4, 396 12" stroke="#0A0A0A" strokeWidth="4" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1, duration: 0.9 }} />
            </svg>
          </motion.span>
        </h1>
      <Sticker label="star" pos="left-[11%] top-[5%]" size="h-12 w-12" bounds={bounds}><svg viewBox="0 0 48 48" className="h-full w-full" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M24 4 C26 16 32 22 44 24 C32 27 26 32 24 44 C22 32 16 27 4 24 C16 22 22 16 24 4Z" stroke="#1A4AAA" strokeWidth="2.6" fill="#FFC531" fillOpacity=".55"/></svg></Sticker>
      <Sticker label="smiley" pos="right-[6%] top-[14%]" size="h-14 w-14" bounds={bounds}><svg viewBox="0 0 48 48" className="h-full w-full" fill="none" strokeLinecap="round" strokeLinejoin="round"><circle cx="24" cy="24" r="19" stroke="#1A4AAA" strokeWidth="2.6" fill="#FFC531" fillOpacity=".7"/><path d="M16 19 L16 23 M32 19 L32 23" stroke="#1A4AAA" strokeWidth="3"/><path d="M14 29 C18 38 30 38 34 29" stroke="#C63A21" strokeWidth="2.6"/></svg></Sticker>
      <Sticker label="arrow" pos="left-[3%] top-[34%]" size="h-14 w-14" bounds={bounds}><svg viewBox="0 0 48 48" className="h-full w-full" strokeLinejoin="round"><path d="M10 4 L10 38 L19 30 L26 44 L33 41 L26 27 L38 27 Z" fill="#1A4AAA" /><path d="M14 12 L14 28" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".5" /></svg></Sticker>
      <Sticker label="bolt" pos="right-[5%] top-[46%]" size="h-12 w-12" bounds={bounds}><svg viewBox="0 0 48 48" className="h-full w-full" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M28 4 L10 28 H22 L18 44 L38 18 H26 Z" stroke="#C63A21" strokeWidth="2.6" fill="#FFC531" fillOpacity=".7"/></svg></Sticker>
      <Sticker label="squiggle" pos="left-[14%] bottom-[8%]" size="h-13 w-13" bounds={bounds}><svg viewBox="0 0 48 48" className="h-full w-full" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M4 30 C10 14 16 14 20 28 S30 40 34 22 S42 12 44 18" stroke="#1A4AAA" strokeWidth="3"/><circle cx="40" cy="38" r="3" fill="#C63A21"/></svg></Sticker>
      <Sticker label="spiral" pos="right-[12%] bottom-[22%]" size="h-13 w-13" bounds={bounds}><svg viewBox="0 0 48 48" className="h-full w-full" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M24 24 C24 20 29 20 29 25 C29 32 18 32 18 23 C18 13 34 13 34 25 C34 38 12 38 12 22" stroke="#1A4AAA" strokeWidth="2.6"/><path d="M40 8 L40 15 M36.5 11.5 L43.5 11.5" stroke="#C63A21" strokeWidth="2.6"/></svg></Sticker>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="font-dm mx-auto mt-24 max-w-2xl text-base leading-relaxed text-ink sm:text-lg min-[1500px]:max-w-3xl min-[1500px]:text-xl">
          {profile.intro}
        </motion.p>
      </div>

      <PixelScape />
    </section>
  )
}
