// Single source of truth for practice details shown across the site, the Terms,
// the FAQ and the structured data for search engines. Change a value here and
// every page that mentions it updates together.

export const SITE_URL = 'https://integratetherapy.co.uk'
export const CONTACT_PHONE = '+447846043703'
export const CONTACT_PHONE_DISPLAY = '+44 7846 043703'
export const CONTACT_EMAIL = 'info@integratetherapy.co.uk'

// Fees and sessions
export const SESSION_FEE = '£85'
export const SESSION_LENGTH_MINUTES = 50
export const ASSESSMENT_LENGTH_MINUTES = 90

// Cancellation policy
export const CANCELLATION_NOTICE_HOURS = 48
export const CANCELLATION_NOTICE = `two working days (${CANCELLATION_NOTICE_HOURS} hours)`

// Practice address
export const ADDRESS = {
  street: '77 Fulham Palace Road',
  locality: 'London',
  postcode: 'W6 8JA',
  country: 'GB',
} as const
export const ADDRESS_ONE_LINE = `${ADDRESS.street}, ${ADDRESS.locality} ${ADDRESS.postcode}`

// Office hours (24-hour times, as schema.org expects)
type DayOfWeek = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday'

export type OfficeHours = {
  /** Consecutive days sharing the same hours, e.g. ['Tuesday', 'Wednesday']. */
  days: readonly [DayOfWeek, ...DayOfWeek[]]
  opens: string
  closes: string
}

export const OFFICE_HOURS: readonly OfficeHours[] = [
  { days: ['Tuesday', 'Wednesday'], opens: '09:00', closes: '21:00' },
  { days: ['Friday'], opens: '09:00', closes: '12:00' },
]

/** '09:00' -> '9AM', '21:00' -> '9PM', '12:00' -> '12PM', '13:30' -> '1:30PM' */
export function formatTime(time: string): string {
  const [hours = 0, minutes = 0] = time.split(':').map(Number)
  const suffix = hours >= 12 ? 'PM' : 'AM'
  const hour12 = hours % 12 === 0 ? 12 : hours % 12
  return minutes === 0
    ? `${hour12}${suffix}`
    : `${hour12}:${String(minutes).padStart(2, '0')}${suffix}`
}

/** { days: ['Tuesday', 'Wednesday'], opens: '09:00', closes: '21:00' } -> 'Tuesday - Wednesday: 9AM - 9PM' */
export function formatOfficeHours({ days, opens, closes }: OfficeHours): string {
  const first = days[0]
  const last = days[days.length - 1]
  const dayRange = days.length > 1 ? `${first} - ${last}` : first
  return `${dayRange}: ${formatTime(opens)} - ${formatTime(closes)}`
}
