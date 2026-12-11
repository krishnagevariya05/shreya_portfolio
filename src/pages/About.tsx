import { useEffect, useState, type ReactNode } from 'react'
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
      className="mx-auto w-[90%] overflow-hidden rounded-2xl bg-white shadow-[0_14px_40px_rgba(10,10,10,0.10)]"
      initial={{ rotate: 1.4 }}
      whileHover={{ rotate: 0, y: -6 }}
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
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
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
  const enter = () => setOpen(true)
  const leave = () => setOpen(false)
  return (
    <article
      data-cursor="hover"
      tabIndex={0}
      className="relative mx-auto mt-20 aspect-square w-full max-w-[500px] rounded-3xl border border-ink/15 bg-white outline-none [container-type:inline-size] focus-visible:ring-4 focus-visible:ring-lilac/40"
      onPointerEnter={enter}
      onPointerLeave={leave}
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

const hobbies = [
  ['🧶', 'Picking up new crafts'],
  ['🍰', 'Exploring cute cafes and eating an endless amount of desserts with my friends'],
  ['📺', 'Getting lost in web series and their characters (I get attached to them very easily)'],
  ['🏡', 'Rearranging, cleaning and decorating my home'],
  ['🍳', 'Cooking up new recipes'],
  ['🌅', 'Watching sunsets and sunrises'],
]

export default function About() {
  return (
    <>
      <section className="mx-auto grid max-w-[1180px] items-start gap-10 px-6 min-h-[100svh] content-center py-24 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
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
              <h1 className="mt-3 font-serif text-3xl italic leading-none tracking-tight sm:text-4xl">hi, I’m Shreya.</h1>

              <div className="font-dm mt-6 space-y-4 text-[14px] leading-relaxed sm:text-[15px]">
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
      </section>

      <section className="mx-auto max-w-[1000px] px-6 pb-20 pt-6 text-center">
        <Reveal>
          <h2 className="font-grotesk text-4xl font-bold tracking-tight sm:text-5xl">
            Tools Behind Every <em className="font-serif font-normal text-lilac">Pixel</em>
          </h2>
          <p className="font-dm mx-auto mt-4 max-w-2xl text-lg leading-snug">
            The tools I use every day to research, design, collaborate and bring digital experiences to life.
          </p>
          <div className="relative mx-auto mt-6 hidden w-full max-w-[560px] sm:block">
            <span className="absolute -left-24 -top-1 -rotate-[8deg] font-serif text-2xl italic text-lilac">Give it a poke!</span>
            <svg viewBox="0 0 60 30" className="absolute -left-14 top-7 h-8 w-14 text-lilac" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 8c14-3 34 0 48 14M52 22l-8-1M52 22l-2-8" /></svg>
          </div>
          <Folder />
        </Reveal>
      </section>

      <section className="mx-auto max-w-[760px] px-6 pb-24">
        <Reveal>
          <motion.div
            className="relative rounded-md bg-white py-10 pl-16 pr-7 shadow-[0_18px_44px_rgba(10,10,10,0.12)] sm:pl-24 sm:pr-12"
            style={{
              backgroundImage:
                'linear-gradient(90deg, transparent 52px, #E58C8C 52px, #E58C8C 54px, transparent 54px), repeating-linear-gradient(transparent 0 33px, #C5DAF0 33px 35px)',
            }}
            initial={{ rotate: 0.8 }}
            whileHover={{ rotate: 0 }}
          >
            <h2 className="font-serif text-2xl italic leading-[35px] sm:text-3xl sm:leading-[35px]">
              When I’m not designing, I’m usually following another curiosity. You might find me:
            </h2>
            <ul className="mt-[35px]">
              {hobbies.map(([e, t]) => (
                <motion.li
                  key={t}
                  className="font-dm flex gap-3 text-[17px] leading-[35px]"
                  whileHover={{ x: 8 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  <span className="shrink-0">{e}</span>
                  <span>{t}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </Reveal>
      </section>
    </>
  )
}
