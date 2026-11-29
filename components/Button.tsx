'use client'

import { useRipple } from '@/hooks/useRipple'

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>

export default function Button({ children, className, ...props }: ButtonProps) {
  const rippleRef = useRipple<HTMLButtonElement>()

  return (
    <button ref={rippleRef} className={className ? `button ${className}` : 'button'} {...props}>
      {children}
    </button>
  )
}
