import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/siteConfig'

type Route = Pick<MetadataRoute.Sitemap[number], 'changeFrequency' | 'priority'> & {
  path: string
}

// No lastModified: a hard-coded date goes stale, and search engines learn to ignore
// lastmod values that don't track real content changes.
const ROUTES: Route[] = [
  { path: '/', changeFrequency: 'monthly', priority: 1.0 },
  { path: '/about', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/services', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/faq', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/contact', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/privacy-policy', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/terms', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/cookie-policy', changeFrequency: 'yearly', priority: 0.3 },
]

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map(({ path, ...rest }) => ({ url: `${SITE_URL}${path}`, ...rest }))
}
