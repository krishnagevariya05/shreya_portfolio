import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'
import { fitScale } from './scroll'

// phones and tablets: scroll inside #root (see scroll.ts); `?inner` forces it for testing on desktop
if (matchMedia('(pointer: coarse)').matches || location.search.includes('inner')) document.documentElement.classList.add('inner-scroll')

// laptops: render the 1920px layout scaled to fit the window (see scroll.ts, html.scaled in index.css)
fitScale(); addEventListener('resize', fitScale)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
