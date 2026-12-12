import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import Reveal from '../components/Reveal'
import { experience } from '../data'

const Mark = ({ children }: { children: ReactNode }) => (
  <mark className="rounded-[4px] bg-[#FFE27A] px-1 py-0.5 text-ink transition-[background-size] [box-decoration-break:clone]">{children}</mark>
)

const paragraphs: ReactNode[] = [
  <>I'm a Product Designer with <Mark>3+ years of experience</Mark> creating intuitive digital experiences across mobile apps, web platforms and dashboards. I've worked end-to-end on products from user research to final hand-off, across healthcare, AI and enterprise software (SaaS).</>,
  <>Over these years, I've reviewed <Mark>10+ products and landing pages</Mark>, helping teams spot friction, improve the user experience and turn more visitors into users.</>,
  <>I started out self-learning, did an internship and grew that into a career in UX, where I'm still deepening my expertise with every product I work on.</>,
  <>I'm a <Mark>storyteller at heart</Mark>. I believe inspiration exists far beyond screens and I'm always finding ways to bring those experiences into what I create. I like to understand the reason behind a problem before reaching for a solution and I care about every little detail in my designs. I'm happiest when the people around me are having as much fun as I am.</>,
]

const stats = [
  ['3+', 'years designing'],
  ['10+', 'products reviewed'],
  ['0→1', 'idea to hand-off'],
]
const domains = ['Healthcare', 'AI', 'Enterprise SaaS']

const palette = ['#FFE27A', '#F59BDD', '#9CC4FF', '#B9F0C2', '#FF9F80']

function Doodle({ cls, label, dur = 3.6, still = false, children }: { cls: string; label: string; dur?: number; still?: boolean; children: (c: string, hover: boolean) => ReactNode }) {
  const [n, setN] = useState(0)
  const [hov, setHov] = useState(false)
  return (
    <motion.button
      type="button"
      aria-label={label}
      className={`group/d absolute z-20 hidden lg:block ${cls}`}
      animate={{ y: [0, -9, 0], rotate: [0, 6, 0] }}
      transition={{ duration: dur, repeat: Infinity, ease: 'easeInOut' }}
      whileHover={still ? undefined : { scale: 1.3, rotate: 14 }}
      whileTap={still ? undefined : { scale: 0.85, rotate: -18 }}
      onHoverStart={() => setHov(true)}
      onHoverEnd={() => setHov(false)}
      onClick={() => setN((v) => v + 1)}
    >
      {children(palette[n % palette.length], hov)}
      {!still && <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-2.5 py-1 font-dm text-xs font-semibold text-paper opacity-0 transition group-hover/d:opacity-100">
        {label}
      </span>}
    </motion.button>
  )
}

const ink = { stroke: '#0A0A0A', strokeWidth: 2.4, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const }

function AboutDoodles() {
  return (
    <>
      <Doodle cls="-right-8 -top-1 h-16 w-16 cursor-default" label="star" dur={3.2} still>
        {() => (
          <svg viewBox="0 0 48 48" className="h-full w-full">
            <path d="M24 3l5.6 14.2L45 18.6 33 28.6l3.8 15L24 35.4 11.2 43.6l3.8-15-12-10 15.4-1.4z" fill="#F59BDD" />
          </svg>
        )}
      </Doodle>
      <Doodle cls="bottom-[-34px] left-10 h-16 w-16" label="wheee" dur={3.8}>
        {(c) => (
          <svg viewBox="0 0 48 48" className="h-full w-full" fill="none">
            <path d="M24 24c0-3 4-3 4 0s-6 5-8 0-3-9 4-11 14 0 15 9-5 16-16 15S4 31 5 19" stroke={c === '#FFE27A' ? '#1A4AAA' : c} strokeWidth={3.4} strokeLinecap="round" />
          </svg>
        )}
      </Doodle>
    </>
  )
}

function Handle({ cls }: { cls: string }) {
  return <span className={`absolute h-2.5 w-2.5 border-[1.5px] border-lilac bg-white ${cls}`} />
}

