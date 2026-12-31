import type { ReactNode } from 'react'
import { ActionLink } from '@/components/action-link'
import { SectionHeading } from '@/components/section-heading'
import { TelegramIcon } from '@/components/telegram-icon'
import type { SiteContent } from '@/lib/content/types'
import { revealDelay } from '@/lib/motion'
import { getTelegramLink } from '@/lib/site'

function ServiceDetail({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-2 sm:grid-cols-[10.5rem_1fr] sm:gap-6">
      <dt className="field-label pt-1">{label}</dt>
      <dd className="text-[15px] leading-relaxed text-muted">{children}</dd>
    </div>
  )
}

export function Services({ content }: { content: SiteContent }) {
  const { services } = content
  const telegram = getTelegramLink()
  const ctaHref = telegram?.href ?? '#contact'

  return (
    <section id="services" aria-labelledby="services-title" className="border-t border-border/70">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          id="services-title"
          eyebrow={services.eyebrow}
          title={services.title}
          lead={services.lead}
        />

        <div className="mt-12">
          {services.items.map((service, index) => (
            <div key={service.id} data-reveal style={revealDelay(index * 90)}>
              <article
                aria-labelledby={`service-${service.id}`}
                data-spotlight
                className="grid gap-8 border-t border-border py-12 transition-colors duration-300 hover:border-bronze/45 lg:grid-cols-12 lg:gap-12 lg:py-14"
              >
                <div className="lg:col-span-5">
                  <h3
                    id={`service-${service.id}`}
                    className="font-roboto text-2xl font-medium italic leading-tight tracking-[-0.015em] text-foreground text-balance sm:text-[1.75rem]"
                  >
                    {service.name}
                  </h3>
                  {service.engagements ? (
                    <p className="mt-4 text-sm leading-relaxed text-muted">
                      <span className="font-semibold text-sand">{services.labels.engagements}: </span>
                      {service.engagements}
                    </p>
                  ) : null}
                  <div className="mt-6">
                    <ActionLink
                      href={ctaHref}
                      external={telegram?.external}
                      variant="outline"
                      icon={telegram?.external ? <TelegramIcon className="h-4 w-4" /> : undefined}
                    >
                      {service.cta}
                    </ActionLink>
                  </div>
                </div>

                <dl className="space-y-6 lg:col-span-7">
                  <ServiceDetail label={services.labels.whoFor}>{service.whoFor}</ServiceDetail>
                  <ServiceDetail label={services.labels.problem}>{service.problem}</ServiceDetail>
                  <ServiceDetail label={services.labels.scope}>{service.scope}</ServiceDetail>
                  <ServiceDetail label={services.labels.deliverables}>
                    <ul className="space-y-2">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex gap-3">
                          <span aria-hidden className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-bronze" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </ServiceDetail>
                </dl>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
