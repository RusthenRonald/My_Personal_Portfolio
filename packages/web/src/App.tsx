import { useCallback, useRef, useState } from 'react'
import Header from './components/layout/Header'
import Hero from './features/hero/Hero'
import About from './features/about/About'
import Skills from './features/skills/Skills'
import Experience from './features/experience/Experience'
import Projects from './features/projects/Projects'
import Certificates from './features/certificates/Certificates'
import Education from './features/education/Education'
import Footer from './components/layout/Footer'
import CV from './features/hero/CV'
import Contact from './features/contact/Contact'

function App() {
  const spacerRef = useRef<HTMLDivElement>(null)
  const [footerHeight, setFooterHeight] = useState(0)

  const handleFooterHeight = useCallback((height: number) => {
    setFooterHeight((current) => (current === height ? current : height))
  }, [])

  return (
    <>
      <Header />

      {/* Opaque layer that slides over the fixed footer. The upward shadow is
          what sells the page peeling away from the footer underneath. */}
      <div
        className="relative z-10 bg-[var(--color-bg)]
          shadow-[0_-28px_70px_-12px_rgba(0,0,0,0.85)]"
      >
        <main>
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Education />
          <Certificates />
          <CV />
          <Contact />
        </main>
      </div>

      {/* Opens exactly as much scroll as the footer is tall. */}
      <div ref={spacerRef} aria-hidden="true" style={{ height: footerHeight }} />

      <Footer spacerRef={spacerRef} onHeightChange={handleFooterHeight} />
    </>
  )
}

export default App
