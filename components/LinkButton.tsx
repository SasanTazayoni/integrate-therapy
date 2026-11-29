'use client'

import Link from 'next/link'
import { useRipple } from '@/hooks/useRipple'

// All of Next's <Link> props plus every normal <a> attribute (className, target, aria-*, …).
// The ref is used internally for the ripple, so callers can't pass their own.
type LinkButtonProps = Omit<React.ComponentProps<typeof Link>, 'ref'>

export default function LinkButton({ className, ...props }: LinkButtonProps) {
  const rippleRef = useRipple<HTMLAnchorElement>()

  return (
    <Link ref={rippleRef} className={className ? `button ${className}` : 'button'} {...props} />
  )
}
