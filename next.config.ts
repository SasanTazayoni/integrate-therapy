import type { NextConfig } from 'next'

const isDev = process.env.NODE_ENV !== 'production'

/**
 * While true, the CSP is sent as Content-Security-Policy-Report-Only: browsers log what it
 * would block in the console but block nothing. Once every page shows no CSP warnings in the
 * browser console, set this to false to enforce it.
 */
export const CSP_REPORT_ONLY = true

// Allowlist based on what the built pages actually load:
// - scripts, styles, images and fonts are all served from this site (fonts via next/font);
//   Next.js inlines its page data in <script> tags and React sets inline style attributes,
//   hence 'unsafe-inline' for scripts and styles
// - the only embedded frame is Google Maps on the Contact page
// - the only form target is Formspree (the contact form)
export const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${isDev ? ' ws:' : ''}`,
  'frame-src https://www.google.com',
  "form-action 'self' https://formspree.io",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
].join('; ')

export const SECURITY_HEADERS = [
  {
    key: CSP_REPORT_ONLY ? 'Content-Security-Policy-Report-Only' : 'Content-Security-Policy',
    value: CONTENT_SECURITY_POLICY,
  },
  // Enforced even while the CSP is report-only (browsers ignore frame-ancestors in
  // report-only mode): stops other sites from framing these pages, e.g. for clickjacking.
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
]

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: '/:path*', headers: SECURITY_HEADERS }]
  },
}

export default nextConfig
