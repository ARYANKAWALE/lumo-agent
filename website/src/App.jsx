import { useEffect, useMemo, useState } from 'react'
import {
  Home, Sparkles, Workflow, Boxes, Download, HelpCircle,
  Github, Terminal, Copy, Search, Palette,
} from 'lucide-react'

import Background from '@/components/ui/Background'
import { CommandPalette } from '@/components/ui/CommandPalette'

import Nav from '@/components/sections/Nav'
import Hero from '@/components/sections/Hero'
import Stats from '@/components/sections/Stats'
import Capabilities from '@/components/sections/Capabilities'
import Architecture from '@/components/sections/Architecture'
import Providers from '@/components/sections/Providers'
import Install from '@/components/sections/Install'
import FAQ from '@/components/sections/FAQ'
import Footer from '@/components/sections/Footer'

import { INSTALL_CMD } from '@/lib/data'

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false)

  // Smooth-scroll helper
  const jumpTo = (id) => () =>
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

  // Vim-style 'g x' chord shortcuts
  useEffect(() => {
    let pendingG = false
    let gTimeout = null
    const onKey = (e) => {
      // ignore when typing in an input
      const t = e.target
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return
      if (e.metaKey || e.ctrlKey || e.altKey) return

      if (pendingG) {
        const mapping = {
          h: '#hero',
          c: '#capabilities',
          a: '#architecture',
          p: '#providers',
          i: '#install',
          f: '#faq',
        }
        const target = mapping[e.key.toLowerCase()]
        if (target) {
          e.preventDefault()
          document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' })
        }
        pendingG = false
        clearTimeout(gTimeout)
        return
      }
      if (e.key === 'g') {
        pendingG = true
        gTimeout = setTimeout(() => { pendingG = false }, 800)
      } else if (e.key === '?') {
        e.preventDefault()
        setPaletteOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const paletteItems = useMemo(() => ([
    { id: 'home', group: 'navigate', label: 'go to · home', icon: Home, hint: 'g h', action: jumpTo('#hero') },
    { id: 'caps', group: 'navigate', label: 'go to · capabilities', icon: Sparkles, hint: 'g c', action: jumpTo('#capabilities') },
    { id: 'arch', group: 'navigate', label: 'go to · architecture', icon: Workflow, hint: 'g a', action: jumpTo('#architecture') },
    { id: 'prov', group: 'navigate', label: 'go to · providers', icon: Boxes, hint: 'g p', action: jumpTo('#providers') },
    { id: 'inst', group: 'navigate', label: 'go to · install', icon: Download, hint: 'g i', action: jumpTo('#install') },
    { id: 'faq',  group: 'navigate', label: 'go to · faq', icon: HelpCircle, hint: 'g f', action: jumpTo('#faq') },

    { id: 'copy-install', group: 'actions', label: 'copy install command', icon: Copy, hint: '⏎', action: async () => {
        try { await navigator.clipboard.writeText(INSTALL_CMD) } catch { /* noop */ }
      },
    },
    { id: 'search', group: 'actions', label: 'search docs · github readme', icon: Search, action: () =>
        window.open('https://github.com/ARYANKAWALE/lumo-agent#readme', '_blank', 'noopener')
    },
    { id: 'theme', group: 'actions', label: 'about the design system', icon: Palette, action: jumpTo('#capabilities') },

    { id: 'gh-repo', group: 'links', label: 'github · repository', icon: Github, action: () =>
        window.open('https://github.com/ARYANKAWALE/lumo-agent', '_blank', 'noopener')
    },
    { id: 'gh-issues', group: 'links', label: 'github · issues', icon: Github, action: () =>
        window.open('https://github.com/ARYANKAWALE/lumo-agent/issues', '_blank', 'noopener')
    },
    { id: 'gh-stars', group: 'links', label: 'github · star the repo', icon: Github, action: () =>
        window.open('https://github.com/ARYANKAWALE/lumo-agent/stargazers', '_blank', 'noopener')
    },

    { id: 'terminal', group: 'tools', label: 'open install panel', icon: Terminal, action: jumpTo('#install') },
  ]), [])

  return (
    <div className="relative min-h-screen bg-void text-ink overflow-hidden">
      <Background />

      <Nav onOpenPalette={() => setPaletteOpen(true)} />

      <main className="relative">
        <Hero onOpenPalette={() => setPaletteOpen(true)} />
        <Stats />
        <Capabilities />
        <Architecture />
        <Providers />
        <Install />
        <FAQ />
      </main>

      <Footer />

      <CommandPalette
        open={paletteOpen}
        onOpenChange={setPaletteOpen}
        items={paletteItems}
      />

      {/* Floating ⌘K hint (mobile-only) */}
      <button
        onClick={() => setPaletteOpen(true)}
        className="fixed bottom-5 right-5 z-40 md:hidden flex items-center gap-2 px-3.5 py-2.5 rounded-md
          bg-void-100/90 border border-phosphor-300/30 backdrop-blur-md text-phosphor-300 font-mono text-2xs shadow-phosphor"
        aria-label="open command palette"
      >
        <Search size={12} /> ⌘ K
      </button>
    </div>
  )
}
