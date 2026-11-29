import { describe, test, expect } from 'vitest'
import type { Metadata } from 'next'
import { OG_IMAGE, SITE_NAME, buildMetadata } from '@/lib/metadata'
import { metadata as home } from './page'
import { metadata as about } from './about/page'
import { metadata as services } from './services/page'
import { metadata as faq } from './faq/page'
import { metadata as contact } from './contact/page'
import { metadata as privacy } from './privacy-policy/page'
import { metadata as terms } from './terms/page'
import { metadata as cookies } from './cookie-policy/page'
import { metadata as layout } from './layout'

const pages: Record<string, Metadata> = {
  '/': home,
  '/about': about,
  '/services': services,
  '/faq': faq,
  '/contact': contact,
  '/privacy-policy': privacy,
  '/terms': terms,
  '/cookie-policy': cookies,
}

function titleOf(metadata: Metadata): string {
  const { title } = metadata
  if (typeof title === 'string') return title
  if (title && 'absolute' in title) return title.absolute
  throw new Error('page metadata has no usable title')
}

describe.each(Object.entries(pages))('metadata for %s', (path, metadata) => {
  test('title is 50–60 characters', () => {
    expect(titleOf(metadata).length).toBeGreaterThanOrEqual(50)
    expect(titleOf(metadata).length).toBeLessThanOrEqual(60)
  })

  test('description is 120–160 characters', () => {
    expect(metadata.description?.length).toBeGreaterThanOrEqual(120)
    expect(metadata.description?.length).toBeLessThanOrEqual(160)
  })

  test('has a canonical URL for its own path', () => {
    expect(metadata.alternates?.canonical).toBe(path)
  })

  // Next.js replaces the layout's openGraph when a page sets one, so each page must
  // carry the full set itself (this is how the home page lost its og:image before).
  test('has complete Open Graph tags, including the image', () => {
    expect(metadata.openGraph).toMatchObject({
      title: titleOf(metadata),
      description: metadata.description,
      url: path,
      siteName: SITE_NAME,
      type: 'website',
      images: [OG_IMAGE],
    })
  })
})

describe('site metadata', () => {
  test('every page has a unique title and description', () => {
    const all = Object.values(pages)
    expect(new Set(all.map(titleOf)).size).toBe(all.length)
    expect(new Set(all.map((m) => m.description)).size).toBe(all.length)
  })

  test('layout sets metadataBase so relative URLs resolve to the live domain', () => {
    expect(layout.metadataBase?.toString()).toBe('https://integratetherapy.co.uk/')
  })

  test('OG image uses the 1200x630 size social platforms expect', () => {
    expect(OG_IMAGE).toMatchObject({ width: 1200, height: 630 })
  })

  test('buildMetadata appends the site name unless absoluteTitle is set', () => {
    const base = { description: 'd', path: '/x' }
    expect(titleOf(buildMetadata({ ...base, title: 'Page' }))).toBe(`Page | ${SITE_NAME}`)
    expect(titleOf(buildMetadata({ ...base, title: 'Exact', absoluteTitle: true }))).toBe('Exact')
  })
})
