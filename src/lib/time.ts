
export const TIME_ZONE = 'Asia/Dhaka'

export const LAUNCH_DATE = new Date('2027-01-01T00:00:00+06:00')

export interface CountdownTime {
  totalMilliseconds: number
  days: number
  hours: number
  minutes: number
  seconds: number
  isLaunched: boolean
}

export function getBangladeshTime(): Date {
  return new Date(
    new Date().toLocaleString('en-US', {
      timeZone: TIME_ZONE,
    }),
  )
}

export function getCountdown(
  currentTime: Date = new Date(),
): CountdownTime {
  const difference = LAUNCH_DATE.getTime() - currentTime.getTime()

  if (difference <= 0) {
    return {
      totalMilliseconds: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isLaunched: true,
    }
  }

  const totalSeconds = Math.floor(difference / 1000)

  return {
    totalMilliseconds: difference,
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    isLaunched: false,
  }
}

export function formatCountdownNumber(value: number): string {
  return String(value).padStart(2, '0')
}
