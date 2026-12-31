import { ActionLink } from '@/components/action-link'
import { TelegramIcon } from '@/components/telegram-icon'
import type { SiteContent } from '@/lib/content/types'
import { getTelegramLink } from '@/lib/site'

export function Partners({ content }: { content: SiteContent }) {
  const { partners } = content
  const telegram = getTelegramLink()
  const href = telegram?.href ?? '#contact'

  return (
    <section id="partners" aria-labelledby="partners-title" className="border-t border-border/70">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div
          data-reveal
          data-spotlight
          className="grid items-center gap-8 rounded-3xl border border-border bg-card px-6 py-12 sm:px-12 lg:grid-cols-12 lg:gap-12 lg:px-14"
        >
          <div className="lg:col-span-8">
            <p className="field-label">{partners.eyebrow}</p>
            <h2
              id="partners-title"
              className="mt-4 font-roboto text-3xl font-medium italic leading-[1.05] tracking-[-0.025em] text-foreground text-balance sm:text-4xl"
            >
              {partners.title}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted text-pretty">
              {partners.lead}
            </p>
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <ActionLink
              href={href}
              external={telegram?.external}
              icon={telegram?.external ? <TelegramIcon className="h-4 w-4" /> : undefined}
            >
              {partners.cta}
            </ActionLink>
          </div>
        </div>
      </div>
    </section>
  )
}
