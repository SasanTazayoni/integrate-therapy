import type { Metadata } from 'next'
import { Lora, Open_Sans } from 'next/font/google'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { SITE_URL } from '@/lib/siteConfig'
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, OG_IMAGE, SITE_NAME } from '@/lib/metadata'
import '@/styles/normalize.css'
import '@/styles/styles.css'

// Fonts are downloaded at build time and served from this site, so visitors' browsers never
// contact Google (faster first render, and no IP addresses sent to a third party).
// Both are variable fonts, so every weight comes from one file per style.
const lora = Lora({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-lora',
})
const openSans = Open_Sans({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-open-sans',
})

// Site-wide defaults. Pages use buildMetadata() from lib/metadata.ts, which sets their full
// title and Open Graph tags; these values only apply to pages without their own (e.g. the 404).
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  openGraph: {
    siteName: SITE_NAME,
    type: 'website',
    locale: 'en_GB',
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
  },
  appleWebApp: {
    // Must be explicitly false: Next defaults it to true when appleWebApp is set, which would
    // make iOS open the site as a standalone app, contradicting display: 'browser' in manifest.ts.
    capable: false,
    title: SITE_NAME,
    statusBarStyle: 'default',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${lora.variable} ${openSans.variable}`}>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        <div id="main-content">{children}</div>
        <Footer />
      </body>
    </html>
  )
}
