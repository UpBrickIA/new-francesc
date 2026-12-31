import { SectionHeading } from '@/components/section-heading'
import type { SiteContent } from '@/lib/content/types'

export function Testimonials({ content }: { content: SiteContent }) {
  const { testimonials } = content

  // Rendered only when real, verifiable testimonials are provided in the content dictionary.
  if (testimonials.items.length === 0) return null

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="border-t border-border/70"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          id="testimonials-title"
          eyebrow={testimonials.eyebrow}
          title={testimonials.title}
          lead={testimonials.lead}
        />

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {testimonials.items.map((item) => (
            <li key={item.author} className="rounded-2xl border border-border bg-card p-6 sm:p-7">
              <figure>
                <blockquote className="text-[15px] leading-relaxed text-muted">
                  {`“${item.quote}”`}
                </blockquote>
                <figcaption className="mt-5 text-sm font-semibold text-foreground">
                  {item.author}
                  <span className="mt-0.5 block text-xs font-normal text-muted">{item.role}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
