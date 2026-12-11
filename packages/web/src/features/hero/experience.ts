/** The day I started working in tech: 16 January 2025. */
export const CAREER_START = new Date(2025, 0, 16)

export type ExperienceSpan = {
  years:  number
  months: number
  /** Whole months elapsed, useful as a single animation target. */
  totalMonths: number
}

/**
 * Whole years and months elapsed between `start` and `now`.
 * A month only counts once the day-of-month has been reached, so
 * 16/01/2025 → 15/02/2025 is still 0 months.
 */
export function experienceSpan(now: Date = new Date(), start: Date = CAREER_START): ExperienceSpan {
  let totalMonths =
    (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth())

  if (now.getDate() < start.getDate()) totalMonths -= 1
  if (totalMonths < 0) totalMonths = 0

  return {
    years:  Math.floor(totalMonths / 12),
    months: totalMonths % 12,
    totalMonths,
  }
}
