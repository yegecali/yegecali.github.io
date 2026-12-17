import { useRef } from 'react'
import { usePortfolio } from './context/PortfolioContext'
import useAos from './hooks/useAos'
import Header from './components/Header'
import Intro from './components/Intro'
import ParticlesBackground from './components/ParticlesBackground'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Skills from './components/Skills'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { MotionProvider } from './context/MotionContext'
import { ThemeProvider } from './context/ThemeContext'

export default function App() {
  return (
    <ThemeProvider>
      <MotionProvider>
        <PortfolioPage />
      </MotionProvider>
    </ThemeProvider>
  )
}

function PortfolioPage() {
  const rootRef = useRef<HTMLDivElement>(null)
  const { data, t, filter, language } = usePortfolio()
  useAos(rootRef, filter, language, data.effects.aos)

  return (
    <div
      id="top"
      className="site-shell relative isolate mx-auto w-[calc(100%-80px)] max-w-[1180px] [--header-height:80px] [--layout-top:24px] min-[1400px]:w-[1180px] max-[1050px]:w-[calc(100%-48px)] max-[760px]:w-[calc(100%-40px)] max-[760px]:max-w-[520px] max-[760px]:[--header-height:64px] max-[760px]:[--layout-top:18px] max-[360px]:w-[calc(100%-30px)]"
      ref={rootRef}
    >
      <ParticlesBackground />
      <a href="#main" className="skip-link">
        {t.skipLink}
      </a>
      <Header />
      <main
        id="main"
        className="flex flex-col gap-10 pt-[var(--layout-top)] pb-20 max-[760px]:gap-6 max-[760px]:pb-[45px]"
      >
        <Intro />
        <div className="main-content mx-auto w-full max-w-[960px]">
          <Experience />
          <Projects />
          <Skills />
          <About />
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  )
}
