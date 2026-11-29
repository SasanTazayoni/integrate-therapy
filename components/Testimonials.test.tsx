import { describe, test, expect, vi, afterEach } from 'vitest'
import { render, screen, fireEvent, act } from '@testing-library/react'
import Testimonials, { ROTATION_INTERVAL_MS } from './Testimonials'

const sampleTestimonials = [
  'I would highly recommend Simon!',
  'A very professional and supportive therapist.',
  'The sessions have really helped me grow.',
] as const

const activeNumber = () =>
  sampleTestimonials.findIndex((_, i) =>
    screen.getByTestId(`testimonial-${i + 1}`).classList.contains('active'),
  ) + 1

// The screen-reader announcement area: the element in the testimonials region marked aria-live.
function liveRegion() {
  const region = screen.getByRole('region', { name: 'Client testimonials' })
  const live = region.querySelector('[aria-live="polite"]')
  if (!live) throw new Error('aria-live region not found')
  return live
}

const advance = (ms: number) =>
  act(() => {
    vi.advanceTimersByTime(ms)
  })

describe('Testimonials Component', () => {
  // Restore timers/spies even when an assertion fails, so they can't leak into later tests.
  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  test('renders all testimonials with first one active', () => {
    render(<Testimonials testimonials={sampleTestimonials} />)

    sampleTestimonials.forEach((_, index) => {
      const testimonial = screen.getByTestId(`testimonial-${index + 1}`)

      expect(testimonial).toBeInTheDocument()

      if (index === 0) {
        expect(testimonial).toHaveClass('active')
      } else {
        expect(testimonial).not.toHaveClass('active')
      }
    })
  })

  test('clicking next button shows next testimonial', () => {
    render(<Testimonials testimonials={sampleTestimonials} />)

    const nextButton = screen.getByRole('button', {
      name: /show next testimonial/i,
    })

    fireEvent.click(nextButton)

    const firstTestimonial = screen.getByTestId('testimonial-1')
    const secondTestimonial = screen.getByTestId('testimonial-2')

    expect(firstTestimonial).not.toHaveClass('active')
    expect(secondTestimonial).toHaveClass('active')
  })

  test('automatically advances testimonial after interval', () => {
    vi.useFakeTimers()

    render(<Testimonials testimonials={sampleTestimonials} />)

    const firstTestimonial = screen.getByTestId('testimonial-1')
    const secondTestimonial = screen.getByTestId('testimonial-2')

    expect(firstTestimonial).toHaveClass('active')
    expect(secondTestimonial).not.toHaveClass('active')

    advance(ROTATION_INTERVAL_MS)

    expect(firstTestimonial).not.toHaveClass('active')
    expect(secondTestimonial).toHaveClass('active')
  })

  test('clicking previous on first testimonial wraps to last testimonial', () => {
    render(<Testimonials testimonials={sampleTestimonials} />)

    const prevButton = screen.getByRole('button', {
      name: /show previous testimonial/i,
    })

    const firstTestimonial = screen.getByTestId('testimonial-1')
    const lastTestimonial = screen.getByTestId('testimonial-3')

    fireEvent.click(prevButton)

    expect(lastTestimonial).toHaveClass('active')
    expect(firstTestimonial).not.toHaveClass('active')
  })

  test('clicking previous button shows the previous testimonial normally', () => {
    render(<Testimonials testimonials={sampleTestimonials} />)

    const nextButton = screen.getByRole('button', {
      name: /show next testimonial/i,
    })

    const prevButton = screen.getByRole('button', {
      name: /show previous testimonial/i,
    })

    fireEvent.click(nextButton)

    const firstTestimonial = screen.getByTestId('testimonial-1')
    const secondTestimonial = screen.getByTestId('testimonial-2')

    expect(secondTestimonial).toHaveClass('active')
    expect(firstTestimonial).not.toHaveClass('active')

    fireEvent.click(prevButton)

    expect(firstTestimonial).toHaveClass('active')
    expect(secondTestimonial).not.toHaveClass('active')
  })

  test('clicking bullet changes testimonial', () => {
    render(<Testimonials testimonials={sampleTestimonials} />)

    const bullet2 = screen.getByLabelText('Go to testimonial 2')

    fireEvent.click(bullet2)

    expect(screen.getByTestId('testimonial-2')).toHaveClass('active')
  })

  test('keeps rotating and wraps from the last testimonial back to the first', () => {
    vi.useFakeTimers()
    render(<Testimonials testimonials={sampleTestimonials} />)

    advance(ROTATION_INTERVAL_MS)
    expect(activeNumber()).toBe(2)
    advance(ROTATION_INTERVAL_MS)
    expect(activeNumber()).toBe(3)
    advance(ROTATION_INTERVAL_MS)
    expect(activeNumber()).toBe(1)
  })

  test('manual navigation gives the chosen testimonial the full interval', () => {
    vi.useFakeTimers()
    render(<Testimonials testimonials={sampleTestimonials} />)

    advance(ROTATION_INTERVAL_MS - 1000)
    fireEvent.click(screen.getByRole('button', { name: /show next testimonial/i }))
    expect(activeNumber()).toBe(2)

    // The old timer would have fired 1s after the click; the new one waits a full interval.
    advance(ROTATION_INTERVAL_MS - 1)
    expect(activeNumber()).toBe(2)
    advance(1)
    expect(activeNumber()).toBe(3)
  })

  test("clicking the current testimonial's bullet also restarts the timer", () => {
    vi.useFakeTimers()
    render(<Testimonials testimonials={sampleTestimonials} />)

    advance(ROTATION_INTERVAL_MS - 1000)
    fireEvent.click(screen.getByLabelText('Go to testimonial 1'))

    advance(ROTATION_INTERVAL_MS - 1)
    expect(activeNumber()).toBe(1)
    advance(1)
    expect(activeNumber()).toBe(2)
  })

  test('does not rotate a single testimonial', () => {
    vi.useFakeTimers()
    render(<Testimonials testimonials={['Only one']} />)

    advance(ROTATION_INTERVAL_MS * 3)
    fireEvent.click(screen.getByRole('button', { name: /show next testimonial/i }))
    expect(screen.getByTestId('testimonial-1')).toHaveClass('active')
  })

  test('handles an empty testimonials array without errors', () => {
    vi.useFakeTimers()
    render(<Testimonials testimonials={[]} />)
    expect(screen.getByRole('heading', { name: /testimonials/i })).toBeInTheDocument()
    expect(screen.queryByTestId('testimonial-1')).not.toBeInTheDocument()

    // Previously the index became NaN here; now there is no timer and navigation is a no-op.
    expect(vi.getTimerCount()).toBe(0)
    fireEvent.click(screen.getByRole('button', { name: /show next testimonial/i }))
    fireEvent.click(screen.getByRole('button', { name: /show previous testimonial/i }))
    advance(ROTATION_INTERVAL_MS)
    expect(liveRegion()).toBeEmptyDOMElement()
  })

  test('clears its timer on unmount', () => {
    vi.useFakeTimers()
    const { unmount } = render(<Testimonials testimonials={sampleTestimonials} />)
    expect(vi.getTimerCount()).toBe(1)
    unmount()
    expect(vi.getTimerCount()).toBe(0)
  })

  test('aria-live region contains current testimonial text', () => {
    render(<Testimonials testimonials={sampleTestimonials} />)
    expect(liveRegion()).toHaveTextContent(sampleTestimonials[0])
  })

  test('aria-live region updates on navigation', () => {
    render(<Testimonials testimonials={sampleTestimonials} />)
    fireEvent.click(screen.getByRole('button', { name: /show next testimonial/i }))
    expect(liveRegion()).toHaveTextContent(sampleTestimonials[1])
  })
})
