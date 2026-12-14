import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'

export type RevealDirection = 'up' | 'left' | 'right' | 'scale'

type RevealOptions = {
  direction?: RevealDirection
  delay?: number
}

/**
 * Reveals an element once it scrolls into view.
 * Uses IntersectionObserver, unobserves after the first hit, and respects
 * prefers-reduced-motion. No animation library needed.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>({
  direction = 'up',
  delay = 0,
}: RevealOptions = {}) {
  const ref = useRef<T>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return {
    ref,
    visible,
    className: `reveal reveal--${direction}${visible ? ' is-visible' : ''}`,
    style: { '--reveal-delay': `${delay}ms` } as CSSProperties,
  }
}
