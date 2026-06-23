import { Github, Heart } from 'lucide-react'
import { NAV } from '@/lib/data'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative pt-20 pb-10">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-phosphor-300/30 to-transparent" />

      <div className="container-x mt-12">
        <div className="grid md:grid-cols-[1fr_auto_auto] gap-8 items-start">
          {/* Brand block */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-md bg-void-100 border border-phosphor-300/30 flex items-center justify-center">
                <span className="font-mono text-phosphor-300 text-xs leading-none">~&gt;</span>
              </span>
              <span className="font-mono text-sm text-ink">
                lumo<span className="text-phosphor-300">_</span>
              </span>
            </div>
            <p className="font-mono text-2xs text-ink-mute max-w-xs leading-relaxed">
              A terminal-native AI agent. Multi-provider. Streaming. 50+ tools.
              Built for the command line.
            </p>
            <p className="font-mono text-2xs text-ink-mute pt-1 flex items-center gap-1.5">
              built with <Heart size={9} className="text-magenta-400" /> by
              <span className="text-ink-dim">Aryan Kawale</span>
            </p>
          </div>

          {/* Sitemap */}
          <div className="flex flex-col gap-1.5">
            <div className="font-mono text-2xs uppercase tracking-widest text-ink-mute mb-1">
              navigate
            </div>
            {NAV.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="font-mono text-2xs text-ink-dim hover:text-phosphor-300 transition-colors"
              >
                <span className="text-ink-ghost">./</span>{l.label}
              </a>
            ))}
          </div>

          {/* Links */}
          <div className="flex flex-col gap-1.5">
            <div className="font-mono text-2xs uppercase tracking-widest text-ink-mute mb-1">
              external
            </div>
            <a
              href="https://github.com/ARYANKAWALE/lumo-agent"
              target="_blank"
              rel="noreferrer noopener"
              className="font-mono text-2xs text-ink-dim hover:text-phosphor-300 transition-colors inline-flex items-center gap-1.5"
            >
              <Github size={10} /> github
            </a>
            <a
              href="https://github.com/ARYANKAWALE/lumo-agent/issues"
              target="_blank"
              rel="noreferrer noopener"
              className="font-mono text-2xs text-ink-dim hover:text-phosphor-300 transition-colors"
            >
              issues
            </a>
            <a
              href="https://github.com/ARYANKAWALE/lumo-agent/blob/main/LICENSE"
              target="_blank"
              rel="noreferrer noopener"
              className="font-mono text-2xs text-ink-dim hover:text-phosphor-300 transition-colors"
            >
              MIT license
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-2xs text-ink-mute">
          <span>
            <span className="text-phosphor-300">●</span>{' '}
            session · {year} · all systems nominal
          </span>
          <span>
            © {year} lumo agent · open source · MIT
          </span>
        </div>
      </div>
    </footer>
  )
}
