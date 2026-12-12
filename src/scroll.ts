// On touch devices the page scrolls inside #root (not the window), so the browser's status-bar strip can never
// show page content scrolling behind it. These helpers hide that difference from the components.
export const isInner = () => document.documentElement.classList.contains('inner-scroll')
export const scroller = () => (isInner() ? document.getElementById('root') : null)
export const scrollPos = () => scroller()?.scrollTop ?? window.scrollY
export const onScroll = (fn: () => void) => {
  const t: HTMLElement | Window = scroller() ?? window
  t.addEventListener('scroll', fn, { passive: true })
  return () => t.removeEventListener('scroll', fn)
}
export const toTop = (smooth = false) => {
  const t: HTMLElement | Window = scroller() ?? window
  t.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' })
}
