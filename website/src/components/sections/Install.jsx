import { useState } from 'react'
import { Apple, MonitorSmartphone } from 'lucide-react'
import { TerminalPanel } from '@/components/ui/TerminalPanel'
import { CodeBlock } from '@/components/ui/CodeBlock'
import { Reveal } from '@/components/ui/Reveal'
import { cn } from '@/lib/cn'
import {
  INSTALL_CMD_UNIX, INSTALL_CMD_WIN,
  INSTALL_STEPS, INSTALL_STEPS_WIN,
} from '@/lib/data'

const TABS = [
  { id: 'unix', label: 'macOS / Linux', icon: Apple },
  { id: 'win',  label: 'Windows', icon: MonitorSmartphone },
]

export default function Install() {
  const [tab, setTab] = useState('unix')
  const unixMode = tab === 'unix'
  const steps = unixMode ? INSTALL_STEPS : INSTALL_STEPS_WIN
  const prompt = unixMode ? '$' : '>'

  return (
    <section id="install" className="relative py-24 md:py-32">
      <div className="container-x">
        <div className="mb-14 space-y-4 max-w-3xl">
          <div className="eyebrow">module · install</div>
          <h2 className="title-display">
            one line. <span className="accent">any terminal.</span>
          </h2>
          <p className="lede">
            Paste it into your terminal — running in under a minute, no config required.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-6">
          {/* Platform toggle */}
          <Reveal>
            <div className="flex gap-1 rounded-md border border-white/10 bg-void-200/70 p-1 w-fit">
              {TABS.map((t) => {
                const Icon = t.icon
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id)}
                    className={cn(
                      'flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium rounded-sm transition-all',
                      tab === t.id
                        ? 'bg-phosphor-300/20 text-phosphor-300 shadow-sm'
                        : 'text-ink-mute hover:text-ink'
                    )}
                  >
                    <Icon size={13} />
                    {t.label}
                  </button>
                )
              })}
            </div>
          </Reveal>

          {/* Primary install panel */}
          <Reveal>
            <TerminalPanel
              title={unixMode ? 'install · curl + bash' : 'install · powershell'}
              status="recommended"
              glow
              contentClassName="p-5 md:p-6 space-y-4"
            >
              {unixMode ? (
                <CodeBlock copy={INSTALL_CMD_UNIX} prompt="$">
                  <span className="text-ink">curl -fsSL </span>
                  <span className="text-plasma-300">https://raw.githubusercontent.com/ARYANKAWALE/lumo-agent/main/scripts/install</span>
                  <span className="text-ink"> | bash</span>
                </CodeBlock>
              ) : (
                <CodeBlock copy={INSTALL_CMD_WIN} prompt=">">
                  <span className="text-ink">irm </span>
                  <span className="text-plasma-300">https://raw.githubusercontent.com/ARYANKAWALE/lumo-agent/main/scripts/install.ps1</span>
                  <span className="text-ink"> | iex</span>
                </CodeBlock>
              )}

              <CodeBlock
                copy={unixMode ? 'source ~/.zshrc && lumo' : 'lumo'}
                prompt={prompt}
              >
                {unixMode ? (
                  <>
                    <span className="text-ink">source </span>
                    <span className="text-warn-400">~/.zshrc </span>
                    <span className="text-ink-mute">&amp;&amp; </span>
                    <span className="text-phosphor-300 font-semibold">lumo</span>
                  </>
                ) : (
                  <>
                    <span className="text-phosphor-300 font-semibold">lumo</span>
                    <span className="text-ink-mute pl-3"># open a new terminal first</span>
                  </>
                )}
              </CodeBlock>

              <p className="text-2xs text-ink-mute leading-relaxed pt-1 border-t border-white/5">
                Requires <code className="text-phosphor-300/80">Python 3.10+</code> and{' '}
                <code className="text-phosphor-300/80">git</code>.
                {unixMode
                  ? ' Installs a venv and registers the lumo command on your PATH.'
                  : ' No admin rights needed — everything installs under your user profile.'}
              </p>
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
        </div>
      </div>
    </section>
  )
}
