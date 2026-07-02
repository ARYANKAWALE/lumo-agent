import { useEffect, useMemo, useState } from 'react'
import { Terminal, Github, ChevronRight, Activity } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Kbd } from '@/components/ui/Kbd'
import { TerminalPanel } from '@/components/ui/TerminalPanel'
import { HERO_BOOT_LINES, HERO_ROTATE } from '@/lib/data'

/* -----------------------------------------------------------------
   BootSequence — animated terminal that prints lines one-by-one
   ----------------------------------------------------------------- */

function lineGlyph(kind) {
  switch (kind) {
    case 'prompt': return { glyph: '❯', cls: 'text-phosphor-300', label: 'you' }
    case 'think':  return { glyph: '◇', cls: 'text-plasma-300', label: 'think' }
    case 'act':    return { glyph: '▸', cls: 'text-magenta-400', label: 'act' }
    case 'ok':     return { glyph: '●', cls: 'text-phosphor-300', label: 'done' }
    default:       return { glyph: '·', cls: 'text-ink-mute', label: '' }
  }
}

function BootSequence() {
  const [shown, setShown] = useState(0)

  useEffect(() => {
    let cancelled = false
    let i = 0
    const tick = () => {
      if (cancelled) return
      if (i < HERO_BOOT_LINES.length) {
        setShown(i + 1)
        i++
        setTimeout(tick, 280 + Math.random() * 140)
      }
    }
    const start = setTimeout(tick, 350)
    return () => { cancelled = true; clearTimeout(start) }
  }, [])

  return (
    <div className="p-5 md:p-6 min-h-[300px]">
      <div className="space-y-2">
        {HERO_BOOT_LINES.slice(0, shown).map((line, i) => {
          const { glyph, cls, label } = lineGlyph(line.kind)
          return (
            <div
              key={i}
              className="flex items-start gap-3 font-mono text-[13px] leading-6 animate-fade-in"
              style={{ animationDelay: '0ms' }}
            >
              <span className={`${cls} shrink-0 w-3 text-center`}>{glyph}</span>
              {line.kind === 'prompt' ? (
                <span className="text-ink">
                  {line.text}{' '}
                  <span className="inline-block w-[8px] h-[14px] bg-phosphor-300 align-middle animate-cursor-blink ml-0.5 rounded-[1px]" />
                </span>
              ) : (
                <span className="flex items-baseline gap-2.5 min-w-0">
                  <span className={`shrink-0 text-2xs uppercase tracking-widest ${cls} opacity-70 w-12`}>{label}</span>
                  <span className="text-ink-dim truncate">
                    {line.text.split('·').map((part, idx, arr) => (
                      <span key={idx}>
                        <span className={idx === 0 ? 'text-ink' : ''}>{part.trim()}</span>
                        {idx < arr.length - 1 && <span className="text-ink-ghost px-1.5">·</span>}
                      </span>
                    ))}
                  </span>
                </span>
              )}
            </div>
          )
        })}
        {shown >= HERO_BOOT_LINES.length && (
          <div className="flex items-center gap-2 pt-2 text-2xs text-ink-mute animate-fade-in">
            <span className="w-1.5 h-1.5 rounded-full bg-phosphor-300 animate-pulse" />
            waiting for next goal…
          </div>
        )}
      </div>
    </div>
  )
}

/* -----------------------------------------------------------------
   RotatingWord — fast typewriter cycle for hero subhead
   ----------------------------------------------------------------- */

function RotatingWord({ words = HERO_ROTATE }) {
  const [w, setW] = useState(0)
  const [c, setC] = useState(0)
  const [del, setDel] = useState(false)

  useEffect(() => {
    const word = words[w]
    let t
    if (!del && c < word.length) {
      t = setTimeout(() => setC(c + 1), 70)
    } else if (!del && c === word.length) {
      t = setTimeout(() => setDel(true), 1400)
    } else if (del && c > 0) {
      t = setTimeout(() => setC(c - 1), 36)
    } else if (del && c === 0) {
      setDel(false)
      setW((w + 1) % words.length)
    }
    return () => clearTimeout(t)
  }, [c, del, w, words])

  return (
    <span className="text-phosphor-300 font-mono">
      {words[w].slice(0, c)}
      <span className="inline-block w-[3px] h-[1em] bg-phosphor-300 align-middle ml-0.5 animate-cursor-blink rounded-[1px]" />
    </span>
  )
}

