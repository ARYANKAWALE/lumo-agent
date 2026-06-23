import { forwardRef } from 'react'
import { cn } from '@/lib/cn'

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-md font-mono text-sm font-medium transition-all duration-200 select-none cursor-pointer disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap'

const VARIANTS = {
  primary:
    'bg-phosphor-300 text-void border border-phosphor-300 hover:bg-phosphor-200 hover:shadow-phosphor',
  ghost:
    'bg-transparent text-ink-dim border border-white/10 hover:border-phosphor-300/40 hover:text-ink hover:bg-white/[0.02]',
  link:
    'bg-transparent text-phosphor-300 hover:text-phosphor-200 px-0 py-0 border-0',
  plasma:
    'bg-plasma-300 text-void border border-plasma-300 hover:bg-plasma-200 hover:shadow-plasma',
  outline:
    'bg-void-100/60 text-ink border border-white/10 hover:border-phosphor-300/40',
}

const SIZES = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2.5 text-sm',
  lg: 'px-5 py-3 text-sm',
}

export const Button = forwardRef(function Button(
  { as: As = 'button', variant = 'primary', size = 'md', className, children, ...props },
  ref
) {
  return (
    <As
      ref={ref}
      className={cn(BASE, VARIANTS[variant] || VARIANTS.primary, SIZES[size] || SIZES.md, className)}
      {...props}
    >
      {children}
    </As>
  )
})
