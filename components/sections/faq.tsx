import { Plus } from 'lucide-react'
import type { SiteContent } from '@/lib/content/types'
import { revealDelay } from '@/lib/motion'

export function Faq({ content }: { content: SiteContent }) {
  const { faq } = content

  return (
    <section id="faq" aria-labelledby="faq-title" className="border-t border-border/70">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-12 lg:gap-12">
        <div data-reveal className="lg:col-span-4">
          <p className="field-label">{faq.eyebrow}</p>
          <h2
            id="faq-title"
            className="mt-4 font-roboto text-3xl font-medium italic leading-[1.05] tracking-[-0.025em] text-foreground text-balance sm:text-4xl"
          >
            {faq.title}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted text-pretty">{faq.lead}</p>
        </div>

        <div className="border-t border-border lg:col-span-8">
          {faq.items.map((item, index) => (
            <details
              key={item.question}
              data-reveal
              style={revealDelay(index * 70)}
              className="group border-b border-border py-5"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left font-display text-lg font-semibold tracking-[-0.01em] text-foreground [&::-webkit-details-marker]:hidden">
                {item.question}
                <Plus
                  aria-hidden
                  className="h-5 w-5 shrink-0 text-bronze transition-transform duration-200 group-open:rotate-45"
                />
              </summary>
              <p className="mt-3 max-w-2xl pr-8 text-[15px] leading-relaxed text-muted">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
