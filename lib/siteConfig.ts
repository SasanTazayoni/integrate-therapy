export const SITE_URL = 'https://integrate-therapy.vercel.app'
export const CONTACT_PHONE = '+447846043703'
export const CONTACT_PHONE_DISPLAY = '+44 7846 043703'
export const CONTACT_EMAIL = 'info@integratetherapy.co.uk'

export const SESSION_FEE = '£85'
export const SESSION_LENGTH_MINUTES = 50
export const ASSESSMENT_LENGTH_MINUTES = 90

export const CANCELLATION_NOTICE_HOURS = 48
export const CANCELLATION_NOTICE = `two working days (${CANCELLATION_NOTICE_HOURS} hours)`

export const ADDRESS = {
  street: '77 Fulham Palace Road',
  locality: 'London',
  postcode: 'W6 8JA',
  country: 'GB',
} as const
export const ADDRESS_ONE_LINE = `${ADDRESS.street}, ${ADDRESS.locality} ${ADDRESS.postcode}`

// Office hours use 24-hour times, as schema.org requires.
type DayOfWeek = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday'

export type OfficeHours = {
  days: readonly [DayOfWeek, ...DayOfWeek[]]
  opens: string
  closes: string
}

export const OFFICE_HOURS: readonly OfficeHours[] = [
  { days: ['Tuesday', 'Wednesday'], opens: '09:00', closes: '21:00' },
  { days: ['Friday'], opens: '09:00', closes: '12:00' },
]

export function formatTime(time: string): string {
  const [hours = 0, minutes = 0] = time.split(':').map(Number)
  const suffix = hours >= 12 ? 'PM' : 'AM'
  const hour12 = hours % 12 === 0 ? 12 : hours % 12
  return minutes === 0
    ? `${hour12}${suffix}`
    : `${hour12}:${String(minutes).padStart(2, '0')}${suffix}`
}

export function formatOfficeHours({ days, opens, closes }: OfficeHours): string {
  const first = days[0]
  const last = days[days.length - 1]
  const dayRange = days.length > 1 ? `${first} - ${last}` : first
  return `${dayRange}: ${formatTime(opens)} - ${formatTime(closes)}`
}
