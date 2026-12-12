import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { k, scroller } from '../scroll'

// Scroll-linked fade: a block eases in over the first stretch after it enters from the bottom and fades/lifts away
// over the last stretch before it leaves the top. The stretch is a fixed share of the viewport, so tall blocks on
// phones stay crisp while they are on screen.
export default function ScrollFade({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const [edge, setEdge] = useState(0.2)
  const { scrollYProgress } = useScroll({ target: ref, ...(scroller() ? { container: { current: scroller() } } : {}), offset: ['start end', 'end start'] })

  useEffect(() => {
    const measure = () => {
      const vh = innerHeight / k, h = ref.current?.offsetHeight ?? vh
      setEdge(Math.min(0.4, (vh * 0.22) / (vh + h)))
    }
    measure()
    addEventListener('resize', measure)
    return () => removeEventListener('resize', measure)
  }, [])

  const stops = [0, edge, 1 - edge, 1]
  const opacity = useTransform(scrollYProgress, stops, [0, 1, 1, 0])
  const y = useTransform(scrollYProgress, stops, [40, 0, 0, -30])
  const blur = useTransform(scrollYProgress, stops, ['blur(5px)', 'blur(0px)', 'blur(0px)', 'blur(4px)'])
  if (reduce) return <div className={className}>{children}</div>
  return <motion.div ref={ref} className={className} style={{ opacity, y, filter: blur }}>{children}</motion.div>
}
