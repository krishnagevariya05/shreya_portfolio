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

// Laptops and desktops (1280px+, smaller than 1920 x 996) render the 1920px layout scaled down with CSS zoom. `k` is how many real pixels one layout pixel
// is (1 when unscaled); coordinates from the pointer / getBoundingClientRect are real pixels.
export let k = 1
export const fitScale = () => {
  const el = document.documentElement
  el.style.zoom = ''; el.classList.remove('scaled')
  // the design is a 1920 x 996 screen: scale it down to fit the window's width and height, so the spacing on all four sides matches
  const w = el.clientWidth, z = Math.min(1, w / 1920, innerHeight / 996)
  if (w >= 1280 && z < 1 && !isInner()) { el.style.zoom = String(z); el.classList.add('scaled') }
  const probe = document.createElement('div')
  probe.style.cssText = 'position:absolute;visibility:hidden;width:100px;height:1px'
  document.body.appendChild(probe)
  k = probe.getBoundingClientRect().width / 100 || 1
  probe.remove()
  el.style.setProperty('--inv', String(1 / k))
  el.style.setProperty('--vw', k === 1 ? '1vw' : `${el.clientWidth / k / 100}px`)
  el.style.setProperty('--svh', k === 1 ? '1svh' : `${innerHeight / k / 100}px`)
}
