import { useEffect, useState } from 'react'
import { Github, Menu, X, Search } from 'lucide-react'
import { Kbd } from '@/components/ui/Kbd'
import { Button } from '@/components/ui/Button'
import { NAV } from '@/lib/data'
import { cn } from '@/lib/cn'

export default function Nav({ onOpenPalette }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#hero')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16)
      let cur = '#hero'
      document.querySelectorAll('section[id]').forEach((s) => {
        if (window.scrollY >= s.offsetTop - 140) cur = `#${s.id}`
      })
      setActive(cur)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (e, href) => {
    e.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }

  return (
    <header
      className={cn(
        'fixed top-0 inset-x-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-void/75 backdrop-blur-xl border-b border-white/5'
          : 'bg-transparent border-b border-transparent'
      )}
    >
      <div className="container-x h-14 flex items-center gap-4">
        {/* Logo / wordmark */}
        <a
          href="#hero"
          onClick={(e) => go(e, '#hero')}
          className="flex items-center gap-2.5 group shrink-0"
          aria-label="lumo home"
        >
          <span className="relative w-7 h-7 rounded-md bg-void-100 border border-phosphor-300/30 flex items-center justify-center overflow-hidden">
            <span className="font-mono text-phosphor-300 text-xs leading-none">~&gt;</span>
            <span className="absolute inset-0 rounded-md ring-1 ring-inset ring-phosphor-300/10" />
            <span className="absolute -inset-1 bg-phosphor-300/[0.15] blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
          </span>
          <span className="font-mono text-sm tracking-tight">
            <span className="text-ink">lumo</span>
            <span className="text-phosphor-300 animate-cursor-blink ml-0.5">_</span>
          </span>
        </a>

        {/* Center: command palette trigger */}
        <button
          onClick={onOpenPalette}
          className="hidden md:flex items-center gap-3 flex-1 max-w-md mx-auto h-9 px-3 rounded-md
            border border-white/10 bg-void-200/60 hover:border-phosphor-300/40 hover:bg-void-200
            transition-all text-2xs text-ink-mute font-mono group"
        >
          <Search size={12} className="text-ink-mute group-hover:text-phosphor-300 transition-colors" />
          <span className="flex-1 text-left">search · jump to · run command</span>
          <span className="flex items-center gap-1">
            <Kbd>⌘</Kbd><Kbd>K</Kbd>
          </span>
        </button>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-0.5 shrink-0">
          {NAV.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => go(e, link.href)}
              className={cn(
                'px-3 py-1.5 rounded-md font-mono text-xs transition-all',
                active === link.href
                  ? 'text-phosphor-300 bg-phosphor-300/10'
                  : 'text-ink-mute hover:text-ink hover:bg-white/[0.03]'
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2 shrink-0">
          <Button
            as="a"
            href="https://github.com/ARYANKAWALE/lumo-agent"
            target="_blank"
            rel="noreferrer noopener"
            variant="ghost"
            size="sm"
          >
            <Github size={12} />
            <span>github</span>
          </Button>
        </div>

        {/* Mobile menu trigger */}
        <button
          className="md:hidden ml-auto w-9 h-9 rounded-md border border-white/10 flex items-center justify-center text-ink-dim hover:text-ink"
          onClick={() => setOpen(!open)}
          aria-label="menu"
        >
          {open ? <X size={16} /> : <Menu size={16} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-white/5 bg-void/95 backdrop-blur-2xl">
          <div className="container-x py-4 flex flex-col gap-1">
            <button
              onClick={() => { onOpenPalette(); setOpen(false) }}
              className="flex items-center gap-3 h-10 px-3 rounded-md border border-white/10 bg-void-200/60 text-2xs text-ink-mute font-mono"
            >
              <Search size={12} />
              <span className="flex-1 text-left">command palette</span>
              <Kbd>⌘</Kbd><Kbd>K</Kbd>
            </button>
            {NAV.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => go(e, link.href)}
                className={cn(
                  'flex items-center justify-between px-3 py-2.5 rounded-md font-mono text-sm',
                  active === link.href
                    ? 'text-phosphor-300 bg-phosphor-300/10'
                    : 'text-ink-dim hover:text-ink hover:bg-white/[0.03]'
                )}
              >
                <span>{link.label}</span>
                <span className="text-2xs text-ink-mute">{link.chord}</span>
              </a>
            ))}
            <Button
              as="a"
              href="https://github.com/ARYANKAWALE/lumo-agent"
              target="_blank"
              rel="noreferrer noopener"
              variant="ghost"
              className="mt-2 justify-center"
            >
              <Github size={14} /> github
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
