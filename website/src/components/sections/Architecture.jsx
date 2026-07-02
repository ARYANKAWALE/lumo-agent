import { AGENT_LOOP } from '@/lib/data'
import { Reveal } from '@/components/ui/Reveal'
import { ArrowRight, RotateCcw } from 'lucide-react'

const phaseAccent = {
  prompt:  'text-phosphor-300 border-phosphor-300/30 bg-phosphor-300/[0.06]',
  think:   'text-plasma-300 border-plasma-300/30 bg-plasma-300/[0.06]',
  act:     'text-magenta-400 border-magenta-400/30 bg-magenta-400/[0.06]',
  observe: 'text-warn-400 border-warn-400/30 bg-warn-400/[0.06]',
}

export default function Architecture() {
  return (
    <section id="architecture" className="relative py-24 md:py-32">
      <div className="container-x">
        <div className="mb-14 space-y-4 max-w-3xl">
          <div className="eyebrow">module · loop</div>
          <h2 className="title-display">
            the agent <span className="accent">loop.</span>
          </h2>
          <p className="lede">
            One prompt in. The agent cycles — think, act, observe — until it's done.
          </p>
        </div>

        {/* The loop */}
        <Reveal>
          <div className="relative panel overflow-hidden p-6 md:p-10">
            <div className="bg-grid-layer opacity-40" />

            <div className="relative grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-2">
              {AGENT_LOOP.map((phase, i) => (
                <div key={phase.key} className="relative">
                  <div
                    className={`h-full rounded-lg border p-5 backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1 ${phaseAccent[phase.key]}`}
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <span className="font-mono text-2xs opacity-60 tracking-widest">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="font-mono text-sm font-semibold tracking-widest">
                        {phase.label}
                      </span>
                    </div>
                    <p className="font-mono text-2xs text-ink-dim leading-relaxed">
                      {phase.desc}
                    </p>
                  </div>

                  {/* Arrow between steps (desktop) */}
                  {i < AGENT_LOOP.length - 1 && (
                    <div className="hidden md:flex absolute -right-2.5 top-1/2 -translate-y-1/2 z-10">
                      <ArrowRight size={14} className="text-ink-mute" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Loop-back indicator */}
            <div className="relative mt-6 flex items-center justify-center gap-2 font-mono text-2xs text-phosphor-300/80">
              <RotateCcw size={12} className="animate-spin" style={{ animationDuration: '6s' }} />
              <span>repeats until the goal is met · then <span className="text-ink">end_turn</span></span>
            </div>
          </div>
        </Reveal>

        {/* Compact runtime facts */}
        <div className="grid sm:grid-cols-3 gap-3 mt-6">
          {[
            { k: 'runtime', v: 'Python · Textual TUI' },
            { k: 'dispatch', v: 'up to 64 parallel tools' },
            { k: 'state', v: 'local SQLite · no cloud' },
          ].map((f) => (
            <Reveal key={f.k}>
              <div className="rounded-md border border-white/10 bg-void-100/60 px-4 py-3.5 flex items-center justify-between gap-3">
                <span className="font-mono text-2xs uppercase tracking-widest text-ink-mute shrink-0">{f.k}</span>
                <span className="font-mono text-xs text-ink-dim text-right">{f.v}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
