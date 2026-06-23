import { cn } from '@/lib/cn'

export function Kbd({ children, className }) {
  return <kbd className={cn('kbd', className)}>{children}</kbd>
}

export function KbdChord({ keys, className }) {
  const parts = typeof keys === 'string' ? keys.split(/\s+/) : keys
  return (
    <span className={cn('inline-flex items-center gap-1', className)}>
      {parts.map((k, i) => (
        <Kbd key={i}>{k}</Kbd>
      ))}
    </span>
  )
}