function Star({ className, fill = '#F59BDD' }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className}>
      <path d="M24 3l5.6 14.2L45 18.6 33 28.6l3.8 15L24 35.4 11.2 43.6l3.8-15-12-10 15.4-1.4z" fill={fill} stroke="#0A0A0A" strokeWidth="2.4" strokeLinejoin="round" />
    </svg>
  )
}

function StickerMe() {
  return (
    <div className="relative mx-auto h-[190px] w-full max-w-[400px] sm:h-[205px]">
      <motion.img
        src="/about/me-sticker.png"
        alt="Shreya Kathiria"
        draggable={false}
        className="absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2 select-none"
        style={{
          filter:
            'drop-shadow(3.5px 0 0 #CCD9F1) drop-shadow(-3.5px 0 0 #CCD9F1) drop-shadow(0 3.5px 0 #CCD9F1) drop-shadow(0 -3.5px 0 #CCD9F1) drop-shadow(2.5px 2.5px 0 #CCD9F1) drop-shadow(-2.5px 2.5px 0 #CCD9F1) drop-shadow(2.5px -2.5px 0 #CCD9F1) drop-shadow(-2.5px -2.5px 0 #CCD9F1)',
          transformOrigin: '50% 100%',
        }}
        initial={{ opacity: 0, y: 40, rotate: -6, scale: 0.92 }}
        whileInView={{ opacity: 1, y: 0, rotate: -3, scale: 1 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 120, damping: 14 }}
        whileHover={{ rotate: 3, scale: 1.04 }}
      />
    </div>
  )
}

function Experience() {
  return (
    <motion.div
      className="mx-auto w-full overflow-hidden rounded-2xl bg-white shadow-[0_14px_40px_rgba(10,10,10,0.10)] transition-[rotate] duration-300 sm:w-[90%] lg:rotate-[1.4deg] lg:hover:rotate-0"
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 200, damping: 18 }}
    >
      <div className="flex items-center gap-2 border-b border-ink/10 bg-sky/70 px-4 py-2.5">
        <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
        <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
        <span className="h-3 w-3 rounded-full bg-[#28C840]" />
        <span className="ml-2 font-mono text-[12px] text-ink">experience.txt</span>
      </div>
      <ul className="divide-y divide-ink/10 px-4 py-1">
        {experience.map((e) => (
          <li key={e.role} className="group py-3">
            <div className="flex flex-col items-start gap-y-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-x-4">
              <p className="font-dm text-[15px] font-bold">{e.role}</p>
              <p className="font-dm text-[13px]">{e.date}</p>
            </div>
            <p className="mt-0.5 font-serif text-[15px] italic transition-colors group-hover:text-lilac">{e.company}</p>
          </li>
        ))}
      </ul>
    </motion.div>
  )
}

// fixed pull-out spots (relative to the folder), packed so no area above it stays empty
// Layout values mirror a 460 x 460 card; everything is expressed in % so it scales.
type Slot = {
  n: string; bg: string; w: number; r: number; line?: boolean
  rest: [number, number, number]; open: [number, number, number]
}
const slots: Slot[] = [
  { n: 'Figma', bg: '#161616', w: 108, r: 27, rest: [126, 168, 0], open: [16, -8, -9] },
  { n: 'Miro', bg: '#FFDD33', w: 108, r: 27, rest: [229, 165, 0], open: [176, -10, 6] },
  { n: 'Notion', bg: '#fff', w: 104, r: 15, line: true, rest: [304, 215, 0], open: [338, -8, 10] },
  { n: 'Adobe XD', bg: '#470137', w: 108, r: 27, rest: [13, 184, -17.41], open: [-6, 130, -12] },
  { n: 'Framer', bg: '#F7F7F7', w: 104, r: 27, line: true, rest: [59, 214, 11.55], open: [112, 136, 6] },
  { n: 'Claude', bg: '#F7F7F7', w: 104, r: 27, line: true, rest: [151, 234, 12.58], open: [230, 132, -6] },
  { n: 'ChatGPT', bg: '#111', w: 104, r: 27, rest: [270, 203, -2.39], open: [346, 130, 10] },
]

