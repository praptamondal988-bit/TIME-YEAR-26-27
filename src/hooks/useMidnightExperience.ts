
import { useEffect, useState } from 'react'
import { useLaunch } from './useLaunch'

export type MidnightPhase =
  | 'LOCKED'
  | 'AWAKENING'
  | 'REVEAL'
  | 'COMPLETE'

export function useMidnightExperience(): MidnightPhase {
  const { status, justLaunched } = useLaunch()

  const [phase, setPhase] = useState<MidnightPhase>(() =>
    status === 'LAUNCHED' ? 'REVEAL' : 'LOCKED',
  )

  useEffect(() => {
    if (status === 'LOCKED' || phase !== 'LOCKED') {
      return
    }

    if (justLaunched) {
      setPhase('AWAKENING')
    }
  }, [status, justLaunched, phase])

  useEffect(() => {
    if (phase !== 'AWAKENING') return

    const timer = window.setTimeout(() => {
      setPhase('REVEAL')
    }, 5000)

    return () => window.clearTimeout(timer)
  }, [phase])

  useEffect(() => {
    if (phase !== 'REVEAL') return

    const timer = window.setTimeout(() => {
      setPhase('COMPLETE')
    }, 10000)

    return () => window.clearTimeout(timer)
  }, [phase])

  return phase
}
