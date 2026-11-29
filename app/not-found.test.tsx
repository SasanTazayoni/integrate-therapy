import { describe, test, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { render, screen } from '@testing-library/react'
import NotFound from './not-found'

const stylesheet = readFileSync(path.resolve('styles/styles.css'), 'utf8')

describe('404 page', () => {
  test('renders a single page heading', () => {
    render(<NotFound />)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/page not found/i)
  })

  test('links back to the home page', () => {
    render(<NotFound />)
    expect(screen.getByRole('link', { name: /go home/i })).toHaveAttribute('href', '/')
  })

  // Guards against the old bug where the page used a class the stylesheet never defined,
  // so the background design silently disappeared.
  test('uses page and card classes that the stylesheet actually styles', () => {
    const { container } = render(<NotFound />)
    const main = container.querySelector('main')
    expect(main).toHaveClass('notfound-page')
    expect(container.querySelector('.card--narrow')).toBeInTheDocument()
    for (const className of ['notfound-page', 'card--narrow']) {
      expect(stylesheet).toMatch(new RegExp(`\\.${className}\\s*\\{`))
    }
  })
})
