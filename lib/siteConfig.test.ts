import { describe, test, expect } from 'vitest'
import { CANCELLATION_NOTICE_HOURS, SESSION_FEE, formatOfficeHours, formatTime } from './siteConfig'
import { faqData } from '@/data/faqData'

describe('formatTime', () => {
  test.each([
    ['09:00', '9AM'],
    ['12:00', '12PM'],
    ['21:00', '9PM'],
    ['00:00', '12AM'],
    ['13:30', '1:30PM'],
    ['08:05', '8:05AM'],
  ])('%s -> %s', (input, expected) => {
    expect(formatTime(input)).toBe(expected)
  })
})

describe('formatOfficeHours', () => {
  test('shows a day range for consecutive days', () => {
    expect(
      formatOfficeHours({ days: ['Tuesday', 'Wednesday'], opens: '09:00', closes: '21:00' }),
    ).toBe('Tuesday - Wednesday: 9AM - 9PM')
  })

  test('shows a single day on its own', () => {
    expect(formatOfficeHours({ days: ['Friday'], opens: '09:00', closes: '12:00' })).toBe(
      'Friday: 9AM - 12PM',
    )
  })
})

describe('FAQ answers use the shared practice details', () => {
  const answerTo = (question: RegExp) => faqData.find((faq) => question.test(faq.question))?.answer

  test('fee answer', () => {
    expect(answerTo(/what are the fees/i)).toBe(`${SESSION_FEE} per session.`)
  })

  test('cancellation answer', () => {
    expect(answerTo(/cancelled/i)).toContain(`at least ${CANCELLATION_NOTICE_HOURS} hours`)
  })
})
