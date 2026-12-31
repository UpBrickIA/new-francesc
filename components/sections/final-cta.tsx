import { Mail } from 'lucide-react'
import { ActionLink } from '@/components/action-link'
import { TelegramIcon } from '@/components/telegram-icon'
import type { SiteContent } from '@/lib/content/types'
import { CONTACT_EMAIL, getTelegramLink } from '@/lib/site'

export function FinalCta({ content }: { content: SiteContent }) {
  const { finalCta, hero } = content
  const telegram = getTelegramLink()

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden border-t border-border/70">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_50%_100%,rgba(201,148,86,0.18),transparent_70%)]"
      />
      <div className="relative mx-auto max-w-3xl px-5 py-24 text-center sm:px-8 sm:py-32">
        <p className="field-label">{finalCta.eyebrow}</p>
        <h2
          id="contact-title"
          className="mt-5 font-display text-[clamp(2.25rem,5.5vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-foreground text-balance"
        >
          {finalCta.titleLead}{' '}
          <span className="block italic font-semibold tracking-[-0.02em]">{finalCta.titleAccent}</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted text-pretty sm:text-lg">
          {finalCta.lead}
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {telegram ? (
            <ActionLink
              href={telegram.href}
              external={telegram.external}
              variant="primary"
              icon={<TelegramIcon className="h-4 w-4" />}
              ariaLabel={hero.telegramAria}
            >
              {finalCta.telegramCta}
            </ActionLink>
          ) : null}
          <ActionLink
            href={`mailto:${CONTACT_EMAIL}`}
            variant={telegram ? 'outline' : 'primary'}
            icon={<Mail aria-hidden className="h-4 w-4" />}
            ariaLabel={finalCta.emailAria}
          >
            {CONTACT_EMAIL}
          </ActionLink>
        </div>

        <p className="mt-6 text-sm text-muted/85">{finalCta.note}</p>
      </div>
    </section>
  )
}