/* -----------------------------------------------------------------
   ASCII logotype — decorative
   ----------------------------------------------------------------- */

function AsciiLogo() {
  const lines = useMemo(() => ([
    '╭─╮ ╭─╮ ╭───╮ ╭───╮',
    '│ │ │ │ │   │ │   │',
    '╰─╯ ╰─╯ ╰─╯ ╯ ╰───╯',
  ]), [])
  return (
    <pre className="hidden sm:block font-mono text-[10px] sm:text-xs leading-tight text-ink-ghost select-none">
      {lines.join('\n')}
    </pre>
  )
}

export default function Hero({ onOpenPalette }) {
  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="container-x">
        <div className="grid lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-16 items-center">
          {/* LEFT — copy column */}
          <div className="space-y-7 animate-fade-in">
            <div className="flex items-center gap-2 text-2xs font-mono">
              <span className="flex items-center gap-1.5 px-2 py-1 rounded-sm bg-phosphor-300/10 border border-phosphor-300/20 text-phosphor-300">
                <span className="w-1.5 h-1.5 rounded-full bg-phosphor-300 animate-pulse" />
                autonomous agent · v0.2.0
              </span>
            </div>

            <h1 className="title-display">
              give it a goal.
              <br />
              it <span className="accent">gets it done</span>.
            </h1>

            <p className="lede">
              Lumo is an AI agent for your terminal. It reasons, runs tools, and loops
              until the task is complete — <span className="text-ink">any model, fully local</span>.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button as="a" href="#install" variant="primary" size="lg">
                <Terminal size={14} />
                quick start
                <ChevronRight size={14} className="-mr-1 opacity-70" />
              </Button>
              <Button onClick={onOpenPalette} variant="ghost" size="lg">
                <span>open command palette</span>
                <span className="flex items-center gap-1 ml-1"><Kbd>⌘</Kbd><Kbd>K</Kbd></span>
              </Button>
              <Button
                as="a"
                href="https://github.com/ARYANKAWALE/lumo-agent"
                target="_blank"
                rel="noreferrer noopener"
                variant="ghost"
                size="lg"
              >
                <Github size={14} /> github
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 text-2xs font-mono text-ink-mute">
              <span className="flex items-center gap-2">
                <Activity size={11} className="text-phosphor-300" />
                <span>try saying:</span>
              </span>
              <span className="px-2.5 py-1 rounded-sm bg-void-200/60 border border-white/10">
                <span className="text-ink-dim">$ lumo &quot;</span>
                <RotatingWord />
                <span className="text-ink-dim">&quot;</span>
              </span>
            </div>
          </div>

          {/* RIGHT — terminal demo column */}
            <div className="relative animate-boot">
            <div className="absolute -top-6 left-2 text-2xs font-mono text-ink-mute flex items-center gap-2">
              <span className="text-phosphor-300">┌─</span>
              <span>live · agent loop</span>
            </div>

            <TerminalPanel
              title="lumo · ~/project · main"
              status="running"
              glow
              contentClassName="bg-void-100/40"
            >
              <BootSequence />
            </TerminalPanel>

            <div className="absolute -bottom-12 -right-2 hidden md:block">
              <AsciiLogo />
            </div>

            <div className="absolute -bottom-10 left-2 hidden sm:flex items-center gap-2 text-2xs font-mono text-ink-mute">
              <span>press</span>
              <Kbd>esc</Kbd>
              <span>to exit · </span>
              <Kbd>?</Kbd>
              <span>for help</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
