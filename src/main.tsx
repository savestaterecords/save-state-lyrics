import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
// Title fonts (same as the demos site): Instrument Serif, with Noto Serif Display (Cyrillic,
// Greek), Kaisei HarunoUmi (Japanese), Tiro Devanagari Hindi and Amiri (Arabic) for scripts it lacks. Self-hosted and split by
// unicode-range, so a page downloads only the slices its titles use.
import '@fontsource/instrument-serif/400.css'
import '@fontsource/instrument-serif/400-italic.css'
import '@fontsource-variable/noto-serif-display/wdth.css'
import '@fontsource/kaisei-harunoumi/400.css'
import '@fontsource/tiro-devanagari-hindi/400.css'
import '@fontsource/tiro-devanagari-hindi/400-italic.css'
import '@fontsource/amiri/400.css'
import '@fontsource/amiri/400-italic.css'
import './style/index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <BrowserRouter>
          <App />
      </BrowserRouter>
  </StrictMode>,
)
