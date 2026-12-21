
import { useEffect, useState } from 'react'
import Countdown from './components/Countdown'
import MidnightExperience from './sections/MidnightExperience'
import './App.css'

function App() {
  const [status, setStatus] = useState('INITIALIZING')

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setStatus('SYSTEM READY')
    }, 1200)

    return () => window.clearTimeout(timer)
  }, [])

  return (
    <main className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="topbar">
        <a className="brand" href="/">
          <span className="brand-symbol">T</span>
          <span>
            TIME YEAR <span className="brand-year">26 — 27</span>
          </span>
        </a>

        <span className="topbar-label">A PERSONAL TIME CAPSULE</span>
      </header>

      <section className="hero">
        <div className="hero-content">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            <span>AN UNFORGETTABLE CHAPTER</span>
          </div>

          <h1>
            The Year
            <br />
            That Became
            <br />
            <span className="gradient-text">a Memory.</span>
          </h1>

          <p className="hero-description">
            Every moment has a story.
            Every story deserves a place in time.
          </p>

          <Countdown />

          <div className="system-status">
            <span className="status-dot" />
            <span>{status}</span>
          </div>
        </div>

        <div className="hero-decoration" aria-hidden="true">
          <div className="orbit orbit-outer" />
          <div className="orbit orbit-middle" />
          <div className="orbit orbit-inner" />
          <div className="orbit-core">
            <span>2026</span>
            <span className="orbit-divider">✦</span>
            <span>2027</span>
          </div>
        </div>
      </section>

      <footer className="footer">
        <span>CREATED FOR A MOMENT IN TIME</span>
        <span>© 2026 — 2027</span>
      </footer>

      <MidnightExperience />
    </main>
  )
}

export default App
