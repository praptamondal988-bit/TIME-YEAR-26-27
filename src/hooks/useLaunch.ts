
import { useEffect, useState } from 'react'
import {
  getLaunchStatus,
  isLaunchMoment,
  type LaunchStatus,
} from '../lib/launch'

interface LaunchState {
  status: LaunchStatus
  justLaunched: boolean
}

export function useLaunch(): LaunchState {
  const [launchState, setLaunchState] = useState<LaunchState>(
    () => ({
      status: getLaunchStatus(),
      justLaunched: false,
    }),
  )

  useEffect(() => {
    let previousTime = new Date()

    const checkLaunch = () => {
      const currentTime = new Date()
      const status = getLaunchStatus(currentTime)

      const justLaunched = isLaunchMoment(
        previousTime,
        currentTime,
      )

      setLaunchState((previous) => ({
        status,
        justLaunched:
          justLaunched || previous.justLaunched,
      }))

      previousTime = currentTime
    }

    const interval = window.setInterval(checkLaunch, 250)

    return () => {
      window.clearInterval(interval)
    }
  }, [])

  return launchState
}
