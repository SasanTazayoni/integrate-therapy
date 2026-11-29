import { describe, test, expect, vi, afterEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { RIPPLE_CLASS, RIPPLE_DURATION_MS, useRipple } from './useRipple'

function RippleTarget() {
  const ref = useRipple<HTMLDivElement>()
  return (
    <div ref={ref} data-testid="target">
      Hover me
    </div>
  )
}

const ripples = (element: HTMLElement) => element.getElementsByClassName(RIPPLE_CLASS)

function renderTarget() {
  const utils = render(<RippleTarget />)
  const target = screen.getByTestId('target')
  vi.spyOn(target, 'getBoundingClientRect').mockReturnValue(
    DOMRect.fromRect({ x: 100, y: 50, width: 120, height: 50 }),
  )
  return { ...utils, target }
}

afterEach(() => {
  vi.useRealTimers()
  vi.restoreAllMocks()
})

describe('useRipple', () => {
  test('adds a ripple at the pointer position, relative to the element', () => {
    const { target } = renderTarget()

    fireEvent.mouseEnter(target, { clientX: 130, clientY: 70 })

    expect(ripples(target)).toHaveLength(1)
    expect(ripples(target)[0]).toHaveStyle({ left: '30px', top: '20px' })
  })

  test('removes each ripple once its animation has finished', () => {
    vi.useFakeTimers()
    const { target } = renderTarget()

    fireEvent.mouseEnter(target)
    vi.advanceTimersByTime(RIPPLE_DURATION_MS - 1)
    expect(ripples(target)).toHaveLength(1)

    vi.advanceTimersByTime(1)
    expect(ripples(target)).toHaveLength(0)
  })

  test('handles overlapping ripples independently', () => {
    vi.useFakeTimers()
    const { target } = renderTarget()

    fireEvent.mouseEnter(target)
    vi.advanceTimersByTime(300)
    fireEvent.mouseEnter(target)
    expect(ripples(target)).toHaveLength(2)

    vi.advanceTimersByTime(300)
    expect(ripples(target)).toHaveLength(1)
    vi.advanceTimersByTime(300)
    expect(ripples(target)).toHaveLength(0)
  })

  test('clears every pending timer on unmount, not just the latest', () => {
    vi.useFakeTimers()
    const { target, unmount } = renderTarget()

    fireEvent.mouseEnter(target)
    fireEvent.mouseEnter(target)
    fireEvent.mouseEnter(target)
    expect(vi.getTimerCount()).toBe(3)

    unmount()
    expect(vi.getTimerCount()).toBe(0)
  })

  test('stops listening for hovers after unmount', () => {
    const { target, unmount } = renderTarget()
    unmount()

    fireEvent.mouseEnter(target)
    expect(ripples(target)).toHaveLength(0)
  })

  test('does nothing when the ref is never attached to an element', () => {
    vi.useFakeTimers()
    function Unattached() {
      useRipple<HTMLDivElement>()
      return <div data-testid="plain">No ripple</div>
    }
    const { unmount } = render(<Unattached />)
    const plain = screen.getByTestId('plain')

    fireEvent.mouseEnter(plain)
    expect(ripples(plain)).toHaveLength(0)
    expect(vi.getTimerCount()).toBe(0)
    expect(() => unmount()).not.toThrow()
  })
})
