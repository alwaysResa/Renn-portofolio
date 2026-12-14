import type { ReactNode } from 'react'
import { useReveal } from '../../hooks/useReveal'
import type { RevealDirection } from '../../hooks/useReveal'

type RevealProps = {
  children: ReactNode
  direction?: RevealDirection
  delay?: number
  className?: string
}

export function Reveal({
  children,
  direction = 'up',
  delay = 0,
  className,
}: RevealProps) {
  const reveal = useReveal<HTMLDivElement>({ direction, delay })

  return (
    <div
      ref={reveal.ref}
      className={[reveal.className, className].filter(Boolean).join(' ')}
      style={reveal.style}
    >
      {children}
    </div>
  )
}
