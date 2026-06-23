import { Check, Sparkles } from 'lucide-react'
import { PROVIDERS } from '@/lib/data'
import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/cn'

const accentMap = {
  phosphor: { text: 'text-phosphor-300', border: 'border-phosphor-300/40', glow: 'shadow-phosphor', bg: 'bg-phosphor-300', hover: 'hover:bg-phosphor-200', cta: 'bg-phosphor-300 text-void hover:bg-phosphor-200' },
  plasma:   { text: 'text-plasma-300',   border: 'border-plasma-300/40',   glow: 'shadow-plasma',   bg: 'bg-plasma-300',   hover: 'hover:bg-plasma-200',   cta: 'bg-plasma-300 text-void hover:bg-plasma-200' },
  magenta:  { text: 'text-magenta-400',  border: 'border-magenta-400/40',  glow: '',                bg: 'bg-magenta-400',  hover: 'hover:bg-magenta-500',  cta: 'bg-magenta-400 text-void hover:bg-magenta-500' },
}

export default function Providers() {
  return (
    <section id="providers" className="relative py-24 md:py-32">
      <div className="container-x">
        <div className="mb-14 space-y-4 max-w-3xl">
          <div className="eyebrow">module · providers</div>
          <h2 className="title-display">
            choose your <span className="accent">backend.</span>
          </h2>
          <p className="lede">
            Lumo is free and open-source. Pick a provider — or skip setup and use the
            built-in free tier immediately.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 lg:gap-5">
          {PROVIDERS.map((p, i) => {
            const a = accentMap[p.accent] || accentMap.phosphor
            return (
              <Reveal key={p.id} delay={i * 100}>
                <div className={cn(
                  'relative h-full rounded-lg border bg-void-100/70 backdrop-blur-sm overflow-hidden flex flex-col',
                  p.popular ? 'border-phosphor-300/30' : 'border-white/10',
                )}>
                  {p.popular && (
                    <div className="absolute -top-px left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1 rounded-b-md bg-phosphor-300 text-void font-mono text-2xs font-bold uppercase tracking-widest">
                      <Sparkles size={10} /> recommended
                    </div>
                  )}

                  <div className="px-6 pt-7 pb-5 border-b border-white/5">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={cn('w-2 h-2 rounded-full', a.bg)} />
                      <span className="font-mono text-2xs uppercase tracking-widest text-ink-mute">
                        {p.tag}
                      </span>
                    </div>
                    <h3 className={cn('font-mono font-semibold text-lg', a.text)}>
                      {p.name}
                    </h3>
                    <div className="mt-5 flex items-baseline gap-1">
                      <span className="font-sans font-semibold text-4xl tracking-tight text-ink">{p.price}</span>
                      <span className="font-mono text-xs text-ink-mute">{p.period}</span>
                    </div>
                    <p className="mt-3 font-mono text-xs text-ink-dim leading-relaxed">
                      {p.desc}
                    </p>
                  </div>

                  <ul className="flex-1 px-6 py-5 space-y-2.5">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 font-mono text-xs text-ink-dim">
                        <Check size={12} className={cn('mt-0.5 shrink-0', a.text)} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="px-6 pb-6">
                    <Button
                      as="a"
                      href="#install"
                      className={cn(
                        'w-full justify-center',
                        p.popular ? a.cta : ''
                      )}
                      variant={p.popular ? 'primary' : 'ghost'}
                    >
                      <span>{p.cta}</span>
                      <span className="text-2xs opacity-70">→</span>
                    </Button>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>

        <p className="text-center mt-10 font-mono text-2xs text-ink-mute">
          more providers · OpenCode Go · OpenCode Zen · OpenAI Codex · Kimchi
          <span className="text-ink-ghost"> — configure with </span>
          <code className="text-phosphor-300">/provider</code>
        </p>
      </div>
    </section>
  )
}
