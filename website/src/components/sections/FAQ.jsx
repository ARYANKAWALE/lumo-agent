import { useEffect, useRef, useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import { FAQS } from '@/lib/data'
import { Reveal } from '@/components/ui/Reveal'
import { cn } from '@/lib/cn'

/* Pure-CSS accordion item — measures content with a ref and animates max-height. */
function AccordionItem({ faq, index, open, onToggle }) {
  const innerRef = useRef(null)
  const [maxH, setMaxH] = useState(0)

  useEffect(() => {
    const el = innerRef.current
    if (!el) return
    if (open) {
      setMaxH(el.scrollHeight)
    } else {
      setMaxH(0)
    }
  }, [open, faq.a])

  // Also recompute on window resize while open
  useEffect(() => {
    if (!open) return
    const onResize = () => {
      const el = innerRef.current
      if (el) setMaxH(el.scrollHeight)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [open])

  return (
    <div className={cn(
      'border-b border-white/5 last:border-0 transition-colors',
      open && 'bg-phosphor-300/[0.015]'
    )}>
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 py-5 text-left group cursor-pointer"
        aria-expanded={open}
      >
        <span className="flex items-start gap-3 min-w-0">
          <span className="font-mono text-2xs text-phosphor-300/60 mt-1">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className={cn(
            'font-sans font-medium text-base transition-colors',
            open ? 'text-ink' : 'text-ink-dim group-hover:text-ink'
          )}>
            {faq.q}
          </span>
        </span>
        <span className={cn(
          'shrink-0 flex items-center justify-center w-7 h-7 rounded-sm border transition-all',
          open
            ? 'border-phosphor-300/40 bg-phosphor-300/10 text-phosphor-300'
            : 'border-white/10 text-ink-mute group-hover:text-ink group-hover:border-white/20'
        )}>
          {open ? <Minus size={12} /> : <Plus size={12} />}
        </span>
      </button>

      <div
        className="overflow-hidden transition-[max-height,opacity] duration-300 ease-out"
        style={{ maxHeight: `${maxH}px`, opacity: open ? 1 : 0 }}
      >
        <p ref={innerRef} className="pb-5 pl-9 pr-12 font-mono text-sm text-ink-dim leading-relaxed">
          {faq.a}
        </p>
      </div>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="relative py-24 md:py-32">
      <div className="container-x">
        <div className="mb-14 space-y-4 max-w-3xl">
          <div className="eyebrow">module · faq</div>
          <h2 className="title-display">
            answers, <span className="accent">/help</span> style.
          </h2>
          <p className="lede">
            Common questions about Lumo. Anything missing? Open an issue on GitHub.
          </p>
        </div>

        <div className="max-w-3xl">
          {FAQS.map((faq, i) => (
            <Reveal key={faq.q} delay={i * 40}>
              <AccordionItem
                faq={faq}
                index={i}
                open={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
