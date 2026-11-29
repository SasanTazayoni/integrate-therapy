import { useEffect, useRef, type RefObject } from 'react'

/** Matches the 0.6s ripple animation in styles.css. */
export const RIPPLE_DURATION_MS = 600
export const RIPPLE_CLASS = 'button__ripple'

/**
 * Adds the hover ripple used by Button and LinkButton: on mouseenter, a circle grows out
 * from the pointer position and fades (styled by .button__ripple in styles.css).
 *
 * Attach the returned ref to the element that should ripple.
 */
export function useRipple<T extends HTMLElement>(): RefObject<T | null> {
  const ref = useRef<T>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    // Every pending removal is tracked so unmounting clears all of them, not just the latest.
    const timeouts = new Set<ReturnType<typeof setTimeout>>()

    function createRipple(event: MouseEvent) {
      if (!element) return
      const rect = element.getBoundingClientRect()
      const ripple = document.createElement('span')
      ripple.className = RIPPLE_CLASS
      ripple.style.left = `${event.clientX - rect.left}px`
      ripple.style.top = `${event.clientY - rect.top}px`
      element.appendChild(ripple)

      const timeout = setTimeout(() => {
        ripple.remove()
        timeouts.delete(timeout)
      }, RIPPLE_DURATION_MS)
      timeouts.add(timeout)
    }

    element.addEventListener('mouseenter', createRipple)
    return () => {
      element.removeEventListener('mouseenter', createRipple)
      timeouts.forEach(clearTimeout)
    }
  }, [])

  return ref
}
