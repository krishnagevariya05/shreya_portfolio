import { profile } from '../data'

export default function Footer() {
  return (
    <footer className="mx-auto max-w-[1400px] px-5 pb-28 sm:px-6">
      <div className="flex flex-col items-center justify-between gap-2 border-t border-ink py-8 text-center text-sm text-ink sm:flex-row sm:text-left">
        <p>© {new Date().getFullYear()} {profile.name} · {profile.role}</p>
        <p>Made with care and a little spark ⭐</p>
      </div>
    </footer>
  )
}
