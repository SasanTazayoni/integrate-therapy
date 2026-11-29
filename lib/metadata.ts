import type { Metadata } from 'next'

export const SITE_NAME = 'Integrate Therapy'

export const DEFAULT_TITLE = `${SITE_NAME} | Integrative Psychotherapy in Hammersmith`
export const DEFAULT_DESCRIPTION =
  'Integrative psychotherapy for adults in Hammersmith, West London and online. Sessions tailored to your needs, pace and goals with Simon Burgess (MBACP).'

// 1200x630 is the size social platforms expect for link previews.
export const OG_IMAGE = {
  url: '/images/og-image.jpg',
  width: 1200,
  height: 630,
  alt: 'Sunlight shining through the trees of a quiet forest',
}

type PageMetadataOptions = {
  /** Page title. " | Integrate Therapy" is appended unless `absoluteTitle` is set. */
  title: string
  description: string
  /** Route path, e.g. '/about'. Resolved against metadataBase in the root layout. */
  path: string
  /** Use `title` exactly as given (the home page already includes the site name). */
  absoluteTitle?: boolean
}

/**
 * Builds a page's complete metadata.
 *
 * Next.js replaces (does not merge) the layout's `openGraph` object when a page sets its own,
 * so every page needs the full set of Open Graph fields, not just the ones that differ.
 */
export function buildMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: PageMetadataOptions): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      type: 'website',
      locale: 'en_GB',
      images: [OG_IMAGE],
    },
  }
}
