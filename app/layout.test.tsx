import { describe, test, expect, vi } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import RootLayout from './layout'

vi.mock('next/navigation', () => ({
  usePathname: () => '/',
}))

// RootLayout renders <html>, which can't be mounted inside a test container, so render it to
// markup and inspect the parsed document. (jest-dom matchers like toHaveAttribute only accept
// elements from the test's own document, hence plain assertions on attributes and text here.)
function renderLayout() {
  const markup = renderToStaticMarkup(
    <RootLayout>
      <main>
        <h1>Page content</h1>
      </main>
    </RootLayout>,
  )
  return new DOMParser().parseFromString(markup, 'text/html')
}

function required<T>(value: T | null | undefined, what: string): T {
  if (value == null) throw new Error(`${what} not found`)
  return value
}

describe('RootLayout', () => {
  test('declares the page language', () => {
    expect(renderLayout().documentElement.getAttribute('lang')).toBe('en')
  })

  test('applies both self-hosted font variables to the page', () => {
    const classes = [...renderLayout().documentElement.classList]
    expect(classes).toEqual(
      expect.arrayContaining(['font-variable-Lora', 'font-variable-Open-Sans']),
    )
  })

  test('starts with a skip link that targets the main content', () => {
    const doc = renderLayout()
    const firstLink = required(doc.body.querySelector('a'), 'first link')

    expect(firstLink.textContent).toBe('Skip to main content')
    expect(firstLink.getAttribute('href')).toBe('#main-content')
    expect(doc.getElementById('main-content')).not.toBeNull()
  })

  test('wraps each page in the navbar, main content area and footer, in that order', () => {
    const doc = renderLayout()
    const nav = required(doc.querySelector('nav[aria-label="Main"]'), 'main nav')
    const content = required(doc.getElementById('main-content'), '#main-content')
    const footer = required(doc.querySelector('footer'), 'footer')

    expect(content.innerHTML).toBe('<main><h1>Page content</h1></main>')
    expect(nav.compareDocumentPosition(content)).toBe(Node.DOCUMENT_POSITION_FOLLOWING)
    expect(content.compareDocumentPosition(footer)).toBe(Node.DOCUMENT_POSITION_FOLLOWING)
  })

  test("adds no headings of its own, so each page's h1 comes first", () => {
    const headings = renderLayout().querySelectorAll('h1, h2, h3, h4, h5, h6')
    expect([...headings].map((h) => h.outerHTML)).toEqual(['<h1>Page content</h1>'])
  })
})
