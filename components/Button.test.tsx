import { describe, test, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import Button from './Button'
import { RIPPLE_CLASS } from '@/hooks/useRipple'

// The ripple itself is tested in hooks/useRipple.test.tsx; these tests cover what Button adds.
describe('Button component', () => {
  test('renders a button with its children and the base class', () => {
    render(<Button>Click Me</Button>)
    expect(screen.getByRole('button', { name: 'Click Me' })).toHaveClass('button')
  })

  test('adds a passed className alongside the base button class', () => {
    render(<Button className="extra">Click Me</Button>)
    expect(screen.getByRole('button', { name: 'Click Me' })).toHaveClass('button', 'extra')
  })

  test('forwards button attributes and event handlers', () => {
    const handleClick = vi.fn()
    render(
      <Button type="reset" aria-describedby="hint" onClick={handleClick}>
        Click Me
      </Button>,
    )
    const button = screen.getByRole('button', { name: 'Click Me' })

    expect(button).toHaveAttribute('type', 'reset')
    expect(button).toHaveAttribute('aria-describedby', 'hint')
    fireEvent.click(button)
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  test('can be disabled', () => {
    render(<Button disabled>Click Me</Button>)
    expect(screen.getByRole('button', { name: 'Click Me' })).toBeDisabled()
  })

  test('has the hover ripple', () => {
    render(<Button>Click Me</Button>)
    const button = screen.getByRole('button', { name: 'Click Me' })
    fireEvent.mouseEnter(button)
    expect(button.getElementsByClassName(RIPPLE_CLASS)).toHaveLength(1)
  })
})
