import './Countdown.css'
import { useCountdown } from '../hooks/useCountdown'
import { formatCountdownNumber } from '../lib/time'

function Countdown() {
  const countdown = useCountdown()

  const units = [
    { label: 'DAYS', value: countdown.days },
    { label: 'HOURS', value: countdown.hours },
    { label: 'MINUTES', value: countdown.minutes },
    { label: 'SECONDS', value: countdown.seconds },
  ]

  if (countdown.isLaunched) {
    return (
      <section className="countdown-section">
        <p className="countdown-launched">THE MOMENT HAS ARRIVED</p>
      </section>
    )
  }

  return (
    <section className="countdown-section">
      <p className="countdown-heading">THE COUNTDOWN HAS BEGUN</p>

      <div className="countdown-grid">
        {units.map((unit) => (
          <div className="countdown-unit" key={unit.label}>
            <span className="countdown-value">
              {formatCountdownNumber(unit.value)}
            </span>
            <span className="countdown-label">{unit.label}</span>
          </div>
        ))}
      </div>

      <p className="countdown-date">01 JANUARY 2027 · 00:00 (UTC+6)</p>
    </section>
  )
}

export default Countdown
