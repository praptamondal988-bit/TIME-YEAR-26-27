
import { LAUNCH_DATE } from './time'

export type LaunchStatus = 'LOCKED' | 'LAUNCHED'

export function getLaunchStatus(
  currentTime: Date = new Date(),
): LaunchStatus {
  return currentTime.getTime() >= LAUNCH_DATE.getTime()
    ? 'LAUNCHED'
    : 'LOCKED'
}

export function isLaunchMoment(
  previousTime: Date,
  currentTime: Date,
): boolean {
  return (
    previousTime.getTime() < LAUNCH_DATE.getTime() &&
    currentTime.getTime() >= LAUNCH_DATE.getTime()
  )
}
