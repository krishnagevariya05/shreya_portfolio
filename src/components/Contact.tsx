import { profile } from '../data'
import Reveal from './Reveal'

export default function Contact() {
  const words = ['Design', 'Empathy', 'Delight', 'Clarity', 'Craft', 'Story']
  return (
    <section id="contact" className="scroll-mt-24 pb-16">
      <div className="overflow-hidden border-y-2 border-ink bg-lime py-4" aria-hidden>
        <div className="marquee flex w-max gap-10 whitespace-nowrap font-serif text-4xl italic">
          {[...words, ...words, ...words, ...words].map((w, i) => (<span key={i}>{w} ✦</span>))}
        </div>
      </div>
      <Reveal className="mx-auto max-w-5xl px-6 pt-24 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-ink">Contact</p>
        <h2 className="mt-4 font-serif text-5xl font-medium tracking-tight sm:text-7xl">
          Let's make something <em className="text-ink">delightful</em>.
        </h2>
        <a href={`mailto:${profile.email}`} className="mt-12 inline-block break-all rounded-full bg-ink px-8 py-4 text-lg font-semibold text-paper transition hover:bg-coral hover:-rotate-2">
          {profile.email}
        </a>
        <div className="mt-8 flex justify-center gap-6 text-sm font-medium">
          <a className="underline underline-offset-4 hover:text-coral" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <a className="underline underline-offset-4 hover:text-coral" href={profile.resume} target="_blank" rel="noopener noreferrer">Resume ↗</a>
        </div>
      </Reveal>
    </section>
  )
}
