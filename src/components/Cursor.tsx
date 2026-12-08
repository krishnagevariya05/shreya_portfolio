import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

// Dot + ring cursor (after Framer's "Custom Circle Cursor"): a dot that sticks to the pointer and a ring that
// trails it smoothly, grows over links/buttons and squeezes on click. Fine pointers only; the native cursor is hidden.
// true when the pointer is actually over rendered text, so it can show the text-selection I-beam
function overText(x: number, y: number) {
  const d = document as Document & { caretRangeFromPoint?: (x: number, y: number) => Range | null }
  const r = d.caretRangeFromPoint?.(x, y)
  if (!r || r.startContainer.nodeType !== 3 || !r.startContainer.textContent?.trim()) return false
  const rg = document.createRange()
  rg.selectNodeContents(r.startContainer)
  return Array.from(rg.getClientRects()).some((q) => x >= q.left - 1 && x <= q.right + 1 && y >= q.top - 1 && y <= q.bottom + 1)
}
const INTERACTIVE = 'a,button,[role="button"],input,textarea,select,summary,label,[data-cursor="hover"]'

export default function Cursor() {
  const wrap = useRef<HTMLDivElement>(null)
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const hand = useRef<HTMLDivElement>(null)
  const arrow = useRef<HTMLDivElement>(null)
  const ibeam = useRef<HTMLDivElement>(null)
  const openH = useRef<SVGSVGElement>(null)
  const closedH = useRef<SVGSVGElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!matchMedia('(pointer:fine)').matches) return
    document.documentElement.classList.add('custom-cursor')
    const m = { x: -100, y: -100 }, r = { x: -100, y: -100 }
    let hover = false, grab = false, nav = false, textMode = false, down = false, seen = false, raf = 0
    const move = (e: PointerEvent) => {
      m.x = e.clientX; m.y = e.clientY
      if (!seen) { seen = true; r.x = m.x; r.y = m.y; wrap.current!.style.opacity = '1' }
      const t = e.target as Element | null
      nav = !!t?.closest?.(`header, nav[aria-label="Quick links"], ${INTERACTIVE}`) && !t?.closest?.('[data-no-trail]')
      grab = false
      textMode = !nav && !t?.closest?.('[data-no-trail]') && overText(e.clientX, e.clientY)
      hover = false
    }
    const dn = () => { down = true; dragging = grab }, up = () => { down = false; dragging = false }
    const leave = () => { wrap.current!.style.opacity = '0'; seen = false }
    addEventListener('pointermove', move)
    addEventListener('pointerdown', dn)
    addEventListener('pointerup', up)
    document.documentElement.addEventListener('mouseleave', leave)

    let scale = 1
    let dragging = false
    const frame = () => {
      const k = reduce ? 1 : 0.16
      r.x += (m.x - r.x) * k
      r.y += (m.y - r.y) * k
      const target = down ? 0.75 : hover ? 1.7 : 1
      scale += (target - scale) * 0.18
      dot.current!.style.transform = `translate3d(${m.x}px,${m.y}px,0) translate(-50%,-50%) scale(${hover ? 0.5 : 1})`
      ring.current!.style.transform = `translate3d(${r.x}px,${r.y}px,0) translate(-50%,-50%) scale(${scale})`
      ring.current!.style.backgroundColor = hover ? 'rgba(26,74,170,.12)' : 'rgba(26,74,170,0)'
      const show = false
      ibeam.current!.style.opacity = textMode ? '1' : '0'
      ibeam.current!.style.transform = `translate3d(${m.x}px,${m.y}px,0) translate(-50%,-50%)`
      arrow.current!.style.opacity = nav ? '1' : '0'
      arrow.current!.style.transform = `translate3d(${m.x - 5}px,${m.y - 3}px,0) scale(${down ? 0.92 : 1})`
      dot.current!.style.opacity = nav || textMode ? '0' : '1'
      ring.current!.style.opacity = nav || textMode ? '0' : '1'
      hand.current!.style.opacity = show ? '1' : '0'
      hand.current!.style.transform = `translate3d(${m.x}px,${m.y}px,0) translate(-50%,-50%) scale(${down ? 0.9 : 1})`
      openH.current!.style.display = down ? 'none' : 'block'
      closedH.current!.style.display = down ? 'block' : 'none'
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      document.documentElement.classList.remove('custom-cursor')
      removeEventListener('pointermove', move); removeEventListener('pointerdown', dn); removeEventListener('pointerup', up)
      document.documentElement.removeEventListener('mouseleave', leave)
    }
  }, [reduce])

  return (
    <div ref={wrap} aria-hidden className="trail-canvas pointer-events-none fixed inset-0 z-[80] opacity-0 transition-opacity duration-200 [@media(pointer:coarse)]:hidden">
      <div ref={ring} className="absolute left-0 top-0 h-9 w-9 rounded-full border-[1.5px] border-lilac transition-[background-color] duration-200" />
      <div ref={hand} className="absolute left-0 top-0 h-5 w-5 opacity-0 [filter:drop-shadow(0_2px_2px_rgba(10,10,10,.3))]">
        <svg ref={openH} viewBox="0 0 32 32" className="h-full w-full" fill="#fff" stroke="#0A0A0A" strokeWidth="1.5" strokeLinejoin="round"><rect x="9" y="14" width="15" height="13" rx="5.5" /><rect x="9" y="6" width="4.2" height="14" rx="2.1" /><rect x="13.4" y="3.5" width="4.2" height="16" rx="2.1" /><rect x="17.8" y="4.5" width="4.2" height="15" rx="2.1" /><rect x="22" y="8" width="3.8" height="12" rx="1.9" /><rect x="3.8" y="15" width="4.4" height="10" rx="2.2" transform="rotate(-28 6 20)" /></svg>
        <svg ref={closedH} viewBox="0 0 32 32" className="hidden h-full w-full" fill="#fff" stroke="#0A0A0A" strokeWidth="1.5" strokeLinejoin="round" style={{ display: 'none' }}><rect x="7" y="13" width="19" height="13" rx="5.5" /><rect x="8" y="9" width="4.4" height="9" rx="2.2" /><rect x="12.6" y="8" width="4.4" height="9" rx="2.2" /><rect x="17.2" y="8.5" width="4.4" height="9" rx="2.2" /><rect x="21.6" y="10" width="4" height="8" rx="2" /></svg>
      </div>
      <div ref={ibeam} className="absolute left-0 top-0 h-6 w-4 opacity-0 [filter:drop-shadow(0_0_1px_#fff)_drop-shadow(0_1px_1.5px_rgba(10,10,10,.3))]">
        <svg viewBox="0 0 16 24" className="h-full w-full" fill="none" stroke="#0A0A0A" strokeWidth="1.8" strokeLinecap="round"><path d="M4 2.5h8M4 21.5h8M8 2.5v19" /></svg>
      </div>
      <div ref={arrow} className="absolute left-0 top-0 h-6 w-6 opacity-0 [filter:drop-shadow(0_1px_1.5px_rgba(10,10,10,.35))]">
        <svg viewBox="0 0 24 24" className="h-full w-full" strokeLinejoin="round"><path d="M5 3 L5 19.5 L9.3 15.4 L12.2 22 L15 20.8 L12.2 14.4 L18 14.4 Z" fill="#0A0A0A" stroke="#fff" strokeWidth="1.6" /></svg>
      </div>
      <div ref={dot} className="absolute left-0 top-0 h-2 w-2 rounded-full bg-lilac" />
    </div>
  )
}
