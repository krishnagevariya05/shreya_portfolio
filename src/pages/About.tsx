import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import { profile } from '../data'

// TODO(Shreya): the Notion page has no About Me body yet — copy below is placeholder
// built from the hero text; replace with your own story, tools and process.
const pillars = [
  { e: '💡', t: 'Ideas into experiences', d: 'I turn ideas into experiences and visuals into stories.', c: '#FFEDEA' },
  { e: '🙂', t: 'Human first', d: 'Solutions that feel as good as they look.', c: '#E3E4EA' },
  { e: '💻', t: 'App or website', d: 'I bring technology to life by making it intuitive and engaging.', c: '#E3E4EA' },
  { e: '✨', t: 'Spark joy', d: 'Every click, tap and swipe should delight.', c: '#C63A21' },
]

export default function About() {
  return (
    <>
      <section className="mx-auto max-w-5xl px-6 pb-12 pt-20">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-widest text-ink">About me</p>
          <h1 className="mt-4 font-serif text-5xl font-medium leading-tight tracking-tight sm:text-7xl">
            Hi, I'm {profile.name} — a <em className="text-ink">{profile.role}</em> with a background in UX &amp; graphic design.
          </h1>
          <p className="font-dm mt-8 max-w-2xl text-lg leading-relaxed text-ink sm:text-xl">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="rounded-full bg-ink px-7 py-3.5 font-semibold text-paper transition hover:bg-lilac">View my resume ↗</a>
            <Link to="/#work" className="rounded-full border-2 border-ink px-7 py-3.5 font-semibold transition hover:border-lilac hover:bg-lilac hover:text-white">See my work</Link>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto grid max-w-5xl gap-5 px-6 py-12 sm:grid-cols-2">
        {pillars.map((p, i) => (
          <Reveal key={p.t} delay={i * 0.08}>
            <div className="h-full rounded-3xl border-2 border-ink p-7 shadow-[5px_5px_0_#0A0A0A] transition hover:-translate-y-1" style={{ background: p.c }}>
              <span className="text-4xl">{p.e}</span>
              <h2 className="mt-4 font-serif text-2xl font-medium">{p.t}</h2>
              <p className="mt-2 text-ink">{p.d}</p>
            </div>
          </Reveal>
        ))}
      </section>
    </>
  )
}
