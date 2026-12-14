import { Footer } from './components/Footer.tsx'
import { FlowerField } from './components/garden/FlowerField.tsx'
import { Header } from './components/Header.tsx'
import { Hero } from './components/Hero.tsx'
import { Projects } from './components/Projects.tsx'
import { useStrings } from './i18n/language.tsx'

export default function App() {
  const { skipToContent } = useStrings()
  return (
    // isolate: the garden's layers stack only within the page; overflow-x-clip: flowers on the
    // card borders and the page edges never make it scroll sideways (and the header still sticks).
    <div data-wide className="relative isolate overflow-x-clip">
      <a
        className="absolute -top-16 left-4 z-30 rounded-lg bg-ink px-4 py-2 text-surface focus:top-4"
        href="#main"
      >
        {skipToContent}
      </a>
      <FlowerField />
      <Header />
      <main id="main">
        <Hero />
        <Projects />
      </main>
      <Footer />
    </div>
  )
}

// SPDX-FileCopyrightText: 2026 R. Rika
// SPDX-License-Identifier: MIT
// Reusing this code is fine with my name kept on it, but please don't present it as your own original work.
