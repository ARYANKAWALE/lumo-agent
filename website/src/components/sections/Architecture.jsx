import { ARCH_STEPS, PACKAGES } from '@/lib/data'
import { Reveal } from '@/components/ui/Reveal'
import { ArrowRight } from 'lucide-react'

export default function Architecture() {
  return (
    <section id="architecture" className="relative py-24 md:py-32">
      <div className="container-x">
        <div className="mb-14 space-y-4 max-w-3xl">
          <div className="eyebrow">module · architecture</div>
          <h2 className="title-display">
            built for the <span className="accent">terminal.</span>
          </h2>
          <p className="lede">
            Lumo runs as a Python agent in your project folder. No daemon, no cloud,
            no background service — just you and the CLI.
          </p>
        </div>

        {/* Flow row */}
        <div className="relative grid grid-cols-1 md:grid-cols-5 gap-3 md:gap-2 mb-20">
          {ARCH_STEPS.map((step, i) => (
            <Reveal key={step.num} delay={i * 80}>
              <div className="relative h-full rounded-md border border-white/10 bg-void-100/60 p-5 group hover:border-phosphor-300/30 transition-colors">
                <div className="flex items-center gap-2 mb-3">
                  <span className="font-mono text-2xs text-phosphor-300/80 tracking-widest">
                    {step.num}
                  </span>
                  <span className="h-px flex-1 bg-gradient-to-r from-phosphor-300/30 to-transparent" />
                </div>
                <h4 className="font-sans font-semibold text-sm text-ink mb-1.5">
                  {step.title}
                </h4>
                <p className="font-mono text-xs text-ink-dim leading-relaxed">
                  {step.desc}
                </p>
              </div>
              {i < ARCH_STEPS.length - 1 && (
                <div className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                  <ArrowRight size={12} className="text-phosphor-300/40" />
                </div>
              )}
            </Reveal>
          ))}
        </div>

        {/* Package tree */}
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-8 items-start">
          <Reveal>
            <div className="panel overflow-hidden">
              <div className="panel-chrome">
                <div className="dots">
                  <span className="bg-crit-400/70" />
                  <span className="bg-warn-400/70" />
                  <span className="bg-phosphor-400/70" />
                </div>
                <span className="ml-3 text-ink-mute">tree · lumo/</span>
              </div>
              <pre className="px-5 py-5 font-mono text-xs leading-7 text-ink-dim overflow-x-auto">
{`lumo/
├── cli.py              ${tag('entry · routes TUI / REPL')}
├── tui/                ${tag('textual app + pickers')}
│   ├── app.py
│   ├── command_modal.py
│   └── model_modal.py
├── tools/              ${tag('all tool impls + router')}
│   ├── router.py
│   ├── schemas_core.py
│   └── shell.py
├── repl/               ${tag('stream + render')}
├── storage/            ${tag('sqlite sessions, memory')}
├── auth/               ${tag('multi-provider auth')}
├── mcp/                ${tag('MCP server lifecycle')}
└── constants/          ${tag('paths, models, providers')}`}
              </pre>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-2.5">
            {PACKAGES.map((pkg, i) => {
              const Icon = pkg.icon
              return (
                <Reveal key={pkg.path} delay={i * 40}>
                  <div className="rounded-md border border-white/10 bg-void-100/60 p-4 group hover:border-phosphor-300/30 hover:bg-void-100/90 transition-all h-full">
                    <div className="flex items-center gap-2 mb-2.5">
                      <span className="w-7 h-7 rounded-sm bg-phosphor-300/10 border border-phosphor-300/20 text-phosphor-300 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Icon size={12} />
                      </span>
                      <span className="font-mono text-xs text-ink truncate">{pkg.path}</span>
                    </div>
                    <p className="font-mono text-2xs text-ink-mute leading-relaxed">
                      {pkg.desc}
                    </p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

// Helper to render a faint comment tag inside the pre block
function tag(text) {
  return `# ${text}`
}