// real logos, dropped in as images; `fit` tunes how each one fills its tile
const logos: Record<string, { src: string; cls: string }> = {
  Figma: { src: '/tools/figma.jpg', cls: 'scale-[1.2] object-cover' },
  Miro: { src: '/tools/miro.jpg', cls: 'scale-[1.04] object-cover' },
  'Adobe XD': { src: '/tools/xd.jpg', cls: 'scale-[1.04] object-cover' },
  ChatGPT: { src: '/tools/chatgpt.jpg', cls: 'scale-[1.04] object-cover' },
  Framer: { src: '/tools/framer.jpg', cls: 'scale-[0.8] object-contain' },
  Claude: { src: '/tools/claude.jpg', cls: 'scale-[0.85] object-contain' },
  Notion: { src: '/tools/notion.jpg', cls: 'scale-[0.82] object-contain' },
}

function ToolArt({ n }: { n: string }) {
  const l = logos[n]
  return <img src={l.src} alt={n} draggable={false} className={`h-full w-full select-none ${l.cls}`} />
}

const roles: Record<string, string> = {
  Figma: 'I design here',
  Claude: 'I think with it',
  'Adobe XD': 'My first prototypes',
  ChatGPT: 'I brainstorm here',
  Notion: 'I plan here',
  Miro: 'I map ideas',
  Framer: 'I bring ideas to life',
}

const pc = (v: number) => `${(v / 460) * 100}%`

function Folder() {
  const [open, setOpen] = useState(false)
  const touch = useRef(false)
  const enter = (e: React.PointerEvent) => { if (e.pointerType === 'mouse') setOpen(true) }
  const leave = (e: React.PointerEvent) => { if (e.pointerType === 'mouse') setOpen(false) }
  return (
    <article
      data-cursor="hover"
      tabIndex={0}
      className="relative mx-auto mt-20 aspect-square select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none] w-full max-w-[500px] rounded-3xl border border-ink/15 bg-white outline-none [container-type:inline-size] focus-visible:ring-4 focus-visible:ring-lilac/40"
      onPointerDown={(e) => { touch.current = e.pointerType !== 'mouse' }}
      onPointerEnter={enter}
      onPointerLeave={leave}
      onClick={() => { if (touch.current) setOpen((o) => !o) }}
      onContextMenu={(e) => e.preventDefault()}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      <div className="pointer-events-none absolute inset-0 z-0">
        {slots.map((s) => {
          const [x, y, rot] = open ? s.open : s.rest
          return (
            <div
              key={s.n}
              className="group pointer-events-auto absolute hover:z-40"
              style={{
                left: pc(x), top: pc(y), width: pc(s.w), aspectRatio: '1',
                transform: `rotate(${rot}deg)`,
                transition: 'left .55s cubic-bezier(.22,1,.36,1), top .55s cubic-bezier(.22,1,.36,1), transform .55s cubic-bezier(.22,1,.36,1)',
              }}
            >
              <div
                className="grid h-full w-full place-items-center overflow-hidden transition-transform duration-300 group-hover:scale-110"
                style={{ borderRadius: `${s.r}%`, background: s.bg, border: s.line ? '1px solid #D3D3D3' : 'none', boxShadow: '0 8px 18px rgba(0,0,0,0.08)' }}
              >
                <ToolArt n={s.n} />
              </div>
              <span
                className={`pointer-events-none absolute left-1/2 top-0 z-30 whitespace-nowrap rounded-full bg-ink px-3.5 py-1.5 font-dm text-[13px] font-semibold text-paper transition duration-200 ${open ? 'opacity-0 group-hover:opacity-100' : 'opacity-0'}`}
                style={{ transform: `translate(-50%, -135%) rotate(${-rot}deg)` }}
              >
                {s.n} · {roles[s.n]}
              </span>
            </div>
          )
        })}
      </div>

      {/* folder, drawn in front of the tools */}
      <div className="absolute inset-x-[3%] bottom-[3%] z-10 aspect-[432/180]">
        <svg viewBox="0 0 432 180" className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden>
          <path d="M28 0H176C196 0 204 6 218 20L236 38C242 44 250 46 258 46H404A28 28 0 0 1 432 74V152A28 28 0 0 1 404 180H28A28 28 0 0 1 0 152V28A28 28 0 0 1 28 0Z" fill="#DCE7FB" />
        </svg>
        <div className="relative pl-[6.5%] pr-[6%] pt-[12%] text-left">
          <p className="font-grotesk text-[7.2cqw] font-semibold leading-none tracking-tight">Daily Toolkit</p>
          <hr className="my-[3.4cqw] border-ink/25" />
          <p className="font-dm text-[3.8cqw] leading-[1.3]">My go-to tools for making ideas happen.</p>
        </div>
      </div>
    </article>
  )
}

