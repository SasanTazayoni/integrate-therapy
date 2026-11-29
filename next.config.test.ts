import { describe, test, expect } from 'vitest'
import nextConfig, { CONTENT_SECURITY_POLICY, SECURITY_HEADERS } from './next.config'

const directive = (name: string) =>
  CONTENT_SECURITY_POLICY.split('; ').find((d) => d.startsWith(`${name} `))

describe('security headers', () => {
  test('applies the security headers to every route', async () => {
    const rules = await nextConfig.headers?.()
    expect(rules).toEqual([{ source: '/:path*', headers: SECURITY_HEADERS }])
  })

  test('does not advertise the framework', () => {
    expect(nextConfig.poweredByHeader).toBe(false)
  })

  test.each([
    ['X-Frame-Options', 'DENY'],
    ['X-Content-Type-Options', 'nosniff'],
    ['Referrer-Policy', 'strict-origin-when-cross-origin'],
  ])('sends %s: %s', (key, value) => {
    expect(SECURITY_HEADERS).toContainEqual({ key, value })
  })

  test('sends a Content-Security-Policy (enforced or report-only)', () => {
    const csp = SECURITY_HEADERS.find((h) => h.key.startsWith('Content-Security-Policy'))
    expect(csp?.value).toBe(CONTENT_SECURITY_POLICY)
  })
})

describe('Content-Security-Policy keeps the site working', () => {
  test('lets the contact form post to Formspree', () => {
    expect(directive('form-action')).toContain('https://formspree.io')
  })

  test('lets the Contact page embed Google Maps', () => {
    expect(directive('frame-src')).toContain('https://www.google.com')
  })

  test('loads fonts only from this site (self-hosted via next/font)', () => {
    expect(directive('font-src')).toBe("font-src 'self'")
  })

  test('forbids other sites from framing these pages', () => {
    expect(directive('frame-ancestors')).toBe("frame-ancestors 'none'")
  })
})
