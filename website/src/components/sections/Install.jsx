import { TerminalPanel } from '@/components/ui/TerminalPanel'
import { CodeBlock } from '@/components/ui/CodeBlock'
import { Reveal } from '@/components/ui/Reveal'
import { INSTALL_CMD, INSTALL_STEPS } from '@/lib/data'

export default function Install() {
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
          {/* Primary install panel */}
          <Reveal>
            <TerminalPanel
              title="install · curl + bash"
              status="recommended"
              glow
              contentClassName="p-5 md:p-6 space-y-4"
            >
              <CodeBlock copy={INSTALL_CMD} prompt="$">
                <span className="text-ink">curl -fsSL </span>
                <span className="text-plasma-300">https://raw.githubusercontent.com/ARYANKAWALE/lumo-agent/main/scripts/install</span>
                <span className="text-ink"> | bash</span>
              </CodeBlock>
              <CodeBlock copy={'source ~/.zshrc\nlumo'} prompt="$">
                <span className="text-ink">source </span>
                <span className="text-warn-400">~/.zshrc </span>
                <span className="text-ink-mute">&amp;&amp; </span>
                <span className="text-phosphor-300 font-semibold">lumo</span>
              </CodeBlock>
            </TerminalPanel>
          </Reveal>

          {/* Steps */}
          <Reveal delay={120}>
            <div className="grid sm:grid-cols-3 gap-3">
              {INSTALL_STEPS.map((step) => (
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
              <CodeBlock copy="lumo" prompt="$">
                <span className="text-phosphor-300 font-semibold">lumo</span>
                <span className="text-ink-mute pl-3"># start the TUI (default)</span>
              </CodeBlock>
              <CodeBlock copy="lumo --help" prompt="$">
                <span className="text-phosphor-300 font-semibold">lumo </span>
                <span className="text-warn-400">--help</span>
                <span className="text-ink-mute pl-3"># see all options</span>
              </CodeBlock>
              <CodeBlock copy={'lumo -p "summarize recent git log"'} prompt="$">
                <span className="text-phosphor-300 font-semibold">lumo </span>
                <span className="text-warn-400">-p </span>
                <span className="text-plasma-300">"summarize recent git log"</span>
                <span className="text-ink-mute pl-3"># headless prompt</span>
              </CodeBlock>
              <CodeBlock copy="lumo --legacy" prompt="$">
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
