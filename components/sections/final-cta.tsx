import { ActionLink } from '@/components/action-link'
import { EmailActions } from '@/components/email-contact'
import { HeroLines } from '@/components/hero-lines'
import { TelegramIcon } from '@/components/telegram-icon'
import type { SiteContent } from '@/lib/content/types'
import { revealDelay } from '@/lib/motion'
import { CONTACT_EMAIL, getTelegramLink } from '@/lib/site'

export function FinalCta({ content }: { content: SiteContent }) {
  const { finalCta, hero } = content
  const telegram = getTelegramLink()

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden border-t border-border/70">
      <div
        aria-hidden
        className="glow-breathe pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_50%_100%,rgba(201,148,86,0.18),transparent_70%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(68%_70%_at_50%_52%,transparent_42%,black_100%)]"
      >
        <HeroLines placement="bottom" className="absolute inset-0 h-full w-full" />
      </div>
      <div className="relative mx-auto max-w-3xl px-5 py-24 text-center sm:px-8 sm:py-32">
        <p data-reveal className="field-label">
          {finalCta.eyebrow}
        </p>
        <h2
          id="contact-title"
          data-reveal
          style={revealDelay(80)}
          className="mt-5 font-roboto text-[clamp(2.25rem,5.5vw,4rem)] font-medium italic leading-[1.02] tracking-[-0.03em] text-foreground text-balance"
        >
          {finalCta.titleLead}{' '}
          <span className="block italic font-semibold tracking-[-0.02em]">{finalCta.titleAccent}</span>
        </h2>
        <p
          data-reveal
          style={revealDelay(170)}
          className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted text-pretty sm:text-lg"
        >
          {finalCta.lead}
        </p>

        <div
          data-reveal
          style={revealDelay(250)}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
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
          <EmailActions
            email={CONTACT_EMAIL}
            mailAriaLabel={finalCta.emailAria}
            variant={telegram ? 'outline' : 'primary'}
          />
        </div>

        <p data-reveal style={revealDelay(330)} className="mt-6 text-sm text-muted/85">
          {finalCta.note}
        </p>
      </div>
    </section>
  )
}