// "curiosities" board: positions are % of a 1440 x 800 canvas, copied from the design
type Cur = { src: string; alt: string; l: number; t: number; w: number; rot: number; swing?: boolean; lamp?: boolean; berries?: boolean; cap?: { text: string[]; l: number; t: number; w: number } }
const curiosities: Cur[] = [
  { src: '/hobbies/sunflower.png', alt: 'Sunflower painting stamp', l: 4.9, t: 8.8, w: 21.5, rot: -1, cap: { text: ['Always noticing the little details'], l: 5, t: 35, w: 21.5 } },
  { src: '/hobbies/plant.png', alt: 'Hanging plant', l: 42.4, t: 0, w: 12, rot: 0, swing: true, cap: { text: ['Collecting little greens'], l: 54.6, t: 9, w: 12 } },
  { src: '/hobbies/sky.png', alt: 'Sunset and moon stamps', l: 75.7, t: 9.8, w: 19, rot: 0, cap: { text: ['Professional moon &', 'sunset chaser'], l: 86, t: 2.5, w: 11.5 } },
  { src: '/hobbies/crafts.png', alt: 'Clay and paint stamps', l: 3.8, t: 59.4, w: 18.4, rot: 0, cap: { text: ['Picking up new crafts'], l: 17.4, t: 84.5, w: 12 } },
  { src: '/hobbies/lamp-off.png', alt: 'Flower lamp', l: 36.5, t: 67.3, w: 10.5, rot: 0, lamp: true },
  { src: '/hobbies/berries.png', alt: 'Strawberries with chocolate', l: 59.4, t: 76.3, w: 8.3, rot: 0, berries: true, cap: { text: ['Choco berry fan'], l: 47.5, t: 86.5, w: 11.5 } },
  { src: '/hobbies/plush.png', alt: 'Plushie collection', l: 75, t: 50, w: 19.4, rot: 0, cap: { text: ['Plushie collector', 'Too many are never enough!'], l: 77, t: 86, w: 22 } },
]

// the custom cursor is hidden while the pointer is on an animated sticker
const hideCursor = () => { document.documentElement.dataset.noTrail = '1' }
const showCursor = () => { delete document.documentElement.dataset.noTrail }

// mouse: hover switches it on/off (and hides the custom cursor). touch: a single tap toggles it.
function useTapHover(setOn: (f: (v: boolean) => boolean) => void) {
  const touch = useRef(false)
  return {
    onPointerDown: (e: React.PointerEvent) => { touch.current = e.pointerType !== 'mouse' },
    onPointerEnter: (e: React.PointerEvent) => { if (e.pointerType === 'mouse') { setOn(() => true); hideCursor() } },
    onPointerLeave: (e: React.PointerEvent) => { if (e.pointerType === 'mouse') { setOn(() => false); showCursor() } },
    onClick: () => { if (touch.current) setOn((v) => !v) },
  }
}

