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
