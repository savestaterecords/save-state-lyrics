import { defineConfig, type Plugin } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

// The title fonts ship with font-display: swap, which shows titles in a fallback serif and then
// snaps them into the real face. Switch them to block: titles stay hidden for the moment the
// font takes to load (at most ~3 s, then the fallback shows), so there is no visible swap.
function blockTitleFonts(): Plugin {
  const families = /@fontsource(-variable)?\/(instrument-serif|noto-serif-display|kaisei-harunoumi|tiro-devanagari-hindi|amiri)\//
  return {
    name: 'block-title-fonts',
    enforce: 'pre',
    transform(code, id) {
      if (!families.test(id) || !id.endsWith('.css')) return null
      return { code: code.replaceAll('font-display: swap', 'font-display: block'), map: null }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    blockTitleFonts(),
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],
})