function Plant({ c }: { c: Cur }) {
  const [on, setOn] = useState(false)
  const h = useTapHover(setOn)
  return (
    <motion.img
      src={c.src}
      alt={c.alt}
      draggable={false}
      className="hide-cursor h-[120px] w-auto max-w-full sm:h-[160px] cursor-default select-none object-contain lg:absolute lg:left-[var(--l)] lg:top-[var(--t)] lg:h-auto lg:w-[var(--w)]"
      {...h}
      style={{ transformOrigin: '50% 0%' }}
      animate={on ? { rotate: [0, 7, -7, 5, -5, 3, -3, 0] } : { rotate: 0 }}
      transition={on ? { duration: 3.2, ease: 'easeInOut', repeat: Infinity } : { type: 'spring', stiffness: 120, damping: 12 }}
    />
  )
}
function Lamp({ c }: { c: Cur }) {
  const [on, setOn] = useState(false)
  // the picture never changes; the light is switched on *inside* the shade (clipped to the lamp's own outline)
  const flick = { opacity: on ? [0, 1, 0.5, 1, 0.85, 1] : 0 }
  const t = { duration: on ? 0.7 : 0.35, ease: 'easeOut' as const }
  const mask = { WebkitMaskImage: `url(${c.src})`, maskImage: `url(${c.src})`, WebkitMaskSize: '100% 100%', maskSize: '100% 100%' }
  return (
    <div
      className="hide-cursor relative aspect-[337/583] h-[140px] sm:h-[190px] cursor-default lg:absolute lg:left-[var(--l)] lg:top-[var(--t)] lg:h-auto lg:w-[var(--w)]"
      {...useTapHover(setOn)}
    >
      {/* faint light behind the glass */}
      <motion.span
        className="pointer-events-none absolute left-[68%] top-[21%] aspect-square w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(255,232,170,.35) 0%, rgba(255,232,170,.14) 45%, rgba(255,232,170,0) 70%)' }}
        animate={flick}
        transition={t}
      />
      <img src={c.src} alt={c.alt} draggable={false} className="absolute inset-0 h-full w-full select-none object-contain" />
      {/* warm glow inside the shade: tints the glass but keeps its folds visible */}
      <motion.span
        className="pointer-events-none absolute inset-0 mix-blend-multiply"
        style={{ ...mask, background: 'radial-gradient(ellipse 36% 20% at 66% 21%, rgba(255,248,220,1) 0%, rgba(255,236,175,.55) 55%, rgba(255,232,160,0) 100%)' }}
        animate={flick}
        transition={t}
      />
    </div>
  )
}

