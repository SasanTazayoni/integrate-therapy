import type { Metadata } from 'next'

export const SITE_NAME = 'Integrate Therapy'

export const DEFAULT_TITLE = `${SITE_NAME} | Integrative Psychotherapy in Hammersmith`
export const DEFAULT_DESCRIPTION =
  'Integrative psychotherapy for adults in Hammersmith, West London and online. Sessions tailored to your needs, pace and goals with Simon Burgess (MBACP).'

export const OG_IMAGE = {
  url: '/images/og-image.jpg',
  width: 1200,
  height: 630,
  alt: 'Sunlight shining through the trees of a quiet forest',
}

type PageMetadataOptions = {
  title: string
  description: string
  path: string
  absoluteTitle?: boolean
}

// Next replaces (not merges) the layout's openGraph when a page sets one, so pages need the full set.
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
