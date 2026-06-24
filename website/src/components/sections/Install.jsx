import { useState } from 'react'
import { TerminalPanel } from '@/components/ui/TerminalPanel'
import { CodeBlock } from '@/components/ui/CodeBlock'
import { Reveal } from '@/components/ui/Reveal'
import { cn } from '@/lib/cn'
import {
  INSTALL_CMD_UNIX, INSTALL_CMD_WIN_CURL,
  INSTALL_STEPS, INSTALL_STEPS_WIN
} from '@/lib/data'

const TABS = [
  { id: 'unix', label: 'Unix-style', prompt: '$' },
  { id: 'win',  label: 'PowerShell', prompt: '>' },
]

export default function Install() {
  const [tab, setTab] = useState('unix')
  const unixMode = tab === 'unix'
  const cmd = unixMode ? INSTALL_CMD_UNIX : INSTALL_CMD_WIN_CURL
  const steps = unixMode ? INSTALL_STEPS : INSTALL_STEPS_WIN
  const prompt = unixMode ? '$' : '>'

  return (
    <section id="install" className="relative py-24 md:py-32">
      <div className="container-x">
        <div className="mb-14 space-y-4 max-w-3xl">
          <div className="eyebrow">module · install</div>
          <h2 className="title-display">
            ship it in <span className="accent">one command.</span>
          </h2>
          <p className="lede">
            Open a terminal. Paste the line. You're running Lumo in under a minute —
            free tier works without any config.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-6">
          {/* Platform toggle */}
          <Reveal>
            <div className="flex gap-1 rounded-md border border-white/10 bg-void-200/70 p-1 w-fit">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={cn(
                    'px-3 py-1.5 text-xs font-medium rounded-sm transition-all',
                    tab === t.id
                      ? 'bg-phosphor-300/20 text-phosphor-300 shadow-sm'
                      : 'text-ink-mute hover:text-ink'
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </Reveal>

          {/* Primary install panel */}
          <Reveal>
            <TerminalPanel
              title={unixMode ? 'install · curl + bash' : 'install · curl.exe + bash'}
              status="recommended"
              glow
              contentClassName="p-5 md:p-6 space-y-4"
            >
              <CodeBlock copy={cmd} prompt={prompt}>
                <span className="text-ink">{unixMode ? 'curl -fsSL ' : 'curl.exe -fsSL '}</span>
                <span className="text-plasma-300">https://raw.githubusercontent.com/ARYANKAWALE/lumo-agent/main/scripts/install</span>
                <span className="text-ink"> | bash</span>
              </CodeBlock>
              <CodeBlock
                copy={unixMode ? 'source ~/.profile\nlumo' : 'refreshenv\nlumo'}
                prompt={prompt}
              >
                <span className="text-ink">{unixMode ? 'source ' : 'refreshenv'}</span>
                {unixMode && <span className="text-warn-400">~/.profile </span>}
                {unixMode && <span className="text-ink-mute">&amp;&amp; </span>}
                <span className="text-phosphor-300 font-semibold"> lumo</span>
              </CodeBlock>
              {!unixMode && (
                <p className="text-2xs text-ink-mute leading-relaxed pt-1 border-t border-white/5">
                  WSL or Git Bash recommended. <code className="text-phosphor-300/80">curl.exe</code> is the real curl binary — the PowerShell alias <code className="text-warn-400/80">curl</code> maps to Invoke-WebRequest and does not accept <code className="text-warn-400/80">-fsSL</code>.
                </p>
              )}
            </TerminalPanel>
          </Reveal>

          {/* Steps */}
          <Reveal delay={120}>
            <div className="grid sm:grid-cols-3 gap-3">
              {steps.map((step) => (
                <div key={step.num} className="rounded-md border border-white/10 bg-void-100/60 p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-mono text-2xs text-phosphor-300/80 tracking-widest">
                      {step.num}
                    </span>
                    <span className="h-px flex-1 bg-gradient-to-r from-phosphor-300/30 to-transparent" />
                  </div>
                  <h4 className="font-sans font-semibold text-sm text-ink mb-1">{step.title}</h4>
                  <p className="font-mono text-2xs text-ink-mute leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Cheatsheet */}
          <Reveal delay={200}>
            <TerminalPanel
              title="cheatsheet · ./lumo --help"
              contentClassName="p-5 md:p-6 space-y-2.5"
            >
              <CodeBlock copy="lumo" prompt={prompt}>
                <span className="text-phosphor-300 font-semibold">lumo</span>
                <span className="text-ink-mute pl-3"># start the TUI (default)</span>
              </CodeBlock>
              <CodeBlock copy="lumo --help" prompt={prompt}>
                <span className="text-phosphor-300 font-semibold">lumo </span>
                <span className="text-warn-400">--help</span>
                <span className="text-ink-mute pl-3"># see all options</span>
              </CodeBlock>
              <CodeBlock copy={'lumo -p "summarize recent git log"'} prompt={prompt}>
                <span className="text-phosphor-300 font-semibold">lumo </span>
                <span className="text-warn-400">-p </span>
                <span className="text-plasma-300">"summarize recent git log"</span>
                <span className="text-ink-mute pl-3"># headless prompt</span>
              </CodeBlock>
              <CodeBlock copy="lumo --legacy" prompt={prompt}>
                <span className="text-phosphor-300 font-semibold">lumo </span>
                <span className="text-warn-400">--legacy</span>
                <span className="text-ink-mute pl-3"># legacy Rich REPL mode</span>
              </CodeBlock>
            </TerminalPanel>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