// a little cup tips over the bowl and drizzles chocolate while you hover it
function Berries({ c }: { c: Cur }) {
  const [on, setOn] = useState(false)
  const d1 = 'M50.6 34 C58 36 72 40 72 50 C72 60 60 62 52 58 C44 54 34 56 32 48 C30 40 40 36 48 42 C54 47 48 56 40 62'
  const d2 = 'M50.6 36 C44 40 34 44 36 54 C38 64 52 68 62 62 C70 57 68 48 60 46'
  const d3 = 'M52 33 C62 34 74 42 70 54 C67 62 58 68 50 66'
  const drawT = (delay: number, dur: number) => ({ pathLength: { duration: on ? dur : 0.4, ease: 'easeInOut' as const, delay: on ? delay : 0 }, opacity: { duration: 0.3, delay: on ? delay : 0.4 } })
  return (
    <motion.div
      className="hide-cursor relative aspect-square h-[110px] sm:h-[150px] cursor-default lg:absolute lg:left-[var(--l)] lg:top-[var(--t)] lg:h-auto lg:w-[var(--w)]"
      {...useTapHover(setOn)}
    >
      <img src={c.src} alt={c.alt} draggable={false} className="h-full w-full select-none object-contain" />
      <svg viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <defs><clipPath id="bowl"><circle cx="50" cy="50" r="42" /></clipPath></defs>
        {/* chocolate: one wide ribbon leaving the cup's mouth, arcing like a swan's neck into the bowl (drawn behind the cup) */}
        <defs>
          <clipPath id="pour"><motion.rect x="36" y="-40" width="50" initial={false} animate={{ height: on ? 80 : 0 }} transition={{ duration: on ? 0.9 : 0.25, delay: on ? 1.1 : 0, ease: 'easeIn' }} /></clipPath>
        </defs>
        <g clipPath="url(#pour)">
          <path d="M73.90 -13.50 L73.49 -13.43 L72.94 -13.36 L72.22 -13.29 L71.38 -13.20 L70.45 -13.09 L69.46 -12.96 L68.43 -12.80 L67.38 -12.59 L66.33 -12.33 L65.35 -12.02 L64.49 -11.69 L63.65 -11.36 L62.78 -11.00 L61.88 -10.61 L60.98 -10.16 L60.07 -9.65 L59.17 -9.07 L58.29 -8.41 L57.44 -7.66 L56.64 -6.82 L55.89 -5.90 L55.17 -4.91 L54.49 -3.84 L53.83 -2.72 L53.20 -1.55 L52.61 -0.36 L52.05 0.86 L51.53 2.09 L51.06 3.31 L50.64 4.51 L50.26 5.73 L49.94 6.98 L49.66 8.26 L49.43 9.54 L49.23 10.82 L49.06 12.09 L48.92 13.35 L48.80 14.57 L48.69 15.76 L48.60 16.90 L48.54 18.03 L48.52 19.15 L48.52 20.25 L48.56 21.32 L48.61 22.36 L48.67 23.37 L48.74 24.35 L48.81 25.29 L48.86 26.19 L48.90 27.06 L48.93 27.92 L48.97 28.79 L49.00 29.64 L49.04 30.46 L49.07 31.24 L49.11 31.98 L49.14 32.64 L49.17 33.23 L49.19 33.73 L49.21 34.13 L51.99 33.87 L51.94 33.46 L51.86 32.96 L51.76 32.37 L51.66 31.72 L51.55 31.01 L51.44 30.24 L51.34 29.44 L51.24 28.62 L51.16 27.79 L51.10 26.94 L51.04 26.07 L50.99 25.15 L50.93 24.21 L50.88 23.25 L50.84 22.26 L50.82 21.26 L50.82 20.24 L50.84 19.20 L50.90 18.16 L51.00 17.10 L51.12 15.99 L51.26 14.84 L51.41 13.65 L51.59 12.45 L51.80 11.24 L52.04 10.04 L52.31 8.85 L52.62 7.69 L52.97 6.57 L53.36 5.49 L53.82 4.41 L54.32 3.31 L54.87 2.21 L55.46 1.12 L56.07 0.05 L56.72 -0.96 L57.38 -1.91 L58.05 -2.77 L58.72 -3.54 L59.36 -4.18 L60.00 -4.70 L60.66 -5.13 L61.34 -5.51 L62.04 -5.82 L62.77 -6.09 L63.52 -6.32 L64.30 -6.52 L65.09 -6.69 L65.89 -6.85 L66.65 -6.98 L67.34 -7.06 L68.08 -7.07 L68.88 -7.05 L69.71 -6.99 L70.55 -6.91 L71.37 -6.81 L72.15 -6.71 L72.88 -6.61 L73.56 -6.54 L74.10 -6.50 Z" fill="#4A2616" />
          <path d="M69.58 -9.98 L68.65 -9.92 L67.73 -9.83 L66.84 -9.69 L66.00 -9.50 L65.19 -9.27 L64.37 -9.03 L63.54 -8.76 L62.70 -8.46 L61.88 -8.12 L61.06 -7.74 L60.25 -7.29 L59.47 -6.77 L58.72 -6.18 L58.00 -5.50 L57.30 -4.72 L56.61 -3.84 L55.93 -2.88 L55.27 -1.84 L54.64 -0.75 L54.03 0.38 L53.46 1.53 L52.92 2.70 L52.44 3.86 L52.00 5.00 L51.62 6.15 L51.28 7.34 L50.99 8.55 L50.73 9.79 L50.51 11.03 L50.32 12.27 L50.16 13.50 L50.03 14.70 L49.91 15.87 L49.80 17.00 L49.72 18.09 L49.68 19.18 L49.67 20.24 L49.69 21.29 L49.72 22.31 L49.78 23.31 L49.83 24.28 L49.90 25.22 L49.95 26.13 L50.00 27.00 L50.05 27.85 L50.10 28.70 L50.17 29.54 L50.24 30.35 L50.31 31.12 L50.38 31.85 L50.45 32.51 L50.51 33.10 L50.56 33.60 L50.60 34.00" stroke="#8B5A44" strokeWidth="0.4" strokeOpacity=".5" />
        </g>
        <motion.ellipse cx="50.6" cy="34.5" ry="1.8" fill="#4A2616" initial={false} animate={{ rx: on ? 5 : 0, opacity: on ? 1 : 0 }} transition={{ duration: 0.4, delay: on ? 1.85 : 0 }} />
        {/* the cup: slides in, then tips right over so its mouth faces the bowl */}
        <motion.g initial={false} animate={{ x: 82, y: on ? -30 : -62, opacity: on ? 1 : 0 }} transition={{ duration: 0.55, ease: 'easeOut' }}>
          <motion.g initial={false} animate={{ rotate: on ? -100 : 0 }} transition={{ duration: 0.7, delay: on ? 0.45 : 0, ease: 'easeInOut' }} style={{ transformOrigin: '0px 0px' }}>
            <image href="/hobbies/mug.png?v=2" x="-22" y="-16.9" width="44" height="33.7" />
          </motion.g>
        </motion.g>
        <g clipPath="url(#bowl)">
          {[[d1, 1.9, 2.1, 2.4], [d2, 1.5, 3.3, 1.5], [d3, 1.2, 3.9, 1.1]].map(([d, w, delay, dur], i) => (
            <g key={i}>
              <motion.path d={d as string} stroke="#4A2616" strokeWidth={w as number} initial={false} animate={{ pathLength: on ? 1 : 0, opacity: on ? 0.95 : 0 }} transition={drawT(delay as number, dur as number)} />
              <motion.path d={d as string} stroke="#8B5A44" strokeWidth="0.6" strokeOpacity=".6" initial={false} animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }} transition={drawT(delay as number, dur as number)} />
            </g>
          ))}
        </g>
      </svg>
    </motion.div>
  )
}

