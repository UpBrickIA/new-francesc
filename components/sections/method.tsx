import { SectionHeading } from '@/components/section-heading'
import type { SiteContent } from '@/lib/content/types'

export function Method({ content }: { content: SiteContent }) {
  const { method } = content

  return (
    <section id="method" aria-labelledby="method-title" className="border-t border-border/70">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          id="method-title"
          eyebrow={method.eyebrow}
          title={method.title}
          lead={method.lead}
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <ol className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:col-span-7">
            {method.steps.map((step, index) => (
              <li key={step.title} className="bg-background p-6 sm:p-7">
                <span className="font-display text-sm font-bold tracking-[0.18em] text-bronze">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 font-roboto text-xl font-medium italic tracking-[-0.01em] text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
              </li>
            ))}
          </ol>

          <aside className="rounded-2xl border border-border bg-card p-6 sm:p-8 lg:col-span-5">
            <h3 className="font-roboto text-xl font-medium italic tracking-[-0.01em] text-foreground">
              {method.deliverablesTitle}
            </h3>
            <ul className="mt-5 space-y-3">
              {method.deliverables.map((item) => (
                <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                  <span aria-hidden className="mt-[0.6rem] h-1 w-1 shrink-0 rounded-full bg-bronze" />
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}
