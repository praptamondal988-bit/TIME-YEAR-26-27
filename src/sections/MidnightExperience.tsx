
import { useMidnightExperience } from '../hooks/useMidnightExperience'
import './MidnightExperience.css'

function MidnightExperience() {
  const phase = useMidnightExperience()

  if (phase === 'LOCKED') {
    return null
  }

  return (
    <section
      className={`midnight-experience midnight-${phase.toLowerCase()}`}
      aria-live="polite"
    >
      <div className="midnight-glow" />

      {phase === 'AWAKENING' && (
        <div className="midnight-content">
          <span className="midnight-eyebrow">
            A NEW CHAPTER IS BEGINNING
          </span>

          <h2 className="display-font">
            The moment
            <br />
            becomes <span>eternal.</span>
          </h2>

          <p>2026 is now a memory.</p>
        </div>
      )}

      {(phase === 'REVEAL' || phase === 'COMPLETE') && (
        <div className="midnight-content">
          <span className="midnight-eyebrow">
            WELCOME TO THE NEXT CHAPTER
          </span>

          <h2 className="display-font midnight-year">
            2027
          </h2>

          <p>The story continues.</p>

          {phase === 'COMPLETE' && (
            <span className="midnight-complete">
              YOUR TIME CAPSULE IS READY
            </span>
          )}
        </div>
      )}

      <span className="midnight-signature">
        TIME YEAR 26 — 27
      </span>
    </section>
  )
}

export default MidnightExperience
