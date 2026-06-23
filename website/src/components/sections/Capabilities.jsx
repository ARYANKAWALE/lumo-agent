import { CAPABILITIES } from '@/lib/data'
import { Reveal } from '@/components/ui/Reveal'
import { cn } from '@/lib/cn'

const tagColors = {
  core:  'tag',
  ui:    'tag-plasma',
  os:    'tag-magenta',
  net:   'tag-plasma',
  ops:   'tag-warn',
  state: 'tag',
  ext:   'tag-magenta',
  vcs:   'tag-warn',
  auth:  'tag',
}

export default function Capabilities() {
  return (
    <section id="capabilities" className="relative py-24 md:py-32">
      <div className="container-x relative">
        <div className="mb-14 space-y-4 max-w-3xl">
          <div className="eyebrow">module · capabilities</div>
          <h2 className="title-display">
            53+ tools. <span className="accent">one prompt.</span>
          </h2>
          <p className="lede">
            Every capability is a callable tool. Streaming, parallel dispatch, persistent
            memory, multi-provider auth — all wired into a single Textual TUI.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {CAPABILITIES.map((cap, i) => {
            const tagCls = tagColors[cap.tag] ?? 'tag'
            const Icon = cap.icon
            return (
              <Reveal key={cap.title} delay={i * 30}>
                <div
                  className={cn(
                    'group relative h-full rounded-md border border-white/10 bg-void-100/60 backdrop-blur-sm p-5',
                    'transition-all duration-300 hover:border-phosphor-300/30 hover:bg-void-100/90',
                    'before:absolute before:inset-0 before:rounded-md before:opacity-0 before:pointer-events-none before:transition-opacity',
                    'hover:before:opacity-100 before:[background:radial-gradient(400px_circle_at_var(--mx,50%)_var(--my,50%),rgba(94,255,159,0.06),transparent_50%)]'
                  )}
                  onMouseMove={(e) => {
                    const r = e.currentTarget.getBoundingClientRect()
                    e.currentTarget.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`)
                    e.currentTarget.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`)
                  }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <span className="flex items-center justify-center w-9 h-9 rounded-md bg-phosphor-300/10 border border-phosphor-300/20 text-phosphor-300 group-hover:scale-110 group-hover:border-phosphor-300/40 transition-all">
                      <Icon size={14} />
                    </span>
                    <span className={tagCls}>{cap.tag}</span>
                  </div>
                  <h3 className="font-sans font-semibold text-base text-ink mb-1.5 tracking-tight">
                    {cap.title}
                  </h3>
                  <p className="font-mono text-xs text-ink-dim leading-relaxed">
                    {cap.desc}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
