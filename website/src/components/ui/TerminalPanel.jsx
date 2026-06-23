import { cn } from '@/lib/cn'

/**
 * TerminalPanel — chrome panel with macOS-style traffic lights and a title.
 * Used for code blocks, the hero terminal, install commands, etc.
 */
export function TerminalPanel({ title, status, children, className, contentClassName, glow = false }) {
  return (
    <div className={cn('panel overflow-hidden', glow && 'panel-glow', className)}>
      <div className="panel-chrome">
        <div className="dots">
          <span className="bg-crit-400/70" />
          <span className="bg-warn-400/70" />
          <span className="bg-phosphor-400/70" />
        </div>
        {title && (
          <span className="ml-3 flex-1 truncate text-ink-mute">{title}</span>
        )}
        {status && (
          <span className="flex items-center gap-1.5 text-2xs text-phosphor-300/70">
            <span className="w-1.5 h-1.5 rounded-full bg-phosphor-300 animate-pulse" />
            {status}
          </span>
        )}
      </div>
      <div className={cn('font-mono text-sm leading-7', contentClassName)}>
        {children}
      </div>
    </div>
  )
}
