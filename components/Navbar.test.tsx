import { describe, test, expect, vi, beforeEach } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Navbar from './Navbar'
import { NAV_LINKS } from '@/data/navLinks'

let mockPathname = '/'

vi.mock('next/navigation', () => ({
  usePathname: () => mockPathname,
}))

beforeEach(() => {
  mockPathname = '/'
})

const nav = () => screen.getByRole('navigation', { name: 'Main' })
const toggle = () => screen.getByRole('button', { name: /menu/i })
// The mobile menu is the list the menu button controls; the desktop menu is the nav's other list.
function mobileList(): HTMLElement {
  const list = document.getElementById(toggle().getAttribute('aria-controls') ?? '')
  if (!list) throw new Error('mobile menu not found')
  return list
}
function desktopList(): HTMLElement {
  const list = within(nav())
    .getAllByRole('list')
    .find((candidate) => candidate !== mobileList())
  if (!list) throw new Error('desktop menu not found')
  return list
}

describe('Navbar Component', () => {
  test('is a navigation landmark named "Main"', () => {
    render(<Navbar />)
    expect(nav()).toBeInTheDocument()
  })

  test('links the logo and site name to the home page', () => {
    render(<Navbar />)
    expect(within(nav()).getByRole('link', { name: 'Integrate Therapy' })).toHaveAttribute(
      'href',
      '/',
    )
  })

  test('contains no headings, so each page starts with its own h1', () => {
    render(<Navbar />)
    expect(within(nav()).queryAllByRole('heading')).toHaveLength(0)
  })

  test('renders every nav link in both menus, named by its visible text', () => {
    render(<Navbar />)

    for (const list of [desktopList(), mobileList()]) {
      const links = within(list).getAllByRole('link')
      expect(links.map((link) => link.textContent)).toEqual(NAV_LINKS.map((l) => l.label))
      expect(links.map((link) => link.getAttribute('href'))).toEqual(NAV_LINKS.map((l) => l.href))
    }
  })

  test('marks only the current page with aria-current in both menus', () => {
    mockPathname = '/about'
    render(<Navbar />)

    for (const list of [desktopList(), mobileList()]) {
      const current = within(list).getByRole('link', { current: 'page' })
      expect(current).toHaveTextContent('About')
      expect(current).toHaveClass('active')
      expect(within(list).getAllByRole('link', { current: false })).toHaveLength(
        NAV_LINKS.length - 1,
      )
    }
    expect(within(desktopList()).getByRole('link', { current: 'page' })).toHaveClass('nav__link')
  })

  test('toggles the mobile menu when the menu button is clicked', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    expect(nav().className).not.toContain('collapsible--expanded')
    expect(toggle()).toHaveAttribute('aria-expanded', 'false')
    expect(toggle()).toHaveAttribute('aria-controls', 'mobile-menu')

    await user.click(toggle())
    expect(nav().className).toContain('collapsible--expanded')
    expect(toggle()).toHaveAttribute('aria-expanded', 'true')
    expect(toggle()).toHaveAccessibleName('Close main menu')

    await user.click(toggle())
    expect(nav().className).not.toContain('collapsible--expanded')
    expect(toggle()).toHaveAccessibleName('Open main menu')
  })

  test('opens the mobile menu with the Enter key', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    toggle().focus()
    await user.keyboard('{Enter}')
    expect(nav().className).toContain('collapsible--expanded')
  })

  test('Escape closes the mobile menu and returns focus to the menu button', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    await user.click(toggle())
    await user.tab() // move focus into the page so we can check it comes back
    await user.keyboard('{Escape}')

    expect(nav().className).not.toContain('collapsible--expanded')
    expect(toggle()).toHaveAttribute('aria-expanded', 'false')
    expect(toggle()).toHaveFocus()
  })

  test('closes the mobile menu when a link is clicked', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    await user.click(toggle())
    await user.click(screen.getByTestId('mobile-link-home'))
    expect(nav().className).not.toContain('collapsible--expanded')
  })
})
