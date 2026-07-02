import { useState } from 'react'
import { Copy, Check } from 'lucide-react'
import { cn } from '@/lib/cn'

/**
 * CodeBlock — a copyable command line. Children are the visual content,
 * `copy` is the raw text that gets written to clipboard.
 */
export function CodeBlock({ children, copy, prompt = '$', className }) {
  const [copied, setCopied] = useState(false)

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(copy ?? (typeof children === 'string' ? children : ''))
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      /* ignore */
    }
  }

  return (
    <div className={cn(
      'group relative flex items-center gap-3 rounded-md border border-white/10 bg-void-200/70 px-4 py-3 font-mono text-sm',
      className
    )}>
      {prompt && <span className="text-phosphor-300/70 select-none shrink-0">{prompt}</span>}
      <div className="flex-1 min-w-0 text-ink whitespace-nowrap overflow-x-auto">{children}</div>
      <button
        type="button"
        onClick={onCopy}
        className="shrink-0 flex items-center gap-1.5 px-2 py-1 rounded-sm border border-white/10 bg-void-100/70 text-2xs text-ink-mute hover:text-phosphor-300 hover:border-phosphor-300/40 transition-all opacity-60 group-hover:opacity-100 focus-visible:opacity-100"
        aria-label="copy command"
      >
        {copied ? <Check size={11} className="text-phosphor-300" /> : <Copy size={11} />}
        <span className="hidden sm:inline">{copied ? 'copied' : 'copy'}</span>
      </button>
    </div>
  )
}
