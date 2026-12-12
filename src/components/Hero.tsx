import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { profile } from '../data'
import { FloatSticker } from './Sticker'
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
  const em = useRef<HTMLSpanElement>(null)
  const [oneLine, setOneLine] = useState(true)
  useEffect(() => {
    const el = em.current
    if (!el) return
    const check = () => setOneLine(el.getClientRects().length <= 1 && el.getBoundingClientRect().height < parseFloat(getComputedStyle(el).fontSize) * 1.9)
    check()
    const ro = new ResizeObserver(check); ro.observe(el.parentElement!)
    document.fonts?.ready.then(check)
    return () => ro.disconnect()
  }, [])
  const rise = (delay: number) => ({ initial: { opacity: 0, y: 36 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const } })

  return (
    <section ref={bounds} className="relative flex min-h-[calc(100*var(--svh)-var(--nav-h))] flex-col md:h-[calc(100*var(--svh)-var(--nav-h))] md:min-h-[460px] overflow-hidden">
      <div className="wrap relative z-10 flex min-h-0 flex-1 flex-col justify-center py-[clamp(.5rem,calc(2.2*var(--svh)),1.5rem)] text-center">
        <motion.img
          src="/stickers/smiley.png" alt="" aria-hidden draggable={false}
          className="pointer-events-none mx-auto mb-[calc(1.6*var(--svh))] hidden h-[clamp(36px,calc(6.5*var(--svh)),68px)] w-[clamp(36px,calc(6.5*var(--svh)),68px)] select-none object-contain md:block"
          animate={{ y: [0, -8, 0], rotate: [-6, 6, -6] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <h1 aria-label="A Product Designer crafting clean, delightful user experiences that feel human and effortless." className="relative mx-auto max-w-[58rem] min-[1280px]:max-w-[64rem] fs-hero font-grotesk font-medium leading-[1.1] tracking-tight">
          <motion.span className="block font-grotesk [text-wrap:balance]" {...rise(0)}>
            <Letters text="A Product Designer crafting clean, delightful user experiences that feel" />
          </motion.span>
          <motion.span ref={em} className="relative mt-1 inline-block font-serif italic text-lilac" {...rise(0.15)}>
            <Letters text="human and effortless." />
            {oneLine && <svg viewBox="0 0 400 20" preserveAspectRatio="none" className="absolute -bottom-3 left-0 h-3 w-full" fill="none" aria-hidden>
              <motion.path d="M4 12 C 80 2, 140 18, 200 9 S 340 4, 396 12" stroke="#0A0A0A" strokeWidth="4" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1, duration: 0.9 }} />
            </svg>}
          </motion.span>
        </h1>
      <FloatSticker src="/stickers/flower.png" pos="left-[12%] bottom-[31%]" size={62} delay={0.4} dur={4.8} />
      <FloatSticker src="/stickers/burst.png" pos="right-[12%] top-[29%]" size={56} delay={0.9} dur={3.8} />
      <FloatSticker src="/stickers/star.png" pos="left-[12%] top-[21%]" size={60} delay={0.2} dur={4.4} />
      <FloatSticker src="/stickers/squig.png" pos="right-[13%] bottom-[29%]" size={76} delay={0.6} dur={5} />
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="font-dm mx-auto mt-[clamp(1rem,calc(3.4*var(--svh)),3.5rem)] max-w-2xl text-[min(var(--fs-lg),max(0.9375rem,calc(2.5*var(--svh))))] leading-[1.6] text-ink min-[1280px]:max-w-3xl">
          {profile.intro}
        </motion.p>
      </div>

      <PixelScape />
    </section>
  )
}
