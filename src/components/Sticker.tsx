import type { ReactNode, RefObject } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

// A small doodle that bobs and tilts gently beside the hero text.
export default function Sticker({ children, pos, size, label }: { children: ReactNode; pos: string; size: string; bounds?: RefObject<HTMLElement | null>; label: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.span
      aria-hidden data-label={label}
      className={`pointer-events-none absolute hidden lg:block ${pos} ${size}`}
      animate={reduce ? undefined : { y: [0, -8, 0], rotate: [-8, 8, -8] }}
      transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
    >
      {children}
    </motion.span>
  )
}

// Tiny hand-drawn PNG stickers (transparent background) that float gently around the hero.
export function FloatSticker({ src, pos, size = 30, delay = 0, dur = 4 }: { src: string; pos: string; size?: number; delay?: number; dur?: number }) {
  const reduce = useReducedMotion()
  return (
    <motion.img
      src={src} alt="" aria-hidden draggable={false}
      className={`pointer-events-none absolute hidden select-none object-contain md:block ${pos}`}
      style={{ width: size, height: size }}
      animate={reduce ? undefined : { y: [0, -9, 0], x: [0, 4, 0], rotate: [-6, 6, -6] }}
      transition={{ duration: dur, repeat: Infinity, ease: 'easeInOut', delay }}
    />
  )
}
