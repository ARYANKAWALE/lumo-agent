import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/cn'

/**
 * Reveal — wraps children in a fade-up-blur reveal on intersection.
 * Uses CSS classes from index.css (.reveal / .reveal.visible).
 */
export function Reveal({ children, delay = 0, className, as: As = 'div', ...props }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          obs.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <As
      ref={ref}
      className={cn('reveal', visible && 'visible', className)}
      style={{ transitionDelay: `${delay}ms` }}
      {...props}
    >
      {children}
    </As>
  )
}
