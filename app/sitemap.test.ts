import { describe, test, expect } from 'vitest'
import { readdirSync } from 'node:fs'
import path from 'node:path'
import sitemap from './sitemap'
import { SITE_URL } from '@/lib/siteConfig'

// Every route that has an app/**/page.tsx, e.g. '/', '/about', '/privacy-policy'.
function pageRoutes(dir: string, base = ''): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (entry.isDirectory()) return pageRoutes(path.join(dir, entry.name), `${base}/${entry.name}`)
    return entry.name === 'page.tsx' ? [base || '/'] : []
  })
}

describe('sitemap', () => {
  const urls = sitemap().map((entry) => entry.url)

  test('lists every page route exactly once', () => {
    const expected = pageRoutes(path.resolve('app')).map((route) =>
      route === '/' ? `${SITE_URL}/` : `${SITE_URL}${route}`,
    )
    expect([...urls].sort()).toEqual(expected.sort())
  })

  test('uses absolute URLs on the canonical domain', () => {
    urls.forEach((url) => expect(url.startsWith(`${SITE_URL}/`)).toBe(true))
  })
})
