'use client'

import { useEffect, useId, useState } from 'react'

export const ROTATION_INTERVAL_MS = 15000

type TestimonialsProps = {
  testimonials: readonly string[]
}

export default function Testimonials({ testimonials }: TestimonialsProps) {
  const count = testimonials.length
  const headingId = useId()
  const [currentIndex, setCurrentIndex] = useState(0)
  // Bumped on each click so the timer restarts even when the current testimonial is reselected.
  const [manualNavigations, setManualNavigations] = useState(0)

  useEffect(() => {
    if (count < 2) return
    const timeout = setTimeout(() => {
      setCurrentIndex((index) => (index + 1) % count)
    }, ROTATION_INTERVAL_MS)
    return () => clearTimeout(timeout)
  }, [currentIndex, manualNavigations, count])

  function goTo(index: number) {
    if (count === 0) return
    setCurrentIndex(((index % count) + count) % count)
    setManualNavigations((n) => n + 1)
  }

  const showNextTestimonial = () => goTo(currentIndex + 1)
  const showPreviousTestimonial = () => goTo(currentIndex - 1)

  return (
    <section className="block block--grey" aria-labelledby={headingId}>
      <div className="container testimonials__container">
        <h2 id={headingId} className="block__header">
          Testimonials
        </h2>

        <div aria-live="polite" aria-atomic="true" className="sr-only">
          {testimonials[currentIndex]}
        </div>

        <div className="testimonials__content">
          <svg className="icon icon--black testimonials__icon-left" aria-hidden="true">
            <use href="/integratesprite.svg#left-quote" />
          </svg>

          {testimonials.map((testimonial, index) => (
            <p
              key={index}
              className={`testimonial__text ${index === currentIndex ? 'active' : ''}`}
              data-testid={`testimonial-${index + 1}`}
            >
              {testimonial}
            </p>
          ))}

          <svg className="icon icon--black testimonials__icon-right" aria-hidden="true">
            <use href="/integratesprite.svg#right-quote" />
          </svg>
        </div>

        <div className="grid testimonials__slider">
          <button
            onClick={showPreviousTestimonial}
            className="testimonials__button"
            aria-label="Show previous testimonial"
          >
            <svg className="icon--left" aria-hidden="true">
              <use href="/integratesprite.svg#chevron" />
            </svg>
          </button>

          <div className="testimonials-bullets">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`testimonial-bullet ${index === currentIndex ? 'active' : ''}`}
                onClick={() => goTo(index)}
                aria-label={`Go to testimonial ${index + 1}`}
                aria-current={index === currentIndex ? 'true' : undefined}
              />
            ))}
          </div>

          <button
            onClick={showNextTestimonial}
            className="testimonials__button"
            aria-label="Show next testimonial"
          >
            <svg className="icon--right" aria-hidden="true">
              <use href="/integratesprite.svg#chevron" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
