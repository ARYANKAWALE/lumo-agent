import { useEffect, useMemo, useRef, useState } from 'react'
import { Search, ChevronRight, CornerDownLeft, ArrowUpDown, X } from 'lucide-react'
import { Kbd } from './Kbd'
import { cn } from '@/lib/cn'

/**
 * CommandPalette — Linear/Raycast-style ⌘K modal. No framer-motion.
 * Uses mount/unmount delayed by transitionend for clean exit animation.
 * Items: { id, label, hint?, icon?, group?, action }
 */
export function CommandPalette({ open, onOpenChange, items }) {
  const [mounted, setMounted] = useState(open)   // controls DOM presence
  const [visible, setVisible] = useState(false)  // controls CSS classes for transition

  // Mount → next frame → set visible. Unmount after transition ends.
  useEffect(() => {
    if (open) {
      setMounted(true)
      const id = requestAnimationFrame(() => setVisible(true))
      return () => cancelAnimationFrame(id)
    } else {
      setVisible(false)
      const t = setTimeout(() => setMounted(false), 200)
      return () => clearTimeout(t)
    }
  }, [open])

  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef(null)
  const listRef = useRef(null)

  // Reset state on open
  useEffect(() => {
    if (open) {
      setQuery('')
      setActive(0)
      const t = setTimeout(() => inputRef.current?.focus(), 30)
      return () => clearTimeout(t)
    }
  }, [open])

  // Global keybinds
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        onOpenChange(!open)
      } else if (e.key === 'Escape' && open) {
        onOpenChange(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onOpenChange])

  const filtered = useMemo(() => {
    if (!query.trim()) return items
    const q = query.toLowerCase()
    return items.filter(
      (it) =>
        it.label.toLowerCase().includes(q) ||
        (it.hint || '').toLowerCase().includes(q) ||
        (it.group || '').toLowerCase().includes(q)
    )
  }, [items, query])

  const grouped = useMemo(() => {
    const map = new Map()
    for (const it of filtered) {
      const g = it.group || 'commands'
      if (!map.has(g)) map.set(g, [])
      map.get(g).push(it)
    }
    return Array.from(map.entries())
  }, [filtered])

  const flat = filtered

  const runActive = () => {
    const item = flat[active]
    if (!item) return
    item.action?.()
    onOpenChange(false)
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((a) => Math.min(a + 1, flat.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((a) => Math.max(a - 1, 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      runActive()
    }
  }

  if (!mounted) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn(
          'fixed inset-0 z-[60] bg-void/70 backdrop-blur-md transition-opacity duration-200',
          visible ? 'opacity-100' : 'opacity-0'
        )}
        onClick={() => onOpenChange(false)}
        aria-hidden="true"
      />

      {/* Modal */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="command palette"
        className={cn(
          'fixed left-1/2 top-[18%] z-[70] -translate-x-1/2 w-[min(640px,92vw)]',
          'transition-all duration-200 ease-out',
          visible
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 -translate-y-2 scale-[0.98]'
        )}
      >
        <div className="panel border-glow-phosphor overflow-hidden">
          <div className="panel-chrome">
            <div className="dots">
              <span className="bg-crit-400/70" />
              <span className="bg-warn-400/70" />
              <span className="bg-phosphor-400/70" />
            </div>
            <span className="ml-3 flex-1 text-ink-mute">lumo://command</span>
            <button
              onClick={() => onOpenChange(false)}
              className="text-ink-mute hover:text-ink transition-colors"
              aria-label="close"
            >
              <X size={13} />
            </button>
          </div>

          <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/5">
            <Search size={14} className="text-phosphor-300/70 shrink-0" />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => { setQuery(e.target.value); setActive(0) }}
              onKeyDown={onKeyDown}
              placeholder="type a command, search docs, or jump to section…"
              className="flex-1 bg-transparent text-ink placeholder:text-ink-mute outline-none font-mono text-sm"
            />
            <span className="text-2xs text-ink-mute">esc</span>
          </div>

          <div ref={listRef} className="max-h-[60vh] overflow-y-auto py-2">
            {grouped.length === 0 ? (
              <div className="px-4 py-8 text-center text-2xs text-ink-mute">
                <span className="font-mono">no results · </span>
                <span className="text-phosphor-300">try a different query</span>
              </div>
            ) : (
              grouped.map(([group, list]) => (
                <div key={group} className="px-2 py-1.5">
                  <div className="px-3 py-1.5 text-2xs uppercase tracking-widest text-ink-mute font-mono">
                    {group}
                  </div>
                  {list.map((item) => {
                    const isActive = flat.indexOf(item) === active
                    const Icon = item.icon
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseMove={() => setActive(flat.indexOf(item))}
                        onClick={() => { item.action?.(); onOpenChange(false) }}
                        className={cn(
                          'w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-left transition-colors',
                          isActive
                            ? 'bg-phosphor-300/10 text-ink'
                            : 'text-ink-dim hover:text-ink'
                        )}
                      >
                        <span className={cn(
                          'flex items-center justify-center w-6 h-6 rounded-sm shrink-0',
                          isActive
                            ? 'bg-phosphor-300/10 text-phosphor-300'
                            : 'bg-white/[0.04] text-ink-mute'
                        )}>
                          {Icon ? <Icon size={12} /> : <ChevronRight size={12} />}
                        </span>
                        <span className="flex-1 font-mono text-sm truncate">{item.label}</span>
                        {item.hint && (
                          <span className="text-2xs text-ink-mute font-mono">{item.hint}</span>
                        )}
                      </button>
                    )
                  })}
                </div>
              ))
            )}
          </div>

          <div className="flex items-center justify-between gap-4 px-4 py-2.5 border-t border-white/5 text-2xs text-ink-mute font-mono">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5">
                <ArrowUpDown size={10} /> navigate
              </span>
              <span className="flex items-center gap-1.5">
                <CornerDownLeft size={10} /> select
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Kbd>⌘</Kbd><Kbd>K</Kbd> toggle
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
