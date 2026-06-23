import { useEffect, useRef, useState } from 'react'
import { STATS } from '@/lib/data'
import { Reveal } from '@/components/ui/Reveal'
import { cn } from '@/lib/cn'

function CountUp({ value }) {
  const [out, setOut] = useState('0')
  const ref = useRef(null)
  const done = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const num = parseInt(value.replace(/[^\d]/g, ''), 10)
    const suffix = value.replace(/[\d]/g, '')
    if (!num || isNaN(num)) { setOut(value); return }

    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !done.current) {
        done.current = true
        const start = performance.now()
        const dur = 1600
        const step = (now) => {
          const p = Math.min((now - start) / dur, 1)
          const eased = 1 - Math.pow(1 - p, 3)
          setOut(`${Math.floor(eased * num)}${suffix}`)
          if (p < 1) requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
      }
    }, { threshold: 0.3 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [value])

  return <span ref={ref}>{out}</span>
}

const accentMap = {
  phosphor: { text: 'text-phosphor-300', border: 'border-phosphor-300/20', bg: 'bg-phosphor-300/10' },
  plasma:   { text: 'text-plasma-300',   border: 'border-plasma-300/20',   bg: 'bg-plasma-300/10'   },
  magenta:  { text: 'text-magenta-400',  border: 'border-magenta-400/20',  bg: 'bg-magenta-400/10'  },
  warn:     { text: 'text-warn-400',     border: 'border-warn-400/20',     bg: 'bg-warn-400/10'     },
}

export default function Stats() {
  return (
    <section className="relative pb-16 md:pb-24">
      <div className="container-x">
        <Reveal>
          <div className="panel overflow-hidden">
            <div className="panel-chrome">
              <div className="dots">
                <span className="bg-crit-400/70" />
                <span className="bg-warn-400/70" />
                <span className="bg-phosphor-400/70" />
              </div>
              <span className="ml-3 text-ink-mute">lumo://status</span>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-white/5">
              {STATS.map((stat, i) => {
                const a = accentMap[stat.accent] || accentMap.phosphor
                const Icon = stat.icon
                return (
                  <div key={i} className="p-6 md:p-7 flex items-start gap-4 group">
                    <span className={cn('flex items-center justify-center w-10 h-10 rounded-md border shrink-0', a.bg, a.border, a.text)}>
                      <Icon size={16} />
                    </span>
                    <div className="min-w-0">
                      <div className={cn('font-mono text-3xl md:text-4xl font-semibold tracking-tight', a.text)}>
                        <CountUp value={stat.value} />
                      </div>
                      <div className="mt-1 font-mono text-2xs uppercase tracking-widest text-ink-mute">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
