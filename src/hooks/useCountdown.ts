
import { useEffect, useState } from 'react'
import {
  getCountdown,
  type CountdownTime,
} from '../lib/time'

export function useCountdown(): CountdownTime {
  const [countdown, setCountdown] = useState<CountdownTime>(
    () => getCountdown(),
  )

  useEffect(() => {
    const updateCountdown = () => {
      setCountdown(getCountdown())
    }

    updateCountdown()

    const interval = window.setInterval(updateCountdown, 1000)

    return () => {
      window.clearInterval(interval)
    }
  }, [])

  return countdown
}
