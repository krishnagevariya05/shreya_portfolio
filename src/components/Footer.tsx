export default function Footer() {
  return (
    <footer className="mx-auto max-w-[1400px] px-5 sm:px-6">
      <div className="grid grid-cols-1 items-center justify-items-center gap-4 border-t border-ink py-8 text-center text-sm text-ink md:grid-cols-[1fr_auto_1fr] md:text-left">
        <p className="md:justify-self-start">© {new Date().getFullYear()} Shreya Kathiria · Product Designer</p>
        {/* the dock glides into this slot when you reach the bottom of the page */}
        <div id="dock-slot" aria-hidden className="h-[56px] w-[236px]" />
        <p className="md:justify-self-end">Vibe Coded. Designer Approved. Made with &lt;3</p>
      </div>
    </footer>
  )
}