function Curiosities() {
  useEffect(() => showCursor, [])
  return (
    <div
      className="relative isolate mx-auto grid max-w-[940px] grid-cols-2 gap-x-4 gap-y-8 bg-white p-5 [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none] sm:gap-x-8 sm:p-8 [container-type:inline-size] lg:block lg:aspect-[1440/800] lg:p-0"
      onContextMenu={(e) => { if ((e.target as HTMLElement).tagName === 'IMG') e.preventDefault() }}
    >
      {/* grid paper: square cells, behind everything (8 across on phones/tablets, 18 on desktop) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[-1] [--g:calc(100cqw/8)] lg:[--g:calc(100cqw/18)]"
        style={{ backgroundImage: 'linear-gradient(rgba(10,10,10,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(10,10,10,.07) 1px, transparent 1px)', backgroundSize: 'var(--g) var(--g)' }}
      />
      <h2 className="col-span-2 mx-auto max-w-[460px] text-center font-serif text-2xl italic leading-snug lg:absolute lg:left-[51.7%] lg:top-[39%] lg:w-[29%] lg:max-w-none lg:-translate-x-1/2 lg:text-[max(20px,2.3cqw)] lg:leading-[1.25]">
        When I’m not designing, I’m usually following another curiosity. You might find me:
      </h2>
      {curiosities.map((c) => (
        <div
          key={c.src}
          className="flex flex-col items-center gap-3 last:col-span-2 lg:contents"
          style={{ ['--l' as string]: `${c.l}%`, ['--t' as string]: `${c.t}%`, ['--w' as string]: `${c.w}%`, ['--cl' as string]: `${c.cap?.l}%`, ['--ct' as string]: `${c.cap?.t}%`, ['--cw' as string]: `${c.cap?.w}%` }}
        >
          {c.lamp ? <Lamp c={c} /> : c.berries ? <Berries c={c} /> : c.swing ? <Plant c={c} /> : <motion.img
            src={c.src}
            alt={c.alt}
            draggable={false}
            className="h-[120px] w-auto max-w-full sm:h-[160px] select-none object-contain lg:absolute lg:left-[var(--l)] lg:top-[var(--t)] lg:h-auto lg:w-[var(--w)]"
            style={{ rotate: c.rot }}
            whileHover={{ scale: 1.06, rotate: c.rot + 3 }}
            transition={{ type: 'spring', stiffness: 260, damping: 14 }}
          />}
          {c.cap && (
            <p className="text-center font-dm text-[12px] leading-snug lg:absolute lg:left-[calc(var(--cl)+var(--cw)/2)] lg:top-[var(--ct)] lg:w-max lg:-translate-x-1/2 lg:whitespace-nowrap">
              {c.cap.text.map((t, i) => <span key={i} className="block">{t}</span>)}
            </p>
          )}
        </div>
      ))}
    </div>
  )
}

export default function About() {
  return (
    <>
      <section className="wrap grid min-h-[min(calc(100*var(--svh)),996px)] content-center py-[var(--section-y)]">
       <div className="mx-auto grid w-full max-w-[1180px] items-start gap-[clamp(2rem,calc(4*var(--vw)),2.5rem)] lg:grid-cols-[1.25fr_1fr] lg:gap-14">
        <Reveal>
          <div className="group relative">
            <AboutDoodles />
            <motion.article
              className="relative -rotate-[1.5deg] rounded-[3px] border border-ink/5 bg-[#FAF9F5] px-8 pb-12 pt-12 shadow-[0_18px_40px_-18px_rgba(10,10,10,0.25),0_2px_6px_rgba(10,10,10,0.06)] sm:px-11"
              whileHover={{ rotate: 0, y: -4 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            >
              {/* cellotape */}
              <span className="absolute -left-3 -top-3 h-6 w-24 -rotate-[4deg] bg-[#C7D6F2]/80" />

              <p className="font-mono text-[12px] tracking-wide text-ink">( about me )</p>
              <h1 className="mt-3 font-serif text-[clamp(1.75rem,calc(1.45rem+0.85*var(--vw)),2.375rem)] italic leading-none tracking-tight">hi, I’m Shreya.</h1>

              <div className="font-dm mt-6 space-y-4 text-[clamp(0.875rem,calc(0.82rem+0.15*var(--vw)),1rem)] leading-relaxed">
                {paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </motion.article>
          </div>
        </Reveal>

        <div className="flex flex-col gap-14 lg:mt-12">
          <StickerMe />
          <Reveal delay={0.1}>
            <Experience />
          </Reveal>
        </div>
       </div>
      </section>

      <section className="mx-auto max-w-[calc(1000px+2*var(--gutter))] px-[var(--gutter)] pb-12 pt-6 text-center">
        <Reveal>
          <h2 className="font-grotesk fs-h2 font-bold tracking-tight">
            Tools Behind Every <em className="font-serif font-normal text-lilac">Pixel</em>
          </h2>
          <p className="font-dm fs-lg mx-auto mt-4 max-w-2xl leading-snug">
            The tools I use every day to research, design, collaborate and bring digital experiences to life.
          </p>
          <div className="relative mx-auto mt-6 hidden w-full max-w-[560px] sm:block">
            <span className="absolute -left-24 -top-1 -rotate-[8deg] font-serif text-2xl italic text-lilac">Give it a poke!</span>
            <svg viewBox="0 0 60 30" className="absolute -left-14 top-7 h-8 w-14 text-lilac" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 8c14-3 34 0 48 14M52 22l-8-1M52 22l-2-8" /></svg>
          </div>
          <Folder />
        </Reveal>
      </section>

      {/* a full screen of its own, so at the very bottom of the page only the board (and footer) is in view */}
      <section className="flex min-h-[calc(min(calc(100*var(--svh)),996px)-60px-7.5rem)] items-end px-[var(--gutter)] pb-[var(--section-y)]">
        <Reveal className="w-full">
          <Curiosities />
        </Reveal>
      </section>
    </>
  )
}
